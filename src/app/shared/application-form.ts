import { Component, ElementRef, OnInit, computed, inject, input, signal, viewChild } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { sendNetlifyFormWithFiles } from './netlify-forms';
import { SITE } from './site';

/*
 * A multi-step online application with a student photo and a review step. Each site passes
 * its own steps and fields; submissions go to the Netlify form named in the config, whose
 * field names must be mirrored in that site's index.html.
 */

export type Kind = 'text' | 'tel' | 'email' | 'date' | 'select' | 'textarea' | 'choice';

export interface Field {
  name: string;
  label: string;
  kind: Kind;
  options?: string[];
  required?: boolean;
  wide?: boolean;
  autocomplete?: string;
  placeholder?: string;
  error?: string;
  inputmode?: string;
  initial?: string;
}

export interface Step {
  title: string;
  intro: string;
  groups: { heading?: string; fields: Field[] }[];
}

export interface AppFormConfig {
  formName: string;
  year: string;
  steps: Step[];
  /** Fields shown under the student's name on the review step. */
  summary: string[];
  /** Completes "The admissions office will contact you on {mobile} …". */
  nextSteps: string;
  declaration: string;
  /** Extra rule for the first group of step 1: returns an error message, or null. */
  check?: (value: (name: string) => string) => string | null;
}

export function appFieldNames(config: AppFormConfig): string[] {
  return config.steps.flatMap((s) => s.groups.flatMap((g) => g.fields.map((f) => f.name)));
}

const pattern = (re: RegExp) => (c: AbstractControl): ValidationErrors | null =>
  !c.value || re.test(String(c.value).replace(/[\s-]/g, '')) ? null : { pattern: true };

