import { Component } from '@angular/core';
import { RevealDirective } from '../../../shared/reveal.directive';

interface Moment {
  src: string;
  w: number;
  h: number;
  caption: string;
  alt: string;
}

/* BKG Global School event photographs (client's Figma and the school's shared photo folder). School photos only. */
const ROW_A: Moment[] = [
  { src: 'moment-assembly.jpg', w: 1400, h: 931, caption: 'Morning assembly', alt: 'The whole school seated in rows on the main ground for a mass assembly' },
  { src: 'moment-independence.jpg', w: 1600, h: 901, caption: 'Independence Day', alt: 'Students unfurling a giant tricolour on the ground during the Independence Day programme' },
  { src: 'moment-swimming.jpg', w: 1600, h: 901, caption: 'Aquatics display', alt: 'Students performing a synchronised display in the school swimming pool' },
  { src: 'moment-kalataranga.jpg', w: 818, h: 545, caption: 'Kalataranga', alt: 'Students in costume performing on the decorated Kalataranga stage' },
  { src: 'moment-yoga.jpg', w: 1400, h: 931, caption: 'International Yoga Day', alt: 'Girls in a yoga pose with arms raised, on mats on the lawn' },
  { src: 'moment-guests.jpg', w: 818, h: 545, caption: 'Honouring our guests', alt: 'Guests and staff in traditional shawls with folk dancers behind them' },
  { src: 'moment-graduation.jpg', w: 817, h: 545, caption: 'Graduation Day', alt: 'Graduating students in blazers holding certificates on the school steps' },
];
const ROW_B: Moment[] = [
  { src: 'moment-ncc.jpg', w: 817, h: 545, caption: 'NCC cadets', alt: 'NCC cadets in khaki uniforms posing on the school steps' },
  { src: 'moment-dance.jpg', w: 1200, h: 546, caption: 'Classical dance', alt: 'Students in classical dance costume posed on a red stage' },
  { src: 'moment-folk-dance.jpg', w: 1600, h: 1067, caption: 'Kannada Rajyotsava', alt: 'Girls in mirror-work costumes performing a folk dance on the open-air stage' },
  { src: 'moment-sports-day.jpg', w: 968, h: 545, caption: 'Annual Sports Day', alt: 'Guests in a flower-decorated jeep opening the Annual Sports Day' },
  { src: 'moment-tree-planting.jpg', w: 1600, h: 1200, caption: 'Van Mahotsav', alt: 'Students in blazers and staff gathered around a newly planted sapling' },
  { src: 'moment-mealtime-prayer.jpg', w: 1600, h: 901, caption: 'Prayer before meals', alt: 'Students in blazers with folded hands before lunch in the dining hall' },
  { src: 'moment-march.jpg', w: 817, h: 545, caption: 'March past', alt: 'Cadets marching in step along the campus road' },
  { src: 'moment-band.jpg', w: 512, h: 289, caption: 'Parade and band', alt: 'Cadets in ceremonial uniform marching on the track' },
  { src: 'moment-scouts.jpg', w: 384, h: 256, caption: 'Scouts & guides', alt: 'Students in blue scout uniforms lined up on the school steps' },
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
