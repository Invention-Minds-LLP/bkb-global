import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CountUpDirective } from '../../shared/count-up.directive';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { Particles } from '../../shared/particles';
import { RevealDirective } from '../../shared/reveal.directive';

/* Text from the school's Why BKG and Our Mission & Vision pages. */
const AIMS = [
  { name: 'Learning', icon: 'book' },
  { name: 'Organising', icon: 'clock' },
  { name: 'Deciding', icon: 'star' },
  { name: 'Questioning', icon: 'bulb' },
  { name: 'Reasoning', icon: 'flask' },
  { name: 'Analysing', icon: 'globe' },
  { name: 'Team-building', icon: 'users' },
  { name: 'Communicating', icon: 'pencil' },
];

const FIGURES = [
  { value: 17, suffix: '', unit: 'acres', label: 'Campus in the hills of Sandur' },
  { value: 3, suffix: ' lakh', unit: 'sq ft', label: 'Of learning and residential space' },
  { value: 400, suffix: '', unit: 'm', label: 'Athletics track' },
  { value: 100, suffix: '%', unit: '', label: 'CBSE curriculum' },
];

const MORE = [
  { title: 'Chairman’s message', text: 'Sri B. Rudra Gouda on character, rural education and digital learning.', link: '/about/chairman', icon: 'pencil' },
  { title: 'Leadership', text: 'The founders and trustees of the BKG Group of Institutions.', link: '/about/leadership', icon: 'users' },
  { title: 'Campus & Sandur', text: 'A 17-acre campus in the “Ooty of Karnataka”, close to Hampi.', link: '/about/campus', icon: 'leaf' },
  { title: 'Virtual tour', text: 'Walk through the campus on video before you visit.', link: '/about/virtual-tour', icon: 'camera' },
];

