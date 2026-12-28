import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { RevealDirective } from '../../shared/reveal.directive';
import { CONTACT } from '../../shared/school-data';
import { ApplicationForm } from '../../shared/application-form';
import { ACADEMIC_YEAR, SCHOOL_APPLICATION } from './application-form';

/* Information asked for on the application form. */
const NEEDED = [
  'A passport-size photo of the student (JPG or PNG, up to 2 MB)',
  'Date of birth, blood group, height and weight',
  'Mother tongue, nationality, religion and category',
  'Present school and class, and details of any brother or sister',
  'Each parent’s qualification, occupation and annual income',
  'Residential address with PIN code, and office address',
  'Names and phone numbers of up to three references',
  'Your reasons for seeking admission at BKG',
];

/* The school's four-step admission procedure (Admissions page). */
const AFTER = [
  { title: 'Application', text: 'Submit this form. The admissions office will contact you.' },
  { title: 'Entrance test', text: 'For Classes I to IX: English, Mathematics, Language and Intelligence.' },
  { title: 'Interview and medical', text: 'The child and parents meet the school, followed by a medical examination.' },
  { title: 'Admission', text: 'Offered on merit. Pay the school fee and collect your child’s kit from the front office.' },
];

@Component({
  selector: 'app-apply-page',
  imports: [PageHero, CtaBand, RevealDirective, RouterLink, Icon, ApplicationForm],
  template: `
    <app-page-hero title="Apply online" [kicker]="'Admissions ' + year" image="apply-assembly.jpg" focus="50% 55%"
      [lede]="'Register your child for ' + year + ' here, in five short steps. Keep the details listed beside the form to hand.'"
      [crumbs]="[{ label: 'Admissions', link: '/admissions' }, { label: 'Apply online' }]" />

    <section class="pg-section" aria-labelledby="form-title">
      <div class="wrap layout">
        <div class="form-card" appReveal revealFrom="up">
          <p class="eyebrow">Application form · {{ year }}</p>
          <h2 class="section-title" id="form-title">Student application</h2>
          <app-application-form [config]="application" />
        </div>

        <aside class="side" aria-label="Before you start">
          <div class="pg-card" appReveal="120" revealFrom="right">
            <span class="pg-icon"><app-icon name="file" /></span>
            <h3>Have these ready</h3>
            <ul class="pg-list">
              @for (n of needed; track n) { <li>{{ n }}</li> }
            </ul>
          </div>
          <div class="pg-card" appReveal="200" revealFrom="right">
            <span class="pg-icon"><app-icon name="cap" /></span>
            <h3>What happens next</h3>
            <ol class="next">
              @for (a of after; track a.title; let i = $index) {
                <li><span class="n">{{ i + 1 }}</span><div><strong>{{ a.title }}</strong><p>{{ a.text }}</p></div></li>
              }
            </ol>
          </div>
          <div class="pg-card help" appReveal="280" revealFrom="right">
            <h3>Prefer a paper form?</h3>
            <p>Collect one from the <a routerLink="/contact">school front office</a>, or call
              <a [href]="contact.phone1.href">{{ contact.phone1.label }}</a> for help with this form.</p>
          </div>
        </aside>
      </div>
    </section>

    <app-cta-band heading="Would you like to visit first?" text="Many families see the campus before they apply. Book a visit, or call the admissions office with any question." />
  `,
  styles: `
    :host { display: block; }
    .layout { display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: clamp(28px, 4vw, 56px); align-items: start; }
    .form-card { padding: clamp(22px, 3.4vw, 44px); border: 1px solid var(--line); border-radius: 20px; background: var(--white); box-shadow: 0 30px 60px rgb(11 24 56 / 0.08); }
    .form-card .section-title { margin: 6px 0 var(--space-4); }
    .side { position: sticky; top: 110px; display: grid; gap: 18px; }
    .side h3 { font-size: 21px; }
    .side .pg-list { margin-top: 12px; }
    .side .pg-list li { font-size: 15px; }
    .next { display: grid; gap: 12px; margin: 12px 0 0; padding: 0; list-style: none; }
    .next li { display: flex; gap: 12px; }
    .next .n { flex: none; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--navy); color: var(--gold); font-weight: 700; font-size: 14px; }
    .next strong { color: var(--navy-deep); }
    .next p { font-size: 15px; color: var(--ink-soft); }
    .help p { margin-top: 6px; font-size: 15px; }
    .help a { color: var(--navy); font-weight: 700; }
    @media (max-width: 1080px) { .layout { grid-template-columns: 1fr; } .side { position: static; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); } }
  `,
})
export class ApplyPage {
  protected readonly year = ACADEMIC_YEAR;
  protected readonly application = SCHOOL_APPLICATION;
  protected readonly needed = NEEDED;
  protected readonly after = AFTER;
  protected readonly contact = CONTACT;
}
