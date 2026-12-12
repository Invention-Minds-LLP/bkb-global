import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../../../../../src/app/shared/cta-band';
import { PageHero } from '../../../../../../src/app/shared/page-hero';
import { RevealDirective } from '../../../../../../src/app/shared/reveal.directive';

/* The full message from the "Chairman's message" page of bkgpucollege.com. */
const LETTER = [
  'I feel nostalgic when I recollect my childhood days. Being a student from a rural background, my learning started with jumping in puddles, playing in mud, building sandcastles, sharing emotions and playing with friends. All this taught me team spirit, loyalty and sincere work.',
  'With changing times, the approach to teaching and learning changed, as did schooling, from Gurukulas to Global Schools.',
  'I have always believed that better education can bring a positive change in society.',
  'Our institution aims at grooming each student academically, socially and spiritually, so that they become confident and well-balanced citizens of the world.',
  'We take great pride in being pioneers in bringing digital learning to rural areas. We keep up with the times and always upgrade our technology, so that we can provide a better technological platform for the excellence of our rural students.',
  'Through our Rural Education Mission initiatives, we hope to leave an indelible mark on society. We instil the values of creative and analytical thinking, reading good books, building confidence, respecting others’ values and beliefs, and developing a spirit of tolerance.',
  'The scholars of BKG are skilfully trained in life skills to face the problems of tomorrow’s competitive world. On behalf of the BKG family, I thank all of you from the bottom of my heart and welcome you into the family of BKG.',
];

@Component({
  selector: 'app-pu-chairman-page',
  imports: [PageHero, CtaBand, RevealDirective, RouterLink],
  template: `
    <app-page-hero title="From the Chairman’s desk" kicker="About" image="images/pu/campus-building.jpg" focus="50% 40%"
      lede="“Intelligence is not enough. Intelligence with character and action is the goal of true education.”"
      [crumbs]="[{ label: 'About', link: '/about' }, { label: 'Chairman’s message' }]" />

    <section class="pg-section" aria-labelledby="letter-title">
      <div class="wrap grid">
        <figure class="portrait" appReveal revealFrom="left">
          <img src="images/bkg/chairman-portrait.webp" width="1086" height="1448"
            alt="Sri B. Rudra Gouda, Chairman and Managing Trustee of the BKG Group of Institutions" />
          <figcaption>
            <span class="name">Sri B. Rudra Gouda</span>
            <span class="role">Chairman &amp; Managing Trustee</span>
          </figcaption>
        </figure>
        <article>
          <h2 class="section-title" id="letter-title" appReveal="80">A message to students and parents</h2>
          <div class="prose body">
            @for (p of letter.slice(0, 3); track $index) { <p appReveal>{{ p }}</p> }
          </div>
          <blockquote class="pg-quote pull" appReveal revealFrom="zoom">
            “We must remember that intelligence is not enough. Intelligence with character and action is the goal of true education.”
          </blockquote>
          <div class="prose body">
            @for (p of letter.slice(3); track $index) { <p appReveal>{{ p }}</p> }
          </div>
          <p class="sign" appReveal>
            <span class="name">Sri B. Rudra Gouda</span>
            <span class="role">Chairman &amp; Managing Trustee, BKG Group of Institutions</span>
          </p>
          <a class="btn btn-outline" routerLink="/about" appReveal>About the college</a>
        </article>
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
      position: relative; width: 100%; height: auto; aspect-ratio: 1 / 1.1; object-fit: cover; object-position: top; border-radius: var(--radius-l);
      background: radial-gradient(70% 45% at 50% 22%, rgb(201 162 76 / 0.38) 0%, transparent 70%), linear-gradient(180deg, #e9edf6 0%, #c9d2e8 45%, var(--navy) 100%);
    }
    .portrait figcaption { position: relative; display: grid; margin-top: 28px; }
    .name { font-family: var(--font-serif); font-size: 22px; font-weight: 600; color: var(--navy-deep); }
    .role { font-size: 15px; font-weight: 600; color: var(--gold-text); }
    .body { margin-top: var(--space-4); }
    .pull { margin: var(--space-5) 0 var(--space-2); padding: var(--space-3) 0 var(--space-3) var(--space-4); border-left: 3px solid var(--gold); }
    .sign { display: grid; margin: var(--space-4) 0; padding-top: var(--space-3); border-top: 1px solid var(--line); }
    @media (max-width: 900px) {
      .grid { grid-template-columns: 1fr; }
      .portrait { position: relative; top: 0; max-width: 340px; }
    }
  `,
})
export class PuChairmanPage {
  protected readonly letter = LETTER;
}
