import { Component } from '@angular/core';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { Particles } from '../../shared/particles';
import { RevealDirective } from '../../shared/reveal.directive';

/* All content from the school's KKare page. */
const SIDES = [
  { key: 'a', title: 'Academic integration', text: 'The board syllabus is taught together with a competitive-exam approach.', icon: 'cap' },
  { key: 't', title: 'Technology integration', text: 'Smart classrooms with tablets and systems, online tests and video lectures.', icon: 'monitor' },
  { key: 'g', title: 'BKG Grand Parenting Programme', text: 'Grand Mother Parenting and Grand Father Parenting, for the whole child.', icon: 'users' },
];

@Component({
  selector: 'app-kkare-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, Icon],
  template: `
    <app-page-hero title="KKare" kicker="Academics" image="classroom-group-work.jpg" focus="50% 50%"
      lede="Triangular integration: academics, technology and the care of a grandparent, working together for every child."
      [crumbs]="[{ label: 'Academics', link: '/academics' }, { label: 'KKare' }]" />

    <section class="pg-section" aria-labelledby="tri-title">
      <div class="wrap pg-split">
        <div class="diagram" appReveal revealFrom="zoom" aria-hidden="true">
          <svg viewBox="0 0 400 360" class="tri">
            <path class="edge" d="M200 40 L360 320 L40 320 Z" />
            <circle class="node" cx="200" cy="40" r="34" />
            <circle class="node" cx="360" cy="320" r="34" />
            <circle class="node" cx="40" cy="320" r="34" />
            <text x="200" y="47">A</text>
            <text x="360" y="327">T</text>
            <text x="40" y="327">G</text>
            <text class="centre" x="200" y="230">KKare</text>
          </svg>
        </div>
        <div>
          <p class="eyebrow" appReveal revealFrom="right">Triangular integration</p>
          <h2 class="section-title" id="tri-title" appReveal="80" revealFrom="right">Three sides, one child</h2>
          <ol class="sides">
            @for (s of sides; track s.key; let i = $index) {
              <li appReveal="{{ 140 + i * 120 }}" revealFrom="right">
                <span class="pg-icon"><app-icon [name]="s.icon" /></span>
                <div><h3><span class="letter">{{ s.key.toUpperCase() }}</span> {{ s.title }}</h3><p>{{ s.text }}</p></div>
              </li>
            }
          </ol>
        </div>
      </div>
    </section>

    <section class="pg-section navy has-particles" aria-labelledby="gpp-title">
      <app-particles [density]="1.1" [opacity]="0.55" />
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>BKGGPP</p>
          <h2 class="section-title light" id="gpp-title" appReveal="80">The Grand Parenting Programme</h2>
          <p class="section-lede light" appReveal="140">Two kinds of care that every child needs, the way a grandmother and a
            grandfather would give them.</p>
        </div>
        <div class="gpp">
          <article class="pg-card" appReveal revealFrom="left">
            <span class="pg-icon"><app-icon name="heart" /></span>
            <p class="tag">GMP</p>
            <h3>Grand Mother Parenting</h3>
            <p>The wellness of the child: mental health, and the promotion of moral and ethical values.</p>
          </article>
          <article class="pg-card" appReveal="150" revealFrom="right">
            <span class="pg-icon"><app-icon name="star" /></span>
            <p class="tag">GFP</p>
            <h3>Grand Father Parenting</h3>
            <p>Academic excellence, career guidance and skill development.</p>
          </article>
        </div>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    :host { display: block; }
    .diagram { max-width: 460px; margin: 0 auto; }
    .tri { width: 100%; height: auto; overflow: visible; }
    .edge { fill: rgb(201 162 76 / 0.08); stroke: var(--gold); stroke-width: 2; stroke-dasharray: 960; stroke-dashoffset: 960; animation: draw 2.2s var(--ease-out) 0.3s forwards; }
    @keyframes draw { to { stroke-dashoffset: 0; } }
    .node { fill: var(--navy); stroke: var(--white); stroke-width: 4; filter: drop-shadow(0 10px 18px rgb(11 24 56 / 0.25)); }
    .tri text { fill: var(--gold); font-family: var(--font-serif); font-size: 28px; font-style: italic; font-weight: 600; text-anchor: middle; }
    .tri text.centre { fill: var(--navy-deep); font-size: 40px; font-style: normal; }
    .sides { display: grid; gap: 0; margin: var(--space-4) 0 0; padding: 0; list-style: none; }
    .sides li { display: grid; grid-template-columns: auto 1fr; gap: 18px; align-items: start; padding: 20px 0; border-top: 1px solid var(--line); }
    .sides h3 { font-size: 22px; }
    .sides p { margin-top: 4px; color: var(--ink-soft); }
    .letter { margin-right: 6px; font-style: italic; color: var(--gold-deep); }
    .gpp { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; max-width: 980px; margin: 0 auto; }
    .tag { font-size: 14px; font-weight: 700; letter-spacing: 0.16em; color: var(--gold); }
    @media (max-width: 760px) { .gpp { grid-template-columns: 1fr; } }
    @media (prefers-reduced-motion: reduce) { .edge { animation: none; stroke-dashoffset: 0; } }
  `,
})
export class KkarePage {
  protected readonly sides = SIDES;
}
