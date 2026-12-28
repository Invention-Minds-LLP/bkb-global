import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CountUpDirective } from '../../shared/count-up.directive';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { Particles } from '../../shared/particles';
import { RevealDirective } from '../../shared/reveal.directive';

/* Amenities named on the school's Sandur & Campus and Life @ BKG pages; photos only where a real school photo exists. */
const AMENITIES = [
  { title: 'Academic blocks', text: 'Smart classrooms, science and English language labs, around a landscaped central garden.',
    photo: 'academic-block.jpg', alt: 'One of the four-storey academic blocks, seen across the playing field' },
  { title: 'Separate residences', text: 'Residential blocks for boys and for girls, from Class V to X, within the campus.',
    photo: 'hostel-dormitory.jpg', alt: 'A hostel dormitory with beds, bedding and wardrobes' },
  { title: 'Swimming pool', text: 'A swimming pool on campus, where students also put on aquatics displays.',
    photo: 'pool-dive.jpg', alt: 'A student diving into the school swimming pool' },
  { title: 'Sports grounds', text: 'A 4.5-acre playing area with a 400 m track, and indoor and outdoor games for girls and boys.',
    photo: 'courts-and-field.jpg', alt: 'The basketball courts and playing field, with the Sandur hills behind' },
  { title: 'Science laboratories', text: 'Experiments, models and research: laboratory-based teaching from the early years.',
    photo: 'science-lab.jpg', alt: 'Students looking through microscopes in the science lab' },
  { title: 'Smart classrooms', text: 'Technology integration with smart classrooms, tablets, online tests and video lectures.',
    photo: 'smart-classroom.jpg', alt: 'Students at work in a classroom with an interactive board' },
];

const MORE = [
  { title: 'Amphitheatre', icon: 'music' },
  { title: 'Guest house', icon: 'home' },
  { title: 'Staff quarters', icon: 'users' },
  { title: 'Basketball and tennis courts', icon: 'ball' },
  { title: 'Power and water, 24/7', icon: 'bulb' },
  { title: 'Own farms for fresh produce', icon: 'leaf' },
];

const FIGURES = [
  { value: 17, suffix: '', unit: 'acres', label: 'Campus' },
  { value: 3, suffix: ' lakh', unit: 'sq ft', label: 'Built-up area' },
  { value: 4.5, suffix: '', unit: 'acres', label: 'Playing area' },
  { value: 400, suffix: '', unit: 'm', label: 'Athletics track' },
];

