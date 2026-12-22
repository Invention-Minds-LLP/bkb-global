import { Component } from '@angular/core';
import { CtaBand } from '../../../../../../src/app/shared/cta-band';
import { Icon } from '../../../../../../src/app/shared/icon';
import { PageHero } from '../../../../../../src/app/shared/page-hero';
import { Particles } from '../../../../../../src/app/shared/particles';
import { RevealDirective } from '../../../../../../src/app/shared/reveal.directive';
import { DISTANCES, FACILITIES } from '../../pu-data';

/* Photos of the shared BKG campus from the Campus page of bkgpucollege.com. */
const AMENITIES = [
  { src: 'images/pu/campus-building.jpg', w: 1600, h: 1200, title: 'Academic blocks', alt: 'The red-brick and white academic blocks under a blue sky' },
  { src: 'images/pu/girls-hostel.jpg', w: 1600, h: 1200, title: 'Hostel rooms', alt: 'A hostel room with beds and wardrobes' },
  { src: 'images/bkg/campus-boys-hostel.jpg', w: 1400, h: 1371, title: 'Hostel study desks', alt: 'A hostel room with beds, study desks and wardrobes' },
  { src: 'images/pu/amphitheatre.jpg', w: 1600, h: 1200, title: 'Amphitheatre', alt: 'The open-air amphitheatre between campus buildings' },
  { src: 'images/pu/sports-centre.jpg', w: 1600, h: 901, title: 'Sports centre', alt: 'The indoor sports hall' },
  { src: 'images/pu/swimming-pool.jpg', w: 1600, h: 1200, title: 'Swimming pool', alt: 'The swimming pool' },
  { src: 'images/pu/dining-hall.jpg', w: 1600, h: 1200, title: 'Dining hall', alt: 'Rows of steel tables in the dining hall' },
  { src: 'images/pu/guest-house.jpg', w: 1600, h: 901, title: 'The campus from above', alt: 'Aerial view of the campus buildings with the Sandur hills behind' },
];

@Component({
  selector: 'app-pu-campus-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, Icon],
  template: `
    <app-page-hero title="Campus & Sandur" kicker="About" image="sandur.jpg" focus="50% 55%"
      lede="A 17-acre residential campus among the green hills of Sandur, the “Ooty of Karnataka”."
      [crumbs]="[{ label: 'About', link: '/about' }, { label: 'Campus & Sandur' }]" />

    <section class="pg-section" aria-labelledby="sandur-title">
      <div class="wrap pg-split">
        <div>
          <blockquote class="pg-quote" appReveal revealFrom="left">“See Sandur in September.”<cite>Mahatma Gandhi</cite></blockquote>
          <h2 class="section-title" id="sandur-title" appReveal="80" revealFrom="left">About Sandur</h2>
          <div class="prose" appReveal="140" revealFrom="left">
            <p>Sandur is a town in Ballari district, Karnataka, famous for the 8th-century Parvathi Temple built by the
              Badami Chalukyas and the 10th-century Kumaraswamy Temple of the Rashtrakutas, on the Swamimalai hills at about
              900 metres.</p>
            <p>Like the villages around it (Krishna Nagar, Ramgad, Devagiri and Donimalai), it is set among green mountains,
              valleys and deep gorges. The climate is pleasant and cool, which is why Sandur is known as the “Ooty of
              Karnataka”. Hampi, a World Heritage Site, is close by.</p>
          </div>
        </div>
        <div appReveal revealFrom="right">
          <h3 class="dist-title">Getting here</h3>
          <dl class="pg-facts">
            @for (d of distances; track d.place) { <div><dt>{{ d.place }}</dt><dd>{{ d.km }} km</dd></div> }
          </dl>
        </div>
      </div>
    </section>

    <section class="pg-section navy has-particles" aria-labelledby="fac-title">
      <app-particles [density]="1.1" [opacity]="0.55" />
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>On campus</p>
          <h2 class="section-title light" id="fac-title" appReveal="80">Spaces to study, practise and grow</h2>
        </div>
        <ul class="fac">
          @for (f of facilities; track f.text; let i = $index) {
            <li appReveal="{{ i * 60 }}" [revealFrom]="i % 2 ? 'right' : 'left'"><span class="pg-icon"><app-icon [name]="f.icon" /></span>{{ f.text }}</li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section" aria-labelledby="amen-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Campus amenities</p>
          <h2 class="section-title" id="amen-title" appReveal="80">Around the campus</h2>
        </div>
        <ul class="gallery">
          @for (a of amenities; track a.src; let i = $index) {
            <li appReveal="{{ (i % 4) * 90 }}" revealFrom="zoom">
              <figure>
                <img [src]="a.src" [width]="a.w" [height]="a.h" [alt]="a.alt" loading="lazy" />
                <figcaption>{{ a.title }}</figcaption>
              </figure>
            </li>
          }
        </ul>
      </div>
    </section>

    <app-cta-band heading="See the campus for yourself" />
  `,
  styles: `
    :host { display: block; }
    .pg-quote { margin-bottom: var(--space-4); }
    .dist-title { margin-bottom: var(--space-3); font-size: 26px; }
    .fac { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 28px; max-width: 980px; margin: 0 auto; padding: 0; list-style: none; }
    .fac li { display: flex; align-items: center; gap: 16px; padding: 14px 0; border-bottom: 1px solid rgb(255 255 255 / 0.14); font-size: 18px; color: var(--white); }
    .gallery { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; margin: 0; padding: 0; list-style: none; }
    .gallery figure { position: relative; margin: 0; overflow: hidden; border-radius: var(--radius-l); }
    .gallery img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform 700ms var(--ease-out); }
    .gallery figure:hover img { transform: scale(1.05); }
    .gallery figcaption {
      position: absolute; left: 0; right: 0; bottom: 0; padding: 28px 16px 12px;
      background: linear-gradient(0deg, rgb(11 24 56 / 0.85), transparent); color: var(--white); font-weight: 700;
    }
    @media (max-width: 960px) { .gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (max-width: 700px) { .fac { grid-template-columns: 1fr; } }
    @media (max-width: 460px) { .gallery { grid-template-columns: 1fr; } }
  `,
})
export class PuCampusPage {
  protected readonly distances = DISTANCES;
  protected readonly facilities = FACILITIES;
  protected readonly amenities = AMENITIES;
}
