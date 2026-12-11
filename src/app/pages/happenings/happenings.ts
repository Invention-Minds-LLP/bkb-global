import { DatePipe } from '@angular/common';
import { Component, ElementRef, computed, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CALENDAR, CalendarEvent, KIND_LABELS, upcoming } from '../../shared/calendar-data';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { Particles } from '../../shared/particles';
import { RevealDirective } from '../../shared/reveal.directive';
import { POSTS } from '../blog/posts';

type Cat = 'ceremonies' | 'culture' | 'sport' | 'values';

interface Photo {
  src: string;
  w: number;
  h: number;
  caption: string;
  alt: string;
  cat: Cat;
}

const CATS: { id: Cat | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ceremonies', label: 'Ceremonies & national days' },
  { id: 'culture', label: 'Culture & stage' },
  { id: 'sport', label: 'Sport & fitness' },
  { id: 'values', label: 'Values & service' },
];

/* BKG Global School photographs only. */
const PHOTOS: Photo[] = [
  { src: 'moment-independence.jpg', w: 1600, h: 901, cat: 'ceremonies', caption: 'Independence Day', alt: 'Students unfurling a giant tricolour on the ground during the Independence Day programme' },
  { src: 'moment-folk-dance.jpg', w: 1600, h: 1067, cat: 'culture', caption: 'Kannada Rajyotsava', alt: 'Girls in mirror-work costumes performing a folk dance on the open-air stage' },
  { src: 'moment-swimming.jpg', w: 1600, h: 901, cat: 'sport', caption: 'Aquatics display', alt: 'Students performing a synchronised display in the school swimming pool' },
  { src: 'moment-graduation.jpg', w: 817, h: 545, cat: 'ceremonies', caption: 'Graduation Day', alt: 'Graduating students in blazers holding certificates on the school steps' },
  { src: 'moment-kalataranga.jpg', w: 818, h: 545, cat: 'culture', caption: 'Kalataranga', alt: 'Students in costume performing on the decorated Kalataranga stage' },
  { src: 'moment-yoga.jpg', w: 1400, h: 931, cat: 'sport', caption: 'International Yoga Day', alt: 'Girls in a yoga pose with arms raised, on mats on the lawn' },
  { src: 'moment-tree-planting.jpg', w: 1600, h: 1200, cat: 'values', caption: 'Van Mahotsav', alt: 'Students in blazers and staff gathered around a newly planted sapling' },
  { src: 'moment-sports-day.jpg', w: 968, h: 545, cat: 'sport', caption: 'Annual Sports Day', alt: 'Guests in a flower-decorated jeep opening the Annual Sports Day' },
  { src: 'moment-dance.jpg', w: 1200, h: 546, cat: 'culture', caption: 'Classical dance', alt: 'Students in classical dance costume posed on a red stage' },
  { src: 'moment-ncc.jpg', w: 817, h: 545, cat: 'ceremonies', caption: 'NCC cadets', alt: 'NCC cadets in khaki uniforms posing on the school steps' },
  { src: 'moment-mealtime-prayer.jpg', w: 1600, h: 901, cat: 'values', caption: 'Prayer before meals', alt: 'Students in blazers with folded hands before lunch in the dining hall' },
  { src: 'moment-guests.jpg', w: 818, h: 545, cat: 'culture', caption: 'Honouring our guests', alt: 'Guests and staff in traditional shawls with folk dancers behind them' },
  { src: 'moment-march.jpg', w: 817, h: 545, cat: 'ceremonies', caption: 'March past', alt: 'Cadets marching in step along the campus road' },
  { src: 'agnihotram.jpg', w: 1024, h: 684, cat: 'values', caption: 'Agnihotram', alt: 'Students performing Agnihotram at the school' },
  { src: 'football.jpg', w: 1024, h: 684, cat: 'sport', caption: 'Football', alt: 'Students playing football on the school ground' },
  { src: 'moment-band.jpg', w: 512, h: 289, cat: 'ceremonies', caption: 'Parade and band', alt: 'Cadets in ceremonial uniform marching on the track' },
];

