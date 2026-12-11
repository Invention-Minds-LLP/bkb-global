import { Component } from '@angular/core';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { Particles } from '../../shared/particles';
import { RevealDirective } from '../../shared/reveal.directive';
import { StageNav } from './stage-nav';

/* Text from the school's Key Stage 1 (Grade 1 to 5) page. */
const FEATURES = [
  { title: 'Scientific temper', icon: 'flask',
    text: 'Observation, nature stories and experiments spark curiosity and appreciation for the world of plants and animals.' },
  { title: 'A love of reading', icon: 'book',
    text: 'Colourful picture books and creative materials help children fall in love with books and become lifelong readers.' },
  { title: 'Character through stories', icon: 'star',
    text: 'Stories of great personalities, with drama, puppetry, rhyme albums, flash cards and the toys museum.' },
  { title: 'Art and craft', icon: 'pencil',
    text: 'Visual and performing arts and craft fill open minds with beauty, joy, serenity and creativity.' },
  { title: 'Tradition and culture', icon: 'globe',
    text: 'Our rich tradition, culture and history come alive in the educational toys gallery and Janapadaloka.' },
  { title: 'Life-skill studio', icon: 'home',
    text: 'A warm, welcoming studio that builds organisation, independence, hospitality and etiquette.' },
  { title: 'Montessori lab', icon: 'bulb',
    text: '“Learning by doing” in practice, where gross and fine motor skills develop in a lively environment.' },
  { title: 'Child-friendly worksheets', icon: 'file',
    text: 'Colourful, interesting and innovative worksheets make learning broad and boundless.' },
];

@Component({
  selector: 'app-primary-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, Icon, StageNav],
  template: `
    <app-page-hero title="Primary: Class 1 to 5" kicker="Stage II · Key Stage 1" image="smile-space.jpg" focus="50% 45%"
      lede="A learning environment full of plants and animals, stories and books, where curiosity grows into a scientific temper."
      [crumbs]="[{ label: 'Academics', link: '/academics' }, { label: 'Primary' }]" />

    <section class="pg-section" aria-labelledby="env-title">
      <div class="wrap pg-split">
        <div>
          <p class="eyebrow" appReveal revealFrom="left">The learning environment</p>
          <h2 class="section-title" id="env-title" appReveal="80" revealFrom="left">Love and care for every living thing</h2>
          <p class="section-lede" appReveal="140" revealFrom="left">The primary learning environment is filled with flora and
            fauna, so children grow up with love and care for all species “in the lap of mother earth”.</p>
        </div>
        <figure class="pg-photo" appReveal="150" revealFrom="right">
          <img src="images/bkg/smile-exhibition.jpg" width="1600" height="901" loading="lazy"
            alt="Children showing their science and social studies models in a classroom exhibition" />
        </figure>
      </div>
    </section>

    <section class="pg-section paper" aria-labelledby="features-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Key Stage 1</p>
          <h2 class="section-title" id="features-title" appReveal="80">What a primary day is made of</h2>
        </div>
        <ul class="pg-cards">
          @for (f of features; track f.title; let i = $index) {
            <li class="pg-card" appReveal="{{ (i % 4) * 100 }}" [revealFrom]="i < 4 ? 'up' : 'down'">
              <span class="pg-icon"><app-icon [name]="f.icon" /></span>
              <h3>{{ f.title }}</h3>
              <p>{{ f.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section navy has-particles tight" aria-labelledby="day-title">
      <app-particles [density]="1" [opacity]="0.5" />
      <div class="wrap day">
        <div appReveal revealFrom="left">
          <p class="eyebrow">The school day, from Class 1</p>
          <h2 class="section-title light" id="day-title">School timings</h2>
        </div>
        <dl class="pg-facts" appReveal="150" revealFrom="right">
          <div><dt>Monday to Friday</dt><dd>8:30 am – 3:30 pm</dd></div>
          <div><dt>Saturday</dt><dd>8:30 am – 12:30 pm</dd></div>
          <div><dt>Second Saturdays</dt><dd>Off</dd></div>
        </dl>
      </div>
    </section>

    <app-stage-nav current="primary" />
    <app-cta-band />
  `,
  styles: `
    :host { display: block; }
    .day { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--space-4); }
  `,
})
export class PrimaryPage {
  protected readonly features = FEATURES;
}
