import { Component } from '@angular/core';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { RevealDirective } from '../../shared/reveal.directive';
import { CONTACT } from '../../shared/school-data';

/*
 * Laid out as CBSE Appendix IX. Every figure comes from the school's signed Appendix IX
 * (document 13); the PDFs are the 14 files from the old disclosure page, re-hosted under /docs/disclosure/.
 */
const doc = (title: string, file: string) => ({ title, file });

const SECTION_B = [
  doc('Copies of affiliation / upgradation letter and recent extension of affiliation, if any', '01-affiliation-letter.pdf'),
  doc('Copies of society / trust / company registration and renewal certificate, as applicable', '02-trust-registration.pdf'),
  doc('Copy of no objection certificate (NOC) issued, if applicable, by the State Government / UT', '03-noc.pdf'),
  doc('Copies of recognition certificate under the RTE Act, 2009, and its renewal if applicable', '04-rte-recognition.pdf'),
  doc('Copy of valid building safety certificate as per the National Building Code', '05-building-safety.pdf'),
  doc('Copy of valid fire safety certificate issued by the competent authority', '06-fire-safety.pdf'),
  doc('Copy of the self-certification submitted by the school for affiliation / upgradation / extension of affiliation', '14-self-certificate.pdf'),
  doc('Copies of valid water, health and sanitation certificates', '07-water-health-sanitation.pdf'),
];

const SECTION_C = [
  doc('Fee structure of the school', '08-fee-structure.pdf'),
  doc('Annual academic calendar', '09-academic-calendar.pdf'),
  doc('List of School Management Committee (SMC)', '10-smc-list.pdf'),
  doc('List of Parent Teacher Association (PTA) members', '11-pta-list.pdf'),
  doc('Last three years’ results of the board examination, as applicable', '12-results.pdf'),
];

const GENERAL = [
  ['Name of the school', 'BKG Global School'],
  ['Affiliation number', '830975'],
  ['School code', '45897'],
  ['Principal', 'K V Mohan Rao'],
  ['Principal’s qualification', 'M.Sc, B.Ed'],
];

const RESULTS = [
  { year: 2023, registered: 39, passed: 39 },
  { year: 2024, registered: 66, passed: 66 },
  { year: 2025, registered: 93, passed: 93 },
];

const STAFF = [
  ['Principal', 'K V Mohan Rao'],
  ['Total number of teachers', '72'],
  ['PGT', '21'],
  ['TGT', '40'],
  ['PRT', '11'],
  ['Teacher–section ratio', '1.5'],
  ['Special educator', 'Manjula, B.Ed (Special Education)'],
  ['Counsellor and wellness teacher', 'Ardhendu Ghatak, MA Psychology'],
];

const INFRA = [
  ['Total campus area', '60,381 sq m'],
  ['Number and size of classrooms', '50 rooms, 46 sq m each'],
  ['Number and size of laboratories, including computer labs', '6 labs, 93 sq m each'],
  ['Internet facility', 'Yes'],
  ['Number of girls’ toilets', '48'],
  ['Number of boys’ toilets', '48'],
];

