import { Component } from '@angular/core';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { Particles } from '../../shared/particles';
import { RevealDirective } from '../../shared/reveal.directive';
import { StageNav } from './stage-nav';

/* The thirteen learning areas listed on the school's Foundation (pre-primary) page. */
const AREAS = [
  ['Role-play corner', 'users'], ['Language and literacy space', 'book'], ['Science experiment hub', 'flask'],
  ['Number concept arena', 'pencil'], ['Flora and fauna', 'leaf'], ['ICT corner', 'monitor'], ['Sandpit', 'sun'],
  ['Water play area', 'globe'], ['Toys museum', 'star'], ['Puppetry zone', 'heart'], ['Life-skill studio', 'home'],
  ['Story junction', 'book'], ['Stargazing', 'star'],
].map(([name, icon]) => ({ name, icon }));

@Component({
  selector: 'app-early-years-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, Icon, StageNav],
  template: `
    <app-page-hero title="Early Years: Pre-KG, LKG and UKG" kicker="Stage I · Pre-primary" image="pre-primary-running.jpg" focus="50% 30%"
      lede="A child’s first steps into learning are an exciting time. Our learning centre taps their curiosity, keen observation and love of exploring."
      [crumbs]="[{ label: 'Academics', link: '/academics' }, { label: 'Early Years' }]" />

    <section class="pg-section" aria-labelledby="areas-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>The learning centre</p>
          <h2 class="section-title" id="areas-title" appReveal="80">Thirteen places to discover the world</h2>
          <p class="section-lede" appReveal="140">Hands-on learning and discovery, with each concept applied through a different
            learning area.</p>
        </div>
        <ul class="areas">
          @for (a of areas; track a.name; let i = $index) {
            <li appReveal="{{ (i % 5) * 80 }}" revealFrom="zoom">
              <span class="pg-icon"><app-icon [name]="a.icon" [size]="24" /></span>
              <span>{{ a.name }}</span>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section paper" aria-labelledby="labs-title">
      <div class="wrap">
        <h2 class="visually-hidden" id="labs-title">Montessori lab and creative arts zone</h2>
        <div class="labs">
          <article class="lab" appReveal revealFrom="left">
            <img src="images/bkg/montessori-little-one.jpg" width="1600" height="1067" loading="lazy"
              alt="A pre-primary child laughing as she plays with Montessori shape pieces" />
            <div>
              <p class="eyebrow">Montessori lab</p>
              <h3>Learning by doing</h3>
              <p>Sensorial and practical learning, where gross and fine motor skills develop through hands-on materials.</p>
            </div>
          </article>
          <article class="lab" appReveal="150" revealFrom="right">
            <img src="images/bkg/craft-corner.jpg" width="1600" height="1067" loading="lazy"
              alt="The pre-primary craft corner with puppets, masks and colourful craft shelves" />
            <div>
              <p class="eyebrow">Creative arts zone</p>
              <h3>Colour, clay and craft</h3>
              <p>An aesthetic space for colouring, drawing, clay modelling and handicrafts.</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="pg-section navy has-particles tight" aria-labelledby="day-title">
      <app-particles [density]="1" [opacity]="0.5" />
      <div class="wrap day">
        <div appReveal revealFrom="left">
          <p class="eyebrow">The pre-primary day</p>
          <h2 class="section-title light" id="day-title">Short, happy days</h2>
        </div>
        <dl class="pg-facts" appReveal="150" revealFrom="right">
          <div><dt>Monday to Friday</dt><dd>8:30 am – 12:30 pm</dd></div>
          <div><dt>Saturdays</dt><dd>All Saturdays off</dd></div>
        </dl>
      </div>
    </section>

    <app-stage-nav current="early-years" />
    <app-cta-band heading="Starting school this year?" text="Visit the learning centre with your child, meet the teachers and see a pre-primary day." />
  `,
  styles: `
    :host { display: block; }
    .areas { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 210px), 1fr)); gap: 14px; margin: 0; padding: 0; list-style: none; }
    .areas li {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 16px 18px;
      border: 1px solid var(--line);
      border-radius: var(--radius-l);
      font-weight: 700;
      color: var(--navy-deep);
      transition: border-color 250ms var(--ease-out), transform 250ms var(--ease-out);
    }
    .areas li:hover { border-color: var(--gold); transform: translateY(-3px); }
    .areas .pg-icon { flex: none; width: 46px; height: 46px; }
    .labs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px; }
    .lab { overflow: hidden; background: var(--white); border: 1px solid var(--line); border-radius: var(--radius-l); }
    .lab img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
    .lab div { padding: 26px 28px 30px; }
    .lab h3 { margin-top: 8px; font-size: 26px; }
    .lab p:last-child { margin-top: 8px; color: var(--ink-soft); }
    .day { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--space-4); }
    @media (max-width: 760px) { .labs { grid-template-columns: 1fr; } }
  `,
})
export class EarlyYearsPage {
  protected readonly areas = AREAS;
}
