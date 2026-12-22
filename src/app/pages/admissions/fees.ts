import { Component } from '@angular/core';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { Particles } from '../../shared/particles';
import { RevealDirective } from '../../shared/reveal.directive';
import { CONTACT } from '../../shared/school-data';

/* Fees are from the school's 2026–27 fee sheet; payment details from its Fees Structure page. */
const MODES = ['RTGS', 'NEFT', 'Demand draft', 'Cheque', 'Credit & debit card'];

/* Fee structure for the academic year 2026–27 (school's printed fee sheet).
   "New structure": students admitted from 2024–25 onwards. JEE/NEET coaching is optional and charged on top. */
const FEES = [
  { grade: 'Pre-KG, LKG & UKG', reg: '10,000', school: '35,000', jee: '–', hostel: '–', caution: '–' },
  { grade: 'Grades 1 to 4', reg: '10,000', school: '50,000', jee: '–', hostel: '–', caution: '–' },
  { grade: 'Grade 5', reg: '10,000', school: '55,000', jee: '–', hostel: '90,000', caution: '10,000' },
  { grade: 'Grades 6 & 7', reg: '10,000', school: '55,000', jee: '11,000', hostel: '90,000', caution: '10,000' },
  { grade: 'Grades 8, 9 & 10', reg: '10,000', school: '60,000', jee: '11,000', hostel: '90,000', caution: '10,000' },
];

/* "Old structure": students admitted before 2024–25. */
const OLD_FEES = [
  { grade: 'LKG & UKG', school: '35,000', jee: '–', hostel: '–' },
  { grade: 'Grades 1 to 4', school: '47,500', jee: '–', hostel: '–' },
  { grade: 'Grade 5', school: '52,500', jee: '–', hostel: '90,000' },
  { grade: 'Grades 6 & 7', school: '52,500', jee: '11,000', hostel: '90,000' },
  { grade: 'Grades 8, 9 & 10', school: '57,500', jee: '11,000', hostel: '90,000' },
];
const ACCOUNTS = [
  { name: 'BKG Global School', number: '50100334979732', for: 'Registration fee and school fee' },
  { name: 'BKG Foundation', number: '50200070302018', for: 'Hostel fee and caution deposit' },
];

const RULES = [
  'School uniform and study materials (textbooks and notebooks) are charged separately at the time of admission.',
  'Transportation fees are collected at the time of admission.',
  'Any event organised outside Sandur is charged at actuals at the time of the event.',
  'The registration fee is waived for one sibling.',
  'For residential students, the registration fee (Rs. 10,000) is paid at registration and adjusted against the school fee at admission.',
  'Registration fees and school fees are not refunded once paid.',
  'The caution deposit (Rs. 10,000) is refundable, less any expenses or damages.',
];