@Component({
  selector: 'app-campus-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, CountUpDirective, Icon, RouterLink],
  template: `
    <app-page-hero title="Campus & Sandur" kicker="About BKG" image="campus-aerial-hills.jpg" focus="50% 55%"
      lede="A 17-acre campus among the green hills of Sandur, close to Hampi, in a town known as the “Ooty of Karnataka”."
      [crumbs]="[{ label: 'About', link: '/about' }, { label: 'Campus & Sandur' }]" />

    <section class="pg-section" aria-labelledby="sandur-title">
      <div class="wrap pg-split">
        <div>
          <p class="eyebrow" appReveal revealFrom="left">About Sandur</p>
          <h2 class="section-title" id="sandur-title" appReveal="80" revealFrom="left">“See Sandur in September”</h2>
          <p class="gandhi" appReveal="120" revealFrom="left">Mahatma Gandhi</p>
          <div class="prose text" appReveal="180" revealFrom="left">
            <p>Sandur is a town in Ballari District, set among green mountains, valleys and deep gorges, like the villages
              around it: Krishna Nagar, Ramgad, Devagiri and Donimalai. At an average elevation of 565 metres, its climate is
              pleasant and cool, which is why it is called the “Ooty of Karnataka”.</p>
            <p>It is famous for the 8th-century Parvathi Temple built by the Badami Chalukyas and the 10th-century
              Kumaraswamy Temple built by the Rashtrakutas, on the Swamimalai hills at about 900 metres. Hampi, a World
              Heritage Site, is close by.</p>
          </div>
        </div>
        <figure class="pg-photo" appReveal="150" revealFrom="right">
          <img src="images/bkg/campus-aerial-wide.jpg" width="1600" height="1066" loading="lazy"
            alt="The BKG campus from the air, with the Sandur hills behind" />
          <figcaption>The campus below the Sandur hills</figcaption>
        </figure>
      </div>
    </section>

    <section class="pg-figures has-particles" aria-label="The campus in numbers">
      <app-particles [density]="1.6" [opacity]="0.6" [scale]="0.9" />
      <ul class="wrap">
        @for (f of figures; track f.label; let i = $index) {
          <li appReveal="{{ i * 120 }}" revealFrom="zoom">
            <p class="value"><span [appCountUp]="f.value">{{ f.value }}</span>{{ f.suffix }} <small>{{ f.unit }}</small></p>
            <p class="label">{{ f.label }}</p>
          </li>
        }
      </ul>
    </section>

    <section class="pg-section" aria-labelledby="amenities-title">
      <div class="wrap">
        <div class="pg-head">
          <p class="eyebrow" appReveal>Campus amenities</p>
          <h2 class="section-title" id="amenities-title" appReveal="80">Everything a child needs, on one campus</h2>
        </div>
        <ul class="amenities">
          @for (a of amenities; track a.title; let i = $index) {
            <li appReveal="{{ (i % 3) * 120 }}" [revealFrom]="i % 3 === 0 ? 'left' : i % 3 === 2 ? 'right' : 'up'">
              <figure>
                <img [src]="'images/bkg/' + a.photo" [alt]="a.alt" loading="lazy" />
              </figure>
              <h3>{{ a.title }}</h3>
              <p>{{ a.text }}</p>
            </li>
          }
        </ul>
        <ul class="extras">
          @for (m of more; track m.title; let i = $index) {
            <li appReveal="{{ i * 70 }}" revealFrom="zoom"><span class="pg-icon"><app-icon [name]="m.icon" [size]="22" /></span>{{ m.title }}</li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section soft" aria-labelledby="reach-title">
      <div class="wrap reach">
        <div>
          <p class="eyebrow" appReveal>Getting here</p>
          <h2 class="section-title" id="reach-title" appReveal="80">Well connected</h2>
          <p class="section-lede" appReveal="140">Sandur lies south-east of Hosapete, with an airport and two railway stations
            less than 30 km away.</p>
        </div>
        <dl class="pg-facts" appReveal="150" revealFrom="right">
          <div><dt>Jindal Airport</dt><dd>17 km</dd></div>
          <div><dt>Toranagallu station</dt><dd>23 km</dd></div>
          <div><dt>Hosapete station</dt><dd>28 km</dd></div>
          <div><dt>NH 13 highway</dt><dd>25 km</dd></div>
        </dl>
        <a class="btn btn-navy" routerLink="/contact" appReveal="220">Address and directions</a>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    :host { display: block; }
    .gandhi { margin-top: 10px; font-size: 15px; font-weight: 700; letter-spacing: 0.06em; color: var(--gold-text); }
    .text { margin-top: var(--space-3); }
    .amenities { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 36px 28px; margin: 0; padding: 0; list-style: none; }
    .amenities figure { margin: 0 0 18px; overflow: hidden; border-radius: var(--radius-l); }
    .amenities img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform 700ms var(--ease-out); }
    .amenities li:hover img { transform: scale(1.05); }
    .amenities h3 { font-size: 24px; }
    .amenities h3::after { content: ''; display: block; width: 36px; height: 2px; margin-top: 10px; background: var(--gold); }
    .amenities p { margin-top: 10px; color: var(--ink-soft); }
    .extras { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin: var(--space-5) 0 0; padding: 0; list-style: none; }
    .extras li { display: flex; align-items: center; gap: 14px; padding: 14px 18px; border: 1px solid var(--line); border-radius: var(--radius-l); font-weight: 700; color: var(--navy-deep); }
    .extras .pg-icon { width: 44px; height: 44px; }
    .reach { display: grid; grid-template-columns: 1fr auto; gap: var(--space-4) var(--space-5); align-items: end; }
    .reach .btn { justify-self: start; }
    @media (max-width: 960px) {
      .amenities, .extras { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .reach { grid-template-columns: 1fr; }
    }
    @media (max-width: 600px) { .amenities, .extras { grid-template-columns: 1fr; } }
  `,
})
export class CampusPage {
  protected readonly amenities = AMENITIES;
  protected readonly more = MORE;
  protected readonly figures = FIGURES;
}
