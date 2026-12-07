import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { Particles } from '../../../shared/particles';
import { RevealDirective } from '../../../shared/reveal.directive';

interface Award {
  src: string;
  title: string;
  by: string;
}

/* Certificates and awards shown in the client's Figma design ("Our Achievements and Awards", 20 certificates). */
const AWARDS: Award[] = [
  { src: 'award-05.jpg', title: 'India No. 5, Campus Architecture & Design', by: 'EducationWorld Grand Jury Rankings 2019–20' },
  { src: 'award-06.jpg', title: 'Karnataka No. 7, Day-cum-Boarding Schools', by: 'EducationWorld India School Rankings 2019–20' },
  { src: 'award-03.jpg', title: 'Karnataka No. 8, Day-cum-Boarding Schools', by: 'EducationWorld India School Rankings 2023–24' },
  { src: 'award-04.jpg', title: 'Oxford Quality Gold school', by: 'Oxford University Press, academic year 2026–27' },
  { src: 'award-01.jpg', title: 'Karnataka No. 7 · Sandur No. 1, Day-cum-Boarding', by: 'EducationWorld India School Rankings 2019–20' },
  { src: 'award-02.jpg', title: 'India No. 5, Campus Architecture & Design', by: 'EducationWorld Grand Jury certificate 2019–20' },
  { src: 'award-07.jpg', title: 'Excellence Award for outstanding student performance', by: 'Eduno International Olympiad 2025–26' },
  { src: 'award-17.jpg', title: 'India’s Best Schools 2026', by: 'Careers360' },
  { src: 'award-18.jpg', title: 'Golden School, Indian Talent Olympiad', by: 'Indian Talent Olympiad exams 2024–25' },
  { src: 'award-15.jpg', title: 'School Excellence Award', by: 'ET TechX School Excellence Awards' },
  { src: 'award-19.jpg', title: 'Best Academic Excellence School', by: 'School Excellence Awards' },
  { src: 'award-14.jpg', title: 'Certificate of Appreciation', by: 'Eduno International Olympiad 2025–26' },
  { src: 'award-09.jpg', title: 'Fit India School certificate', by: 'Ministry of Youth Affairs & Sports, Government of India' },
  { src: 'award-10.jpg', title: 'Certificate of Association, Oxford Advantage', by: 'Oxford University Press' },
  { src: 'award-13.jpg', title: 'Certificate of Association', by: 'Oxford University Press' },
  { src: 'award-11.jpg', title: 'Participation in Oxford Quality', by: 'Oxford University Press, 2026–27' },
  { src: 'award-16.jpg', title: 'Users’ Choice 2026, BKG Global School', by: 'Justdial' },
  { src: 'award-12.jpg', title: 'Trusted Business, BKG Global School', by: 'Justdial' },
  { src: 'award-20.jpg', title: 'Users’ Choice 2026, BKG PU College', by: 'Justdial' },
  { src: 'award-08.jpg', title: 'Trusted Business, BKG PU College', by: 'Justdial' },
];

/* The four headline rankings, set large. */
const HIGHLIGHTS = [
  { rank: '5', scope: 'in India', what: 'Campus architecture & design', by: 'EducationWorld 2019–20' },
  { rank: '7', scope: 'in Karnataka', what: 'Day-cum-boarding schools', by: 'EducationWorld 2019–20' },
  { rank: '8', scope: 'in Karnataka', what: 'Day-cum-boarding schools', by: 'EducationWorld 2023–24' },
  { rank: '1', scope: 'in Sandur', what: 'Day-cum-boarding schools', by: 'EducationWorld 2019–20' },
];

const PREVIEW = 10;