@Component({
  selector: 'app-fees-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, Icon],
  template: `
    <app-page-hero title="Fee structure" kicker="Admissions" image="school-signboard.jpg" focus="50% 40%"
      lede="The school’s fees for 2026–27, the ways you can pay, and the only two bank accounts the school uses."
      [crumbs]="[{ label: 'Admissions', link: '/admissions' }, { label: 'Fee structure' }]" />

    <section class="pg-section" aria-labelledby="table-title">
      <div class="wrap">
        <div class="table-head">
          <div>
            <p class="eyebrow" appReveal>Academic year 2026–27</p>
            <h2 class="section-title" id="table-title" appReveal="80">Annual fees, in rupees</h2>
            <p class="section-lede" appReveal="140">For students admitted from 2024–25 onwards. JEE/NEET coaching from Grade 6 is
              optional. Families who choose it pay Rs. 11,000 a year on top of the school fee; others pay only the school fee.</p>
          </div>
        </div>
        <div class="table-wrap" appReveal="100">
          <table class="fees">
            <caption class="visually-hidden">Fee structure 2026–27 for students admitted from 2024–25</caption>
            <thead>
              <tr><th scope="col">Class</th><th scope="col">Registration fee</th><th scope="col">School / tuition fee</th><th scope="col">JEE/NEET <small>(optional)</small></th>
                <th scope="col">Hostel fee <small>(residential)</small></th><th scope="col">Caution deposit <small>(residential)</small></th></tr>
            </thead>
            <tbody>
              @for (r of fees; track r.grade) {
                <tr>
                  <th scope="row">{{ r.grade }}</th>
                  <td>{{ r.reg }}</td>
                  <td>{{ r.school }}</td>
                  <td>{{ r.jee }}</td>
                  <td>{{ r.hostel }}</td>
                  <td>{{ r.caution }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
        <p class="instalment" appReveal><strong>School fee and hostel fee are paid in a single instalment only.</strong>
          JEE/NEET is optional. Grades 6 to 8 also pay a vocational course fee of Rs. 3,000 (Kaushal Bodh), as per CBSE norms.
          Uniform, books and transport are charged separately (see the rules below).</p>

        <details class="old" appReveal>
          <summary>Fees for students admitted before 2024–25</summary>
          <div class="table-wrap">
            <table class="fees">
              <thead><tr><th scope="col">Class</th><th scope="col">School / tuition fee</th><th scope="col">JEE/NEET <small>(optional)</small></th><th scope="col">Hostel fee</th></tr></thead>
              <tbody>
                @for (r of oldFees; track r.grade) {
                  <tr><th scope="row">{{ r.grade }}</th><td>{{ r.school }}</td><td>{{ r.jee }}</td><td>{{ r.hostel }}</td></tr>
                }
              </tbody>
            </table>
          </div>
          <p class="old-note">Grades 6 to 8 also pay the Rs. 3,000 vocational course fee (Kaushal Bodh). JEE/NEET is optional.</p>
        </details>
      </div>
    </section>

    <section class="pg-section paper" aria-labelledby="pay-title">
      <div class="wrap pg-split top">
        <div class="download gold-cap" appReveal revealFrom="left">
          <span class="pg-icon"><app-icon name="clock" /></span>
          <p class="eyebrow">Accounts office</p>
          <h2 id="pay-title">Paying at school</h2>
          <p>The accounts office takes fee payments every working day, 9:00 am to 4:00 pm.</p>
          <p>For questions about fees, call <a [href]="contact.phone1.href">{{ contact.phone1.label }}</a> or
            <a [href]="contact.phone2.href">{{ contact.phone2.label }}</a>.</p>
        </div>

        <div>
          <p class="eyebrow" appReveal>How to pay</p>
          <h2 class="section-title" appReveal="80">Modes of payment</h2>
          <ul class="modes">
            @for (m of modes; track m; let i = $index) {
              <li appReveal="{{ 120 + i * 80 }}" revealFrom="zoom">{{ m }}</li>
            }
          </ul>
          <p class="modes-note" appReveal="300">Demand drafts and cheques are drawn in favour of “BKG Global School”, payable at
            Sandur. Bank transfers go to the accounts below.</p>
        </div>
      </div>
    </section>

    <section class="pg-section navy has-particles" aria-labelledby="accounts-title">
      <app-particles [density]="1.1" [opacity]="0.5" />
      <div class="wrap">
        <div class="pg-head">
          <p class="eyebrow" appReveal>Official bank accounts</p>
          <h2 class="section-title light" id="accounts-title" appReveal="80">Pay only into these two accounts</h2>
          <p class="section-lede light" appReveal="160">Both accounts are with HDFC Bank, Sandur Branch. The school does not collect
            fees through agents or any other account. If in doubt, call the school before you pay.</p>
        </div>
        <ul class="accounts">
          @for (a of accounts; track a.number; let i = $index) {
            <li class="account" appReveal="{{ i * 150 }}" [revealFrom]="i === 0 ? 'left' : 'right'">
              <p class="for">{{ a.for }}</p>
              <h3>{{ a.name }}</h3>
              <dl>
                <div><dt>Bank</dt><dd>HDFC Bank, Sandur Branch</dd></div>
                <div><dt>Account number</dt><dd class="mono">{{ a.number }}</dd></div>
                <div><dt>IFSC</dt><dd class="mono">HDFC0002328</dd></div>
              </dl>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section" aria-labelledby="rules-title">
      <div class="wrap pg-split top">
        <div>
          <p class="eyebrow" appReveal>Fee rules</p>
          <h2 class="section-title" id="rules-title" appReveal="80">Good to know</h2>
          <p class="section-lede" appReveal="140">Rules that apply to every family, from the school’s fee notice.</p>
        </div>
        <ul class="pg-list">
          @for (r of rules; track r; let i = $index) {
            <li appReveal="{{ i * 80 }}" revealFrom="right">{{ r }}</li>
          }
        </ul>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    :host { display: block; }
    .download {
      display: grid;
      gap: 12px;
      justify-items: start;
      padding: clamp(28px, 3.4vw, 44px);
      background: var(--paper);
      border: 1px solid var(--line);
      border-radius: var(--radius-l);
    }
    .download { background: var(--white); }
    .download h2 { font-size: clamp(28px, 2.6vw, 36px); }
    .download > p:not(.eyebrow) { color: var(--ink-soft); }
    .download a { color: var(--navy); font-weight: 700; }
    .table-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: var(--space-3); margin-bottom: var(--space-4); }
    .table-wrap { overflow-x: auto; border: 1px solid var(--line); border-radius: var(--radius-l); }
    .fees { width: 100%; min-width: 640px; border-collapse: collapse; font-variant-numeric: tabular-nums; }
    .fees th, .fees td { padding: 16px 20px; text-align: right; border-bottom: 1px solid var(--line); }
    .fees th:first-child { text-align: left; }
    .fees thead th { background: var(--navy); color: var(--white); font-size: 15px; font-weight: 700; vertical-align: bottom; }
    .fees thead small { display: block; font-weight: 400; color: var(--on-navy-soft); }
    .fees tbody th { font-family: var(--font-serif); font-size: 19px; font-weight: 600; color: var(--navy-deep); }
    .fees tbody td { font-size: 18px; color: var(--ink); }
    .fees tbody td small { display: block; font-size: 13px; color: var(--gold-text); }
    .fees tbody tr:nth-child(even) { background: var(--paper); }
    .fees tbody tr:last-child th, .fees tbody tr:last-child td { border-bottom: 0; }
    .fees tbody tr { transition: background 160ms var(--ease-out); }
    .fees tbody tr:hover { background: var(--gold-soft); }
    .instalment { margin-top: var(--space-3); color: var(--ink-soft); }
    .instalment strong { color: var(--navy-deep); }
    .old { margin-top: var(--space-3); border: 1px solid var(--line); border-radius: var(--radius-l); }
    .old summary { padding: 18px 22px; font-weight: 700; color: var(--navy); cursor: pointer; }
    .old .table-wrap { margin: 0 16px 16px; }
    .old .fees { min-width: 520px; }
    .old-note { margin: 0 22px 18px; color: var(--ink-soft); }
    .modes-note { margin-top: var(--space-3); color: var(--ink-soft); }
    .modes { display: flex; flex-wrap: wrap; gap: 10px; margin: var(--space-4) 0 0; padding: 0; list-style: none; }
    .modes li {
      padding: 12px 20px;
      border: 1px solid var(--line);
      border-radius: 999px;
      background: var(--white);
      font-weight: 700;
      color: var(--navy-deep);
    }
    .office { margin-top: var(--space-5); }
    .office a { color: inherit; text-decoration: none; }
    .office a:hover { text-decoration: underline; }
    .accounts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin: 0; padding: 0; list-style: none; }
    .account {
      position: relative;
      padding: clamp(26px, 3vw, 40px);
      border: 1px solid rgb(201 162 76 / 0.5);
      border-radius: var(--radius-l);
      background: rgb(255 255 255 / 0.05);
    }
    .account .for { font-size: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gold); }
    .account h3 { margin-top: 8px; font-size: clamp(26px, 2.6vw, 34px); }
    .account dl { display: grid; gap: 14px; margin: var(--space-3) 0 0; }
    .account dl div { display: flex; justify-content: space-between; gap: 16px; padding-top: 14px; border-top: 1px solid rgb(255 255 255 / 0.14); }
    .account dt { color: var(--on-navy-soft); }
    .account dd { margin: 0; font-weight: 700; color: var(--white); text-align: right; }
    .mono { font-variant-numeric: tabular-nums; letter-spacing: 0.06em; }
    @media (max-width: 860px) { .accounts { grid-template-columns: 1fr; } }
  `,
})
export class FeesPage {
  protected readonly modes = MODES;
  protected readonly fees = FEES;
  protected readonly oldFees = OLD_FEES;
  protected readonly accounts = ACCOUNTS;
  protected readonly rules = RULES;
  protected readonly contact = CONTACT;
}
