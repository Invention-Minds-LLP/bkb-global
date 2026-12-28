import { Component } from '@angular/core';
import { CtaBand } from '../../../../../../src/app/shared/cta-band';
import { Icon } from '../../../../../../src/app/shared/icon';
import { PageHero } from '../../../../../../src/app/shared/page-hero';
import { Particles } from '../../../../../../src/app/shared/particles';
import { RevealDirective } from '../../../../../../src/app/shared/reveal.directive';
import { FOOD, HOSTEL, SAFETY, SPORTS } from '../../pu-data';

@Component({
  selector: 'app-campus-life-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, Icon],
  template: `
    <app-page-hero title="Hostel & campus life" kicker="Campus life" image="images/pu/girls-hostel.jpg" focus="50% 45%"
      lede="A home away from home: separate hostels, a planned day, good food and round-the-clock care."
      [crumbs]="[{ label: 'Campus life' }]" />

    <section class="pg-section" aria-labelledby="hostel-title">
      <div class="wrap pg-split">
        <div>
          <p class="eyebrow" appReveal revealFrom="left">Residential programme</p>
          <h2 class="section-title" id="hostel-title" appReveal="80" revealFrom="left">Hostels for boys and girls</h2>
          <div class="prose" appReveal="140" revealFrom="left">
            <p>As the campus is residential, the BKG Group of Institutions provides separate hostels for boys and girls within
              the campus. Academics and co-curricular activities are planned so that students feel comfortable in the
              residential programme: a home away from home.</p>
          </div>
        </div>
        <figure class="pg-photo" appReveal revealFrom="right">
          <img src="images/pu/hostel-study.jpg" width="1600" height="1066" loading="lazy" alt="Two students reading at a desk in the college library" />
        </figure>
      </div>
    </section>

    <section class="pg-section paper" aria-labelledby="care-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Every day</p>
          <h2 class="section-title" id="care-title" appReveal="80">Routine, study and care</h2>
        </div>
        <ul class="pg-cards">
          @for (h of hostel; track h.title; let i = $index) {
            <li class="pg-card" appReveal="{{ i * 110 }}" revealFrom="flip">
              <span class="pg-icon"><app-icon [name]="h.icon" /></span>
              <h3>{{ h.title }}</h3>
              <p>{{ h.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section" aria-labelledby="food-title">
      <div class="wrap pg-split reverse">
        <div>
          <p class="eyebrow" appReveal revealFrom="right">Food</p>
          <h2 class="section-title" id="food-title" appReveal="80" revealFrom="right">Balanced, vegetarian meals</h2>
          <ul class="pg-list">
            @for (f of food; track f; let i = $index) { <li appReveal="{{ 140 + i * 70 }}" revealFrom="right">{{ f }}</li> }
          </ul>
        </div>
        <figure class="pg-photo" appReveal revealFrom="left">
          <img src="images/pu/dining-hall.jpg" width="1600" height="1200" loading="lazy" alt="The dining hall with rows of steel tables" />
        </figure>
      </div>
    </section>

    <section class="pg-section navy has-particles" aria-labelledby="safe-title">
      <app-particles [density]="1.1" [opacity]="0.55" />
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Safety and health</p>
          <h2 class="section-title light" id="safe-title" appReveal="80">Safe on campus and on the road</h2>
        </div>
        <ul class="fac">
          @for (s of safety; track s.text; let i = $index) {
            <li appReveal="{{ i * 70 }}" [revealFrom]="i % 2 ? 'right' : 'left'"><span class="pg-icon"><app-icon [name]="s.icon" /></span>{{ s.text }}</li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section" aria-labelledby="sport-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Sports &#64; BKG</p>
          <h2 class="section-title" id="sport-title" appReveal="80">Team spirit, loyalty and hard work</h2>
          <p class="section-lede" appReveal="140">Extensive outdoor and indoor facilities, to build skills in the sports themselves and
            soft skills like team spirit, loyalty, hard work and dedication.</p>
        </div>
        <div class="sports">
          <figure class="pg-photo" appReveal revealFrom="left">
            <img src="images/pu/sports-team.jpg" width="1600" height="901" loading="lazy" alt="Teammates cheering and lifting a player on the basketball court" />
          </figure>
          <div class="lists">
            <div appReveal="100" revealFrom="right">
              <h3>Outdoor</h3>
              <ul class="pg-list">@for (s of sports.outdoor; track s) { <li>{{ s }}</li> }</ul>
            </div>
            <div appReveal="200" revealFrom="right">
              <h3>Indoor</h3>
              <ul class="pg-list">@for (s of sports.indoor; track s) { <li>{{ s }}</li> }</ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <app-cta-band heading="Visit the hostels" text="Come to Sandur with your family, see the rooms, dining hall and study hall, and meet the wardens." />
  `,
  styles: `
    :host { display: block; }
    .fac { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 28px; max-width: 1040px; margin: 0 auto; padding: 0; list-style: none; }
    .fac li { display: flex; align-items: center; gap: 16px; padding: 14px 0; border-bottom: 1px solid rgb(255 255 255 / 0.14); font-size: 17px; color: var(--white); }
    .sports { display: grid; grid-template-columns: 1.1fr 1fr; gap: clamp(32px, 5vw, 72px); align-items: center; }
    .lists { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }
    .lists h3 { font-size: 24px; }
    @media (max-width: 900px) { .sports { grid-template-columns: 1fr; } }
    @media (max-width: 700px) { .fac { grid-template-columns: 1fr; } }
    @media (max-width: 480px) { .lists { grid-template-columns: 1fr; } }
  `,
})
export class CampusLifePage {
  protected readonly hostel = HOSTEL;
  protected readonly food = FOOD;
  protected readonly safety = SAFETY;
  protected readonly sports = SPORTS;
}
