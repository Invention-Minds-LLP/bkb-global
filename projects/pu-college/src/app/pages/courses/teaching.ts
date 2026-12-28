import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../../../../../src/app/shared/cta-band';
import { Icon } from '../../../../../../src/app/shared/icon';
import { PageHero } from '../../../../../../src/app/shared/page-hero';
import { Particles } from '../../../../../../src/app/shared/particles';
import { RevealDirective } from '../../../../../../src/app/shared/reveal.directive';
import { REFERENCE_BOOKS, TESTING } from '../../pu-data';

@Component({
  selector: 'app-teaching-page',
  imports: [PageHero, CtaBand, RevealDirective, Particles, Icon, RouterLink],
  template: `
    <app-page-hero title="Tests & study material" kicker="Courses" image="images/pu/test-prep.jpg" focus="50% 50%"
      lede="Weekly tests, results shared with parents, and study material written by subject experts."
      [crumbs]="[{ label: 'Courses', link: '/courses' }, { label: 'Tests & study material' }]" />

    <section class="pg-section" aria-labelledby="test-title">
      <div class="wrap pg-split top">
        <div>
          <p class="eyebrow" appReveal revealFrom="left">Testing programme</p>
          <h2 class="section-title" id="test-title" appReveal="80" revealFrom="left">Two tests every week</h2>
          <p class="prose" appReveal="140" revealFrom="left">The BKG test programme has a PU-level test every Friday and a
            competitive model exam every Monday. Results are shared with students and with parents, and the scheduled PUC
            exams are held as per the board timetable.</p>
        </div>
        <ol class="pg-steps">
          @for (t of testing; track t.title; let i = $index) {
            <li appReveal="{{ i * 110 }}" revealFrom="right">
              <span class="n">{{ i + 1 }}</span>
              <div><h3>{{ t.day }}: {{ t.title }}</h3><p>{{ t.text }}</p></div>
            </li>
          }
        </ol>
      </div>
    </section>

    <section class="pg-section navy has-particles" aria-labelledby="mat-title">
      <app-particles [density]="1.1" [opacity]="0.55" />
      <div class="wrap pg-split">
        <div>
          <p class="eyebrow" appReveal revealFrom="left">Study material</p>
          <h2 class="section-title light" id="mat-title" appReveal="80" revealFrom="left">BKG study material for JEE and NEET</h2>
          <div class="prose" appReveal="140" revealFrom="left">
            <p>Prepared by subject experts to give in-depth knowledge of the syllabus, with a wide range of quality
              questions to practise, previous exam questions, several tests and timed online tests, so students are used to
              the exams they will face.</p>
          </div>
          <ul class="perks">
            @for (p of perks; track p.text; let i = $index) {
              <li appReveal="{{ 200 + i * 80 }}" revealFrom="left"><span class="pg-icon"><app-icon [name]="p.icon" /></span>{{ p.text }}</li>
            }
          </ul>
        </div>
        <figure class="pg-photo" appReveal revealFrom="right">
          <img src="images/pu/study-material.jpg" width="1600" height="903" loading="lazy" alt="PU students working through their study books in the college library" />
        </figure>
      </div>
    </section>

    <section class="pg-section" aria-labelledby="books-title">
      <div class="wrap">
        <div class="pg-head center">
          <p class="eyebrow" appReveal>Reading list</p>
          <h2 class="section-title" id="books-title" appReveal="80">Reference books</h2>
          <p class="section-lede" appReveal="140">The books our faculty recommend alongside the BKG material.</p>
        </div>
        <div class="books">
          @for (b of books; track b.subject; let i = $index) {
            <div class="shelf gold-cap" appReveal="{{ i * 120 }}" revealFrom="flip">
              <h3>{{ b.subject }}</h3>
              <ul>
                @for (x of b.books; track x) { <li>{{ x }}</li> }
              </ul>
            </div>
          }
        </div>
        <p class="more" appReveal><a class="btn btn-navy" routerLink="/courses/entrance-exams">Entrance exam coaching</a></p>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    :host { display: block; }
    .perks { display: grid; gap: 12px; margin: var(--space-4) 0 0; padding: 0; list-style: none; }
    .perks li { display: flex; align-items: center; gap: 14px; color: var(--white); font-size: 17px; }
    .books { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
    .shelf { padding: 28px; border: 1px solid var(--line); border-radius: var(--radius-l); background: var(--white); }
    .shelf h3 { font-size: 26px; }
    .shelf ul { display: grid; gap: 10px; margin: var(--space-3) 0 0; padding: 0; list-style: none; }
    .shelf li { padding-bottom: 10px; border-bottom: 1px dashed var(--line); color: var(--ink-soft); }
    .shelf li:last-child { border-bottom: 0; }
    .more { margin-top: var(--space-5); text-align: center; }
    @media (max-width: 960px) { .books { grid-template-columns: 1fr; max-width: 560px; margin: 0 auto; } }
  `,
})
export class TeachingPage {
  protected readonly testing = TESTING;
  protected readonly books = REFERENCE_BOOKS;
  protected readonly perks = [
    { icon: 'book', text: 'Quality practice questions and previous exam papers' },
    { icon: 'monitor', text: 'Timed online tests' },
    { icon: 'clock', text: 'Extended hostel study hours, monitored by senior lecturers' },
  ];
}