/* The big days of the year, from the 2026–27 calendar. */
const MILESTONES = ['2026-07-18', '2026-09-12', '2026-12-12', '2026-12-24', '2027-01-04', '2027-01-26', '2027-02-06', '2027-03-12']
  .map((d) => CALENDAR.find((e) => e.date === d && (e.kind === 'event')))
  .filter((e): e is CalendarEvent => !!e);

@Component({
  selector: 'app-happenings-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, Icon, RouterLink, DatePipe],
  template: `
    <app-page-hero title="Happenings" kicker="Life at BKG" image="moment-folk-dance.jpg" focus="50% 35%"
      lede="Festivals, national days, sport and stage: what is coming up at BKG, and the moments that make the year."
      [crumbs]="[{ label: 'Happenings' }]" />

    <section class="pg-section" aria-labelledby="next-title">
      <div class="wrap">
        <div class="pg-head split">
          <div>
            <p class="eyebrow" appReveal revealFrom="left">From the 2026–27 calendar</p>
            <h2 class="section-title" id="next-title" appReveal="80" revealFrom="left">Coming up at BKG</h2>
          </div>
          <a class="btn btn-outline" routerLink="/happenings/calendar" appReveal="140" revealFrom="right">Full academic calendar</a>
        </div>
        <ul class="next">
          @for (e of next; track e.date + e.text; let i = $index) {
            <li appReveal="{{ i * 90 }}" revealFrom="flip">
              <time [attr.datetime]="e.date">
                <span class="d">{{ e.date | date: 'd' }}</span>
                <span class="m">{{ e.date | date: 'MMM yyyy' }}</span>
              </time>
              <div>
                <p class="kind">{{ labels[e.kind] }}</p>
                <p class="what">{{ e.text }}</p>
                @if (e.end) { <p class="until">Until {{ e.end | date: 'd MMMM' }}</p> }
              </div>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section navy has-particles" aria-labelledby="year-title">
      <app-particles [density]="1.1" [opacity]="0.55" />
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>2026–27</p>
          <h2 class="section-title light" id="year-title" appReveal="80">The big days of the year</h2>
        </div>
        <ol class="year">
          @for (m of milestones; track m.date; let i = $index) {
            <li appReveal="{{ i * 80 }}" [revealFrom]="i % 2 ? 'down' : 'up'" [class.past]="m.date < today">
              <time [attr.datetime]="m.date">{{ m.date | date: 'd MMM' }}</time>
              <span class="dot" aria-hidden="true"></span>
              <p>{{ m.text }}</p>
            </li>
          }
        </ol>
      </div>
    </section>

    <section class="pg-section" aria-labelledby="gallery-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Gallery</p>
          <h2 class="section-title" id="gallery-title" appReveal="80">Moments at BKG</h2>
        </div>
        <div class="filters" role="group" aria-label="Filter photos" appReveal="120">
          @for (c of cats; track c.id) {
            <button type="button" [class.on]="cat() === c.id" [attr.aria-pressed]="cat() === c.id" (click)="cat.set(c.id)">{{ c.label }}</button>
          }
        </div>
        <ul class="gallery">
          @for (p of shown(); track p.src; let i = $index) {
            <li [style.--d]="(i % 8) * 50 + 'ms'">
              <button type="button" (click)="open(p)" [attr.aria-label]="'View photo: ' + p.caption">
                <img [src]="'images/bkg/' + p.src" [width]="p.w" [height]="p.h" [alt]="p.alt" loading="lazy" />
                <span class="cap">{{ p.caption }}</span>
              </button>
            </li>
          }
        </ul>
      </div>

      <dialog #viewer class="viewer" (click)="onBackdrop($event)" (keydown.arrowRight)="step(1)" (keydown.arrowLeft)="step(-1)" aria-label="Photo viewer">
        @if (current(); as c) {
          <figure>
            <img [src]="'images/bkg/' + c.src" [alt]="c.alt" />
            <figcaption>{{ c.caption }}</figcaption>
          </figure>
          <button type="button" class="nav nav-prev" (click)="step(-1)"><span class="visually-hidden">Previous photo</span>‹</button>
          <button type="button" class="nav nav-next" (click)="step(1)"><span class="visually-hidden">Next photo</span>›</button>
          <button type="button" class="close" (click)="close()">
            <span class="visually-hidden">Close</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>
          </button>
        }
      </dialog>
    </section>

    <section class="pg-section paper" aria-labelledby="blog-title">
      <div class="wrap">
        <div class="pg-head split">
          <div>
            <p class="eyebrow" appReveal revealFrom="left">For parents</p>
            <h2 class="section-title" id="blog-title" appReveal="80" revealFrom="left">From the BKG blog</h2>
          </div>
          <a class="btn btn-outline" routerLink="/blog" appReveal="140" revealFrom="right">All articles</a>
        </div>
        <ul class="pg-cards three">
          @for (p of posts; track p.slug; let i = $index) {
            <li class="post" appReveal="{{ i * 120 }}" revealFrom="up">
              <a [routerLink]="['/blog', p.slug]">
                <img [src]="'images/bkg/' + p.image" [alt]="p.alt" loading="lazy" />
                <span class="body">
                  <time [attr.datetime]="p.date">{{ p.date | date: 'd MMMM yyyy' }}</time>
                  <strong>{{ p.title }}</strong>
                  <span class="more">Read article <app-icon name="book" [size]="16" /></span>
                </span>
              </a>
            </li>
          }
        </ul>
      </div>
    </section>

    <app-cta-band heading="Be part of the next celebration" text="Visit BKG and see a school day for yourself." />
  `,
  styles: `
    :host { display: block; }
    .pg-head.split { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: var(--space-3); }

    .next { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; margin: var(--space-4) 0 0; padding: 0; list-style: none; }
    .next li { display: flex; gap: 18px; padding: 20px; border: 1px solid var(--line); border-radius: var(--radius-l); background: var(--white); transition: border-color 250ms var(--ease-out), transform 250ms var(--ease-out); }
    .next li:hover { border-color: var(--gold); transform: translateY(-3px); }
    .next time { flex: none; display: grid; place-content: center; width: 76px; height: 76px; border-radius: 14px; background: var(--navy); color: var(--white); text-align: center; }
    .next .d { font-family: var(--font-serif); font-size: 30px; font-weight: 700; line-height: 1; color: var(--gold); }
    .next .m { font-size: 12px; letter-spacing: 0.04em; }
    .kind { font-size: 13px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--gold-text); }
    .what { margin-top: 4px; font-family: var(--font-serif); font-size: 19px; line-height: 1.3; color: var(--navy-deep); }
    .until { margin-top: 4px; font-size: 14px; color: var(--ink-soft); }

    .year { position: relative; display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 12px; margin: var(--space-5) 0 0; padding: 0; list-style: none; }
    .year::before { content: ''; position: absolute; left: 0; right: 0; top: 47px; height: 2px; background: linear-gradient(90deg, transparent, var(--gold) 8%, var(--gold) 92%, transparent); }
    .year li { position: relative; display: grid; justify-items: center; gap: 12px; text-align: center; }
    .year time { font-family: var(--font-serif); font-size: 20px; font-weight: 700; color: var(--gold); }
    .dot { width: 18px; height: 18px; border: 3px solid var(--gold); border-radius: 50%; background: var(--navy-deep); box-shadow: 0 0 0 6px rgb(201 162 76 / 0.15); }
    .year li:not(.past) .dot { background: var(--gold); }
    .year p { font-size: 16px; line-height: 1.4; color: var(--white); }
    .year li.past p, .year li.past time { opacity: 0.6; }

    .filters { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: var(--space-4); }
    .filters button { padding: 10px 18px; border: 1px solid var(--line); border-radius: 999px; background: var(--white); color: var(--navy-deep); font: inherit; font-size: 16px; font-weight: 600; cursor: pointer; transition: background 200ms, color 200ms, border-color 200ms; }
    .filters button:hover { border-color: var(--navy); }
    .filters button.on { background: var(--navy); border-color: var(--navy); color: var(--white); }
    .gallery { columns: 4 240px; column-gap: 16px; margin: var(--space-4) 0 0; padding: 0; list-style: none; }
    .gallery li { break-inside: avoid; margin-bottom: 16px; animation: in 500ms var(--ease-out) both; animation-delay: var(--d); }
    @keyframes in { from { opacity: 0; transform: translateY(14px) scale(0.98); } }
    .gallery button { position: relative; display: block; width: 100%; padding: 0; border: 0; border-radius: var(--radius-l); overflow: hidden; background: var(--navy-deep); cursor: zoom-in; }
    .gallery img { width: 100%; height: auto; transition: transform 700ms var(--ease-out), opacity 300ms; }
    .gallery button:hover img, .gallery button:focus-visible img { transform: scale(1.05); opacity: 0.85; }
    .cap { position: absolute; left: 12px; bottom: 12px; padding: 6px 14px; border-radius: 999px; background: rgb(11 24 56 / 0.8); color: var(--white); font-size: 14px; }

    .viewer { width: min(94vw, 1100px); max-height: 94vh; padding: 0; border: 0; border-radius: var(--radius-l); background: var(--navy-deep); color: var(--white); overflow: visible; }
    .viewer::backdrop { background: rgb(11 24 56 / 0.88); backdrop-filter: blur(4px); }
    .viewer[open] { animation: pop 320ms var(--ease-out); }
    @keyframes pop { from { opacity: 0; transform: scale(0.95); } }
    .viewer figure { display: grid; }
    .viewer img { width: 100%; max-height: 80vh; object-fit: contain; border-radius: var(--radius-l) var(--radius-l) 0 0; }
    .viewer figcaption { padding: 14px 22px 18px; font-family: var(--font-serif); font-size: 20px; border-top: 3px solid var(--gold); }
    .close, .nav { position: absolute; display: grid; place-items: center; width: 44px; height: 44px; border: 0; border-radius: 50%; background: var(--white); color: var(--navy-deep); font-size: 30px; line-height: 1; cursor: pointer; box-shadow: 0 10px 24px rgb(0 0 0 / 0.3); }
    .close { top: -14px; right: -14px; background: var(--gold); }
    .nav { top: 45%; }
    .nav-prev { left: 12px; }
    .nav-next { right: 12px; }
    .close:hover, .nav:hover { background: var(--navy); color: var(--white); }

    .post a { display: grid; height: 100%; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius-l); background: var(--white); color: inherit; text-decoration: none; transition: transform 300ms var(--ease-out), box-shadow 300ms var(--ease-out); }
    .post a:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgb(11 24 56 / 0.1); }
    .post img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; }
    .post .body { display: grid; gap: 8px; align-content: start; padding: 22px 24px 26px; }
    .post time { font-size: 14px; color: var(--ink-soft); }
    .post strong { font-family: var(--font-serif); font-size: 21px; line-height: 1.3; color: var(--navy-deep); }
    .post .more { display: inline-flex; align-items: center; gap: 8px; margin-top: 6px; font-weight: 700; color: var(--gold-text); }

    @media (max-width: 1080px) {
      .next { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .year { grid-template-columns: repeat(4, minmax(0, 1fr)); row-gap: 32px; }
      .year::before { display: none; }
    }
    @media (max-width: 640px) {
      .next { grid-template-columns: 1fr; }
      .year { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .nav { top: auto; bottom: 64px; }
    }
    @media (prefers-reduced-motion: reduce) { .gallery li, .viewer[open] { animation: none; } }
  `,
})
export class HappeningsPage {
  protected readonly labels = KIND_LABELS;
  protected readonly today = new Date().toISOString().slice(0, 10);
  protected readonly next = upcoming(new Date(), ['event', 'ptm', 'day', 'break'], 6);
  protected readonly milestones = MILESTONES;
  protected readonly cats = CATS;
  protected readonly cat = signal<Cat | 'all'>('all');
  protected readonly shown = computed(() => (this.cat() === 'all' ? PHOTOS : PHOTOS.filter((p) => p.cat === this.cat())));
  protected readonly current = signal<Photo | null>(null);
  protected readonly posts = POSTS.slice(0, 3);
  private readonly viewer = viewChild.required<ElementRef<HTMLDialogElement>>('viewer');

  protected open(p: Photo): void {
    this.current.set(p);
    this.viewer().nativeElement.showModal();
  }

  protected step(dir: number): void {
    const list = this.shown();
    const i = list.findIndex((p) => p.src === this.current()?.src);
    this.current.set(list[(i + dir + list.length) % list.length]);
  }

  protected close(): void {
    this.viewer().nativeElement.close();
  }

  protected onBackdrop(e: MouseEvent): void {
    if (e.target === this.viewer().nativeElement) this.close();
  }
}
