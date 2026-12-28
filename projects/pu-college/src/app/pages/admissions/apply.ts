import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApplicationForm } from '../../../../../../src/app/shared/application-form';
import { CtaBand } from '../../../../../../src/app/shared/cta-band';
import { Icon } from '../../../../../../src/app/shared/icon';
import { PageHero } from '../../../../../../src/app/shared/page-hero';
import { RevealDirective } from '../../../../../../src/app/shared/reveal.directive';
import { PU_APPLICATION } from '../../forms';
import { ADMISSION_YEAR, PU_CONTACT } from '../../pu-data';

/* Information asked for on the PU application form. */
const NEEDED = [
  'A passport-size photo of the student (JPG or PNG, up to 2 MB)',
  'The programme and combination you want, and whether the student will be a day scholar or a hosteller',
  'Class 10 school and board, and your expected Class 10 percentage',
  'Class 9 and Class 10 marks in Science and Mathematics',
  'Whether the student is from the Kalyana Karnataka region (Article 371(J))',
  'Each parent’s qualification, occupation and phone number',
  'Address with PIN code, and up to three references',
];

const AFTER = [
  { title: 'Application', text: 'Submit this form. The admissions office will call you.' },
  { title: 'Confirmation', text: 'Confirm the combination, hostel place, fees and any scholarship.' },
  { title: 'Admission', text: 'Pay the fee through the official channels only, then join in June.' },
];

@Component({
  selector: 'app-pu-apply-page',
  imports: [PageHero, CtaBand, RevealDirective, RouterLink, Icon, ApplicationForm],
  template: `
    <app-page-hero title="Apply online" [kicker]="'Admissions ' + year" image="images/pu/apply-student.jpg" focus="50% 45%"
      [lede]="'Apply for 1st PU ' + year + ' in five short steps. Keep the details listed beside the form to hand.'"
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
            <h3>Fee scholarships</h3>
            <p>Top Class 10 scores can earn a 50% or 100% fee waiver.
              <a routerLink="/admissions" fragment="scholarships">See the scholarship table</a>, or call
              <a [href]="contact.phones[1].href">{{ contact.phones[1].label }}</a>.</p>
          </div>
        </aside>
      </div>
    </section>

    <app-cta-band heading="Would you like to visit first?" text="Many families see the campus and hostels before they apply. Send an enquiry, or call the admissions office." />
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
export class PuApplyPage {
  protected readonly year = ADMISSION_YEAR;
  protected readonly application = PU_APPLICATION;
  protected readonly needed = NEEDED;
  protected readonly after = AFTER;
  protected readonly contact = PU_CONTACT;
}
