import { Component } from '@angular/core';
import { RevealDirective } from '../../../shared/reveal.directive';

interface Moment {
  src: string;
  w: number;
  h: number;
  caption: string;
  alt: string;
}

/* BKG Global School photographs from the 2026 photoshoot. School photos only. */
const ROW_A: Moment[] = [
  { src: 'moment-assembly.jpg', w: 1600, h: 1064, caption: 'Morning assembly', alt: 'The school seated in rows in the central courtyard for morning assembly' },
  { src: 'moment-independence.jpg', w: 1600, h: 901, caption: 'Assembly line-up', alt: 'Students and pre-primary children lined up in the courtyard for assembly' },
  { src: 'moment-swimming.jpg', w: 1600, h: 901, caption: 'Swimming', alt: 'Students swimming lengths in the school pool' },
  { src: 'moment-kalataranga.jpg', w: 1600, h: 1066, caption: 'Speaking at assembly', alt: 'A student speaking at the lectern during assembly' },
  { src: 'moment-yoga.jpg', w: 1600, h: 1064, caption: 'Yoga at dusk', alt: 'Students with folded hands during an evening yoga session under the floodlights' },
  { src: 'moment-guests.jpg', w: 1600, h: 1066, caption: 'School bus', alt: 'A school bus on the campus drive' },
  { src: 'moment-graduation.jpg', w: 1600, h: 1067, caption: 'Ready for the day', alt: 'Boys in school blazers lined up at the entrance' },
];
const ROW_B: Moment[] = [
  { src: 'moment-ncc.jpg', w: 1600, h: 1067, caption: 'NCC parade', alt: 'NCC cadets marching in step on the parade ground' },
  { src: 'moment-dance.jpg', w: 1600, h: 728, caption: 'Badminton', alt: 'Two students playing badminton in the indoor hall' },
  { src: 'moment-folk-dance.jpg', w: 1600, h: 1067, caption: 'Kabaddi', alt: 'Boys playing kabaddi on the school ground' },
  { src: 'moment-sports-day.jpg', w: 1600, h: 901, caption: 'Skating', alt: 'Students roller-skating along the campus avenue' },
  { src: 'moment-tree-planting.jpg', w: 1600, h: 1200, caption: 'Reading outdoors', alt: 'Boys in blazers reading together on the lawn' },
  { src: 'lunch-together.jpg', w: 1600, h: 901, caption: 'Lunch time', alt: 'Pre-primary children having lunch together at their classroom tables' },
  { src: 'moment-march.jpg', w: 1600, h: 1067, caption: 'Scouts & Guides parade', alt: 'Scouts and Guides on parade in front of the academic block' },
  { src: 'moment-band.jpg', w: 1600, h: 903, caption: 'NCC cadets', alt: 'NCC cadets lined up on the ground in front of the school' },
  { src: 'moment-scouts.jpg', w: 1600, h: 1067, caption: 'Scouts & Guides', alt: 'Scouts in uniform standing in line' },
];

@Component({
  selector: 'app-moments-section',
  imports: [RevealDirective],
  template: `
    <section class="moments" aria-labelledby="moments-title">
      <div class="wrap head">
        <h2 class="section-title" id="moments-title" appReveal revealFrom="left">Moments at BKG</h2>
        <p class="section-lede" appReveal="120" revealFrom="right">Assemblies, ceremonies, stage and sport: a year at
          BKG is full of days our students remember.</p>
      </div>

      <div class="rows">
        @for (row of rows; track $index; let r = $index) {
          <div class="track" [class.reverse]="r === 1">
            <ul class="belt">
              @for (copy of [0, 1]; track copy) {
                @for (m of row; track m.src) {
                  <li [attr.aria-hidden]="copy === 1 ? 'true' : null">
                    <figure>
                      <img [src]="'images/bkg/' + m.src" [width]="m.w" [height]="m.h" [alt]="copy === 1 ? '' : m.alt" loading="lazy" />
                      <figcaption>{{ m.caption }}</figcaption>
                    </figure>
                  </li>
                }
              }
            </ul>
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .moments { padding: var(--space-6) 0; background: var(--paper); overflow: hidden; }
    .head {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-4);
      align-items: end;
      padding: 0 var(--gutter);
      box-sizing: content-box;
    }
    .head .section-lede { margin-top: 0; }
    .rows { display: grid; gap: 20px; margin-top: var(--space-5); }
    .track {
      overflow: hidden;
      mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
    }
    .belt {
      display: flex;
      gap: 20px;
      width: max-content;
      margin: 0;
      padding: 0;
      list-style: none;
      animation: slide 70s linear infinite;
    }
    .reverse .belt { animation-direction: reverse; animation-duration: 80s; }
    .track:hover .belt { animation-play-state: paused; }
    @keyframes slide { to { transform: translateX(calc(-50% - 10px)); } }
    figure {
      position: relative;
      height: clamp(180px, 22vw, 280px);
      overflow: hidden;
      border-radius: var(--radius-l);
      background: var(--navy-deep);
    }
    img { height: 100%; width: auto; object-fit: cover; transition: transform 900ms var(--ease-out), opacity 400ms; }
    figcaption {
      position: absolute;
      left: 12px;
      bottom: 12px;
      padding: 6px 14px;
      border-radius: 999px;
      background: rgb(11 24 56 / 0.78);
      color: var(--white);
      font-size: 15px;
      transform: translateY(8px);
      opacity: 0;
      transition: opacity 300ms var(--ease-out), transform 300ms var(--ease-out);
    }
    figure:hover img { transform: scale(1.06); }
    figure:hover figcaption { opacity: 1; transform: none; }
    @media (hover: none) { figcaption { opacity: 1; transform: none; } }
    @media (max-width: 760px) { .head { grid-template-columns: 1fr; } }
    @media (prefers-reduced-motion: reduce) {
      .belt { animation: none; }
      .track { overflow-x: auto; }
    }
  `,
})
export class MomentsSection {
  protected readonly rows = [ROW_A, ROW_B];
}
