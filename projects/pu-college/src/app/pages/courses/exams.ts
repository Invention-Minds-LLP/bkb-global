import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../../../../../src/app/shared/cta-band';
import { PageHero } from '../../../../../../src/app/shared/page-hero';
import { Particles } from '../../../../../../src/app/shared/particles';
import { RevealDirective } from '../../../../../../src/app/shared/reveal.directive';
import { EXAMS, Exam, JEE_RESULTS } from '../../pu-data';

@Component({
  selector: 'app-exams-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, RouterLink],
  template: `
    <app-page-hero title="Entrance exam coaching" kicker="Courses" image="images/pu/entrance-study.jpg" focus="50% 40%"
      lede="Board preparation and entrance coaching in one timetable, taught by the same in-house faculty."
      [crumbs]="[{ label: 'Courses', link: '/courses' }, { label: 'Entrance exam coaching' }]" />

    <section class="pg-section" aria-labelledby="exams-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Integrated programmes</p>
          <h2 class="section-title" id="exams-title" appReveal="80">The exams we prepare you for</h2>
        </div>

        <div class="filter" role="tablist" aria-label="Exams by stream" appReveal="120">
          @for (s of streams; track s) {
            <button type="button" role="tab" [attr.aria-selected]="stream() === s" [class.on]="stream() === s" (click)="stream.set(s)">
              {{ s }}<span>{{ count(s) }}</span>
            </button>
          }
        </div>

        <ul class="exams" role="tabpanel">
          @for (e of shown(); track e.id; let i = $index) {
            <li class="exam" [id]="e.id" appReveal="{{ (i % 3) * 90 }}" revealFrom="zoom">
              <p class="tag">{{ e.stream }}</p>
              <h3>{{ e.name }}</h3>
              <p class="full">{{ e.full }}</p>
              <p>{{ e.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section navy has-particles" aria-labelledby="jee-title">
      <app-particles [density]="1.1" [opacity]="0.55" />
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>JEE Main, year after year</p>
          <h2 class="section-title light" id="jee-title" appReveal="80">Our best JEE Main ranks</h2>
        </div>
        <ol class="ranks">
          @for (r of jee; track r.year; let i = $index) {
            <li appReveal="{{ i * 140 }}" revealFrom="flip">
              <p class="yr">{{ r.year }}</p>
              <p class="air"><small>AIR</small>{{ r.air }}</p>
              <p class="who">{{ r.name }}</p>
              <p class="cat">{{ r.category }} · {{ r.note }}</p>
            </li>
          }
        </ol>
        <p class="more" appReveal><a class="btn btn-gold" routerLink="/results">See all results</a></p>
      </div>
    </section>

    <section class="pg-section tight" aria-labelledby="long-title">
      <div class="wrap pg-note" appReveal revealFrom="zoom">
        <div>
          <h3 id="long-title">Long-term and crash courses</h3>
          <p>Students who have finished Class 12 and missed NEET at the first attempt can join the long-term course:
            Physics, Chemistry and Biology with daily practice tests. Crash courses are also offered before the entrance
            exams. <a routerLink="/admissions" fragment="enquiry">Send an enquiry</a> for the next batch.</p>
        </div>
      </div>
    </section>

    <app-cta-band heading="Find the right programme" text="Tell us the exam the student is aiming for, and the admissions office will explain the programme and timetable." />
  `,
  styles: `
    :host { display: block; }
    .filter { display: flex; justify-content: center; gap: 10px; margin-bottom: var(--space-5); }
    .filter button {
      display: inline-flex; align-items: center; gap: 10px; padding: 10px 20px; border: 1px solid var(--line); border-radius: 999px;
      background: var(--white); font: inherit; font-weight: 700; color: var(--navy); cursor: pointer; transition: all 200ms var(--ease-out);
    }
    .filter button span { display: grid; place-items: center; min-width: 26px; height: 26px; border-radius: 999px; background: var(--paper); font-size: 13px; }
    .filter button.on { border-color: var(--navy); background: var(--navy); color: var(--white); }
    .filter button.on span { background: var(--gold); color: var(--navy-deep); }
    .exams { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 22px; margin: 0; padding: 0; list-style: none; }
    .exam { scroll-margin-top: 140px; padding: 28px; border: 1px solid var(--line); border-radius: var(--radius-l); background: var(--white); transition: transform 300ms var(--ease-out), box-shadow 300ms var(--ease-out), border-color 300ms var(--ease-out); }
    .exam:hover, .exam:target { transform: translateY(-4px); border-color: var(--gold); box-shadow: 0 20px 40px rgb(11 24 56 / 0.08); }
    .tag { font-size: 12px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--gold-text); }
    .exam h3 { margin-top: 6px; font-size: 30px; }
    .full { margin: 2px 0 12px; font-size: 14px; font-weight: 700; color: var(--navy); }
    .exam p:last-child { color: var(--ink-soft); }
    .ranks { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin: 0; padding: 0; list-style: none; }
    .ranks li { padding: 30px 28px; border: 1px solid rgb(201 162 76 / 0.4); border-radius: var(--radius-l); background: rgb(255 255 255 / 0.04); text-align: center; }
    .yr { font-size: 13px; font-weight: 700; letter-spacing: 0.16em; color: var(--gold); }
    .air { margin-top: 8px; font-family: var(--font-serif); font-size: clamp(44px, 4.6vw, 64px); font-weight: 600; line-height: 1; color: var(--white); font-variant-numeric: tabular-nums; }
    .air small { display: block; font-size: 15px; letter-spacing: 0.2em; color: var(--gold); }
    .who { margin-top: 14px; font-family: var(--font-serif); font-size: 22px; color: var(--white); }
    .cat { margin-top: 4px; font-size: 14px; color: var(--on-navy-soft); }
    .more { margin-top: var(--space-5); text-align: center; }
    @media (max-width: 960px) { .exams, .ranks { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 620px) { .exams, .ranks { grid-template-columns: 1fr; } }
  `,
})
export class ExamsPage {
  protected readonly streams = ['All', 'Science', 'Commerce'] as const;
  protected readonly stream = signal<'All' | 'Science' | 'Commerce'>('All');
  protected readonly shown = computed<Exam[]>(() => (this.stream() === 'All' ? EXAMS : EXAMS.filter((e) => e.stream === this.stream())));
  protected readonly jee = JEE_RESULTS;

  protected count(s: 'All' | 'Science' | 'Commerce'): number {
    return s === 'All' ? EXAMS.length : EXAMS.filter((e) => e.stream === s).length;
  }
}