const MAX_PHOTO = 2 * 1024 * 1024;
@Component({
  selector: 'app-application-form',
  imports: [ReactiveFormsModule],
  styleUrls: ['./visit-form.css'],
  template: `
    @if (status() === 'sent') {
      <div class="done big" role="status" tabindex="-1" #top>
        <svg class="done-mark" aria-hidden="true" viewBox="0 0 40 40" width="48" height="48">
          <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" stroke-width="1.5"/>
          <path d="M12 21l5 5 11-12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <p class="done-lead">Application received for {{ sentName() }}.</p>
        <p>The admissions office will contact you on {{ sentMobile() }} {{ config().nextSteps }}. Questions? Call <a [href]="contact.phone1.href">{{ contact.phone1.label }}</a>.</p>
        <button type="button" class="link" (click)="restart()">Fill in another application</button>
      </div>
    } @else {
      <form [formGroup]="form" (ngSubmit)="next()" novalidate aria-label="Online application" #top tabindex="-1">
        <p class="hp" aria-hidden="true"><label>Leave this empty <input type="text" formControlName="botField" tabindex="-1" autocomplete="off" /></label></p>

        <ol class="progress" aria-label="Application steps">
          @for (s of labels; track s; let i = $index) {
            <li [class.on]="i === step()" [class.done-step]="i < step()" [attr.aria-current]="i === step() ? 'step' : null">
              <span class="dot">{{ i < step() ? '✓' : i + 1 }}</span><span class="lbl">{{ s }}</span>
            </li>
          }
        </ol>

        @if (step() < steps.length) {
          @let s = steps[step()];
          <div class="step-head">
            <h3>{{ s.title }}</h3>
            <p>{{ s.intro }} Fields marked <span class="req">*</span> are required.</p>
          </div>

          @if (step() === 0) {
            <div class="photo" [class.has-error]="photoError()">
              <div class="preview" aria-hidden="true">
                @if (photoUrl()) { <img [src]="photoUrl()" alt="" /> } @else { <span>Photo</span> }
              </div>
              <div class="field">
                <label for="app-photo">Passport-size photo of the student <span class="req">*</span></label>
                <input id="app-photo" type="file" accept="image/jpeg,image/png,image/webp" (change)="pickPhoto($event)"
                  [attr.aria-invalid]="!!photoError()" [attr.aria-describedby]="photoError() ? 'app-photo-error' : 'app-photo-hint'" />
                @if (photoError()) { <p class="error" id="app-photo-error">{{ photoError() }}</p> }
                @else { <p class="hint" id="app-photo-hint">JPG or PNG, up to 2 MB.</p> }
              </div>
            </div>
          }

          @for (g of s.groups; track $index) {
            <fieldset class="group">
              @if (g.heading) { <legend>{{ g.heading }}</legend> }
              <div class="grid">
                @for (f of g.fields; track f.name) {
                  @if (f.kind === 'choice') {
                    <fieldset class="field" [class.has-error]="invalid(f.name)" [class.wide]="f.wide">
                      <legend>{{ f.label }}@if (f.required) { <span class="req"> *</span> }</legend>
                      <div class="choices">
                        @for (o of f.options; track o) {
                          <label><input type="radio" [formControlName]="f.name" [value]="o" /><span>{{ o }}</span></label>
                        }
                      </div>
                      @if (invalid(f.name)) { <p class="error">{{ f.error ?? 'Please choose one.' }}</p> }
                    </fieldset>
                  } @else {
                    <div class="field" [class.has-error]="invalid(f.name)" [class.wide]="f.wide">
                      <label [for]="'app-' + f.name">{{ f.label }}@if (f.required) { <span class="req"> *</span> }</label>
                      @switch (f.kind) {
                        @case ('select') {
                          <select [id]="'app-' + f.name" [formControlName]="f.name" [attr.aria-invalid]="invalid(f.name)">
                            <option value="">Select</option>
                            @for (o of f.options; track o) { <option [value]="o">{{ o }}</option> }
                          </select>
                        }
                        @case ('textarea') {
                          <textarea [id]="'app-' + f.name" [formControlName]="f.name" rows="3" [attr.autocomplete]="f.autocomplete ?? null"
                            [attr.aria-invalid]="invalid(f.name)"></textarea>
                        }
                        @default {
                          <input [id]="'app-' + f.name" [type]="f.kind" [formControlName]="f.name" [attr.autocomplete]="f.autocomplete ?? null"
                            [attr.inputmode]="f.inputmode ?? null" [attr.placeholder]="f.placeholder ?? null" [attr.aria-invalid]="invalid(f.name)"
                            [attr.max]="f.kind === 'date' ? today : null" />
                        }
                      }
                      @if (invalid(f.name)) { <p class="error">{{ f.error ?? 'Please fill this in.' }}</p> }
                    </div>
                  }
                }
              </div>
              @if (step() === 0 && $index === 0 && checkError()) {
                <p class="error">{{ checkError() }}</p>
              }
            </fieldset>
          }
        } @else {
          <div class="step-head">
            <h3>Review and submit</h3>
            <p>Please check the details. Use “Back” to change anything.</p>
          </div>
          <div class="review">
            <div class="who">
              @if (photoUrl()) { <img [src]="photoUrl()" alt="Student photo" /> }
              <div>
                <p class="name">{{ value('studentName') }}</p>
                <p>@for (n of config().summary; track n) { <span>{{ value(n) }} · </span> }{{ config().year }}</p>
              </div>
            </div>
            @for (s of steps; track s.title) {
              @for (g of s.groups; track $index) {
                @if (filled(g.fields).length) {
                  <dl>
                    <dt class="gh">{{ g.heading }}</dt>
                    @for (f of filled(g.fields); track f.name) { <div><dt>{{ f.label }}</dt><dd>{{ value(f.name) }}</dd></div> }
                  </dl>
                }
              }
            }
          </div>
          <label class="consent decl" [class.has-error]="invalid('declaration')">
            <input type="checkbox" formControlName="declaration" />
            <span>{{ config().declaration }}</span>
          </label>
          @if (invalid('declaration')) { <p class="error">Please confirm the declaration to submit.</p> }
          @if (status() === 'failed') {
            <p class="error" role="alert">The application could not be sent. Please try again, or call {{ contact.phone1.label }}.</p>
          }
        }

        <div class="nav">
          @if (step() > 0) { <button type="button" class="btn btn-outline" (click)="back()">Back</button> }
          <button class="btn btn-gold" type="submit" [disabled]="status() === 'sending'">
            @if (step() < steps.length) { Continue } @else if (status() === 'sending') { Sending… } @else { Submit application }
            <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>
      </form>
    }
  `,
  styles: `
    form { gap: 26px; }
    form, .done { scroll-margin-top: 130px; }
    .progress { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 8px; margin: 0; padding: 0; list-style: none; counter-reset: s; }
    .progress li { position: relative; display: grid; justify-items: center; gap: 6px; text-align: center; }
    .progress li:not(:last-child)::after { content: ''; position: absolute; top: 17px; left: calc(50% + 22px); right: calc(-50% + 22px); height: 2px; background: var(--line); }
    .progress li.done-step::after { background: var(--gold); }
    .dot { display: grid; place-items: center; width: 36px; height: 36px; border: 2px solid var(--line); border-radius: 50%; background: var(--white); font-weight: 700; color: var(--ink-soft); transition: all 300ms var(--ease-out); }
    .on .dot { border-color: var(--navy); background: var(--navy); color: var(--white); box-shadow: 0 0 0 5px rgb(19 40 94 / 0.12); }
    .done-step .dot { border-color: var(--gold); background: var(--gold); color: var(--navy-deep); }
    .lbl { font-size: 13px; font-weight: 700; color: var(--ink-soft); }
    .on .lbl { color: var(--navy-deep); }
    .step-head h3 { font-size: 28px; }
    .step-head p { margin-top: 4px; color: var(--ink-soft); }
    .req { color: var(--red); }
    .group { margin: 0; padding: 0; border: 0; min-width: 0; animation: in 400ms var(--ease-out) both; }
    @keyframes in { from { opacity: 0; transform: translateY(10px); } }
    .group > legend { margin-bottom: 14px; padding-bottom: 8px; width: 100%; border-bottom: 1px solid var(--line); font-family: var(--font-serif); font-size: 20px; font-weight: 700; letter-spacing: 0; color: var(--navy); }
    .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 20px; }
    .wide { grid-column: 1 / -1; }
    input[type='date'] { width: 100%; min-height: 48px; padding: 10px 14px; font: inherit; font-size: 16px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--white); color: var(--ink); }
    input[type='date']:focus-visible { outline: none; border-color: var(--navy); box-shadow: 0 0 0 3px rgb(201 162 76 / 0.35); }
    .photo { display: flex; gap: 20px; align-items: center; padding: 18px; border: 1px dashed var(--gold); border-radius: var(--radius-l); background: var(--gold-soft); }
    .preview { flex: none; display: grid; place-items: center; width: 96px; height: 120px; overflow: hidden; border-radius: 10px; background: var(--white); border: 1px solid var(--line); color: var(--ink-soft); font-size: 14px; }
    .preview img { width: 100%; height: 100%; object-fit: cover; }
    .photo input[type='file'] { font: inherit; font-size: 15px; }
    .hint { font-size: 13px; color: var(--ink-soft); }
    .review { display: grid; gap: 18px; padding: 22px; border: 1px solid var(--line); border-radius: var(--radius-l); background: var(--paper); }
    .who { display: flex; gap: 18px; align-items: center; }
    .who img { width: 72px; height: 90px; object-fit: cover; border-radius: 8px; }
    .who .name { font-family: var(--font-serif); font-size: 24px; font-weight: 700; color: var(--navy-deep); }
    .review dl { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 20px; margin: 0; }
    .review .gh { grid-column: 1 / -1; padding-top: 10px; border-top: 1px solid var(--line); font-family: var(--font-serif); font-size: 18px; font-weight: 700; color: var(--navy); }
    .review dl div dt { font-size: 13px; color: var(--ink-soft); }
    .review dd { margin: 0; color: var(--ink); overflow-wrap: anywhere; }
    .decl { font-size: 15px; }
    .nav { display: flex; justify-content: space-between; gap: 12px; padding-top: 8px; border-top: 1px solid var(--line); }
    .nav .btn-gold { margin-left: auto; }
    .done.big { padding: 12px 0; }
    @media (max-width: 640px) {
      .grid, .review dl { grid-template-columns: 1fr; }
      .lbl { display: none; }
      .photo { flex-direction: column; align-items: flex-start; }
    }
    @media (prefers-reduced-motion: reduce) { .group { animation: none; } }
  `,
})
export class ApplicationForm implements OnInit {
  readonly config = input.required<AppFormConfig>();
  protected steps: Step[] = [];
  protected labels: string[] = [];
  private names: string[] = [];
  private readonly phone = inject(SITE).contact.phones[0];
  protected readonly contact = { phone1: this.phone };
  protected readonly today = new Date().toISOString().slice(0, 10);
  protected readonly step = signal(0);
  protected readonly status = signal<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  protected readonly photo = signal<File | null>(null);
  protected readonly photoUrl = signal<string | null>(null);
  protected readonly photoTouched = signal(false);
  protected readonly sentName = signal('');
  protected readonly sentMobile = signal('');
  private readonly top = viewChild<ElementRef<HTMLElement>>('top');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly form = new FormGroup<Record<string, FormControl>>({
    botField: new FormControl(''),
    declaration: new FormControl(false, Validators.requiredTrue),
  });

