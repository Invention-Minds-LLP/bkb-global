import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../../../../../src/app/shared/cta-band';
import { Icon } from '../../../../../../src/app/shared/icon';
import { PageHero } from '../../../../../../src/app/shared/page-hero';
import { Particles } from '../../../../../../src/app/shared/particles';
import { RevealDirective } from '../../../../../../src/app/shared/reveal.directive';

/* Text from the home and leadership pages of bkgpucollege.com and the admission flyers. */
const PILLARS = [
  { icon: 'users', title: 'In-house faculty', text: 'The same in-house faculty teach the PU board syllabus and prepare students for the entrance exams.' },
  { icon: 'flask', title: 'Integrated programmes', text: 'JEE, NEET, KCET, NATA and IISER preparation for Science; CA, CMA and CS Foundation for Commerce.' },
  { icon: 'clock', title: 'Tested every week', text: 'A PU-level test every Friday and a competitive model exam every Monday, with results shared with parents.' },
  { icon: 'home', title: 'Day and residential', text: 'Separate hostels for boys and girls, with extended study hours monitored by senior lecturers.' },
  { icon: 'star', title: 'Scholarships', text: 'Up to 100% of the tuition fee waived for talented students from financially less privileged families.' },
  { icon: 'shield', title: 'Article 371(J)', text: 'The college is in the Kalyana Karnataka region, so Article 371(J) and rural reservation apply.' },
];

const PEOPLE = [
  { name: 'Sri B. Kumara Gouda', role: 'Founder, BKG Group', note: '1924–2009', photo: 'images/bkg/founder.jpg' },
  { name: 'Smt. B. Kamalamma', role: 'Founder', photo: 'images/bkg/people/founder-b-kamalamma.jpg' },
  { name: 'Sri B. Rudra Gouda', role: 'Chairman & Managing Trustee', photo: 'images/bkg/chairman-portrait.webp', link: true },
  { name: 'Sri B. Naganagouda', role: 'Trustee', photo: 'images/bkg/people/trustee-b-naganagouda.jpg' },
  { name: 'Sri B. K. Basavaraj', role: 'Trustee', photo: 'images/bkg/people/trustee-bk-basavaraj.jpg' },
];

@Component({
  selector: 'app-pu-about-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, Icon, RouterLink],
  template: `
    <app-page-hero title="About BKG PU College" kicker="About" image="images/pu/about-students.jpg" focus="50% 45%"
      lede="A day and residential PU college for boys and girls in Sandur, run by the BKG Group of Institutions."
      [crumbs]="[{ label: 'About' }]" />

    <section class="pg-section" aria-labelledby="who-title">
      <div class="wrap pg-split">
        <div>
          <p class="eyebrow" appReveal revealFrom="left">Who we are</p>
          <h2 class="section-title" id="who-title" appReveal="80" revealFrom="left">Learning for life</h2>
          <div class="prose" appReveal="140" revealFrom="left">
            <p>BKG PU College aims to provide a stimulating learning environment of very high standards within the formal
              State curriculum. We believe that college life should be valued not for itself, but as a preparation for
              adulthood.</p>
            <p>Our students learn from experienced, dedicated, caring, committed and creative faculty and staff, who
              understand learners and trust them to learn and excel. Our teachers are role models for young minds.</p>
            <p>The college leadership and teachers are our pillars of strength. We believe in reaching the mind through the
              heart, to make learning joyful and insightful, and we want to be creators of knowledge rather than its
              disseminators. Our curriculum is a broad-based mix of scholastic and co-scholastic learning.</p>
          </div>
        </div>
        <figure class="pg-photo" appReveal revealFrom="right">
          <img src="images/pu/chemistry-lab.jpg" width="1600" height="1066" loading="lazy"
            alt="PU students in lab coats carrying out an experiment in the laboratory" />
          <figcaption>Chemistry laboratory</figcaption>
        </figure>
      </div>
    </section>

    <section class="pg-section navy has-particles" aria-labelledby="apart-title">
      <app-particles [density]="1.1" [opacity]="0.55" />
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Why BKG PU College</p>
          <h2 class="section-title light" id="apart-title" appReveal="80">What students and parents can count on</h2>
        </div>
        <ul class="pg-cards three">
          @for (p of pillars; track p.title; let i = $index) {
            <li class="pg-card" appReveal="{{ (i % 3) * 110 }}" revealFrom="flip">
              <span class="pg-icon"><app-icon [name]="p.icon" /></span>
              <h3>{{ p.title }}</h3>
              <p>{{ p.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section" aria-labelledby="people-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Leadership</p>
          <h2 class="section-title" id="people-title" appReveal="80">People who make a difference</h2>
        </div>
        <ul class="people">
          @for (p of people; track p.name; let i = $index) {
            <li class="person" appReveal="{{ i * 110 }}" revealFrom="flip">
              <div class="frame" [class.cutout]="p.photo.endsWith('.webp')"><img [src]="p.photo" [alt]="p.name" loading="lazy" /></div>
              <h3>{{ p.name }}</h3>
              <p class="role">{{ p.role }}</p>
              @if (p.note) { <p class="note">{{ p.note }}</p> }
              @if (p.link) { <a class="link" routerLink="/about/chairman">Read his message</a> }
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section paper has-particles" aria-labelledby="legacy-title">
      <app-particles rgb="156, 122, 44" [density]="0.9" [opacity]="0.4" />
      <div class="wrap legacy">
        <p class="eyebrow" appReveal id="legacy-title">Our founder’s legacy</p>
        <blockquote class="pg-quote" appReveal="100" revealFrom="zoom">
          “The best teachers of humanity are the lives of great men.”
          <cite>Charles Henry Fowler, quoted by Sri B. Kumara Gouda, Founder, BKG Group</cite>
        </blockquote>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    :host { display: block; }
    .pg-photo figcaption { margin-top: 10px; }
    .people { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr)); gap: 28px; margin: 0; padding: 0; list-style: none; }
    .person { text-align: center; }
    .frame {
      width: min(100%, 180px); aspect-ratio: 1; margin: 0 auto var(--space-3); border-radius: 50%; overflow: hidden; background: var(--navy);
      box-shadow: 0 0 0 4px var(--white), 0 0 0 5.5px var(--gold), 0 20px 40px rgb(11 24 56 / 0.15);
      transition: transform 300ms var(--ease-out);
    }
    .person:hover .frame { transform: translateY(-4px); }
    .frame img { width: 100%; height: 100%; object-fit: cover; object-position: top; }
    .frame.cutout { background: radial-gradient(70% 50% at 50% 25%, rgb(201 162 76 / 0.4), transparent 70%), linear-gradient(180deg, #e9edf6, #c9d2e8 45%, var(--navy)); }
    .person h3 { font-size: 22px; }
    .role { margin-top: 4px; font-size: 15px; font-weight: 700; color: var(--gold-text); }
    .note { font-size: 14px; color: var(--ink-soft); }
    .link { display: inline-block; margin-top: 8px; font-weight: 700; color: var(--navy); }
    .legacy { max-width: 860px; text-align: center; }
    .legacy .pg-quote { margin-top: var(--space-2); font-size: clamp(30px, 3.4vw, 48px); }
  `,
})
export class PuAboutPage {
  protected readonly pillars = PILLARS;
  protected readonly people = PEOPLE;
}