@Component({
  selector: 'app-about-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, RouterLink, CountUpDirective, Icon],
  template: `
    <app-page-hero title="About BKG Global School" kicker="Our story" image="moment-yoga.jpg" focus="50% 55%"
      lede="A CBSE day and residential school for boys and girls in Sandur, built on one belief: education is not preparation for life, it is life itself."
      [crumbs]="[{ label: 'About' }]" />

    <section class="pg-section" aria-labelledby="story-title">
      <div class="wrap pg-split">
        <div>
          <p class="eyebrow" appReveal revealFrom="left">Why BKG</p>
          <h2 class="section-title" id="story-title" appReveal="80" revealFrom="left">Every child is recognised, nurtured and showcased</h2>
          <div class="prose story" appReveal="160" revealFrom="left">
            <p>The BKG Group started the BKG Group of Institutions in Sandur with a clear idea of what education is for:
              a holistic process that leads each student to their full potential.</p>
            <p>Education, for us, is about freeing the mind from bondage, fear and inhibition, and drawing out the potential
              that lives in every child. That is why the uniqueness of each student is recognised, nurtured and showcased
              at BKG.</p>
          </div>
        </div>
        <figure class="pg-photo" appReveal="150" revealFrom="right">
          <img src="images/bkg/campus-front.jpg" width="2400" height="1600" loading="lazy"
            alt="Aerial view of the BKG Global School main building and the circular garden in front of it" />
        </figure>
      </div>
    </section>

    <section class="pg-section navy has-particles" aria-labelledby="mv-title">
      <app-particles [density]="1.2" [opacity]="0.55" />
      <div class="wrap">
        <h2 class="visually-hidden" id="mv-title">Mission and vision</h2>
        <div class="mv">
          <article appReveal revealFrom="left">
            <p class="eyebrow">Our mission</p>
            <p class="pg-quote">“We maximise the potential of all, empowering independence, excellence and innovation by
              providing an effective and caring academic environment that nurtures real talent, and aim to create young,
              confident citizens with a sense of accountability towards society.”</p>
          </article>
          <article appReveal="180" revealFrom="right">
            <p class="eyebrow">Our vision</p>
            <p class="pg-quote big">“To be the most respected and honoured global educational pivot.”</p>
          </article>
        </div>
      </div>
    </section>

    <section class="pg-section" aria-labelledby="aims-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>What we aim for</p>
          <h2 class="section-title" id="aims-title" appReveal="80">Confident decision-makers, ready for global challenges</h2>
          <p class="section-lede" appReveal="140">Our aim is to make every student competent in eight abilities, and able to face the
            world with effective communication skills.</p>
        </div>
        <ul class="aims">
          @for (a of aims; track a.name; let i = $index) {
            <li appReveal="{{ i * 80 }}" revealFrom="flip">
              <span class="pg-icon"><app-icon [name]="a.icon" /></span>
              <span>{{ a.name }}</span>
            </li>
          }
        </ul>
        <p class="closing" appReveal="200">We nurture students to become global citizens who respect and appreciate different
          cultures and religions, and grow into self-motivated, independent, confident, decision-making leaders of tomorrow.</p>
      </div>
    </section>

    <section class="pg-figures has-particles" aria-label="BKG at a glance">
      <app-particles [density]="1.6" [opacity]="0.6" [scale]="0.9" />
      <ul class="wrap">
        @for (f of figures; track f.label; let i = $index) {
          <li appReveal="{{ i * 120 }}" revealFrom="zoom">
            <p class="value"><span [appCountUp]="f.value">{{ f.value }}</span>{{ f.suffix }} <small>{{ f.unit }}</small></p>
            <p class="label">{{ f.label }}</p>
          </li>
        }
      </ul>
    </section>

    <section class="pg-section paper" aria-labelledby="founder-title">
      <div class="wrap founder">
        <img src="images/bkg/founder.jpg" width="350" height="450" loading="lazy" appReveal revealFrom="left"
          alt="Sri B. Kumara Gouda, founder of the BKG Group" />
        <div appReveal="150" revealFrom="right">
          <p class="eyebrow">Founder’s philosophy</p>
          <h2 class="visually-hidden" id="founder-title">Founder’s philosophy</h2>
          <blockquote class="pg-quote">
            “The best teachers of humanity are the lives of great men.”
            <cite>Sri B. Kumara Gouda (1924–2009), Founder, BKG Group</cite>
          </blockquote>
        </div>
      </div>
    </section>

    <section class="pg-section" aria-labelledby="more-title">
      <div class="wrap">
        <div class="pg-head">
          <p class="eyebrow" appReveal>Explore</p>
          <h2 class="section-title" id="more-title" appReveal="80">More about BKG</h2>
        </div>
        <ul class="pg-cards">
          @for (m of more; track m.link; let i = $index) {
            <li appReveal="{{ i * 110 }}" revealFrom="up">
              <a class="pg-card card-link" [routerLink]="m.link">
                <span class="pg-icon"><app-icon [name]="m.icon" /></span>
                <h3>{{ m.title }}</h3>
                <p>{{ m.text }}</p>
                <span class="more">Read more
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
              </a>
            </li>
          }
        </ul>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    :host { display: block; }
    .story { margin-top: var(--space-3); }
    .mv { display: grid; grid-template-columns: 1.4fr 1fr; gap: clamp(32px, 6vw, 96px); align-items: center; }
    .mv .pg-quote { margin-top: var(--space-2); font-size: clamp(22px, 2vw, 28px); }
    .mv .pg-quote.big { font-size: clamp(30px, 3.2vw, 46px); color: var(--gold); }
    .aims { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; margin: 0; padding: 0; list-style: none; }
    .aims li {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 18px 20px;
      border: 1px solid var(--line);
      border-radius: var(--radius-l);
      font-family: var(--font-serif);
      font-size: 21px;
      font-weight: 600;
      color: var(--navy-deep);
      transition: border-color 250ms var(--ease-out), transform 250ms var(--ease-out);
    }
    .aims li:hover { border-color: var(--gold); transform: translateY(-3px); }
    .closing { margin: var(--space-5) auto 0; max-width: 68ch; text-align: center; font-size: 19px; color: var(--ink-soft); }
    .founder { display: grid; grid-template-columns: 200px 1fr; gap: clamp(28px, 5vw, 72px); align-items: center; max-width: 980px; }
    .founder img { width: 100%; height: auto; border-radius: var(--radius-l); filter: grayscale(1); box-shadow: 0 20px 40px rgb(11 24 56 / 0.15); }
    .founder .pg-quote { margin-top: var(--space-2); }
    .card-link { height: 100%; }
    @media (max-width: 960px) {
      .mv { grid-template-columns: 1fr; }
      .aims { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 560px) {
      .aims { grid-template-columns: 1fr; }
      .founder { grid-template-columns: 1fr; }
      .founder img { max-width: 180px; }
    }
  `,
})
export class AboutPage {
  protected readonly aims = AIMS;
  protected readonly figures = FIGURES;
  protected readonly more = MORE;
}
