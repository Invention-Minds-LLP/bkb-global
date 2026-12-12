import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { sendNetlifyForm } from '../../../../src/app/shared/netlify-forms';
import { COURSE_TYPES, PU_CONTACT } from './pu-data';

/* Fields from the BKG PU College enquiry form on bkgedu.in. Sent to Netlify Forms as "pu-enquiry". */
const PROGRAMMES = ['NEET + K-CET', 'JEE (Main and Advanced) + K-CET', 'K-CET', 'Commerce + CA / CS / CMA'];
const BOARDS = ['SSLC (State)', 'CBSE', 'ICSE', 'Other'];
const SOURCES = ['Newspaper', 'A BKG parent or student', 'Website', 'Hoarding or banner', 'Corporate tie-up', 'Exhibition or seminar', 'Social media'];
/** Indian mobile number; spaces and dashes allowed. */
const MOBILE = /^(\+?91)?[\s-]*[6-9](?:[\s-]*\d){9}$/;

type Field = 'course' | 'programme' | 'studentName' | 'mobile';

@Component({
  selector: 'app-pu-enquiry-form',
  imports: [ReactiveFormsModule],
  styleUrl: '../../../../src/app/shared/visit-form.css',
  host: { '[class.compact]': "layout() === 'compact'" },
  template: `
    @if (status() === 'sent') {
      <div class="done" role="status">
        <svg class="done-mark" aria-hidden="true" viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 21l5 5 11-12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <p class="done-lead">Thank you{{ firstName() ? ', ' + firstName() : '' }}.</p>
        <p>Your enquiry has reached the admissions office, and they will call you back. For anything urgent, call <a [href]="phone.href">{{ phone.label }}</a>.</p>
        <button type="button" class="link" (click)="reset()">Send another enquiry</button>
      </div>
    } @else if (status() === 'failed') {
      <div class="done failed" role="alert">
        <svg class="done-mark" aria-hidden="true" viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M20 11v12M20 28v1" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
        <p class="done-lead">Your enquiry could not be sent.</p>
        <p>Please try again in a moment, or call the college on <a [href]="phone.href">{{ phone.label }}</a>.</p>
        <button type="button" class="link" (click)="status.set('idle')">Try again</button>
      </div>
    } @else {
      <form [formGroup]="form" (ngSubmit)="submit()" novalidate aria-label="Admission enquiry">
        <p class="hp" aria-hidden="true"><label>Leave this empty <input type="text" formControlName="botField" tabindex="-1" autocomplete="off" /></label></p>

        <div class="row">
          <div class="field" [class.has-error]="invalid('course')">
            <label [for]="id('course')">Enquiry for</label>
            <select [id]="id('course')" formControlName="course" [attr.aria-invalid]="invalid('course')">
              <option value="" disabled>Select a course</option>
              @for (c of courses; track c) { <option [value]="c">{{ c }}</option> }
            </select>
            @if (invalid('course')) { <p class="error">Please choose a course.</p> }
          </div>
          <div class="field" [class.has-error]="invalid('programme')">
            <label [for]="id('programme')">Programme</label>
            <select [id]="id('programme')" formControlName="programme" [attr.aria-invalid]="invalid('programme')">
              <option value="" disabled>Select a programme</option>
              @for (p of programmes; track p) { <option [value]="p">{{ p }}</option> }
            </select>
            @if (invalid('programme')) { <p class="error">Please choose a programme.</p> }
          </div>
        </div>

        <div class="field" [class.has-error]="invalid('studentName')">
          <label [for]="id('studentName')">Student’s name</label>
          <input [id]="id('studentName')" type="text" formControlName="studentName" autocomplete="off" [attr.aria-invalid]="invalid('studentName')" />
          @if (invalid('studentName')) { <p class="error">Please enter the student’s name.</p> }
        </div>

        <div class="field" [class.has-error]="invalid('mobile')">
          <label [for]="id('mobile')">Mobile number (WhatsApp)</label>
          <input [id]="id('mobile')" type="tel" formControlName="mobile" autocomplete="tel" inputmode="tel" [attr.aria-invalid]="invalid('mobile')" />
          @if (invalid('mobile')) { <p class="error">Please enter a 10-digit mobile number.</p> }
        </div>

        @if (layout() === 'full') {
          <div class="row">
            <div class="field">
              <label [for]="id('parentName')">Parent’s or guardian’s name <span class="optional">(optional)</span></label>
              <input [id]="id('parentName')" type="text" formControlName="parentName" autocomplete="name" />
            </div>
            <div class="field">
              <label [for]="id('district')">District and state <span class="optional">(optional)</span></label>
              <input [id]="id('district')" type="text" formControlName="district" autocomplete="address-level2" />
            </div>
          </div>
          <div class="row">
            <div class="field">
              <label [for]="id('school')">School <span class="optional">(optional)</span></label>
              <input [id]="id('school')" type="text" formControlName="school" />
            </div>
            <div class="field">
              <label [for]="id('expected')">Class 10 percentage, or expected <span class="optional">(optional)</span></label>
              <input [id]="id('expected')" type="text" formControlName="expected" inputmode="decimal" />
            </div>
          </div>
          <fieldset class="field">
            <legend>Class 10 board</legend>
            <div class="choices">
              @for (b of boards; track b) { <label><input type="radio" formControlName="board" [value]="b" /><span>{{ b }}</span></label> }
            </div>
          </fieldset>
          <fieldset class="field">
            <legend>Day scholar or hosteller?</legend>
            <div class="choices">
              <label><input type="radio" formControlName="stay" value="Day scholar" /><span>Day scholar</span></label>
              <label><input type="radio" formControlName="stay" value="Hosteller" /><span>Hosteller</span></label>
            </div>
          </fieldset>
          <div class="field">
            <label [for]="id('source')">How did you hear about the college? <span class="optional">(optional)</span></label>
            <select [id]="id('source')" formControlName="source">
              <option value="">Select</option>
              @for (s of sources; track s) { <option [value]="s">{{ s }}</option> }
            </select>
          </div>
        }

        <button class="btn btn-gold submit" type="submit" [disabled]="status() === 'sending'">
          @if (status() === 'sending') { Sending… } @else { Send enquiry }
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </form>
    }
  `,
})
export class PuEnquiryForm {
  readonly idPrefix = input('enq');
  /** 'compact' is the hero card; 'full' adds the school, board and hostel questions. */
  readonly layout = input<'compact' | 'full'>('full');

  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  protected readonly phone = PU_CONTACT.phones[0];
  protected readonly courses = COURSE_TYPES.map((c) => c.name);
  protected readonly programmes = PROGRAMMES;
  protected readonly boards = BOARDS;
  protected readonly sources = SOURCES;
  protected readonly status = signal<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  private readonly submitted = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    course: ['', Validators.required],
    programme: ['', Validators.required],
    studentName: ['', [Validators.required, Validators.minLength(2)]],
    mobile: ['', [Validators.required, Validators.pattern(MOBILE)]],
    parentName: [''],
    district: [''],
    school: [''],
    expected: [''],
    board: [''],
    stay: [''],
    source: [''],
    botField: [''],
  });

  protected id(field: string): string {
    return `${this.idPrefix()}-${field}`;
  }

  protected invalid(field: Field): boolean {
    const c = this.form.controls[field];
    return c.invalid && (c.touched || this.submitted());
  }

  protected firstName(): string {
    return this.form.controls.studentName.value.trim().split(/\s+/)[0] ?? '';
  }

  protected async submit(): Promise<void> {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      const first = (['course', 'programme', 'studentName', 'mobile'] as const).find((f) => this.form.controls[f].invalid);
      if (first) setTimeout(() => document.getElementById(this.id(first))?.focus(), 30);
      return;
    }
    const v = this.form.getRawValue();
    if (v.botField) return;
    this.status.set('sending');
    const { botField, ...values } = v;
    const ok = await sendNetlifyForm('pu-enquiry', {
      ...Object.fromEntries(Object.entries(values).map(([k, x]) => [k, String(x).trim()])),
      mobile: v.mobile.replace(/\s/g, ''),
      page: this.router.url,
    });
    this.status.set(ok ? 'sent' : 'failed');
  }

  protected reset(): void {
    this.form.reset();
    this.submitted.set(false);
    this.status.set('idle');
  }
}
