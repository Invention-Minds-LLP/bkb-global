import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { sendNetlifyForm } from './netlify-forms';
import { SITE } from './site';

const MOBILE = /^[+()\d\s-]{10,}$/;

type Field = 'name' | 'mobile' | 'email' | 'subject' | 'message' | 'consent';

/** General contact form for the Contact page. Sent to Netlify Forms as "contact". */
@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule],
  styleUrl: './visit-form.css',
  template: `
    @if (status() === 'sent') {
      <div class="done" role="status">
        <svg class="done-mark" aria-hidden="true" viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 21l5 5 11-12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <p class="done-lead">Thank you. Your message has been sent.</p>
        <p>The office will reply by phone or email. For anything urgent, call <a [href]="contact.phone1.href">{{ contact.phone1.label }}</a>.</p>
        <button type="button" class="link" (click)="reset()">Send another message</button>
      </div>
    } @else if (status() === 'failed') {
      <div class="done failed" role="alert">
        <svg class="done-mark" aria-hidden="true" viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M20 11v12M20 28v1" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
        <p class="done-lead">Your message could not be sent.</p>
        <p>Please try again in a moment, or email <a [href]="contact.email.href">{{ contact.email.label }}</a>.</p>
        <button type="button" class="link" (click)="status.set('idle')">Try again</button>
      </div>
    } @else {
      <form [formGroup]="form" (ngSubmit)="submit()" novalidate aria-label="Contact the school">
        <p class="hp" aria-hidden="true"><label>Leave this empty <input type="text" formControlName="botField" tabindex="-1" autocomplete="off" /></label></p>

        <div class="field" [class.has-error]="invalid('name')">
          <label for="c-name">Your name</label>
          <input id="c-name" type="text" formControlName="name" autocomplete="name" [attr.aria-invalid]="invalid('name')" />
          @if (invalid('name')) { <p class="error">Please enter your name.</p> }
        </div>

        <div class="row">
          <div class="field" [class.has-error]="invalid('mobile')">
            <label for="c-mobile">Mobile number</label>
            <input id="c-mobile" type="tel" formControlName="mobile" autocomplete="tel" inputmode="tel" [attr.aria-invalid]="invalid('mobile')" />
            @if (invalid('mobile')) { <p class="error">Please enter a 10-digit mobile number.</p> }
          </div>
          <div class="field" [class.has-error]="invalid('email')">
            <label for="c-email">Email <span class="optional">(optional)</span></label>
            <input id="c-email" type="email" formControlName="email" autocomplete="email" [attr.aria-invalid]="invalid('email')" />
            @if (invalid('email')) { <p class="error">Please check the email address.</p> }
          </div>
        </div>

        <div class="field" [class.has-error]="invalid('subject')">
          <label for="c-subject">What is it about?</label>
          <select id="c-subject" formControlName="subject" [attr.aria-invalid]="invalid('subject')">
            <option value="" disabled>Choose a topic</option>
            @for (s of subjects; track s) { <option [value]="s">{{ s }}</option> }
          </select>
          @if (invalid('subject')) { <p class="error">Please choose a topic.</p> }
        </div>

        <div class="field" [class.has-error]="invalid('message')">
          <label for="c-message">Message</label>
          <textarea id="c-message" formControlName="message" [attr.aria-invalid]="invalid('message')"></textarea>
          @if (invalid('message')) { <p class="error">Please write a short message.</p> }
        </div>

        <div class="field" [class.has-error]="invalid('consent')">
          <label class="consent"><input type="checkbox" formControlName="consent" />
            I agree that {{ site.name }} may contact me about this message by phone or email.</label>
          @if (invalid('consent')) { <p class="error">Please tick the box so the school can reply.</p> }
        </div>

        <button class="btn btn-gold submit" type="submit" [disabled]="status() === 'sending'">
          @if (status() === 'sending') { Sending… } @else { Send message }
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </form>
    }
  `,
})
export class ContactForm {
  private readonly fb = inject(FormBuilder);
  protected readonly site = inject(SITE);
  protected readonly contact = { phone1: this.site.contact.phones[0], email: this.site.contact.email };
  protected readonly subjects = this.site.contactSubjects;
  protected readonly status = signal<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  private readonly submitted = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    mobile: ['', [Validators.required, Validators.pattern(MOBILE)]],
    email: ['', Validators.email],
    subject: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(5)]],
    consent: [false, Validators.requiredTrue],
    botField: [''],
  });

  protected invalid(field: Field): boolean {
    const c = this.form.controls[field];
    return c.invalid && (c.touched || this.submitted());
  }

  protected async submit(): Promise<void> {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      const first = (['name', 'mobile', 'email', 'subject', 'message'] as const).find((f) => this.form.controls[f].invalid);
      if (first) queueMicrotask(() => document.getElementById(`c-${first}`)?.focus());
      return;
    }
    const v = this.form.getRawValue();
    if (v.botField) return;
    this.status.set('sending');
    const ok = await sendNetlifyForm(this.site.forms.contact, {
      name: v.name.trim(), mobile: v.mobile.trim(), email: v.email.trim(), subject: v.subject, message: v.message.trim(),
    });
    this.status.set(ok ? 'sent' : 'failed');
  }

  protected reset(): void {
    this.form.reset();
    this.submitted.set(false);
    this.status.set('idle');
  }
}
