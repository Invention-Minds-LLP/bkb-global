import { Component } from '@angular/core';
import { RevealDirective } from '../../../shared/reveal.directive';
import { siteUrl } from '../../../shared/site';

/* "Explore BKG PU College: A New Dimension of Learning" from the client's Figma design. */
const STREAMS = ['Science and Commerce', 'KCET, NEET, JEE & COMEDK', 'CA Foundation & Company Secretary', 'BITSAT, NATA & IAT'];

@Component({
  selector: 'app-pu-college-section',
  imports: [RevealDirective],
  template: `
    <section class="pu" aria-labelledby="pu-title">
      <div class="wrap card">
        <figure class="media" appReveal revealFrom="left">
          <img src="images/bkg/school-champions.jpg" width="1600" height="901" loading="lazy"
            alt="BKG Global School students in navy blazers holding their trophies on the school steps" />
          <span class="badge">After Class X</span>
        </figure>
        <div class="copy" appReveal="150" revealFrom="right">
          <p class="eyebrow">Our sister campus</p>
          <h2 id="pu-title">Explore BKG PU College: <em>a new dimension of learning</em></h2>
          <p class="lede">After Class X, BKG students can go on to first and second PUC at BKG PU College in Sandur, with expert faculty,
            regular tests and personal mentoring for PU board and entrance exams.</p>
          <ul>
            @for (s of streams; track s) { <li>{{ s }}</li> }
          </ul>
          <a class="btn btn-gold" [href]="puUrl" target="_blank" rel="noopener">
            Visit BKG PU College
            <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .pu { padding: var(--space-6) var(--gutter); background: var(--paper); }
    .card {
      display: grid;
      grid-template-columns: 1.1fr 1fr;
      overflow: hidden;
      border-radius: 20px;
      background: var(--navy-deep);
      box-shadow: 0 40px 80px rgb(11 24 56 / 0.2);
    }
    .media { position: relative; min-height: 360px; }
    .media img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .badge {
      position: absolute;
      top: 24px;
      left: 24px;
      padding: 8px 16px;
      border-radius: 999px;
      background: var(--gold);
      color: var(--navy-deep);
      font-weight: 700;
      font-size: 15px;
    }
    .copy { padding: clamp(32px, 4vw, 60px); color: var(--on-navy-soft); }
    .eyebrow { font-size: 14px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold); }
    h2 { margin-top: 12px; font-size: clamp(30px, 3.2vw, 44px); color: var(--white); }
    h2 em { display: block; font-weight: 400; color: var(--gold); }
    .lede { margin-top: var(--space-3); font-size: 18px; }
    ul {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px 20px;
      margin: var(--space-3) 0 var(--space-4);
      padding: 0;
      list-style: none;
    }
    li { padding-left: 18px; position: relative; color: var(--white); }
    li::before { content: ''; position: absolute; left: 0; top: 0.6em; width: 8px; height: 8px; border-radius: 50%; background: var(--gold); }
    @media (max-width: 900px) {
      .card { grid-template-columns: 1fr; }
      .media { min-height: 260px; }
    }
    @media (max-width: 480px) { ul { grid-template-columns: 1fr; } }
  `,
})
export class PuCollegeSection {
  protected readonly streams = STREAMS;
  protected readonly puUrl = siteUrl('pu');
}
