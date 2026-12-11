import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { FaqItem, FaqList } from '../../shared/faq-list';
import { PageHero } from '../../shared/page-hero';
import { RevealDirective } from '../../shared/reveal.directive';
import { CONTACT } from '../../shared/school-data';
import { HOME_FAQ } from '../home/sections/faq-section';

/* Every answer restates facts published on the school's Admissions, Front Office, Fees, Contact and Life @ BKG pages. */
const ADMISSION: FaqItem[] = [
  { q: 'Which classes can my child join?',
    a: 'BKG Global School admits students from Pre-KG to Class IX, on merit in the entrance examination and an interview.' },
  { q: 'Is there an entrance test?',
    a: 'Yes, for Classes I to IX. The test covers English, Mathematics, Language and Intelligence, and is followed by an interview and a medical examination.' },
  { q: 'How do I apply?',
    a: 'Either fill in the online application form and pay the application fee online, or buy the application form at the school office and hand it in with your child’s documents.' },
  { q: 'How is the application fee paid?',
    a: 'Online only, by net banking, debit card or credit card. Cash and other modes are not accepted for the online application, and a form submitted without payment is rejected.' },
  { q: 'What if my online payment does not go through?',
    a: 'Go back to the registration form page, choose “Proceed for Payment if Registration form already filled”, enter your form number and proceed to pay.' },
  { q: 'Can the date of birth be corrected after the form is submitted?',
    a: 'No. Once a date of birth has been entered on the application form, it cannot be changed later on any ground, so please check it carefully.' },
  { q: 'When are original documents checked?',
    a: 'Original documents are verified only after the child qualifies for the interview or admission test.' },
];

const FEES: FaqItem[] = [
  { q: 'Can the fees be paid in instalments?',
    a: 'No. The school fee and the hostel fee are each paid in a single instalment.' },
  { q: 'Which bank account do I pay into?',
    a: 'Registration fee and school fee go to the “BKG Global School” account; hostel fee and caution deposit go to the “BKG Foundation” account. Both are with HDFC Bank, Sandur Branch, and the account numbers are on the fee structure page.' },
  { q: 'How can I pay?',
    a: 'By RTGS, NEFT, demand draft, cheque, or credit or debit card. The accounts office is open from 9:00 am to 4:00 pm on working days.' },
  { q: 'Is the registration fee refundable?',
    a: 'No. Registration and school fees are not refunded once paid. The registration fee is waived for one sibling.' },
  { q: 'Is the caution deposit refundable?',
    a: 'Yes. The caution deposit of Rs. 10,000 is refunded, less any expenses or damages.' },
  { q: 'What is charged separately?',
    a: 'Uniform and study materials (textbooks and notebooks) are charged at admission, transport fees are collected at admission, and events held outside Sandur are charged at actual cost.' },
];

const LIFE: FaqItem[] = [
  ...HOME_FAQ.filter((f) => !f.q.startsWith('What is the admission procedure')),
  { q: 'What are the school timings?',
    a: 'Pre-primary runs Monday to Friday, 8:30 am to 12:30 pm. From Class 1, school runs Monday to Friday, 8:30 am to 3:30 pm, and on Saturday from 8:30 am to 12:30 pm, with second Saturdays off.' },
  { q: 'Is school transport available?',
    a: 'Yes. Buses are fitted with GPS, CCTV cameras and speed governors, travel with a female chaperone, and drivers are regularly briefed on safety by the RTO. Transport fees are collected at admission.' },
];

@Component({
  selector: 'app-admission-faq-page',
  imports: [PageHero, CtaBand, FaqList, RevealDirective, RouterLink],
  template: `
    <app-page-hero title="Admission FAQ" kicker="Admissions" image="football.jpg" focus="50% 55%"
      lede="Straight answers to the questions parents ask most often about applying, fees and school life."
      [crumbs]="[{ label: 'Admissions', link: '/admissions' }, { label: 'Admission FAQ' }]" />

    @for (g of groups; track g.id; let gi = $index) {
      <section class="pg-section" [class.paper]="gi % 2 === 1" [attr.aria-labelledby]="g.id">
        <div class="wrap grid">
          <div class="side">
            <p class="eyebrow" appReveal>{{ g.eyebrow }}</p>
            <h2 class="section-title" [id]="g.id" appReveal="80">{{ g.title }}</h2>
            @if (g.link) {
              <a class="btn btn-outline" [routerLink]="g.link.to" appReveal="160">{{ g.link.label }}</a>
            }
          </div>
          <app-faq-list [items]="g.items" [openFirst]="gi === 0" />
        </div>
      </section>
    }

    <section class="pg-section soft tight" aria-labelledby="ask-title">
      <div class="wrap ask" appReveal revealFrom="zoom">
        <h2 id="ask-title">Didn’t find your answer?</h2>
        <p>Call <a [href]="contact.phone1.href">{{ contact.phone1.label }}</a> or
          <a [href]="contact.phone2.href">{{ contact.phone2.label }}</a>, email
          <a [href]="contact.email.href">{{ contact.email.label }}</a>, or <a routerLink="/contact">send us a message</a>.</p>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    :host { display: block; }
    .grid { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.4fr); gap: clamp(32px, 5vw, 80px); align-items: start; }
    .side { position: sticky; top: 120px; display: grid; gap: var(--space-3); justify-items: start; }
    .side .section-title { margin-top: 0; }
    .ask { text-align: center; }
    .ask h2 { font-size: clamp(28px, 3vw, 38px); }
    .ask p { margin-top: 10px; font-size: 18px; color: var(--ink-soft); }
    .ask a { color: var(--navy); font-weight: 700; }
    @media (max-width: 900px) { .grid { grid-template-columns: 1fr; } .side { position: static; } }
  `,
})
export class AdmissionFaqPage {
  protected readonly contact = CONTACT;
  protected readonly groups = [
    { id: 'faq-admission', eyebrow: 'Applying', title: 'Admission and the entrance test', items: ADMISSION,
      link: { label: 'Admission process', to: '/admissions' } },
    { id: 'faq-fees', eyebrow: 'Fees', title: 'Fees and payments', items: FEES,
      link: { label: 'Fee structure', to: '/admissions/fees' } },
    { id: 'faq-life', eyebrow: 'School life', title: 'Boarding, safety and the school day', items: LIFE,
      link: { label: 'Residential life', to: '/boarding' } },
  ];
}
