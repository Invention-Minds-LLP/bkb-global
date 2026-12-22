import { Component, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { RevealDirective } from '../../shared/reveal.directive';
import { STAGES } from '../../shared/school-data';
import { VisitForm } from '../../shared/visit-form';

/* The campus film from the school's existing homepage (YouTube GByDjPu5QEw). */
const VIDEO_ID = 'GByDjPu5QEw';

const AREAS = [
  { title: 'Campus & Sandur', text: 'Academic blocks, pool, grounds and the hills around.', link: '/about/campus', icon: 'leaf' },
  { title: 'Residential life', text: 'Boys’ and girls’ residences and a day in boarding.', link: '/boarding', icon: 'home' },
  { title: 'Learning spaces', text: 'Montessori lab, science labs and the computer lab.', link: '/academics', icon: 'flask' },
];

@Component({
  selector: 'app-virtual-tour-page',
  imports: [PageHero, RevealDirective, RouterLink, VisitForm, Icon],
  template: `
    <app-page-hero title="Virtual tour" kicker="About BKG" image="assembly-from-above.jpg" focus="50% 50%"
      lede="See the BKG Global School campus on film, then come and walk it in person."
      [crumbs]="[{ label: 'About', link: '/about' }, { label: 'Virtual tour' }]" />

    <section class="pg-section" aria-labelledby="film-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Campus film</p>
          <h2 class="section-title" id="film-title" appReveal="80">A walk through BKG</h2>
        </div>
        <div class="player gold-cap" appReveal="120" revealFrom="zoom">
          @if (playing()) {
            <iframe [src]="embedUrl" title="BKG Global School campus film" allow="autoplay; encrypted-media; picture-in-picture"
              allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
          } @else {
            <button type="button" class="poster" (click)="play()" aria-label="Play the BKG Global School campus film">
              <img src="images/bkg/main-building-drive.jpg" width="2400" height="1600" alt="" loading="lazy" />
              <span class="play" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="34" height="34"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>
              </span>
              <span class="hint">Play the campus film</span>
            </button>
          }
        </div>
        <p class="note" appReveal>The film plays from YouTube. It loads only when you press play.</p>
      </div>
    </section>

    <section class="pg-section paper" aria-labelledby="areas-title">
      <div class="wrap">
        <div class="pg-head">
          <p class="eyebrow" appReveal>Explore by area</p>
          <h2 class="section-title" id="areas-title" appReveal="80">Look around the campus</h2>
        </div>
        <ul class="pg-cards three">
          @for (a of areas; track a.link; let i = $index) {
            <li appReveal="{{ i * 120 }}">
              <a class="pg-card card-link" [routerLink]="a.link">
                <span class="pg-icon"><app-icon [name]="a.icon" /></span>
                <h3>{{ a.title }}</h3>
                <p>{{ a.text }}</p>
                <span class="more">Explore
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
              </a>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section" aria-labelledby="visit-title">
      <div class="wrap pg-split top">
        <div>
          <p class="eyebrow" appReveal>Visit in person</p>
          <h2 class="section-title" id="visit-title" appReveal="80">Nothing beats seeing it yourself</h2>
          <p class="section-lede" appReveal="140">Book a campus visit: meet the teachers, see the classrooms and residences, and
            ask anything about day and residential places.</p>
        </div>
        <aside class="pg-form-card gold-cap" appReveal="150" revealFrom="right" aria-label="Book a campus visit">
          <app-visit-form idPrefix="tour" [stages]="stages" />
        </aside>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .player {
      position: relative;
      max-width: 1080px;
      margin: 0 auto;
      aspect-ratio: 16 / 9;
      overflow: hidden;
      border-radius: var(--radius-l);
      background: var(--navy-deep);
      box-shadow: 0 30px 60px rgb(11 24 56 / 0.2);
    }
    .player iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
    .poster { position: absolute; inset: 0; display: grid; place-items: center; width: 100%; padding: 0; border: 0; cursor: pointer; background: none; }
    .poster img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform 800ms var(--ease-out); }
    .poster::after { content: ''; position: absolute; inset: 0; background: linear-gradient(0deg, rgb(11 24 56 / 0.7), rgb(11 24 56 / 0.15)); }
    .poster:hover img { transform: scale(1.04); }
    .play {
      position: relative;
      z-index: 1;
      display: grid;
      place-items: center;
      width: 96px;
      height: 96px;
      border-radius: 50%;
      background: var(--gold);
      color: var(--navy-deep);
      box-shadow: 0 0 0 10px rgb(201 162 76 / 0.25);
      transition: transform 300ms var(--ease-out), box-shadow 300ms var(--ease-out);
    }
    .poster:hover .play { transform: scale(1.08); box-shadow: 0 0 0 16px rgb(201 162 76 / 0.2); }
    .hint { position: absolute; z-index: 1; bottom: 24px; left: 0; right: 0; text-align: center; font-family: var(--font-serif); font-size: 22px; color: var(--white); }
    .note { margin-top: var(--space-3); text-align: center; font-size: 14px; color: var(--ink-soft); }
    .card-link { height: 100%; }
  `,
})
export class VirtualTourPage {
  protected readonly stages = STAGES;
  protected readonly areas = AREAS;
  protected readonly playing = signal(false);
  protected readonly embedUrl: SafeResourceUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`,
  );

  protected play(): void {
    this.playing.set(true);
  }
}
