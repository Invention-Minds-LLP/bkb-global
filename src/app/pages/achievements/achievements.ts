import { Component } from '@angular/core';
import { CountUpDirective } from '../../shared/count-up.directive';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { RevealDirective } from '../../shared/reveal.directive';
import { AchieversSection } from '../home/sections/achievers-section';
import { AwardsSection } from '../home/sections/awards-section';

/* Class X results from the school's signed result data (Mandatory Public Disclosure document 12). */
const RESULTS = [
  { year: 2023, appeared: 39, passed: 39 },
  { year: 2024, appeared: 66, passed: 66 },
  { year: 2025, appeared: 93, passed: 93 },
];

@Component({
  selector: 'app-achievements-page',
  imports: [PageHero, CtaBand, RevealDirective, CountUpDirective, Icon, AwardsSection, AchieversSection],
  template: `
    <app-page-hero title="Achievements" kicker="Results, rankings & awards" image="school-champions.jpg" focus="50% 30%"
      lede="Every Class X student has passed the CBSE board exam for three years running, alongside national rankings and olympiad honours."
      [crumbs]="[{ label: 'Achievements' }]" />

    <section class="pg-section" aria-labelledby="results-title">
      <div class="wrap pg-split top">
        <div>
          <p class="eyebrow" appReveal revealFrom="left">CBSE Class X</p>
          <h2 class="section-title" id="results-title" appReveal="80" revealFrom="left">100% pass, three years running</h2>
          <p class="section-lede" appReveal="140" revealFrom="left">Every student who has sat the Class X board examination at
            BKG has passed, as the batch has grown from 39 to 93.</p>
          <a class="btn btn-outline doc" href="docs/disclosure/12-results.pdf" target="_blank" rel="noopener" appReveal="200">
            <app-icon name="download" [size]="18" /> Result data (PDF)
          </a>
        </div>
        <ol class="years">
          @for (r of results; track r.year; let i = $index) {
            <li appReveal="{{ i * 140 }}" revealFrom="right">
              <p class="year">{{ r.year }}</p>
              <div class="bar"><span [style.width.%]="(r.appeared / 93) * 100"></span></div>
              <dl>
                <div><dt>Appeared</dt><dd><span [appCountUp]="r.appeared">{{ r.appeared }}</span></dd></div>
                <div><dt>Passed</dt><dd><span [appCountUp]="r.passed">{{ r.passed }}</span></dd></div>
                <div class="pct"><dt>Pass rate</dt><dd>100%</dd></div>
              </dl>
            </li>
          }
        </ol>
      </div>
    </section>

    <app-awards-section />
    <app-achievers-section />

    <app-cta-band heading="Give your child the same start"
      text="Visit the campus, meet the teachers and see how BKG prepares students for the board years and beyond." />
  `,
  styles: `
    :host { display: block; }
    .doc { display: inline-flex; align-items: center; gap: 10px; margin-top: var(--space-4); }
    .years { display: grid; gap: 16px; margin: 0; padding: 0; list-style: none; }
    .years li {
      display: grid;
      grid-template-columns: 90px 1fr;
      gap: 6px 24px;
      align-items: center;
      padding: 22px 26px;
      border: 1px solid var(--line);
      border-radius: var(--radius-l);
      background: var(--white);
      box-shadow: 0 14px 30px rgb(11 24 56 / 0.06);
    }
    .year { grid-row: span 2; font-family: var(--font-serif); font-size: 40px; font-weight: 700; color: var(--navy); }
    .bar { height: 8px; border-radius: 999px; background: var(--navy-soft); overflow: hidden; }
    .bar span { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, var(--gold-deep), var(--gold)); }
    .years dl { display: flex; flex-wrap: wrap; gap: 8px 28px; margin: 0; }
    .years dt { font-size: 14px; color: var(--ink-soft); }
    .years dd { margin: 0; font-family: var(--font-serif); font-size: 26px; font-weight: 700; color: var(--navy-deep); }
    .pct dd { color: var(--gold-deep); }
    @media (max-width: 520px) { .years li { grid-template-columns: 1fr; } .year { grid-row: auto; } }
  `,
})
export class AchievementsPage {
  protected readonly results = RESULTS;
}
