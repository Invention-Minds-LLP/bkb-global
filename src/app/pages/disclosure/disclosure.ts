import { Component } from '@angular/core';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { RevealDirective } from '../../shared/reveal.directive';
import { CONTACT } from '../../shared/school-data';

/* The 14 documents on the school's Mandatory Public Disclosure page, re-hosted under /docs/disclosure/. */
const DOCS = [
  ['Copies of affiliation / upgradation letter and recent extension of affiliation, if any', '01-affiliation-letter.pdf'],
  ['Copies of society / trust / company registration and renewal certificate, as applicable', '02-trust-registration.pdf'],
  ['Copy of no objection certificate (NOC) issued, if applicable, by the State Government / UT', '03-noc.pdf'],
  ['Copies of recognition certificate under the RTE Act, 2009, and its renewal if applicable', '04-rte-recognition.pdf'],
  ['Copy of valid building safety certificate as per the National Building Code', '05-building-safety.pdf'],
  ['Copy of valid fire safety certificate issued by the competent authority', '06-fire-safety.pdf'],
  ['Copies of valid water, health and sanitation certificates', '07-water-health-sanitation.pdf'],
  ['Fee structure of the school', '08-fee-structure.pdf'],
  ['Annual academic calendar', '09-academic-calendar.pdf'],
  ['List of School Management Committee (SMC)', '10-smc-list.pdf'],
  ['List of Parent Teacher Association (PTA) members', '11-pta-list.pdf'],
  ['Last three years’ results of the board examination, as applicable', '12-results.pdf'],
  ['Appendix IX', '13-appendix-ix.pdf'],
  ['Self-certificate', '14-self-certificate.pdf'],
].map(([title, file]) => ({ title, file }));

@Component({
  selector: 'app-disclosure-page',
  imports: [PageHero, RevealDirective, Icon],
  template: `
    <app-page-hero title="Mandatory public disclosure" kicker="CBSE Affiliation No. 830975" image="campus-front.jpg" focus="50% 40%"
      lede="Information and documents published as required by the Central Board of Secondary Education."
      [crumbs]="[{ label: 'Mandatory public disclosure' }]" />

    <section class="pg-section" aria-labelledby="general-title">
      <div class="wrap">
        <div class="pg-head">
          <p class="eyebrow" appReveal>Section A</p>
          <h2 class="section-title" id="general-title" appReveal="80">General information</h2>
        </div>
        <dl class="general" appReveal="120">
          <div><dt>Name of the school</dt><dd>BKG Global School</dd></div>
          <div><dt>Affiliation number</dt><dd>830975</dd></div>
          <div><dt>Address</dt><dd>{{ contact.address.join(', ') }}</dd></div>
          <div><dt>Email</dt><dd><a [href]="contact.email.href">{{ contact.email.label }}</a></dd></div>
          <div><dt>Phone</dt><dd><a [href]="contact.phone1.href">{{ contact.phone1.label }}</a>, <a [href]="contact.phone2.href">{{ contact.phone2.label }}</a></dd></div>
        </dl>
      </div>
    </section>

    <section class="pg-section paper" aria-labelledby="docs-title">
      <div class="wrap">
        <div class="pg-head">
          <p class="eyebrow" appReveal>Section B</p>
          <h2 class="section-title" id="docs-title" appReveal="80">Documents and information</h2>
          <p class="section-lede" appReveal="140">Each document opens as a PDF in a new tab.</p>
        </div>
        <ol class="docs">
          @for (d of docs; track d.file; let i = $index) {
            <li appReveal="{{ (i % 7) * 60 }}">
              <span class="n">{{ i + 1 }}</span>
              <span class="t">{{ d.title }}</span>
              <a class="view" [href]="'docs/disclosure/' + d.file" target="_blank" rel="noopener"
                [attr.aria-label]="'View PDF: ' + d.title">
                <app-icon name="file" [size]="20" /> View
              </a>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .general { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 0 var(--space-4); margin: 0; }
    .general div { padding: 18px 0; border-top: 1px solid var(--line); }
    .general dt { font-size: 14px; letter-spacing: 0.03em; color: var(--ink-soft); }
    .general dd { margin: 4px 0 0; font-family: var(--font-serif); font-size: 21px; font-weight: 600; color: var(--navy-deep); }
    .general a { color: inherit; }
    .docs { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }
    .docs li {
      display: grid;
      grid-template-columns: 48px 1fr auto;
      gap: var(--space-2);
      align-items: center;
      padding: 16px 20px;
      background: var(--white);
      border: 1px solid var(--line);
      border-radius: var(--radius-l);
      transition: border-color 200ms var(--ease-out), box-shadow 200ms var(--ease-out);
    }
    .docs li:hover { border-color: var(--gold); box-shadow: 0 12px 28px rgb(11 24 56 / 0.07); }
    .n { font-family: var(--font-serif); font-size: 24px; font-style: italic; color: var(--gold-deep); text-align: center; }
    .t { color: var(--ink); }
    .view {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-height: 42px;
      padding: 0 16px;
      border: 1px solid var(--navy);
      border-radius: var(--radius);
      font-weight: 700;
      color: var(--navy);
      text-decoration: none;
      transition: background 160ms var(--ease-out), color 160ms var(--ease-out);
    }
    .view:hover { background: var(--navy); color: var(--white); }
    @media (max-width: 560px) {
      .docs li { grid-template-columns: 36px 1fr; }
      .view { grid-column: 2; justify-self: start; }
    }
  `,
})
export class DisclosurePage {
  protected readonly docs = DOCS;
  protected readonly contact = CONTACT;
}
