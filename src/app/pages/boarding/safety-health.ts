import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { Particles } from '../../shared/particles';
import { RevealDirective } from '../../shared/reveal.directive';

/* All content from the school's "Life @ BKG" page. */
const SAFETY = [
  { title: 'CCTV surveillance centre', icon: 'camera', text: 'The campus is watched round the clock from a CCTV surveillance centre.' },
  { title: 'RFID tracking', icon: 'shield', text: 'Students are tracked with RFID on campus.' },
  { title: 'Fire and emergency drills', icon: 'clock', text: 'Regular drills under the Disaster Management Programme.' },
  { title: 'Trained staff', icon: 'users', text: 'Wardens and the staff nurse are trained to respond to emergencies.' },
];

const HEALTH = [
  { title: 'Doctor on call', icon: 'cross', text: 'A doctor on call from ANANYA Hospital.' },
  { title: 'School ambulance', icon: 'heart', text: 'A school ambulance is available 24/7.' },
  { title: 'Health seminars', icon: 'book', text: 'Seminars on adolescent problems, health and hygiene.' },
  { title: 'Counsellors', icon: 'leaf', text: 'Individual guidance from school counsellors.' },
];

const TRANSPORT = [
  'GPS tracking on every bus',
  'CCTV cameras on board',
  'Speed governors fitted',
  'A female chaperone on each bus',
  'Drivers oriented by the RTO',
];

@Component({
  selector: 'app-safety-health-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, Icon, RouterLink],
  template: `
    <app-page-hero title="Safety & health" kicker="Boarding" image="moment-yoga.jpg" focus="50% 45%"
      lede="Surveillance, trained staff, medical care on call and safe transport, so parents can rest easy."
      [crumbs]="[{ label: 'Boarding', link: '/boarding' }, { label: 'Safety & health' }]" />

    <section class="pg-section" aria-labelledby="safety-title">
      <div class="wrap">
        <div class="pg-head">
          <p class="eyebrow" appReveal>Safety</p>
          <h2 class="section-title" id="safety-title" appReveal="80">A secure campus, day and night</h2>
        </div>
        <ul class="pg-cards">
          @for (s of safety; track s.title; let i = $index) {
            <li class="pg-card" appReveal="{{ i * 110 }}" revealFrom="flip">
              <span class="pg-icon"><app-icon [name]="s.icon" /></span>
              <h3>{{ s.title }}</h3>
              <p>{{ s.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section navy has-particles" aria-labelledby="health-title">
      <app-particles [density]="1.1" [opacity]="0.55" />
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Health</p>
          <h2 class="section-title light" id="health-title" appReveal="80">Care when it is needed</h2>
        </div>
        <ul class="pg-cards">
          @for (h of health; track h.title; let i = $index) {
            <li class="pg-card" appReveal="{{ i * 110 }}" revealFrom="zoom">
              <span class="pg-icon"><app-icon [name]="h.icon" /></span>
              <h3>{{ h.title }}</h3>
              <p>{{ h.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section" aria-labelledby="bus-title">
      <div class="wrap pg-split">
        <figure class="pg-photo" appReveal revealFrom="left">
          <img src="images/bkg/moment-mealtime-prayer.jpg" width="1600" height="901" loading="lazy"
            alt="Students in navy blazers with folded hands in prayer before a meal" />
        </figure>
        <div>
          <p class="eyebrow" appReveal revealFrom="right">Transport</p>
          <h2 class="section-title" id="bus-title" appReveal="80" revealFrom="right">Safe journeys to and from school</h2>
          <ul class="pg-list">
            @for (t of transport; track t; let i = $index) { <li appReveal="{{ 140 + i * 60 }}" revealFrom="right">{{ t }}</li> }
          </ul>
          <p class="pg-note" appReveal="460">Vegetarian meals are planned by expert dieticians, with purified water and
            produce from the school’s own farms. <a routerLink="/boarding">More on residential life</a>.</p>
        </div>
      </div>
    </section>

    <app-cta-band heading="Questions about safety or care?"
      text="Visit the campus or call the front office." />
  `,
  styles: `:host { display: block; }`,
})
export class SafetyHealthPage {
  protected readonly safety = SAFETY;
  protected readonly health = HEALTH;
  protected readonly transport = TRANSPORT;
}