  ngOnInit(): void {
    const c = this.config();
    this.steps = c.steps;
    this.labels = [...c.steps.map((s) => s.title), 'Review'];
    this.names = appFieldNames(c);
    for (const s of c.steps) {
      for (const g of s.groups) {
        for (const f of g.fields) {
          const v = [];
          if (f.required) v.push(Validators.required);
          if (f.kind === 'email') v.push(Validators.email);
          if (f.kind === 'tel') v.push(pattern(/^(\+?91)?[6-9]\d{9}$/));
          if (f.name === 'pin') v.push(pattern(/^\d{6}$/));
          this.form.addControl(f.name, new FormControl(f.initial ?? '', v));
        }
      }
    }
  }

  protected readonly photoError = computed(() => {
    if (!this.photoTouched()) return '';
    const p = this.photo();
    if (!p) return 'Please add a photo of the student.';
    if (!/^image\/(jpeg|png|webp)$/.test(p.type)) return 'Please choose a JPG, PNG or WebP image.';
    if (p.size > MAX_PHOTO) return 'This photo is larger than 2 MB. Please choose a smaller one.';
    return '';
  });

  protected checkError(): string | null {
    return this.config().check?.((n) => this.value(n)) ?? null;
  }

  protected value(name: string): string {
    return String(this.form.get(name)?.value ?? '').trim();
  }

