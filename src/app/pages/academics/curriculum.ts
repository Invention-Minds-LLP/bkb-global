import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { Particles } from '../../shared/particles';
import { RevealDirective } from '../../shared/reveal.directive';
import { SmileSection } from '../home/sections/smile-section';

/* All text from the school's Curriculum page. */
const METHODS = [
  'Creative worksheets', 'Observation and experiments', 'Research and exploration', 'Model making',
  'Group discussion and seminars', 'Role play and debate', 'Self and peer assessment', 'Mentoring and monitoring',
];

const CHARACTER = [
  { title: 'Life sketches of great personalities', text: 'The lives of towering personalities shape children’s character with human values, compassion, love and patriotism.', icon: 'star' },
  { title: 'Storytelling and drama', text: 'Story narration, dramatisation and puppetry build a strong personality through play.', icon: 'book' },
  { title: 'Story albums and toys museum', text: 'Audio-visual aids, story albums and a toys museum bring lessons to life.', icon: 'camera' },
];

const TRADITIONS = ['Aksharabhyasam and Vidyarambham', 'Agnihotram', 'Saraswati Vandana', 'Meditation', 'Chanting of slokas',
  'Bhagavad Gita', 'Veda mantras', 'Yogasanas and pranayama'];

@Component({
  selector: 'app-curriculum-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, RouterLink, Icon, SmileSection],
  template: `
    <app-page-hero title="Curriculum & BKG-SMILE" kicker="Academics" image="classwork-from-above.jpg" focus="50% 50%"
      lede="A creative, innovative and insightful CBSE curriculum that prepares children for the 21st century. We believe in reaching the mind through the heart."
      [crumbs]="[{ label: 'Academics', link: '/academics' }, { label: 'Curriculum & BKG-SMILE' }]" />

    <app-smile-section />

    <section class="pg-section" aria-labelledby="teach-title">
      <div class="wrap pg-split">
        <div>
          <p class="eyebrow" appReveal revealFrom="left">How we teach</p>
          <h2 class="section-title" id="teach-title" appReveal="80" revealFrom="left">Children enjoy learning with no boundaries</h2>
          <div class="prose text" appReveal="140" revealFrom="left">
            <p>Collaborative learning, in a mentoring and monitoring environment, keeps the approach child-friendly.
              These activities are held regularly, and self and peer assessment raises each child’s confidence and
              ability to learn through reflection.</p>
            <p>Our classrooms encourage questioning, enquiry and independent thinking, with organised life skills, a
              scientific temper and a solution-oriented outlook.</p>
          </div>
          <ul class="pg-list two methods">
            @for (m of methods; track m; let i = $index) { <li appReveal="{{ 160 + i * 60 }}" revealFrom="left">{{ m }}</li> }
          </ul>
        </div>
        <figure class="pg-photo" appReveal="150" revealFrom="right">
          <img src="images/bkg/telescope-students.jpg" width="1600" height="901" loading="lazy"
            alt="Two senior students with notebooks at the school telescope on the rooftop, the Sandur hills behind" />
        </figure>
      </div>
    </section>

    <section class="pg-section navy has-particles" aria-labelledby="character-title">
      <app-particles [density]="1.1" [opacity]="0.55" />
      <div class="wrap">
        <div class="pg-head">
          <p class="eyebrow" appReveal>Character</p>
          <h2 class="section-title light" id="character-title" appReveal="80">Building a strong personality, almost without noticing</h2>
        </div>
        <ul class="pg-cards three">
          @for (c of character; track c.title; let i = $index) {
            <li class="pg-card" appReveal="{{ i * 130 }}" revealFrom="flip">
              <span class="pg-icon"><app-icon [name]="c.icon" /></span>
              <h3>{{ c.title }}</h3>
              <p>{{ c.text }}</p>
            </li>
          }
        </ul>
        <p class="emotional" appReveal="200">The emotional life of the school is full of visual and performing arts. Indoor
          and outdoor games, with a balanced diet, keep children physically fit, confident, mentally sound and happy.</p>
      </div>
    </section>

    <section class="pg-section" aria-labelledby="tradition-title">
      <div class="wrap pg-split reverse">
        <div>
          <p class="eyebrow" appReveal revealFrom="right">Rooted in tradition</p>
          <h2 class="section-title" id="tradition-title" appReveal="80" revealFrom="right">Serenity, joy and beauty</h2>
          <p class="section-lede" appReveal="140" revealFrom="right">A child enters the temple of knowledge through Aksharabhyasam and
            Vidyarambham, a symbol of our rich tradition. Every day is touched by practices that bring calm and focus.</p>
          <ul class="chips">
            @for (t of traditions; track t; let i = $index) { <li appReveal="{{ 160 + i * 60 }}" revealFrom="zoom">{{ t }}</li> }
          </ul>
        </div>
        <div class="pair" appReveal="120" revealFrom="left">
          <img src="images/bkg/meditation-boys.jpg" width="1600" height="1067" loading="lazy"
            alt="Boys with folded hands at prayer in the meditation hall" />
          <img src="images/bkg/meditation-girls.jpg" width="1600" height="1066" loading="lazy"
            alt="Girls meditating with closed eyes in the hall" />
        </div>
      </div>
    </section>

    <section class="pg-section paper tight" aria-label="Explore the stages">
      <div class="wrap stages-links">
        <p appReveal>See how the curriculum works at each stage:</p>
        <a class="btn btn-outline" routerLink="/academics/early-years" appReveal="60">Early Years</a>
        <a class="btn btn-outline" routerLink="/academics/primary" appReveal="120">Primary</a>
        <a class="btn btn-outline" routerLink="/academics/middle-high" appReveal="180">Middle & High School</a>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    :host { display: block; }
    .text { margin-top: var(--space-3); }
    .methods { margin-top: var(--space-4); }
    .emotional { margin-top: var(--space-5); max-width: 70ch; font-size: 18px; color: var(--on-navy-soft); }
    .chips { display: flex; flex-wrap: wrap; gap: 10px; margin: var(--space-4) 0 0; padding: 0; list-style: none; }
    .chips li { padding: 10px 18px; border-radius: 999px; background: var(--gold-soft); font-weight: 700; color: var(--navy-deep); }
    .pair { position: relative; padding-bottom: 18%; }
    .pair img { border-radius: var(--radius-l); object-fit: cover; box-shadow: 0 24px 48px rgb(11 24 56 / 0.14); }
    .pair img:first-child { width: 82%; aspect-ratio: 4 / 3; }
    .pair img:last-child { position: absolute; right: 0; bottom: 0; width: 52%; aspect-ratio: 4 / 3; border: 6px solid var(--white); }
    .stages-links { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
    .stages-links p { margin-right: 8px; font-family: var(--font-serif); font-size: 22px; color: var(--navy-deep); }
  `,
})
export class CurriculumPage {
  protected readonly methods = METHODS;
  protected readonly character = CHARACTER;
  protected readonly traditions = TRADITIONS;
}
