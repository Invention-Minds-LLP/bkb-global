import { Component } from '@angular/core';
import { RevealDirective } from '../../../shared/reveal.directive';

/* "Residential & Day School, Learning for Life" from the client's Figma design. */
@Component({
  selector: 'app-welcome-section',
  imports: [RevealDirective],
  template: `
    <section class="welcome" id="welcome" aria-labelledby="welcome-title">
      <div class="wrap grid">
        <figure class="media" appReveal revealFrom="left">
          <img src="images/bkg/campus-girls-hostel.jpg" width="1600" height="1200" loading="lazy"
            alt="The girls’ residential block at BKG Global School, white and red brick among flowering trees" />
          <figcaption class="seal">
            <span class="k">CBSE</span>
            <span class="v">Affiliation No. 830975</span>
          </figcaption>
        </figure>

        <div class="copy">
          <p class="eyebrow" appReveal>Welcome to BKG Global School</p>
          <h2 class="section-title" id="welcome-title" appReveal="80">Residential &amp; day school, <em>learning for life</em></h2>
          <p class="section-lede" appReveal="160">BKG Global School, Sandur, is a day-cum-residential school for boys and
            girls. It aims at providing a stimulating learning environment with truly international standards within the
            formal CBSE curriculum.</p>
          <p class="body" appReveal="220">We nurture our students to become global citizens with tolerance, respect and
            appreciation for different cultures and religions, and to become self-motivated, independent, confident,
            decision-making leaders of tomorrow.</p>

          <ul class="pillars">
            <li appReveal="280" revealFrom="zoom">
              <svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28"><path d="M3 5.5C5.5 4 8.5 4 12 6c3.5-2 6.5-2 9-.5V19c-2.5-1.5-5.5-1.5-9 .5-3.5-2-6.5-2-9-.5zM12 6v13.5" /></svg>
              <h3>CBSE standards</h3>
              <p>Truly international standards of learning within the CBSE framework.</p>
            </li>
            <li appReveal="380" revealFrom="zoom">
              <svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28"><path d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19zM2.5 12h19M12 2.5c2.6 2.6 3.8 5.8 3.8 9.5s-1.2 6.9-3.8 9.5M12 2.5C9.4 5.1 8.2 8.3 8.2 12s1.2 6.9 3.8 9.5" /></svg>
              <h3>Global citizens</h3>
              <p>Nurturing future decision-making leaders, at home in any culture.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .welcome { padding: var(--space-6) var(--gutter); background: var(--white); }
    .grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
      gap: clamp(40px, 6vw, 96px);
      align-items: center;
    }
    .media { position: relative; }
    .media::before {
      content: '';
      position: absolute;
      inset: -18px 18px 18px -18px;
      border: 1.5px solid var(--gold);
      border-radius: var(--radius-l);
    }
    .media img {
      position: relative;
      width: 100%;
      height: auto;
      aspect-ratio: 4 / 3.4;
      object-fit: cover;
      border-radius: var(--radius-l);
      box-shadow: 0 30px 60px rgb(11 24 56 / 0.18);
    }
    .seal {
      position: absolute;
      right: -22px;
      bottom: 32px;
      display: grid;
      padding: 16px 22px;
      border-radius: var(--radius-l);
      background: var(--navy);
      color: var(--white);
      box-shadow: 0 20px 40px rgb(11 24 56 / 0.3);
      animation: float 6s ease-in-out infinite;
    }
    .seal .k { font-family: var(--font-serif); font-size: 26px; font-weight: 700; color: var(--gold); line-height: 1; }
    .seal .v { margin-top: 4px; font-size: 14px; color: var(--on-navy-soft); }
    @keyframes float { 50% { transform: translateY(-8px); } }
    .eyebrow {
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--gold-text);
    }
    .section-title { margin-top: 10px; }
    .section-title em { font-style: italic; font-weight: 400; color: var(--gold-deep); }
    .body { margin-top: var(--space-2); max-width: 62ch; color: var(--ink-soft); }
    .pillars {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin: var(--space-4) 0 0;
      padding: 0;
      list-style: none;
    }
    .pillars li {
      padding: 22px;
      border: 1px solid var(--line);
      border-radius: var(--radius-l);
      transition: border-color 300ms var(--ease-out), transform 300ms var(--ease-out), box-shadow 300ms var(--ease-out);
    }
    .pillars li:hover { border-color: var(--gold); transform: translateY(-4px); box-shadow: 0 18px 36px rgb(11 24 56 / 0.08); }
    .pillars svg { fill: none; stroke: var(--gold-deep); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
    .pillars h3 { margin-top: 10px; font-size: 21px; }
    .pillars p { margin-top: 4px; font-size: 15px; color: var(--ink-soft); }
    @media (max-width: 900px) {
      .grid { grid-template-columns: 1fr; }
      .seal { right: 12px; }
    }
    @media (max-width: 480px) { .pillars { grid-template-columns: 1fr; } }
    @media (prefers-reduced-motion: reduce) { .seal { animation: none; } }
  `,
})
export class WelcomeSection {}
