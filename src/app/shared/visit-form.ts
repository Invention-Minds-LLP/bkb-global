import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { sendNetlifyForm } from './netlify-forms';
import { StageOption } from './school-data';
import { SITE } from './site';

export type { StageOption } from './school-data';

/** Email address or a phone number with at least 7 digits. */
const CONTACT_PATTERN = /^(?:[^\s@]+@[^\s@]+\.[^\s@]+|[+()\d\s-]{7,})$/;

@Component({
  selector: 'app-visit-form',
  imports: [ReactiveFormsModule],
  templateUrl: './visit-form.html',
  styleUrl: './visit-form.css',
  host: { '[class.compact]': "layout() === 'compact'" },
})
export class VisitForm {
  readonly stages = input.required<StageOption[]>();
  readonly idPrefix = input('visit');
  /** 'compact' is the hero card (no time preference); 'full' adds the preferred time. */
  readonly layout = input<'compact' | 'full'>('full');

  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly phones = inject(SITE).contact.phones;
  protected readonly contact = { phone1: this.phones[0], phone2: this.phones[1] ?? this.phones[0] };
  protected readonly status = signal<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  protected readonly submitted = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    stage: ['', Validators.required],
    time: ['any'],
    name: ['', [Validators.required, Validators.minLength(2)]],
    contact: ['', [Validators.required, Validators.pattern(CONTACT_PATTERN)]],
    botField: [''],
  });

  protected invalid(field: 'stage' | 'name' | 'contact'): boolean {
    const control = this.form.controls[field];
    return control.invalid && (control.touched || this.submitted());
  }

  protected firstName(): string {
    return this.form.controls.name.value.trim().split(/\s+/)[0] ?? '';
  }

  protected async submit(): Promise<void> {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      const first = (['stage', 'name', 'contact'] as const).find((f) => this.form.controls[f].invalid);
      if (first) {
        queueMicrotask(() => document.getElementById(`${this.idPrefix()}-${first}`)?.focus());
      }
      return;
    }
    const v = this.form.getRawValue();
    if (v.botField) return; // filled only by spam bots
    this.status.set('sending');
    const stage = this.stages().find((s) => s.id === v.stage);
    const ok = await sendNetlifyForm('admission-enquiry', {
      stage: stage ? `${stage.name} (${stage.classes})` : v.stage,
      time: this.layout() === 'full' ? v.time : '',
      name: v.name.trim(),
      contact: v.contact.trim(),
      page: this.router.url,
    });
    this.status.set(ok ? 'sent' : 'failed');
  }

  protected reset(): void {
    this.form.reset({ stage: '', time: 'any', name: '', contact: '', botField: '' });
    this.submitted.set(false);
    this.status.set('idle');
  }
}
