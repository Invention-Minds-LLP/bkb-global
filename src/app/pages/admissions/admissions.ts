import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { Particles } from '../../shared/particles';
import { RevealDirective } from '../../shared/reveal.directive';
import { STAGES } from '../../shared/school-data';
import { VisitForm } from '../../shared/visit-form';

/* Admission procedure and rules from the school's Admissions and Front Office pages. */
const STEPS = [
  { title: 'Application', text: 'Fill in the application form online, or buy it at the school office, and submit it with the required documents.' },
  { title: 'Entrance test', text: 'Children applying for Classes I to IX take a test in English, Mathematics, Language and Intelligence.' },
  { title: 'Interview and medical', text: 'The child and parents meet the school, followed by a medical examination.' },
  { title: 'Admission', text: 'Admission is offered on merit. Pay the school fee and collect your child’s kit from the front office.' },
];

const RULES = [
  'Fill in the application form with care. If entries are found to be incorrect at any stage, the application can be rejected.',
  'Original documents are checked only after the child qualifies for the interview or admission test.',
  'The date of birth given on the form cannot be changed later, on any ground.',
  'The application fee is not accepted in cash.',
  'Keep a copy of the application form and the fee receipt for future reference.',
];

@Component({
  selector: 'app-admissions-page',
  imports: [PageHero, CtaBand, VisitForm, RevealDirective, Particles, RouterLink, Icon],
  template: `
    <app-page-hero title="Admissions 2027–28" kicker="Pre-KG to Class IX" image="school-champions.jpg" focus="50% 30%"
      lede="BKG admits students from Pre-KG to Class IX on merit in the entrance examination and an interview. Here is how to apply."
      [crumbs]="[{ label: 'Admissions' }]" />

    <section class="pg-section" aria-labelledby="ways-title">
      <div class="wrap">
        <div class="pg-head">
          <p class="eyebrow" appReveal>Two ways to apply</p>
          <h2 class="section-title" id="ways-title" appReveal="80">Apply online, or at the school office</h2>
        </div>
        <ul class="pg-cards">
          <li class="pg-card" appReveal revealFrom="left">
            <span class="pg-icon"><app-icon name="monitor" /></span>
            <h3>Online</h3>
            <p>Fill in the application form on this website in four short steps. The admissions office will contact you
              about the application fee and the entrance test.</p>
            <a class="more" routerLink="/admissions/apply">How to apply online
              <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          </li>
          <li class="pg-card" appReveal="140" revealFrom="right">
            <span class="pg-icon"><app-icon name="file" /></span>
            <h3>At the front office</h3>
            <p>Buy the application form at the school office and hand it in with your child’s documents. The school fee
              can be paid by demand draft or cheque in favour of “BKG Global School”, payable at Sandur.</p>
            <a class="more" routerLink="/contact">Office address and timings
              <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          </li>
        </ul>
      </div>
    </section>

    <section class="pg-section paper" aria-labelledby="steps-title">
      <div class="wrap pg-split top">
        <div>
          <p class="eyebrow" appReveal>The process</p>
          <h2 class="section-title" id="steps-title" appReveal="80">Four steps to joining BKG</h2>
          <ol class="pg-steps steps">
            @for (s of steps; track s.title; let i = $index) {
              <li appReveal="{{ 100 + i * 120 }}" revealFrom="left">
                <span class="n" aria-hidden="true">0{{ i + 1 }}</span>
                <div><h3>{{ s.title }}</h3><p>{{ s.text }}</p></div>
              </li>
            }
          </ol>
        </div>
        <aside class="pg-form-card gold-cap" id="enquiry" appReveal="200" revealFrom="right" aria-labelledby="enquiry-title">
          <h2 id="enquiry-title">Admission enquiry</h2>
          <p>Leave your details to book a campus visit or ask about a place. The admissions office will call you back.</p>
          <app-visit-form idPrefix="adm" [stages]="stages" />
        </aside>
      </div>
    </section>

    <section class="pg-section navy has-particles" aria-labelledby="test-title">
      <app-particles [density]="1.2" [opacity]="0.55" />
      <div class="wrap pg-split">
        <div>
          <p class="eyebrow" appReveal>Entrance examination</p>
          <h2 class="section-title light" id="test-title" appReveal="80">Admission on merit</h2>
          <p class="section-lede light" appReveal="160">BKG admits students from Pre-KG to Class IX on merit in the entrance
            examination and an interview. The entrance test is for Classes I to IX, and is followed by an interview and a
            medical examination.</p>
        </div>
        <div class="test" appReveal="200" revealFrom="right">
          <dl class="pg-facts">
            <div><dt>Classes open for admission</dt><dd>Pre-KG to Class IX</dd></div>
            <div><dt>After the test</dt><dd>Interview and medical</dd></div>
          </dl>
          <p class="test-label">Entrance test subjects, Classes I to IX</p>
          <ul class="subjects">
            @for (s of subjects; track s) { <li>{{ s }}</li> }
          </ul>
        </div>
      </div>
    </section>

    <section class="pg-section" aria-labelledby="rules-title">
      <div class="wrap pg-split top">
        <div>
          <p class="eyebrow" appReveal>Before you apply</p>
          <h2 class="section-title" id="rules-title" appReveal="80">Please read carefully</h2>
          <ul class="pg-list rules">
            @for (r of rules; track r; let i = $index) {
              <li appReveal="{{ 100 + i * 90 }}" revealFrom="left">{{ r }}</li>
            }
          </ul>
        </div>
        <nav class="next" aria-label="More about admissions">
          <a class="pg-card" routerLink="/admissions/fees" appReveal revealFrom="right">
            <span class="pg-icon"><app-icon name="bank" /></span>
            <h3>Fee structure</h3>
            <p>Fees, payment modes and the school’s official bank accounts.</p>
          </a>
          <a class="pg-card" routerLink="/admissions/faq" appReveal="120" revealFrom="right">
            <span class="pg-icon"><app-icon name="bulb" /></span>
            <h3>Admission FAQ</h3>
            <p>Answers to the questions parents ask most often.</p>
          </a>
          <a class="pg-card" routerLink="/boarding" appReveal="240" revealFrom="right">
            <span class="pg-icon"><app-icon name="home" /></span>
            <h3>Residential places</h3>
            <p>Separate boys’ and girls’ residences for Class V to X.</p>
          </a>
        </nav>
      </div>
    </section>

    <app-cta-band heading="Questions before you apply?" text="Call the admissions office, or come and see the campus in Sandur for yourself." />
  `,
  styles: `
    :host { display: block; }
    .steps { margin-top: var(--space-4); }
    .test-label { margin-top: var(--space-4); font-size: 14px; letter-spacing: 0.04em; color: var(--on-navy-soft); }
    .subjects { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin: 12px 0 0; padding: 0; list-style: none; }
    .subjects li {
      padding: 16px 20px;
      border: 1px solid rgb(201 162 76 / 0.45);
      border-radius: var(--radius);
      background: rgb(255 255 255 / 0.05);
      font-family: var(--font-serif);
      font-size: 22px;
      font-weight: 600;
      color: var(--white);
    }
    .rules { margin-top: var(--space-4); }
    .next { display: grid; gap: 16px; }
    .next .pg-card { padding: 22px 24px; display: grid; grid-template-columns: auto 1fr; column-gap: 18px; align-items: center; }
    .next .pg-card .pg-icon { grid-row: span 2; }
    .next .pg-card h3 { font-size: 21px; }
    @media (max-width: 420px) { .subjects { grid-template-columns: 1fr; } }
  `,
})
export class AdmissionsPage {
  protected readonly stages = STAGES;
  protected readonly steps = STEPS;
  protected readonly rules = RULES;
  protected readonly subjects = ['English', 'Mathematics', 'Language', 'Intelligence'];
}
