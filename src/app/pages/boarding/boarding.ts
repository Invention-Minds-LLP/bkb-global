import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { Particles } from '../../shared/particles';
import { RevealDirective } from '../../shared/reveal.directive';

/* All content from the school's "Life @ BKG" page. */
const CARE = [
  { title: 'Dorm parents and house masters', icon: 'users',
    text: 'Dorm parents and assistants, house masters, tutors and wardens look after every boarder.' },
  { title: 'Pastoral care', icon: 'heart',
    text: 'Pastoral care and a comprehensive life-skills programme, with individual guidance from school counsellors.' },
  { title: 'Extended study hours', icon: 'book',
    text: 'Extended hostel study hours, monitored by senior lecturers.' },
  { title: 'A planned day', icon: 'clock',
    text: 'The day runs from 6:00 am to 10:00 pm, monitored by senior faculty and wardens.' },
];

const FACILITIES = [
  { text: 'CCTV across the campus, 24/7', icon: 'camera' },
  { text: 'Power and water, 24/7', icon: 'sun' },
  { text: 'Phone and video calls with family', icon: 'phone' },
  { text: 'RFID tracking', icon: 'shield' },
  { text: 'Indoor and outdoor sports for girls and boys', icon: 'ball' },
  { text: 'School ambulance, 24/7', icon: 'cross' },
  { text: 'Hygienic hostel and laundry', icon: 'home' },
  { text: 'Kitchen and bakery on campus', icon: 'meal' },
];

@Component({
  selector: 'app-boarding-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, Icon, RouterLink],
  template: `
    <app-page-hero title="Residential life" kicker="Boarding · Class V to X" image="boarders-evening-meditation.jpg" focus="50% 55%"
      lede="A home away from home: separate residential campuses for boys and girls, with care, routine and study built into every day."
      [crumbs]="[{ label: 'Boarding' }]" />

    <section class="pg-section" aria-labelledby="home-title">
      <div class="wrap pg-split">
        <div>
          <p class="eyebrow" appReveal revealFrom="left">A home away from home</p>
          <h2 class="section-title" id="home-title" appReveal="80" revealFrom="left">Boarding at BKG</h2>
          <div class="prose" appReveal="140" revealFrom="left">
            <p>BKG offers residential facilities for students from Class V to X, on separate residential campuses for
              boys and girls.</p>
            <p>Boarders follow a planned day from 6:00 am to 10:00 pm with study, sport, meals and rest, under the care
              of dorm parents, house masters, tutors and wardens.</p>
          </div>
        </div>
        <figure class="pg-photo" appReveal revealFrom="right">
          <img src="images/bkg/boarders-prayer-room.jpg" width="1400" height="1371" loading="lazy"
            alt="Boarders in their hostel clothes reading together in the evening prayer room" />
        </figure>
      </div>
    </section>

    <section class="pg-section paper" aria-labelledby="care-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Care</p>
          <h2 class="section-title" id="care-title" appReveal="80">Looked after, every hour</h2>
        </div>
        <ul class="pg-cards">
          @for (c of care; track c.title; let i = $index) {
            <li class="pg-card" appReveal="{{ i * 110 }}" revealFrom="flip">
              <span class="pg-icon"><app-icon [name]="c.icon" /></span>
              <h3>{{ c.title }}</h3>
              <p>{{ c.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section navy has-particles" aria-labelledby="fac-title">
      <app-particles [density]="1.1" [opacity]="0.55" />
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Facilities</p>
          <h2 class="section-title light" id="fac-title" appReveal="80">Everything a boarder needs</h2>
        </div>
        <ul class="fac">
          @for (f of facilities; track f.text; let i = $index) {
            <li appReveal="{{ i * 60 }}" [revealFrom]="i % 2 ? 'right' : 'left'">
              <span class="pg-icon"><app-icon [name]="f.icon" /></span>{{ f.text }}
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section" aria-labelledby="food-title">
      <div class="wrap pg-split reverse">
        <div>
          <p class="eyebrow" appReveal revealFrom="right">Food</p>
          <h2 class="section-title" id="food-title" appReveal="80" revealFrom="right">Fresh from our own farms</h2>
          <ul class="pg-list">
            <li appReveal="140" revealFrom="right">Vegetarian meals planned by expert dieticians.</li>
            <li appReveal="200" revealFrom="right">Organic, home-grown fruit, vegetables and dairy from the school’s own farms.</li>
            <li appReveal="260" revealFrom="right">Purified drinking water.</li>
          </ul>
          <a class="btn btn-outline" routerLink="/boarding/safety-health" appReveal="320">Safety and health on campus</a>
        </div>
        <figure class="pg-photo" appReveal revealFrom="left">
          <img src="images/bkg/dining-lunch.jpg" width="1600" height="901" loading="lazy"
            alt="Students smiling over lunch together in the school dining hall" />
        </figure>
      </div>
    </section>

    <app-cta-band heading="See the residential campus for yourself"
      text="Visit BKG with your child and meet the wardens and house masters." />
  `,
  styles: `
    :host { display: block; }
    .pg-list { margin: var(--space-4) 0; }
    .fac { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 28px; max-width: 980px; margin: 0 auto; padding: 0; list-style: none; }
    .fac li { display: flex; align-items: center; gap: 16px; padding: 14px 0; border-bottom: 1px solid rgb(255 255 255 / 0.14); font-size: 18px; color: var(--white); }
    @media (max-width: 700px) { .fac { grid-template-columns: 1fr; } }
  `,
})
export class BoardingPage {
  protected readonly care = CARE;
  protected readonly facilities = FACILITIES;
}
