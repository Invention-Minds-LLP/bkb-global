import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { Particles } from '../../shared/particles';
import { RevealDirective } from '../../shared/reveal.directive';
import { StageNav } from './stage-nav';

/* Text from the school's Key Stage 2 (Grade 6 to 10) page and the KKare page. */
const ACTIVITIES = ['Seminars', 'Elocution', 'Quiz', 'Role play', 'Calligraphy', 'Declamation', 'Recitation',
  'Group discussion', 'Debate', 'Experiments', 'Exploration'];

const PILLARS = [
  { title: 'Thinking for themselves', icon: 'bulb',
    text: 'A vibrant, psychologically enabling environment that encourages collaboration, curiosity, questioning, observation, research and independent thinking, broadening scientific temper and global outlook.' },
  { title: 'The project method', icon: 'pencil',
    text: 'Projects in the formative years build creativity, confidence and communication skills.' },
  { title: 'Mentoring and assessment', icon: 'users',
    text: 'Collaborative learning with a mentoring and monitoring system, and peer and self assessment.' },
  { title: 'Board and competitive exams', icon: 'cap',
    text: 'The CBSE board syllabus is taught with a competitive approach, with an optional JEE/NEET programme from Grade 6.' },
];

@Component({
  selector: 'app-middle-high-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, Icon, StageNav, RouterLink],
  template: `
    <app-page-hero title="Middle & High School: Class 6 to 10" kicker="Stages III and IV · Key Stage 2" image="smile-models.jpg" focus="50% 40%"
      lede="Collaborative learning, projects and debate build the curiosity, confidence and discipline that carry students through the CBSE board years."
      [crumbs]="[{ label: 'Academics', link: '/academics' }, { label: 'Middle & High School' }]" />

    <section class="pg-section" aria-labelledby="pillars-title">
      <div class="wrap">
        <div class="pg-head">
          <p class="eyebrow" appReveal>Class 6 to 10</p>
          <h2 class="section-title" id="pillars-title" appReveal="80">An intellectually rich classroom</h2>
        </div>
        <ul class="pg-cards">
          @for (p of pillars; track p.title; let i = $index) {
            <li class="pg-card" appReveal="{{ i * 110 }}" revealFrom="flip">
              <span class="pg-icon"><app-icon [name]="p.icon" /></span>
              <h3>{{ p.title }}</h3>
              <p>{{ p.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section navy has-particles" aria-labelledby="activities-title">
      <app-particles [density]="1.1" [opacity]="0.55" />
      <div class="wrap pg-split">
        <div>
          <p class="eyebrow" appReveal revealFrom="left">Beyond the textbook</p>
          <h2 class="section-title light" id="activities-title" appReveal="80" revealFrom="left">Activities that sharpen the mind</h2>
          <p class="section-lede light" appReveal="140" revealFrom="left">These activities build each child’s intellectual and
            psychological abilities. Visits to places of historical and scientific importance make learning insightful,
            impactful and memorable.</p>
        </div>
        <ul class="acts">
          @for (a of activities; track a; let i = $index) { <li appReveal="{{ i * 50 }}" revealFrom="zoom">{{ a }}</li> }
        </ul>
      </div>
    </section>

    <section class="pg-section" aria-labelledby="values-title">
      <div class="wrap pg-split">
        <figure class="pg-photo" appReveal revealFrom="left">
          <img src="images/bkg/moment-mealtime-prayer.jpg" width="1600" height="901" loading="lazy"
            alt="Students in navy blazers with folded hands in prayer before a meal" />
        </figure>
        <div>
          <p class="eyebrow" appReveal revealFrom="right">Values and roots</p>
          <h2 class="section-title" id="values-title" appReveal="80" revealFrom="right">Deeply rooted, globally minded</h2>
          <ul class="pg-list values">
            <li appReveal="140" revealFrom="right">Life sketches of towering Indian and global personalities build self-respect, love and patriotism.</li>
            <li appReveal="200" revealFrom="right">Bhagavad Gita, slokas and Veda Patha, with Agnihotram, Saraswati Vandana, yoga, pranayama and meditation.</li>
            <li appReveal="260" revealFrom="right">Festivals of national, spiritual and cultural importance are celebrated as part of the curriculum.</li>
            <li appReveal="320" revealFrom="right">Indoor and outdoor games build fitness, confidence, team spirit, discipline and leadership.</li>
          </ul>
          <a class="btn btn-outline" routerLink="/academics/kkare" appReveal="360">How KKare supports the board years</a>
        </div>
      </div>
    </section>

    <app-stage-nav current="middle-high" />
    <app-cta-band />
  `,
  styles: `
    :host { display: block; }
    .acts { display: flex; flex-wrap: wrap; gap: 10px; margin: 0; padding: 0; list-style: none; }
    .acts li { padding: 12px 20px; border: 1px solid rgb(201 162 76 / 0.5); border-radius: 999px; font-weight: 700; color: var(--white); background: rgb(255 255 255 / 0.05); }
    .values { margin: var(--space-4) 0; }
  `,
})
export class MiddleHighPage {
  protected readonly activities = ACTIVITIES;
  protected readonly pillars = PILLARS;
}
