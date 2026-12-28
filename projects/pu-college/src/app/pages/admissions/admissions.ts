import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../../../../../src/app/shared/cta-band';
import { Icon } from '../../../../../../src/app/shared/icon';
import { PageHero } from '../../../../../../src/app/shared/page-hero';
import { Particles } from '../../../../../../src/app/shared/particles';
import { RevealDirective } from '../../../../../../src/app/shared/reveal.directive';
import { PuEnquiryForm } from '../../enquiry-form';
import { ADMISSION_YEAR, COURSE_TYPES, PU_CONTACT, SCHOLARSHIP } from '../../pu-data';

const STEPS = [
  { title: 'Enquire', text: 'Send an enquiry or call the admissions office. Visit the campus with your family if you can.' },
  { title: 'Apply online', text: 'Fill in the application form with the student’s Class 9 and 10 marks and your choice of programme.' },
  { title: 'Confirmation', text: 'The admissions office contacts you to confirm the combination, hostel place, fees and any scholarship.' },
  { title: 'Admission', text: 'Pay the fee through the official channels and the student joins the college in June.' },
];

@Component({
  selector: 'app-pu-admissions-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, Icon, RouterLink, PuEnquiryForm],
  template: `
    <app-page-hero title="Admissions {{ year }}" kicker="Join BKG PU College" image="images/pu/students-entrance.jpg" focus="50% 40%"
      lede="Admissions are open for 1st PU Science and Commerce, long-term and crash courses, for day scholars and hostellers."
      [crumbs]="[{ label: 'Admissions' }]" />

    <section class="pg-section" aria-labelledby="steps-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>How to join</p>
          <h2 class="section-title" id="steps-title" appReveal="80">Four steps to admission</h2>
        </div>
        <ol class="steps">
          @for (s of steps; track s.title; let i = $index) {
            <li appReveal="{{ i * 120 }}" revealFrom="left">
              <span class="n">{{ i + 1 }}</span>
              <h3>{{ s.title }}</h3>
              <p>{{ s.text }}</p>
            </li>
          }
        </ol>
        <div class="actions" appReveal="200">
          <a class="btn btn-gold" routerLink="/admissions/apply">Apply online</a>
          <a class="btn btn-outline" routerLink="/admissions" fragment="enquiry">Send an enquiry</a>
        </div>
      </div>
    </section>

    <section class="pg-section paper" aria-labelledby="types-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Courses offered</p>
          <h2 class="section-title" id="types-title" appReveal="80">Choose your course</h2>
        </div>
        <ul class="pg-cards">
          @for (c of types; track c.name; let i = $index) {
            <li class="pg-card" appReveal="{{ i * 100 }}" revealFrom="flip">
              <span class="pg-icon"><app-icon name="cap" /></span>
              <h3>{{ c.name }}</h3>
              <p>{{ c.text }}</p>
            </li>
          }
        </ul>
        <p class="more" appReveal><a routerLink="/courses">See the combinations and integrated programmes</a></p>
      </div>
    </section>

    <section class="pg-section navy has-particles" id="scholarships" aria-labelledby="sch-title">
      <app-particles [density]="1.1" [opacity]="0.55" />
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Fee scholarships</p>
          <h2 class="section-title light" id="sch-title" appReveal="80">Up to a 100% fee waiver for top Class 10 scores</h2>
          <p class="section-lede light" appReveal="140">Merit scholarships on the Class 10 board result, for students joining 1st PU.</p>
        </div>
        <div class="sch" appReveal="180" revealFrom="up">
          <table>
            <thead><tr><th scope="col">Class 10 board</th><th scope="col">100% fee waiver</th><th scope="col">50% fee waiver</th></tr></thead>
            <tbody>
              @for (s of scholarship; track s.board) {
                <tr><th scope="row">{{ s.board }}</th><td>{{ s.full }}</td><td>{{ s.half }}</td></tr>
              }
            </tbody>
          </table>
        </div>
        <p class="sch-note" appReveal="240">The scheme above was announced on 16 January 2025. Please confirm the current terms with the admissions office.</p>
      </div>
    </section>

    <section class="pg-section" aria-labelledby="res-title">
      <div class="wrap pg-split">
        <div>
          <p class="eyebrow" appReveal revealFrom="left">Kalyana Karnataka</p>
          <h2 class="section-title" id="res-title" appReveal="80" revealFrom="left">Article 371(J) reservation</h2>
          <div class="prose" appReveal="140" revealFrom="left">
            <p>Students from the Kalyana Karnataka region are eligible for reservation under Article 371(J) of the Constitution.
              Say so in the application form and bring the certificate when you confirm admission.</p>
          </div>
        </div>
        <div class="pg-card hostel" appReveal="120" revealFrom="right">
          <span class="pg-icon"><app-icon name="home" /></span>
          <h3>Hostel places</h3>
          <p>Separate hostels for boys and girls are on the campus, with extended study hours every day.
            Choose “Hosteller” in the form to ask for a place.</p>
          <a class="link" routerLink="/campus-life">Hostel &amp; campus life</a>
        </div>
      </div>
    </section>

    <section class="pg-section paper" id="enquiry" aria-labelledby="enq-title">
      <div class="wrap pg-split top">
        <div>
          <p class="eyebrow" appReveal revealFrom="left">Admission enquiry</p>
          <h2 class="section-title" id="enq-title" appReveal="80" revealFrom="left">Ask us about admission</h2>
          <p class="section-lede" appReveal="140" revealFrom="left">Tell us about the student and the course you are interested in.
            The admissions office will call you back.</p>
          <ul class="offices">
            <li class="pg-card" appReveal="180" revealFrom="left">
              <span class="pg-icon"><app-icon name="pin" /></span>
              <h3>College campus, Sandur</h3>
              <p>@for (l of contact.address; track l) { {{ l }}<br /> }</p>
              <p>@for (p of contact.phones; track p.label) { <a [href]="p.href">{{ p.label }}</a><br /> }</p>
            </li>
            <li class="pg-card" appReveal="260" revealFrom="left">
              <span class="pg-icon"><app-icon name="bank" /></span>
              <h3>{{ contact.cityOffice.name }}</h3>
              <p>@for (l of contact.cityOffice.address; track l) { {{ l }}<br /> }</p>
              <p><a [href]="contact.cityOffice.phone.href">{{ contact.cityOffice.phone.label }}</a></p>
            </li>
          </ul>
        </div>
        <div class="pg-form-card gold-cap" appReveal="200" revealFrom="right">
          <app-pu-enquiry-form idPrefix="adm" layout="full" />
        </div>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    :host { display: block; }
    .steps { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; margin: 0; padding: 0; list-style: none; counter-reset: s; }
    .steps li { position: relative; padding: 28px 24px; border: 1px solid var(--line); border-radius: var(--radius-l); background: var(--white); }
    .steps .n { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: var(--navy); color: var(--gold); font-family: var(--font-serif); font-size: 22px; font-weight: 700; }
    .steps h3 { margin-top: 16px; font-size: 22px; }
    .steps p { margin-top: 6px; color: var(--ink-soft); }
    .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; margin-top: var(--space-5); }
    .more { margin-top: var(--space-4); text-align: center; }
    .more a, .link { color: var(--navy); font-weight: 700; }
    .sch { max-width: 900px; margin: 0 auto; overflow-x: auto; border-radius: var(--radius-l); background: var(--white); }
    .sch table { width: 100%; border-collapse: collapse; font-size: 17px; }
    .sch th, .sch td { padding: 16px 20px; border-bottom: 1px solid var(--line); text-align: left; }
    .sch thead th { background: var(--gold); color: var(--navy-deep); font-size: 14px; letter-spacing: 0.06em; text-transform: uppercase; }
    .sch tbody th { font-family: var(--font-serif); font-weight: 600; color: var(--navy-deep); }
    .sch td { font-weight: 700; color: var(--navy); }
    .sch tbody tr:last-child > * { border-bottom: 0; }
    .sch-note { max-width: 900px; margin: 16px auto 0; font-size: 15px; color: var(--on-navy-soft); text-align: center; }
    .hostel h3 { font-size: 24px; }
    .hostel p { margin: 8px 0 12px; color: var(--ink-soft); }
    .offices { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); gap: 16px; margin: var(--space-4) 0 0; padding: 0; list-style: none; }
    .offices .pg-card { padding: 22px; }
    .offices h3 { font-size: 20px; }
    .offices p { margin-top: 8px; color: var(--ink-soft); }
    .offices a { color: var(--navy-deep); font-weight: 700; text-decoration: none; }
    @media (max-width: 1000px) { .steps { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 560px) { .steps { grid-template-columns: 1fr; } }
  `,
})
export class PuAdmissionsPage {
  protected readonly year = ADMISSION_YEAR;
  protected readonly steps = STEPS;
  protected readonly types = COURSE_TYPES;
  protected readonly scholarship = SCHOLARSHIP;
  protected readonly contact = PU_CONTACT;
}