const INSPECTION_VIDEO = 'https://www.youtube.com/watch?v=0mR55Kc496Q';
@Component({
  selector: 'app-disclosure-page',
  imports: [PageHero, RevealDirective, Icon],
  template: `
    <app-page-hero title="Mandatory public disclosure" kicker="CBSE Affiliation No. 830975" image="entrance-gate.jpg" focus="50% 50%"
      lede="Information and documents published as required by the Central Board of Secondary Education, in the Appendix IX format."
      [crumbs]="[{ label: 'Mandatory public disclosure' }]" />

    <nav class="jump wrap" aria-label="Sections">
      <a href="#mpd-a">A · General information</a><a href="#mpd-b">B · Documents</a><a href="#mpd-c">C · Results &amp; academics</a>
      <a href="#mpd-d">D · Staff</a><a href="#mpd-e">E · Infrastructure</a>
    </nav>

    <section class="pg-section tight" id="mpd-a" aria-labelledby="general-title">
      <div class="wrap">
        <div class="pg-head">
          <p class="eyebrow" appReveal>Section A</p>
          <h2 class="section-title" id="general-title" appReveal="80">General information</h2>
        </div>
        <dl class="facts" appReveal="120">
          @for (g of general; track g[0]) { <div><dt>{{ g[0] }}</dt><dd>{{ g[1] }}</dd></div> }
          <div class="wide"><dt>Complete address with PIN code</dt><dd>{{ contact.address.join(', ') }}</dd></div>
          <div><dt>School email</dt><dd><a [href]="contact.email.href">{{ contact.email.label }}</a></dd></div>
          <div><dt>Contact details</dt><dd><a [href]="contact.phone1.href">{{ contact.phone1.label }}</a>, <a [href]="contact.phone2.href">{{ contact.phone2.label }}</a></dd></div>
        </dl>
      </div>
    </section>

    <section class="pg-section paper tight" id="mpd-b" aria-labelledby="docs-title">
      <div class="wrap">
        <div class="pg-head">
          <p class="eyebrow" appReveal>Section B</p>
          <h2 class="section-title" id="docs-title" appReveal="80">Documents and information</h2>
          <p class="section-lede" appReveal="140">Self-attested copies, signed by the Managing Trustee and the Principal. Each opens as a PDF in a new tab.</p>
        </div>
        <ol class="docs">
          @for (d of sectionB; track d.file; let i = $index) {
            <li appReveal="{{ (i % 8) * 50 }}">
              <span class="n">{{ i + 1 }}</span><span class="t">{{ d.title }}</span>
              <a class="view" [href]="'docs/disclosure/' + d.file" target="_blank" rel="noopener" [attr.aria-label]="'View PDF: ' + d.title">
                <app-icon name="file" [size]="20" /> View</a>
            </li>
          }
        </ol>
      </div>
    </section>

    <section class="pg-section tight" id="mpd-c" aria-labelledby="acad-title">
      <div class="wrap">
        <div class="pg-head">
          <p class="eyebrow" appReveal>Section C</p>
          <h2 class="section-title" id="acad-title" appReveal="80">Result and academics</h2>
        </div>
        <ol class="docs">
          @for (d of sectionC; track d.file; let i = $index) {
            <li appReveal="{{ i * 50 }}">
              <span class="n">{{ i + 1 }}</span><span class="t">{{ d.title }}</span>
              <a class="view" [href]="'docs/disclosure/' + d.file" target="_blank" rel="noopener" [attr.aria-label]="'View PDF: ' + d.title">
                <app-icon name="file" [size]="20" /> View</a>
            </li>
          }
        </ol>
        <h3 class="sub" appReveal>Result: Class X</h3>
        <div class="table" appReveal="80">
          <table>
            <thead><tr><th>Year</th><th>Students registered</th><th>Students passed</th><th>Pass percentage</th></tr></thead>
            <tbody>
              @for (r of results; track r.year) { <tr><td>{{ r.year }}</td><td>{{ r.registered }}</td><td>{{ r.passed }}</td><td>100%</td></tr> }
            </tbody>
          </table>
        </div>
        <p class="small">Result: Class XII is not applicable; the school offers classes up to X.</p>
      </div>
    </section>

    <section class="pg-section paper tight" id="mpd-d" aria-labelledby="staff-title">
      <div class="wrap">
        <div class="pg-head">
          <p class="eyebrow" appReveal>Section D</p>
          <h2 class="section-title" id="staff-title" appReveal="80">Staff (teaching)</h2>
        </div>
        <dl class="facts" appReveal="120">
          @for (s of staff; track s[0]) { <div><dt>{{ s[0] }}</dt><dd>{{ s[1] }}</dd></div> }
        </dl>
        <p class="small">The full list of teachers, with designation and qualification, is in the
          <a href="docs/disclosure/13-appendix-ix.pdf" target="_blank" rel="noopener">signed Appendix IX (PDF)</a>.</p>
      </div>
    </section>

    <section class="pg-section tight" id="mpd-e" aria-labelledby="infra-title">
      <div class="wrap">
        <div class="pg-head">
          <p class="eyebrow" appReveal>Section E</p>
          <h2 class="section-title" id="infra-title" appReveal="80">School infrastructure</h2>
        </div>
        <dl class="facts" appReveal="120">
          @for (s of infra; track s[0]) { <div><dt>{{ s[0] }}</dt><dd>{{ s[1] }}</dd></div> }
          <div class="wide"><dt>YouTube video of the inspection of the school’s infrastructure</dt>
            <dd><a [href]="video" target="_blank" rel="noopener">Watch on YouTube</a></dd></div>
        </dl>
        <p class="small download"><app-icon name="download" [size]="18" />
          <a href="docs/disclosure/13-appendix-ix.pdf" target="_blank" rel="noopener">Download the complete signed Appendix IX (PDF)</a></p>
      </div>
    </section>
  `,  styles: `
    :host { display: block; }
    .jump { display: flex; flex-wrap: wrap; gap: 8px; padding-top: var(--space-4); }
    .jump a { padding: 8px 16px; border: 1px solid var(--line); border-radius: 999px; font-size: 15px; font-weight: 600; color: var(--navy); text-decoration: none; }
    .jump a:hover { border-color: var(--gold); background: var(--gold-soft); }
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 0 var(--space-4); margin: 0; }
    .facts div { padding: 18px 0; border-top: 1px solid var(--line); }
    .facts .wide { grid-column: 1 / -1; }
    .facts dt { font-size: 14px; letter-spacing: 0.03em; color: var(--ink-soft); }
    .facts dd { margin: 4px 0 0; font-family: var(--font-serif); font-size: 21px; font-weight: 600; color: var(--navy-deep); }
    .facts a { color: inherit; }
    .sub { margin-top: var(--space-5); font-size: 24px; }
    .table { overflow-x: auto; margin-top: var(--space-3); }
    table { width: 100%; border-collapse: collapse; background: var(--white); }
    th, td { padding: 14px 18px; border: 1px solid var(--line); text-align: left; }
    th { background: var(--navy); color: var(--white); font-weight: 600; }
    td { font-size: 18px; }
    .small { margin-top: var(--space-3); font-size: 15px; color: var(--ink-soft); }
    .small a { color: var(--navy); font-weight: 700; }
    .download { display: flex; align-items: center; gap: 8px; }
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
  protected readonly general = GENERAL;
  protected readonly sectionB = SECTION_B;
  protected readonly sectionC = SECTION_C;
  protected readonly results = RESULTS;
  protected readonly staff = STAFF;
  protected readonly infra = INFRA;
  protected readonly video = INSPECTION_VIDEO;
  protected readonly contact = CONTACT;
}
