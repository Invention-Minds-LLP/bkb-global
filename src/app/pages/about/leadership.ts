import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { PageHero } from '../../shared/page-hero';
import { Particles } from '../../shared/particles';
import { RevealDirective } from '../../shared/reveal.directive';

interface Person {
  name: string;
  role: string;
  photo?: string;
  initials: string;
  note?: string;
  link?: { label: string; to: string };
}

/* Names and roles from the school's Leadership page and the Chairman's message. */
const PEOPLE: Person[] = [
  { name: 'Sri B. Kumara Gouda', role: 'Founder, BKG Group', note: '1924–2009', photo: 'images/bkg/founder.jpg', initials: 'KG' },
  { name: 'Smt. B. Kamalamma', role: 'Founder', photo: 'images/bkg/people/founder-b-kamalamma.jpg', initials: 'BK' },
  { name: 'Sri B. Rudra Gouda', role: 'Chairman & Managing Trustee', photo: 'images/bkg/chairman-portrait.webp', initials: 'RG',
    link: { label: 'Read his message', to: '/about/chairman' } },
  { name: 'Sri B. Naganagouda', role: 'Trustee', photo: 'images/bkg/people/trustee-b-naganagouda.jpg', initials: 'BN' },
  { name: 'Sri B. K. Basavaraj', role: 'Trustee', photo: 'images/bkg/people/trustee-bk-basavaraj.jpg', initials: 'KB' },
  { name: 'Sri K V Mohan Rao', role: 'Principal', note: 'M.Sc, B.Ed', initials: 'MR' },
];

@Component({
  selector: 'app-leadership-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, RouterLink],
  template: `
    <app-page-hero title="People who make a difference" kicker="Leadership" image="school-assembly-aerial.jpg" focus="50% 55%"
      lede="The founders and trustees who guide BKG Global School and the BKG Group of Institutions in Sandur."
      [crumbs]="[{ label: 'About', link: '/about' }, { label: 'Leadership' }]" />

    <section class="pg-section" aria-labelledby="people-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Founders and trustees</p>
          <h2 class="section-title" id="people-title" appReveal="80">The BKG family</h2>
        </div>
        <ul class="people">
          @for (p of people; track p.name; let i = $index) {
            <li class="person" appReveal="{{ i * 110 }}" revealFrom="flip">
              <div class="frame" [class.cutout]="p.photo?.endsWith('.webp')">
                @if (p.photo) {
                  <img [src]="p.photo" [alt]="p.name" loading="lazy" />
                } @else {
                  <span class="mono" aria-hidden="true">{{ p.initials }}</span>
                }
              </div>
              <h3>{{ p.name }}</h3>
              <p class="role">{{ p.role }}</p>
              @if (p.note) { <p class="note">{{ p.note }}</p> }
              @if (p.link) { <a class="link" [routerLink]="p.link.to">{{ p.link.label }}</a> }
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section navy has-particles" aria-labelledby="legacy-title">
      <app-particles [density]="1.1" [opacity]="0.55" />
      <div class="wrap legacy">
        <p class="eyebrow" appReveal>Our founder’s legacy</p>
        <blockquote class="pg-quote" appReveal="100" revealFrom="zoom">
          “The best teachers of humanity are the lives of great men.”
          <cite>Sri B. Kumara Gouda, Founder, BKG Group</cite>
        </blockquote>
        <p class="text" appReveal="200">That is why the life sketches of great Indian and world personalities are part of
          the BKG curriculum: to shape children’s character with human values, compassion, love and patriotism.</p>
        <a class="btn btn-gold" routerLink="/academics/curriculum" appReveal="260">See the curriculum</a>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    :host { display: block; }
    .people { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr)); gap: 28px; margin: 0; padding: 0; list-style: none; }
    .person { text-align: center; }
    .frame {
      position: relative;
      width: min(100%, 200px);
      aspect-ratio: 1;
      margin: 0 auto var(--space-3);
      border-radius: 50%;
      overflow: hidden;
      background: var(--navy);
      box-shadow: 0 0 0 4px var(--white), 0 0 0 5.5px var(--gold), 0 20px 40px rgb(11 24 56 / 0.15);
      transition: transform 300ms var(--ease-out);
    }
    .person:hover .frame { transform: translateY(-4px); }
    .frame img { width: 100%; height: 100%; object-fit: cover; object-position: top; }
    .frame.cutout { background: radial-gradient(70% 50% at 50% 25%, rgb(201 162 76 / 0.4), transparent 70%), linear-gradient(180deg, #e9edf6, #c9d2e8 45%, var(--navy)); }
    .mono {
      display: grid;
      place-items: center;
      width: 100%;
      height: 100%;
      font-family: var(--font-serif);
      font-size: 56px;
      font-style: italic;
      color: var(--gold);
      background: radial-gradient(circle at 50% 30%, var(--navy) 0%, var(--navy-deep) 100%);
    }
    .person h3 { font-size: 23px; }
    .role { margin-top: 4px; font-size: 15px; font-weight: 700; color: var(--gold-text); }
    .note { font-size: 14px; color: var(--ink-soft); }
    .link { display: inline-block; margin-top: 8px; font-weight: 700; color: var(--navy); }
    .legacy { max-width: 860px; text-align: center; }
    .legacy .pg-quote { margin-top: var(--space-2); font-size: clamp(30px, 3.4vw, 48px); }
    .legacy .text { margin: var(--space-3) auto var(--space-4); max-width: 60ch; color: var(--on-navy-soft); font-size: 18px; }
  `,
})
export class LeadershipPage {
  protected readonly people = PEOPLE;
}