  protected filled(fields: Field[]): Field[] {
    return fields.filter((f) => this.value(f.name));
  }

  protected invalid(name: string): boolean {
    const c = this.form.get(name);
    return !!c && c.invalid && c.touched;
  }

  protected pickPhoto(e: Event): void {
    const file = (e.target as HTMLInputElement).files?.[0] ?? null;
    const old = this.photoUrl();
    if (old) URL.revokeObjectURL(old);
    this.photo.set(file);
    this.photoUrl.set(file && /^image\//.test(file.type) ? URL.createObjectURL(file) : null);
    this.photoTouched.set(true);
  }

  protected back(): void {
    this.step.update((s) => s - 1);
    this.scrollTop();
  }

  protected next(): void {
    const i = this.step();
    if (i < this.steps.length) {
      const names = this.steps[i].groups.flatMap((g) => g.fields.map((f) => f.name));
      names.forEach((n) => this.form.get(n)?.markAsTouched());
      if (i === 0) this.photoTouched.set(true);
      const bad = names.some((n) => this.form.get(n)?.invalid) || (i === 0 && (!!this.photoError() || !!this.checkError()));
      if (bad) {
        setTimeout(() => this.host.nativeElement.querySelector<HTMLElement>('[aria-invalid="true"], .has-error input, .has-error select')?.focus(), 30);
        return;
      }
      this.step.set(i + 1);
      this.scrollTop();
      return;
    }
    this.submit();
  }

  private async submit(): Promise<void> {
    const decl = this.form.get('declaration')!;
    decl.markAsTouched();
    if (decl.invalid || this.form.get('botField')!.value) return;
    this.status.set('sending');
    const values: Record<string, string | File> = { academicYear: this.config().year, declaration: 'Agreed' };
    for (const n of this.names) values[n] = this.value(n);
    const photo = this.photo();
    if (photo) values['photo'] = photo;
    const ok = await sendNetlifyFormWithFiles(this.config().formName, values);
    if (ok) {
      this.sentName.set(this.value('studentName'));
      this.sentMobile.set(this.value('mobile'));
    }
    this.status.set(ok ? 'sent' : 'failed');
    if (ok) this.scrollTop();
  }

  protected restart(): void {
    const initial: Record<string, string | boolean> = { declaration: false, botField: '' };
    for (const s of this.steps) for (const g of s.groups) for (const f of g.fields) if (f.initial) initial[f.name] = f.initial;
    this.form.reset(initial);
    this.photo.set(null);
    this.photoUrl.set(null);
    this.photoTouched.set(false);
    this.step.set(0);
    this.status.set('idle');
  }

  private scrollTop(): void {
    queueMicrotask(() => {
      const el = this.top()?.nativeElement ?? this.host.nativeElement;
      el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      el.focus({ preventScroll: true });
    });
  }
}
