import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { PageHero } from '../../shared/page-hero';
import { RevealDirective } from '../../shared/reveal.directive';

/* The full message from the school's "From the Chairman's Desk" page. */
const LETTER = [
  'I feel nostalgic when I recollect my childhood days. Being a student from a rural background, my learning started with jumping in puddles, playing in mud, building sandcastles, sharing emotions and playing with friends. All this taught me team spirit, loyalty and sincere work.',
  'With changing times, the approach to teaching and learning changed, as did schooling, from Gurukulas to Global Schools.',
  'I have always believed that better education can bring a positive change in society.',
  'Our institution aims at grooming each child academically, socially and spiritually, so that they become confident and well-balanced citizens of the world.',
  'We take great pride in being pioneers in bringing digital learning to rural areas. We keep up with the times and always upgrade our technology, so that we can provide a better technological platform for the excellence of our rural students.',
  'Through our Rural Education Mission initiatives, we hope to leave an indelible mark on society. We instil the values of creative and analytical thinking, reading good books, building confidence, respecting others’ values and beliefs, and developing a spirit of tolerance.',
  'The scholars of BKG are skilfully trained in life skills to face the problems of tomorrow’s competitive world. On behalf of the BKG family, I thank all of you from the bottom of my heart and welcome you into the family of BKG.',
];

@Component({
  selector: 'app-chairman-page',
  imports: [PageHero, CtaBand, RevealDirective, RouterLink],
  template: `
    <app-page-hero title="From the Chairman’s desk" kicker="About BKG" image="campus-front.jpg" focus="50% 35%"
      lede="“Intelligence is not enough. Intelligence with character and action is the goal of true education.”"
      [crumbs]="[{ label: 'About', link: '/about' }, { label: 'Chairman’s message' }]" />

    <section class="pg-section" aria-labelledby="letter-title">
      <div class="wrap grid">
        <figure class="portrait" appReveal revealFrom="left">
          <img src="images/bkg/chairman-portrait.webp" width="1086" height="1448"
            alt="Sri B. Rudra Gouda, Chairman and Managing Trustee of BKG Global School" />
          <figcaption>
            <span class="name">Sri B. Rudra Gouda</span>
            <span class="role">Chairman &amp; Managing Trustee</span>
          </figcaption>
        </figure>

        <article class="letter">
          <h2 class="section-title" id="letter-title" appReveal="80">A message to parents</h2>
          <div class="prose body">
            @for (p of letter.slice(0, 3); track $index) { <p appReveal>{{ p }}</p> }
          </div>
          <blockquote class="pg-quote pull" appReveal revealFrom="zoom">
            “We must remember that intelligence is not enough. Intelligence with character and action is the goal of true
            education.”
          </blockquote>
          <div class="prose body">
            @for (p of letter.slice(3); track $index) { <p appReveal>{{ p }}</p> }
          </div>
          <p class="sign" appReveal>
            <span class="name">Sri B. Rudra Gouda</span>
            <span class="role">Chairman &amp; Managing Trustee, BKG Global School</span>
          </p>
        </article>
      </div>
    </section>

    <section class="pg-section paper tight" aria-labelledby="founder-title">
      <div class="wrap founder" appReveal revealFrom="zoom">
        <img src="images/bkg/founder.jpg" width="350" height="450" loading="lazy" alt="Sri B. Kumara Gouda, founder of the BKG Group" />
        <div>
          <p class="eyebrow">In memory of our founder</p>
          <h2 id="founder-title">Sri B. Kumara Gouda <small>(1924–2009)</small></h2>
          <p>“The best teachers of humanity are the lives of great men.”</p>
          <a class="btn btn-outline" routerLink="/about/leadership">Meet the leadership</a>
        </div>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    :host { display: block; }
    .grid { display: grid; grid-template-columns: minmax(240px, 0.75fr) minmax(0, 1.4fr); gap: clamp(40px, 6vw, 96px); align-items: start; }
    .portrait { position: sticky; top: 120px; margin: 0; }
    .portrait::before { content: ''; position: absolute; inset: 18px -18px 60px 18px; border: 1.5px solid var(--gold); border-radius: var(--radius-l); }
    .portrait img {
      position: relative;
      width: 100%;
      height: auto;
      aspect-ratio: 1 / 1.1;
      object-fit: cover;
      object-position: top;
      border-radius: var(--radius-l);
      background:
        radial-gradient(70% 45% at 50% 22%, rgb(201 162 76 / 0.38) 0%, transparent 70%),
        linear-gradient(180deg, #e9edf6 0%, #c9d2e8 45%, var(--navy) 100%);
    }
    .portrait figcaption { position: relative; display: grid; margin-top: 28px; }
    .name { font-family: var(--font-serif); font-size: 22px; font-weight: 600; color: var(--navy-deep); }
    .role { font-size: 15px; font-weight: 600; color: var(--gold-text); }
    .body { margin-top: var(--space-4); }
    .pull { margin: var(--space-5) 0 var(--space-2); padding: var(--space-3) 0 var(--space-3) var(--space-4); border-left: 3px solid var(--gold); }
    .sign { display: grid; margin-top: var(--space-4); padding-top: var(--space-3); border-top: 1px solid var(--line); }
    .founder { display: grid; grid-template-columns: 120px 1fr; gap: var(--space-4); align-items: center; max-width: 880px; }
    .founder img { width: 100%; height: auto; border-radius: var(--radius); filter: grayscale(1); }
    .founder h2 { margin-top: 6px; font-size: clamp(26px, 2.6vw, 34px); }
    .founder h2 small { font-size: 0.6em; font-weight: 400; color: var(--ink-soft); }
    .founder p:not(.eyebrow) { margin: 8px 0 var(--space-3); font-family: var(--font-serif); font-size: 21px; font-style: italic; color: var(--navy-deep); }
    @media (max-width: 900px) {
      .grid { grid-template-columns: 1fr; }
      .portrait { position: relative; top: 0; max-width: 340px; }
    }
    @media (max-width: 520px) { .founder { grid-template-columns: 1fr; } .founder img { max-width: 140px; } }
  `,
})
export class ChairmanPage {
  protected readonly letter = LETTER;
}
