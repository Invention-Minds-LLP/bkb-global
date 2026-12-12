import { Component } from '@angular/core';
import { AchieversSection } from '../../../../../../src/app/pages/home/sections/achievers-section';
import { CountUpDirective } from '../../../../../../src/app/shared/count-up.directive';
import { CtaBand } from '../../../../../../src/app/shared/cta-band';
import { PageHero } from '../../../../../../src/app/shared/page-hero';
import { Particles } from '../../../../../../src/app/shared/particles';
import { RevealDirective } from '../../../../../../src/app/shared/reveal.directive';
import { ALUMNI, BOARD_RESULTS, COMMERCE_RESULTS, JEE_RESULTS, MORE_RANKS } from '../../pu-data';

@Component({
  selector: 'app-results-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, CountUpDirective, AchieversSection],
  template: `
    <app-page-hero title="Results" kicker="Our achievements" image="images/pu/investiture.jpg" focus="50% 40%"
      lede="Proven results in the PU board exams, JEE, NEET, K-CET and the commerce professional exams."
      [crumbs]="[{ label: 'Results' }]" />

    <section class="pg-section" aria-labelledby="board-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>PU board {{ board.year }}</p>
          <h2 class="section-title" id="board-title" appReveal="80">State ranks in both streams</h2>
        </div>
        <div class="toppers">
          @for (s of board.streams; track s.stream; let i = $index) {
            <article class="topper gold-cap" appReveal="{{ i * 140 }}" [revealFrom]="i ? 'right' : 'left'">
              <p class="stream">{{ s.stream }}</p>
              <p class="marks"><span [appCountUp]="s.topper.marks">{{ s.topper.marks }}</span><small>/{{ s.topper.of }}</small></p>
              <h3>{{ s.topper.name }}</h3>
              <dl class="ranks">
                <div><dt>State rank</dt><dd>{{ s.topper.state }}</dd></div>
                <div><dt>District rank</dt><dd>{{ s.topper.district }}</dd></div>
              </dl>
              <div class="grades">
                <p class="above"><strong>{{ (s.distinction + s.firstClass).toFixed(1) }}%</strong>
                  <span>of {{ s.stream }} students scored first class or higher</span></p>
                <dl class="mix">
                  <div><dt>Distinction</dt><dd>{{ s.distinction }}%</dd></div>
                  <div><dt>First class</dt><dd>{{ s.firstClass }}%</dd></div>
                </dl>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <section class="pg-section navy has-particles" aria-labelledby="ent-title">
      <app-particles [density]="1.1" [opacity]="0.55" />
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Entrance exams</p>
          <h2 class="section-title light" id="ent-title" appReveal="80">JEE, K-CET and NATA ranks</h2>
        </div>
        <ol class="jee">
          @for (r of jee; track r.year; let i = $index) {
            <li appReveal="{{ i * 140 }}" revealFrom="flip">
              <p class="yr">JEE Main · {{ r.year }}</p>
              <p class="air"><small>AIR</small>{{ r.air }}</p>
              <p class="who">{{ r.name }}</p>
              <p class="cat">{{ r.category }} · {{ r.note }}</p>
            </li>
          }
        </ol>
        <ul class="more-ranks">
          @for (r of more; track r.name + r.exam; let i = $index) {
            <li appReveal="{{ (i % 3) * 80 }}" [revealFrom]="i % 2 ? 'right' : 'left'">
              <span class="ex">{{ r.exam }}</span><span class="nm">{{ r.name }}</span><span class="rk">{{ r.rank }}</span>
            </li>
          }
        </ul>
      </div>
    </section>

    <app-achievers-section />

    <section class="pg-section paper" aria-labelledby="com-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Commerce</p>
          <h2 class="section-title" id="com-title" appReveal="80">CA, CMA and CS results of our alumni</h2>
        </div>
        <ul class="pg-cards">
          @for (c of commerce; track c.name; let i = $index) {
            <li class="pg-card" appReveal="{{ i * 100 }}" revealFrom="flip">
              <h3>{{ c.name }}</h3>
              <p>{{ c.result }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="pg-section" aria-labelledby="alumni-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Where they went next</p>
          <h2 class="section-title" id="alumni-title" appReveal="80">BKG students in leading colleges</h2>
        </div>
        <ul class="alumni">
          @for (a of alumni; track a.name + a.college; let i = $index) {
            <li appReveal="{{ (i % 4) * 70 }}" revealFrom="zoom">
              <span class="course">{{ a.course }}</span>
              <span class="name">{{ a.name }}</span>
              <span class="college">{{ a.college }}</span>
            </li>
          }
        </ul>
      </div>
    </section>

    <app-cta-band heading="Your results could be next" />
  `,
  styles: `
    :host { display: block; }
    .toppers { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px; max-width: 1040px; margin: 0 auto; }
    .topper { padding: clamp(28px, 3vw, 40px); border: 1px solid var(--line); border-radius: var(--radius-l); background: var(--white); text-align: center; }
    .stream { font-size: 13px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--gold-text); }
    .marks { margin-top: 8px; font-family: var(--font-serif); font-size: clamp(64px, 7vw, 96px); font-weight: 600; line-height: 1; color: var(--navy-deep); font-variant-numeric: tabular-nums; }
    .marks small { font-size: 0.35em; color: var(--ink-soft); }
    .topper h3 { margin-top: 10px; font-size: 28px; }
    .ranks { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: var(--space-3) 0; }
    .ranks div { padding: 12px; border-radius: var(--radius); background: var(--paper); }
    .ranks dt { font-size: 13px; color: var(--ink-soft); }
    .ranks dd { margin: 0; font-family: var(--font-serif); font-size: 30px; font-weight: 700; color: var(--gold-text); }
    .grades { padding: 22px; border-radius: var(--radius); background: var(--navy); color: var(--white); }
    .above { display: grid; gap: 4px; }
    .above strong { font-family: var(--font-serif); font-size: clamp(44px, 4.6vw, 58px); line-height: 1; color: var(--gold); font-variant-numeric: tabular-nums; }
    .above span { font-size: 15px; color: var(--on-navy-soft); }
    .mix { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 18px 0 0; padding-top: 16px; border-top: 1px solid rgb(255 255 255 / 0.16); }
    .mix dt { font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--on-navy-soft); }
    .mix dd { margin: 2px 0 0; font-family: var(--font-serif); font-size: 28px; font-weight: 700; color: var(--white); }
    .jee { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin: 0; padding: 0; list-style: none; }
    .jee li { padding: 30px 28px; border: 1px solid rgb(201 162 76 / 0.4); border-radius: var(--radius-l); background: rgb(255 255 255 / 0.04); text-align: center; }
    .yr { font-size: 13px; font-weight: 700; letter-spacing: 0.16em; color: var(--gold); }
    .air { margin-top: 8px; font-family: var(--font-serif); font-size: clamp(44px, 4.6vw, 64px); font-weight: 600; line-height: 1; color: var(--white); }
    .air small { display: block; font-size: 15px; letter-spacing: 0.2em; color: var(--gold); }
    .who { margin-top: 14px; font-family: var(--font-serif); font-size: 22px; color: var(--white); }
    .cat { margin-top: 4px; font-size: 14px; color: var(--on-navy-soft); }
    .more-ranks { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 28px; margin: var(--space-5) 0 0; padding: 0; list-style: none; }
    .more-ranks li { display: grid; grid-template-columns: 74px 1fr auto; gap: 10px; align-items: baseline; padding: 14px 0; border-bottom: 1px solid rgb(255 255 255 / 0.14); color: var(--white); }
    .ex { font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--gold); }
    .rk { font-weight: 700; color: var(--on-navy-soft); text-align: right; }
    .alumni { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; margin: 0; padding: 0; list-style: none; }
    .alumni li { display: grid; gap: 4px; padding: 20px; border: 1px solid var(--line); border-radius: var(--radius-l); background: var(--white); transition: transform 300ms var(--ease-out), border-color 300ms var(--ease-out); }
    .alumni li:hover { transform: translateY(-3px); border-color: var(--gold); }
    .course { justify-self: start; padding: 2px 10px; border-radius: 999px; background: var(--navy); color: var(--gold); font-size: 12px; font-weight: 700; }
    .alumni .name { margin-top: 6px; font-family: var(--font-serif); font-size: 20px; font-weight: 700; color: var(--navy-deep); }
    .college { font-size: 14px; color: var(--ink-soft); }
    @media (max-width: 960px) {
      .jee, .more-ranks { grid-template-columns: 1fr 1fr; }
      .alumni { grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: 720px) { .toppers { grid-template-columns: 1fr; } }
    @media (max-width: 620px) { .jee, .more-ranks, .alumni { grid-template-columns: 1fr; } }
  `,
})
export class ResultsPage {
  protected readonly board = BOARD_RESULTS;
  protected readonly jee = JEE_RESULTS;
  protected readonly more = MORE_RANKS;
  protected readonly commerce = COMMERCE_RESULTS;
  protected readonly alumni = ALUMNI;
}
