import { Component, ElementRef, afterNextRender, viewChild } from '@angular/core';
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
    <app-page-hero title="Achievements" kicker="Results, rankings & awards" image="senior-students.jpg" focus="50% 50%"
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
        <figure #chart class="chart" appReveal="120" revealFrom="right"
          aria-label="Class X board results: 39 of 39 passed in 2023, 66 of 66 in 2024 and 93 of 93 in 2025">
          <div class="chart-head">
            <p class="chart-title">Class X students who passed</p>
            <p class="legend"><i aria-hidden="true"></i> Passed out of appeared</p>
          </div>
          <div class="plot" aria-hidden="true">
            <span class="grid g1"></span><span class="grid g2"></span><span class="grid g3"></span>
            @for (r of results; track r.year; let i = $index) {
              <div class="col">
                <span class="fill" [style.height.%]="(r.appeared / max) * 80" [style.transition-delay.s]="0.2 + i * 0.22">
                  <span class="val"><span [appCountUp]="r.passed">{{ r.passed }}</span><small>/{{ r.appeared }}</small></span>
                  <em>100%</em>
                </span>
                <span class="yr">{{ r.year }}</span>
              </div>
            }
          </div>
          <dl class="totals">
            <div><dt>Appeared, 3 years</dt><dd><span [appCountUp]="total">{{ total }}</span></dd></div>
            <div><dt>Passed</dt><dd><span [appCountUp]="total">{{ total }}</span></dd></div>
            <div class="pct"><dt>Pass rate</dt><dd>100%</dd></div>
          </dl>
        </figure>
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
    .chart {
      margin: 0;
      padding: 28px 30px 24px;
      border: 1px solid var(--line);
      border-radius: var(--radius-l);
      background: var(--white);
      box-shadow: 0 18px 40px rgb(11 24 56 / 0.08);
    }
    .chart-head { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 20px; align-items: baseline; }
    .chart-title { margin: 0; font-family: var(--font-serif); font-size: 20px; font-weight: 700; color: var(--navy-deep); }
    .legend { margin: 0; font-size: 14px; color: var(--ink-soft); display: inline-flex; align-items: center; gap: 8px; }
    .legend i { width: 12px; height: 12px; border-radius: 3px; background: linear-gradient(180deg, var(--gold), var(--gold-deep)); }
    .plot {
      position: relative;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 28px;
      height: 300px;
      margin-top: 22px;
      padding: 0 8px;
      border-bottom: 1.5px solid var(--navy-soft);
    }
    .grid { position: absolute; left: 0; right: 0; border-top: 1px dashed var(--line); }
    .g1 { top: 20%; } .g2 { top: 46.7%; } .g3 { top: 73.3%; }
    .col { position: relative; display: flex; align-items: flex-end; justify-content: center; height: 100%; }
    .fill {
      position: relative;
      width: min(100%, 96px);
      border-radius: 10px 10px 0 0;
      background: linear-gradient(180deg, var(--gold), var(--gold-deep));
      transform: scaleY(0);
      transform-origin: bottom;
      transition: transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .val {
      position: absolute;
      left: 50%;
      bottom: calc(100% + 10px);
      transform: translateX(-50%);
      white-space: nowrap;
      font-family: var(--font-serif);
      font-size: 28px;
      font-weight: 700;
      color: var(--navy-deep);
    }
    .val small { font-size: 16px; color: var(--ink-soft); }
    .fill em {
      position: absolute;
      top: 10px;
      left: 50%;
      transform: translateX(-50%);
      font-style: normal;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.04em;
      color: var(--navy-deep);
    }
    .yr {
      position: absolute;
      top: calc(100% + 10px);
      left: 50%;
      transform: translateX(-50%);
      font-family: var(--font-serif);
      font-size: 18px;
      font-weight: 700;
      color: var(--navy);
    }
    .chart.drawn .fill { transform: scaleY(1); }
    .totals { display: flex; flex-wrap: wrap; gap: 8px 36px; margin: 52px 0 0; padding-top: 18px; border-top: 1px solid var(--line); }
    .totals dt { font-size: 14px; color: var(--ink-soft); }
    .totals dd { margin: 0; font-family: var(--font-serif); font-size: 26px; font-weight: 700; color: var(--navy-deep); }
    .pct dd { color: var(--gold-deep); }
    @media (max-width: 520px) { .chart { padding: 22px 18px 20px; } .plot { height: 240px; gap: 16px; } .val { font-size: 22px; } }
    @media (prefers-reduced-motion: reduce) { .fill { transition: none; transform: none; } }
  `,
})
export class AchievementsPage {
  protected readonly results = RESULTS;
  private readonly chart = viewChild.required<ElementRef<HTMLElement>>('chart');

  constructor() {
    /* Grow the columns once the chart is on screen, wherever it sits on the page. */
    afterNextRender(() => {
      const el = this.chart().nativeElement;
      if (!('IntersectionObserver' in window)) { el.classList.add('drawn'); return; }
      const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { el.classList.add('drawn'); io.disconnect(); }
      }, { threshold: 0.35 });
      io.observe(el);
    });
  }
  protected readonly max = Math.max(...RESULTS.map((r) => r.appeared));
  protected readonly total = RESULTS.reduce((s, r) => s + r.appeared, 0);
}