@Component({
  selector: 'app-awards-section',
  imports: [RevealDirective, Particles],
  template: `
    <section class="awards has-particles" id="achievements" aria-labelledby="awards-title">
      <app-particles [density]="1.2" [opacity]="0.5" />
      <div class="wrap">
        <div class="head">
          <div>
            <p class="eyebrow" appReveal>Achievements &amp; awards</p>
            <h2 class="section-title light" id="awards-title" appReveal="80" revealFrom="left">Recognised for excellence, year after year</h2>
          </div>
          <p class="section-lede light" appReveal="160" revealFrom="right">National rankings, olympiad honours and
            quality partnerships: twenty recognitions earned by our students, teachers and campus.</p>
        </div>

        <ol class="highlights" aria-label="Headline rankings">
          @for (h of highlights; track $index; let i = $index) {
            <li appReveal="{{ i * 120 }}" revealFrom="flip">
              <p class="rank"><span class="hash">No.</span>{{ h.rank }}</p>
              <p class="scope">{{ h.scope }}</p>
              <p class="what">{{ h.what }}</p>
              <p class="by">{{ h.by }}</p>
            </li>
          }
        </ol>

        <ul class="wall">
          @for (a of shown(); track a.src; let i = $index) {
            <li appReveal="{{ (i % 5) * 90 }}" revealFrom="zoom">
              <button type="button" (click)="open(a)" [attr.aria-label]="'View certificate: ' + a.title">
                <span class="frame"><img [src]="'images/bkg/awards/' + a.src" [alt]="a.title" loading="lazy" /></span>
                <span class="cap">{{ a.title }}</span>
              </button>
            </li>
          }
        </ul>

        <div class="more">
          <button type="button" class="btn btn-gold" (click)="expanded.set(!expanded())" [attr.aria-expanded]="expanded()">
            {{ expanded() ? 'Show fewer certificates' : 'View all ' + awards.length + ' certificates' }}
          </button>
        </div>
      </div>

      <dialog #viewer class="viewer" (click)="onBackdrop($event)" aria-labelledby="viewer-title">
        @if (current(); as c) {
          <figure>
            <img [src]="'images/bkg/awards/' + c.src" [alt]="c.title" />
            <figcaption>
              <strong id="viewer-title">{{ c.title }}</strong>
              <span>{{ c.by }}</span>
            </figcaption>
          </figure>
          <button type="button" class="close" (click)="close()">
            <span class="visually-hidden">Close</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>
          </button>
        }
      </dialog>
    </section>
  `,
  styles: `
    :host { display: block; }
    .awards {
      padding: var(--space-6) var(--gutter);
      background: radial-gradient(120% 80% at 85% 0%, #1d3a7e 0%, var(--navy-deep) 60%);
      color: var(--white);
    }
    .head {
      display: grid;
      grid-template-columns: 1.1fr 1fr;
      gap: var(--space-4);
      align-items: end;
    }
    .eyebrow {
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--gold);
    }
    .head .section-title { margin-top: 10px; }
    .head .section-lede { margin-top: 0; }

    .highlights {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 20px;
      margin: var(--space-5) 0 0;
      padding: 0;
      list-style: none;
    }
    .highlights li {
      position: relative;
      padding: 26px 24px 22px;
      border: 1px solid rgb(201 162 76 / 0.45);
      border-radius: var(--radius-l);
      background: linear-gradient(160deg, rgb(255 255 255 / 0.07), rgb(255 255 255 / 0.01));
      transition: transform 300ms var(--ease-out), border-color 300ms var(--ease-out);
    }
    .highlights li:hover { transform: translateY(-4px); border-color: var(--gold); }
    .rank {
      font-family: var(--font-serif);
      font-size: clamp(56px, 6vw, 84px);
      font-weight: 700;
      line-height: 0.9;
      color: var(--gold);
    }
    .hash { margin-right: 6px; font-size: 0.32em; font-weight: 400; font-style: italic; vertical-align: 0.9em; }
    .scope { margin-top: 6px; font-family: var(--font-serif); font-size: 22px; font-style: italic; color: var(--white); }
    .what { margin-top: 10px; font-size: 16px; color: var(--on-navy-soft); }
    .by { margin-top: 2px; font-size: 14px; color: #93a3c9; }

    .wall {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 22px;
      margin: var(--space-5) 0 0;
      padding: 0;
      list-style: none;
    }
    .wall button {
      display: grid;
      gap: 12px;
      width: 100%;
      padding: 0;
      border: 0;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
      cursor: zoom-in;
    }
    .frame {
      display: grid;
      place-items: center;
      aspect-ratio: 1;
      padding: 14px;
      border-radius: var(--radius-l);
      background: #f7f3ea;
      box-shadow: 0 18px 36px rgb(0 0 0 / 0.3);
      overflow: hidden;
      transition: transform 400ms var(--ease-out), box-shadow 400ms var(--ease-out);
    }
    .frame img { max-width: 100%; max-height: 100%; object-fit: contain; transition: transform 600ms var(--ease-out); }
    .wall button:hover .frame, .wall button:focus-visible .frame {
      transform: translateY(-6px) rotate(-1deg);
      box-shadow: 0 26px 48px rgb(0 0 0 / 0.4), 0 0 0 2px var(--gold);
    }
    .wall button:hover img { transform: scale(1.05); }
    .cap { font-size: 15px; line-height: 1.35; color: var(--on-navy-soft); }
    .more { margin-top: var(--space-5); text-align: center; }

    .viewer {
      width: min(92vw, 760px);
      max-height: 92vh;
      padding: 0;
      border: 0;
      border-radius: var(--radius-l);
      background: var(--white);
      color: var(--ink);
      box-shadow: 0 40px 80px rgb(0 0 0 / 0.45);
    }
    .viewer::backdrop { background: rgb(11 24 56 / 0.82); backdrop-filter: blur(4px); }
    .viewer[open] { animation: pop 320ms var(--ease-out); }
    @keyframes pop { from { opacity: 0; transform: scale(0.94); } }
    .viewer figure { display: grid; }
    .viewer img { width: 100%; max-height: 72vh; object-fit: contain; background: #f7f3ea; padding: 20px; }
    .viewer figcaption { display: grid; gap: 2px; padding: 18px 24px 22px; border-top: 3px solid var(--gold); }
    .viewer strong { font-family: var(--font-serif); font-size: 22px; color: var(--navy-deep); }
    .viewer span { font-size: 15px; color: var(--ink-soft); }
    .close {
      position: absolute;
      top: 12px;
      right: 12px;
      display: grid;
      place-items: center;
      width: 42px;
      height: 42px;
      border: 0;
      border-radius: 50%;
      background: var(--navy);
      color: var(--white);
      cursor: pointer;
    }
    .close:hover { background: var(--gold); color: var(--navy-deep); }

    @media (max-width: 1080px) {
      .wall { grid-template-columns: repeat(4, minmax(0, 1fr)); }
      .highlights { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 760px) {
      .head { grid-template-columns: 1fr; }
      .wall { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    }
  `,
})
export class AwardsSection {
  protected readonly awards = AWARDS;
  protected readonly highlights = HIGHLIGHTS;
  protected readonly expanded = signal(false);
  protected readonly current = signal<Award | null>(null);
  private readonly viewer = viewChild.required<ElementRef<HTMLDialogElement>>('viewer');

  protected shown(): Award[] {
    return this.expanded() ? AWARDS : AWARDS.slice(0, PREVIEW);
  }

  protected open(a: Award): void {
    this.current.set(a);
    this.viewer().nativeElement.showModal();
  }

  protected close(): void {
    this.viewer().nativeElement.close();
  }

  protected onBackdrop(e: MouseEvent): void {
    if (e.target === this.viewer().nativeElement) this.close();
  }
}
