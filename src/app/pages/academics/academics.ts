import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { Particles } from '../../shared/particles';
import { RevealDirective } from '../../shared/reveal.directive';
import { STAGES } from '../../shared/school-data';
import { SmileSection } from '../home/sections/smile-section';

/* The four domains listed on the school's Academics page. */
const DOMAINS = [
  { title: 'Emotional intelligence', text: 'Arts, life skills and pastoral care for confident, happy children.', icon: 'heart' },
  { title: 'Psychological aptitude', text: 'Questioning, enquiry and independent thinking with a solution-oriented outlook.', icon: 'bulb' },
  { title: 'Cognitive domain', text: 'Observation, experiment, research and exploration across every subject.', icon: 'flask' },
  { title: 'Spiritual resilience', text: 'Yoga, meditation, Saraswati Vandana and chanting that bring calm and focus.', icon: 'sun' },
];

/* Teaching methods from the Curriculum page. */
const METHODS = ['Creative worksheets', 'Observation', 'Experiments', 'Research', 'Exploration', 'Model making',
  'Group discussion', 'Seminars', 'Role play', 'Debate', 'Self and peer assessment'];

@Component({
  selector: 'app-academics-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, RouterLink, Icon, SmileSection],
  template: `
    <app-page-hero title="Academics, Pre-KG to Class X" kicker="CBSE curriculum" image="science-lab.jpg" focus="50% 45%"
      lede="Tradition meets innovation: a curated curriculum and extensive co-curricular opportunities for boys and girls."
      [crumbs]="[{ label: 'Academics' }]" />

    <section class="pg-section" aria-labelledby="stages-title">
      <div class="wrap">
        <div class="pg-head">
          <p class="eyebrow" appReveal>Four stages</p>
          <h2 class="section-title" id="stages-title" appReveal="80">A clear path from the first day to the board exams</h2>
        </div>
        <ul class="pg-cards">
          @for (s of stages; track s.id; let i = $index) {
            <li appReveal="{{ i * 130 }}" revealFrom="flip">
              <a class="pg-card card-link" [routerLink]="s.route">
                <span class="num" aria-hidden="true">{{ s.numeral }}</span>
                <h3>{{ s.name }}</h3>
                <p class="meta">{{ s.classes }}</p>
                <p>{{ s.summary }}</p>
                <span class="more">Explore {{ s.name }}
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
              </a>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section paper" aria-labelledby="domains-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>The whole child</p>
          <h2 class="section-title" id="domains-title" appReveal="80">Four domains we develop in every child</h2>
        </div>
        <ul class="pg-cards">
          @for (d of domains; track d.title; let i = $index) {
            <li class="pg-card" appReveal="{{ i * 110 }}" [revealFrom]="i % 2 === 0 ? 'up' : 'down'">
              <span class="pg-icon"><app-icon [name]="d.icon" /></span>
              <h3>{{ d.title }}</h3>
              <p>{{ d.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <app-smile-section />

    <section class="pg-section" aria-labelledby="methods-title">
      <div class="wrap pg-split">
        <div>
          <p class="eyebrow" appReveal revealFrom="left">How children learn</p>
          <h2 class="section-title" id="methods-title" appReveal="80" revealFrom="left">Learning with no boundaries</h2>
          <p class="section-lede" appReveal="140" revealFrom="left">Collaborative learning, with mentoring and monitoring,
            keeps the approach child-friendly. Self and peer assessment builds confidence through reflection.</p>
          <ul class="methods">
            @for (m of methods; track m; let i = $index) {
              <li appReveal="{{ 160 + i * 50 }}" revealFrom="zoom">{{ m }}</li>
            }
          </ul>
          <a class="btn btn-navy" routerLink="/academics/curriculum" appReveal="300">Curriculum & BKG-SMILE</a>
        </div>
        <figure class="pg-photo" appReveal="150" revealFrom="right">
          <img src="images/bkg/smile-exhibition.jpg" width="1600" height="901" loading="lazy"
            alt="Children showing their science and social studies models in a classroom exhibition" />
        </figure>
      </div>
    </section>

    <section class="pg-section navy has-particles" aria-labelledby="kkare-title">
      <app-particles [density]="1.1" [opacity]="0.55" />
      <div class="wrap kkare">
        <div>
          <p class="eyebrow" appReveal>KKare</p>
          <h2 class="section-title light" id="kkare-title" appReveal="80">Triangular integration</h2>
          <p class="section-lede light" appReveal="140">The board syllabus taught with a competitive-exam approach, smart
            classrooms with tablets and video lectures, and a Grand Parenting Programme for wellbeing and guidance.</p>
        </div>
        <a class="btn btn-gold" routerLink="/academics/kkare" appReveal="200" revealFrom="right">Discover KKare</a>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    :host { display: block; }
    .card-link { height: 100%; }
    .methods { display: flex; flex-wrap: wrap; gap: 10px; margin: var(--space-4) 0; padding: 0; list-style: none; }
    .methods li { padding: 10px 18px; border: 1px solid var(--line); border-radius: 999px; font-weight: 700; color: var(--navy-deep); background: var(--white); }
    .kkare { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: var(--space-4); }
  `,
})
export class AcademicsPage {
  protected readonly stages = STAGES;
  protected readonly domains = DOMAINS;
  protected readonly methods = METHODS;
}
