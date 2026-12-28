import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../../../../../src/app/shared/cta-band';
import { PageHero } from '../../../../../../src/app/shared/page-hero';
import { Particles } from '../../../../../../src/app/shared/particles';
import { RevealDirective } from '../../../../../../src/app/shared/reveal.directive';
import { BOARD_RESULTS, COMBINATIONS, COURSE_TYPES, LANGUAGES, SUBJECT_TOPS } from '../../pu-data';

@Component({
  selector: 'app-courses-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, RouterLink],
  template: `
    <app-page-hero title="Courses & combinations" kicker="Courses" image="images/pu/library-table.jpg" focus="50% 45%"
      lede="PU Science and Commerce under the Karnataka pre-university board, each with an integrated programme for the exams that follow."
      [crumbs]="[{ label: 'Courses' }]" />

    <section class="pg-section" aria-labelledby="combo-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Choose your combination</p>
          <h2 class="section-title" id="combo-title" appReveal="80">Three combinations, two streams</h2>
          <p class="section-lede" appReveal="140">Every student also studies English and a second language:
            {{ languages.slice(1, -1).join(', ') }} or {{ languages[languages.length - 1] }}.</p>
        </div>
        <ul class="combos">
          @for (c of combinations; track c.code; let i = $index) {
            <li class="combo gold-cap" appReveal="{{ i * 130 }}" revealFrom="flip">
              <p class="stream">{{ c.stream }}</p>
              <h3>{{ c.code }}</h3>
              <ul class="subjects">
                @for (s of c.subjects; track s) { <li><span class="initial" aria-hidden="true">{{ s[0] }}</span>{{ s }}</li> }
              </ul>
              <p class="label">Integrated programme</p>
              <p class="programmes">{{ c.programmes.join(' · ') }}</p>
              <p class="label">Leads to</p>
              <p>{{ c.leadsTo }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section navy has-particles" aria-labelledby="types-title">
      <app-particles [density]="1.1" [opacity]="0.55" />
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Ways to join</p>
          <h2 class="section-title light" id="types-title" appReveal="80">Courses on offer</h2>
        </div>
        <ul class="pg-cards">
          @for (t of types; track t.name; let i = $index) {
            <li class="pg-card" appReveal="{{ i * 110 }}" revealFrom="flip">
              <span class="num">{{ i + 1 }}</span>
              <h3>{{ t.name }}</h3>
              <p>{{ t.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section" aria-labelledby="tops-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>PU board {{ year }}</p>
          <h2 class="section-title" id="tops-title" appReveal="80">Highest marks by subject</h2>
          <p class="section-lede" appReveal="140">The best score at BKG in each subject, out of 100.</p>
        </div>
        <div class="tops">
          @for (stream of streams; track stream) {
            <div class="top-col" appReveal [revealFrom]="stream === 'Science' ? 'left' : 'right'">
              <h3>{{ stream }}</h3>
              <ul>
                @for (s of tops[stream]; track s[0]; let i = $index) {
                  <li [style.--w.%]="s[1]" [style.--i]="i">
                    <span class="sub">{{ s[0] }}</span>
                    <span class="bar" aria-hidden="true"><span></span></span>
                    <span class="mark">{{ s[1] }}</span>
                  </li>
                }
              </ul>
            </div>
          }
        </div>
        <p class="more" appReveal><a class="btn btn-outline" routerLink="/results">All results</a>
          <a class="btn btn-navy" routerLink="/courses/entrance-exams">Entrance exam coaching</a></p>
      </div>
    </section>

    <app-cta-band heading="Not sure which combination is right?" text="Talk to the admissions office about the student’s interests, Class 10 marks and the career they have in mind." />
  `,
  styles: `
    :host { display: block; }
    .combos { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin: 0; padding: 0; list-style: none; }
    .combo { padding: 32px 28px; background: var(--white); border: 1px solid var(--line); border-radius: var(--radius-l); transition: transform 300ms var(--ease-out), box-shadow 300ms var(--ease-out); }
    .combo:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgb(11 24 56 / 0.08); }
    .stream { font-size: 13px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--gold-text); }
    .combo h3 { margin-top: 4px; font-size: 44px; letter-spacing: 0.02em; }
    .subjects { display: grid; gap: 10px; margin: var(--space-3) 0; padding: 0; list-style: none; }
    .subjects li { display: flex; align-items: center; gap: 12px; font-weight: 600; color: var(--navy-deep); }
    .initial { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: var(--navy); color: var(--gold); font-family: var(--font-serif); font-size: 18px; font-weight: 700; }
    .label { margin-top: var(--space-3); padding-top: var(--space-2); border-top: 1px solid var(--line); font-size: 13px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--ink-soft); }
    .programmes { font-weight: 700; color: var(--navy); }
    .combo p:last-child { color: var(--ink-soft); }
    .tops { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(32px, 5vw, 72px); max-width: 1040px; margin: 0 auto; }
    .top-col h3 { margin-bottom: var(--space-3); font-size: 28px; }
    .top-col ul { display: grid; gap: 12px; margin: 0; padding: 0; list-style: none; }
    .top-col li { display: grid; grid-template-columns: 150px 1fr 44px; align-items: center; gap: 14px; }
    .sub { font-weight: 600; color: var(--navy-deep); }
    .bar { height: 10px; border-radius: 999px; background: var(--paper); overflow: hidden; }
    .bar span { display: block; width: var(--w); height: 100%; border-radius: inherit; background: linear-gradient(90deg, var(--gold-deep), var(--gold));
      transform-origin: left; transition: transform 1100ms var(--ease-out) calc(200ms + var(--i) * 90ms); }
    .reveal-armed:not(.is-revealed) .bar span { transform: scaleX(0); }
    .mark { font-family: var(--font-serif); font-size: 22px; font-weight: 700; text-align: right; color: var(--gold-text); font-variant-numeric: tabular-nums; }
    .more { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; margin-top: var(--space-5); }
    @media (max-width: 960px) { .combos { grid-template-columns: 1fr; max-width: 560px; margin: 0 auto; } }
    @media (max-width: 760px) { .tops { grid-template-columns: 1fr; } }
    @media (max-width: 420px) { .top-col li { grid-template-columns: 120px 1fr 40px; gap: 10px; } }
    @media (prefers-reduced-motion: reduce) { .bar span { transition: none; } }
  `,
})
export class CoursesPage {
  protected readonly combinations = COMBINATIONS;
  protected readonly languages = LANGUAGES;
  protected readonly types = COURSE_TYPES;
  protected readonly year = BOARD_RESULTS.year;
  protected readonly tops = SUBJECT_TOPS;
  protected readonly streams = ['Science', 'Commerce'] as const;
}
