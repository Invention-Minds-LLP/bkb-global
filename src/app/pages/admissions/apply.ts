import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { RevealDirective } from '../../shared/reveal.directive';
import { APPLICATION_FORM_URL } from '../../shared/school-data';

/* The school's "Guidelines" for the online registration form (Admissions page). */
const GUIDELINES = [
  { title: 'Open the application form', text: 'The student registration form opens on bkgedu.in, the BKG Group’s admissions website.' },
  { title: 'Fill in every detail', text: 'Student’s name, date of birth, academic record and family information. Check each entry before you continue.' },
  { title: 'Accept the payment terms', text: 'After submitting the form, agree to the “Terms and Conditions for Online Payment” and choose “Proceed to Pay”.' },
  { title: 'Pay the application fee', text: 'Pay on the payment gateway by net banking, debit card or credit card. Cash is not accepted.' },
  { title: 'Keep your receipt', text: 'Save a copy of the application form and the fee receipt for future reference.' },
];

/* Information asked for on the online application form. */
const NEEDED = [
  'A passport-size photo of the student',
  'Date of birth, blood group, height and weight',
  'Mother tongue, nationality, religion and category',
  'Details of any brother or sister and their class',
  'Each parent’s qualification, occupation and annual income',
  'Residential address and office address, with PIN codes',
  'Names and phone numbers of three references',
  'Your reasons for seeking admission at BKG',
];

@Component({
  selector: 'app-apply-page',
  imports: [PageHero, CtaBand, RevealDirective, RouterLink, Icon],
  template: `
    <app-page-hero title="Apply online" kicker="Admissions 2027–28" image="computer-lab.jpg" focus="50% 45%"
      lede="Register your child for 2027–28 using the online application form. Read these guidelines before you begin."
      [crumbs]="[{ label: 'Admissions', link: '/admissions' }, { label: 'Apply online' }]" />

    <section class="pg-section" aria-labelledby="guide-title">
      <div class="wrap pg-split top">
        <div>
          <p class="eyebrow" appReveal>Guidelines</p>
          <h2 class="section-title" id="guide-title" appReveal="80">How the online application works</h2>
          <ol class="pg-steps steps">
            @for (g of guidelines; track g.title; let i = $index) {
              <li appReveal="{{ 100 + i * 110 }}" revealFrom="left">
                <span class="n" aria-hidden="true">0{{ i + 1 }}</span>
                <div><h3>{{ g.title }}</h3><p>{{ g.text }}</p></div>
              </li>
            }
          </ol>
        </div>

        <aside class="pg-form-card gold-cap start" appReveal="200" revealFrom="right" aria-labelledby="start-title">
          <span class="pg-icon"><app-icon name="pencil" /></span>
          <h2 id="start-title">Ready to apply?</h2>
          <p>Keep the details listed below to hand before you start, so you can finish the form in one go.</p>
          <a class="btn btn-gold wide" [href]="formUrl" target="_blank" rel="noopener">
            Open the application form
            <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
          <p class="small">Opens bkgedu.in in a new tab.</p>
          <hr />
          <p class="small">Prefer a paper form? Buy one at the <a routerLink="/contact">school front office</a> and pay
            the school fee by demand draft or cheque.</p>
        </aside>
      </div>
    </section>

    <section class="pg-section paper" aria-labelledby="need-title">
      <div class="wrap">
        <div class="pg-head">
          <p class="eyebrow" appReveal>Have these ready</p>
          <h2 class="section-title" id="need-title" appReveal="80">What the form asks for</h2>
        </div>
        <ul class="pg-list two">
          @for (n of needed; track n; let i = $index) {
            <li appReveal="{{ (i % 4) * 90 }}" [revealFrom]="i % 2 === 0 ? 'left' : 'right'">{{ n }}</li>
          }
        </ul>

        <div class="pg-note notes" appReveal="150" revealFrom="zoom">
          <app-icon name="shield" />
          <div>
            <h3>Important</h3>
            <p>A form submitted without the online payment will be rejected, and no further queries will be entertained.
              If the payment does not go through, return to the registration form page, choose “Proceed for Payment if
              Registration form already filled”, enter your form number and proceed to pay.</p>
          </div>
        </div>
      </div>
    </section>

    <app-cta-band heading="Would you like to visit first?" text="Many families see the campus before they apply. Book a visit, or call the admissions office with any question." />
  `,
  styles: `
    :host { display: block; }
    .steps { margin-top: var(--space-4); }
    .start { display: grid; gap: 12px; }
    .start > p { margin: 0; }
    .start .wide { width: 100%; margin-top: 8px; }
    .start .small { font-size: 15px; color: var(--ink-soft); }
    .start .small a { color: var(--navy); font-weight: 700; }
    .start hr { width: 100%; margin: 8px 0; border: 0; border-top: 1px solid var(--line); }
    .notes { margin-top: var(--space-5); }
  `,
})
export class ApplyPage {
  protected readonly guidelines = GUIDELINES;
  protected readonly needed = NEEDED;
  protected readonly formUrl = APPLICATION_FORM_URL;
}
