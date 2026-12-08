import { Component } from '@angular/core';
import { RevealDirective } from '../../../shared/reveal.directive';

/* Questions from the client's Figma design; answers from facts published on bkgglobalschool.com. */
const FAQ = [
  { q: 'What is BKG Global School and where is it located?',
    a: 'BKG Global School is a CBSE day-cum-residential school for boys and girls, from Pre-KG to Class X. The 17-acre campus is on Ballari Road, Krishnanagar, Sandur, in Ballari District, Karnataka.' },
  { q: 'Is BKG Global School affiliated with CBSE?',
    a: 'Yes. The school is affiliated with the Central Board of Secondary Education, affiliation number 830975, and follows the CBSE curriculum with international standards of teaching.' },
  { q: 'Does the school have residential (boarding) facilities?',
    a: 'Yes. There are separate residential blocks for boys and girls from Class V to X, looked after by dorm parents, house masters, tutors and wardens, with extended study hours supervised by senior faculty.' },
  { q: 'What safety and security measures are in place?',
    a: 'The campus has 24/7 CCTV, RFID tracking of students and a school ambulance. School buses are GPS-fitted and travel with female chaperones.' },
  { q: 'What is the food policy for residential students?',
    a: 'Meals are vegetarian and planned by dieticians, using produce from our own farms.' },
  { q: 'What is the admission procedure?',
    a: 'Fill in the application form and pay the application fee online. Children applying for Classes I to IX take an entrance test in English, Mathematics, Language and Intelligence, followed by an interview with the parents and a medical examination.' },
];

@Component({
  selector: 'app-faq-section',
  imports: [RevealDirective],
  template: `
    <section class="faq" id="faq" aria-labelledby="faq-title">
      <div class="wrap grid">
        <figure class="photo" appReveal revealFrom="left">
          <img src="images/bkg/campus-boys-hostel.jpg" width="1400" height="1371" loading="lazy"
            alt="The boys’ residential block at BKG Global School, red brick with a white columned portico" />
          <figcaption>
            <span class="big">Still have a question?</span>
            <a href="tel:+918395260477">Call 08395-260477</a>
          </figcaption>
        </figure>

        <div>
          <p class="eyebrow" appReveal>FAQ</p>
          <h2 class="section-title" id="faq-title" appReveal="80">Answers to your questions, every step of the way</h2>
          <div class="list">
            @for (f of faq; track f.q; let i = $index) {
              <details [open]="i === 0" appReveal="{{ 120 + i * 80 }}" revealFrom="right">
                <summary>
                  <span>{{ f.q }}</span>
                  <span class="icon" aria-hidden="true"></span>
                </summary>
                <p>{{ f.a }}</p>
              </details>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .faq { padding: var(--space-6) var(--gutter); background: var(--white); }
    .grid {
      display: grid;
      grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
      gap: clamp(40px, 6vw, 96px);
      align-items: start;
    }
    .photo {
      position: sticky;
      top: 110px;
      overflow: hidden;
      border-radius: var(--radius-l);
      aspect-ratio: 4 / 4.4;
      background: var(--navy-deep);
    }
    .photo img { width: 100%; height: 100%; object-fit: cover; }
    .photo figcaption {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      display: grid;
      gap: 6px;
      padding: 80px 28px 26px;
      background: linear-gradient(to top, rgb(11 24 56 / 0.92), rgb(11 24 56 / 0));
      color: var(--white);
    }
    .photo .big { font-family: var(--font-serif); font-size: 28px; }
    .photo a { justify-self: start; color: var(--gold); font-weight: 700; font-size: 18px; }
    .eyebrow {
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--gold-text);
    }
    .section-title { margin-top: 10px; }
    .list { display: grid; gap: 12px; margin-top: var(--space-4); }
    details {
      border: 1px solid var(--line);
      border-radius: var(--radius-l);
      background: var(--white);
      transition: border-color 250ms var(--ease-out), box-shadow 250ms var(--ease-out);
    }
    details[open] { border-color: var(--gold); box-shadow: 0 16px 32px rgb(11 24 56 / 0.08); }
    summary {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      padding: 20px 24px;
      font-family: var(--font-serif);
      font-size: 20px;
      font-weight: 600;
      color: var(--navy-deep);
      cursor: pointer;
      list-style: none;
    }
    summary::-webkit-details-marker { display: none; }
    .icon {
      position: relative;
      flex: none;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: var(--navy-soft);
      transition: background 250ms var(--ease-out), transform 300ms var(--ease-out);
    }
    .icon::before, .icon::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 12px;
      height: 2px;
      margin: -1px 0 0 -6px;
      background: var(--navy);
    }
    .icon::after { transform: rotate(90deg); transition: transform 300ms var(--ease-out); }
    details[open] .icon { background: var(--gold); transform: rotate(180deg); }
    details[open] .icon::after { transform: rotate(0); }
    details p { padding: 0 24px 22px; color: var(--ink-soft); }
    @media (max-width: 900px) {
      .grid { grid-template-columns: 1fr; }
      .photo { position: relative; top: 0; aspect-ratio: 16 / 10; }
    }
  `,
})
export class FaqSection {
  protected readonly faq = FAQ;
}
