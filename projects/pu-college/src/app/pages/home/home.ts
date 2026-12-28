import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AchieversSection } from '../../../../../../src/app/pages/home/sections/achievers-section';
import { CampusSection } from '../../../../../../src/app/pages/home/sections/campus-section';
import { CountUpDirective } from '../../../../../../src/app/shared/count-up.directive';
import { Icon } from '../../../../../../src/app/shared/icon';
import { Particles } from '../../../../../../src/app/shared/particles';
import { RevealDirective } from '../../../../../../src/app/shared/reveal.directive';
import { PuEnquiryForm } from '../../enquiry-form';
import { ADMISSION_YEAR, BOARD_RESULTS, COMBINATIONS, SCHOLARSHIP, TESTING } from '../../pu-data';

const [SCIENCE, COMMERCE] = BOARD_RESULTS.streams;

/* Headline figures from the 2024–25 results flyer and the JEE flyer. */
const FIGURES = [
  { value: COMMERCE.topper.marks, unit: '/600', label: `${COMMERCE.topper.name}, Commerce: state rank ${COMMERCE.topper.state}, 2024–25` },
  { value: SCIENCE.topper.marks, unit: '/600', label: `${SCIENCE.topper.name}, Science: state rank ${SCIENCE.topper.state}, 2024–25` },
  { value: 2444, unit: 'AIR', label: 'JEE Main 2025, Yashwanth Sai Gudapatti: Ballari district 1st' },
  { value: 17, unit: 'acres', label: 'Residential campus in the hills of Sandur' },
];

const TICKER = [
  `Admissions open for ${ADMISSION_YEAR}`,
  `PU board ${BOARD_RESULTS.year}: state rank 6 in Commerce, state rank 9 in Science`,
  'JEE Main AIR 2444',
  'Science: PCMB · PCMCs',
  'Commerce: EABS',
  'Fee scholarships for deserving students',
];

const HIGHLIGHTS = [
  'In-house faculty for the PU board and the entrance exams',
  'A PU-level test every Friday and a competitive model exam every Monday',
  'Extended hostel study hours, monitored by senior lecturers',
  'Article 371(J) and rural reservation apply',
];

@Component({
  selector: 'app-pu-home',
  imports: [RouterLink, RevealDirective, CountUpDirective, Particles, Icon, PuEnquiryForm, AchieversSection, CampusSection],
  styleUrls: ['../../../../../../src/app/pages/home/home.css'],
  template: `
    <div class="home">
      <section class="hero" aria-labelledby="hero-title">
        <!-- Drone photos of the campus at dusk, cross-fading one after another. -->
        <div class="hero-slides" aria-hidden="true">
          <img class="hero-bg" src="images/pu/hero-aerial-hill.jpg" width="2000" height="1125" alt="" fetchpriority="high" />
          <img class="hero-bg" src="images/pu/hero-aerial-front.jpg" width="2000" height="1125" alt="" />
          <img class="hero-bg" src="images/pu/hero-aerial-blocks.jpg" width="2000" height="1125" alt="" />
          <img class="hero-bg" src="images/pu/hero-aerial-hills-wide.jpg" width="2000" height="1125" alt="" />
          <img class="hero-bg" src="images/pu/hero-aerial-campus.jpg" width="2000" height="1125" alt="" />
        </div>
        <div class="hero-shade" aria-hidden="true"></div>
        <app-particles [density]="1.5" [opacity]="0.75" />
        <div class="wrap hero-inner">
          <div class="hero-copy">
            <p class="hero-kicker">BKG PU College · Sandur</p>
            <h1 id="hero-title">Proven results in the PU board, <em>JEE, NEET and KCET</em></h1>
            <p class="hero-lede">A day and residential PU college for boys and girls, with Science and Commerce and an integrated
              programme for the entrance exams that come next.</p>
            <div class="hero-actions">
              <a class="btn btn-gold" href="#enquiry">
                Send an enquiry
                <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </a>
              <a class="btn btn-outline-light" routerLink="/results">See our results</a>
            </div>
          </div>

          <aside class="hero-card gold-cap" id="enquiry" aria-labelledby="enquiry-title">
            <h2 id="enquiry-title">Admission enquiry</h2>
            <p class="card-lede">Admissions are open for {{ year }}. Leave your details and the office will call you back.</p>
            <app-pu-enquiry-form layout="compact" idPrefix="hero" />
          </aside>
        </div>
      </section>

      <a class="ticker" routerLink="/admissions" [attr.aria-label]="'Admissions open for ' + year + '. See how to apply'">
        <span class="ticker-belt" aria-hidden="true">
          @for (copy of [0, 1]; track copy) {
            @for (t of ticker; track t) { <span class="ticker-item">{{ t }}</span><span class="ticker-star">✦</span> }
          }
        </span>
      </a>

      <section class="pg-section" id="about" aria-labelledby="about-title">
        <div class="wrap pg-split">
          <div>
            <p class="eyebrow" appReveal revealFrom="left">&#64; BKG</p>
            <h2 class="section-title" id="about-title" appReveal="80" revealFrom="left">Walking in your footsteps</h2>
            <div class="prose" appReveal="140" revealFrom="left">
              <p>BKG PU College is a day and residential college for boys and girls. It offers a stimulating learning
                environment of very high standards within the State pre-university curriculum. We believe college life is a
                preparation for adulthood: we believe in learning for life.</p>
              <p>Students learn from experienced, dedicated and caring faculty who understand learners and trust them to
                excel, and who are role models for young minds.</p>
            </div>
            <ul class="pg-list">
              @for (h of highlights; track h; let i = $index) { <li appReveal="{{ 180 + i * 70 }}" revealFrom="left">{{ h }}</li> }
            </ul>
            <a class="btn btn-outline" routerLink="/about" appReveal="460">About the college</a>
          </div>
          <figure class="pg-photo" appReveal revealFrom="right">
            <img src="images/pu/investiture.jpg" width="1600" height="901" loading="lazy"
              alt="BKG PU College students in blazers walking out of the academic block" />
            <figcaption>Between classes at the academic block</figcaption>
          </figure>
        </div>
      </section>

      <section class="figures has-particles" aria-label="BKG PU College results at a glance">
        <app-particles [density]="1.8" [opacity]="0.6" [scale]="0.9" />
        <ul class="wrap figures-row">
          @for (f of figures; track f.label; let i = $index) {
            <li appReveal="{{ i * 120 }}" revealFrom="zoom">
              <p class="figure-value"><span [appCountUp]="f.value">{{ f.value }}</span>{{ f.unit.startsWith('/') ? '' : ' ' }}<small>{{ f.unit }}</small></p>
              <p class="figure-label">{{ f.label }}</p>
            </li>
          }
        </ul>
      </section>

      <section class="academics has-particles" id="courses" aria-labelledby="courses-title">
        <app-particles rgb="156, 122, 44" [density]="1" [opacity]="0.45" />
        <div class="wrap">
          <h2 class="section-title center" id="courses-title" appReveal revealFrom="down">Science and Commerce, with an integrated programme</h2>
          <p class="section-lede center" appReveal="120">Three combinations, each taught alongside preparation for the entrance and
            professional exams it leads to.</p>
          <ol class="stages three">
            @for (c of combinations; track c.code; let i = $index) {
              <li class="stage" appReveal="{{ i * 140 }}" revealFrom="flip">
                <span class="numeral" aria-hidden="true">{{ c.code }}</span>
                <h3>{{ c.stream }}</h3>
                <p class="classes">{{ c.subjects.join(' · ') }}</p>
                <p>With {{ c.programmes.join(', ') }}.</p>
              </li>
            }
          </ol>
          <p class="more" appReveal="200"><a class="btn btn-navy" routerLink="/courses">Courses and combinations</a></p>
        </div>
      </section>

      <section class="pg-section navy has-particles week" aria-labelledby="week-title">
        <app-particles [density]="1.1" [opacity]="0.55" />
        <div class="wrap">
          <div class="pg-head center">
            <p class="eyebrow" appReveal>How we prepare you</p>
            <h2 class="section-title light" id="week-title" appReveal="80">A week built around tests</h2>
          </div>
          <ol class="cycle" appReveal="120">
            @for (t of testing; track t.title; let i = $index) {
              <li [style.--i]="i">
                <span class="node" aria-hidden="true">{{ i + 1 }}</span>
                <p class="day">{{ t.day }}</p>
                <h3>{{ t.title }}</h3>
                <p>{{ t.text }}</p>
              </li>
            }
          </ol>
          <p class="more" appReveal="200"><a class="btn btn-gold" routerLink="/courses/teaching">Tests and study material</a></p>
        </div>
      </section>

      <app-achievers-section />

      <section class="chairman" aria-labelledby="chairman-title">
        <div class="wrap chairman-grid">
          <figure class="chairman-photo" appReveal revealFrom="left">
            <img src="images/bkg/chairman-portrait.webp" width="1086" height="1448" loading="lazy"
              alt="Sri B. Rudra Gouda, Chairman and Managing Trustee of the BKG Group of Institutions" />
          </figure>
          <div class="chairman-words" appReveal="150" revealFrom="right">
            <h2 class="section-title" id="chairman-title">From the Chairman’s desk</h2>
            <blockquote>
              <p class="quote">“Intelligence is not enough. Intelligence with character and action is the goal of true education.”</p>
              <p class="body">Our institution aims at grooming each student academically, socially and spiritually, so that they
                become confident and well-balanced citizens of the world. The scholars of BKG are trained in life skills to
                face the problems of tomorrow’s competitive world.</p>
              <footer>
                <span class="name">Sri B. Rudra Gouda</span>
                <span class="role">Chairman &amp; Managing Trustee</span>
              </footer>
            </blockquote>
            <a class="btn btn-outline" routerLink="/about/chairman">Read the full message</a>
            <div class="founder">
              <img src="images/bkg/founder.jpg" width="350" height="450" loading="lazy" alt="Sri B. Kumara Gouda, founder of the BKG Group" />
              <div>
                <p class="founder-label">Founder’s philosophy</p>
                <p class="founder-quote">“The best teachers of humanity are the lives of great men.”</p>
                <p class="founder-name">
                  <span class="name">Sri B. Kumara Gouda <small>(1924–2009)</small></span>
                  <span class="role">Founder, BKG Group</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="pg-section" aria-labelledby="life-title">
        <div class="wrap pg-split reverse">
          <div>
            <p class="eyebrow" appReveal revealFrom="right">Hostel &amp; campus life</p>
            <h2 class="section-title" id="life-title" appReveal="80" revealFrom="right">A home away from home</h2>
            <ul class="facts">
              @for (f of life; track f.text; let i = $index) {
                <li appReveal="{{ 140 + i * 70 }}" revealFrom="right"><span class="pg-icon"><app-icon [name]="f.icon" /></span>{{ f.text }}</li>
              }
            </ul>
            <a class="btn btn-outline" routerLink="/campus-life" appReveal="440">Hostel and campus life</a>
          </div>
          <figure class="pg-photo" appReveal revealFrom="left">
            <img src="images/pu/study-hours.jpg" width="1600" height="1068" loading="lazy"
              alt="A PU student writing notes at a library table" />
            <figcaption>Extended study hours</figcaption>
          </figure>
        </div>
      </section>

      <app-campus-section />

      <section class="pg-section paper" aria-labelledby="sch-title">
        <div class="wrap">
          <div class="pg-head center">
            <p class="eyebrow" appReveal>Fee scholarships</p>
            <h2 class="section-title" id="sch-title" appReveal="80">Up to 100% of the tuition fee for deserving students</h2>
            <p class="section-lede" appReveal="140">For talented students from financially less privileged families, based on Class 10 marks.</p>
          </div>
          <ul class="pg-cards three">
            @for (s of scholarship; track s.board; let i = $index) {
              <li class="pg-card" appReveal="{{ i * 110 }}" revealFrom="flip">
                <h3>{{ s.board }}</h3>
                <p class="sch"><strong>100%</strong> waiver: {{ s.full }}</p>
                <p class="sch"><strong>50%</strong> waiver: {{ s.half }}</p>
              </li>
            }
          </ul>
          <p class="more" appReveal="200"><a class="btn btn-outline" routerLink="/admissions" fragment="scholarships">Scholarship details</a></p>
        </div>
      </section>

      <section class="pg-section" aria-labelledby="enq-title">
        <div class="wrap pg-split top">
          <div>
            <p class="eyebrow" appReveal revealFrom="left">Admissions {{ year }}</p>
            <h2 class="section-title" id="enq-title" appReveal="80" revealFrom="left">Start your application</h2>
            <ol class="pg-steps">
              @for (s of steps; track s.title; let i = $index) {
                <li appReveal="{{ 140 + i * 90 }}" revealFrom="left">
                  <span class="n">{{ i + 1 }}</span>
                  <div><h3>{{ s.title }}</h3><p>{{ s.text }}</p></div>
                </li>
              }
            </ol>
          </div>
          <div class="pg-form-card gold-cap" appReveal="120" revealFrom="right">
            <h3>Send an enquiry</h3>
            <p>The admissions office will call you back.</p>
            <app-pu-enquiry-form idPrefix="home" />
          </div>
        </div>
      </section>
    </div>
  `,
  styles: `
    /* Banner slideshow: five photos, 6 s each, each fading in over the last and drifting slowly. */
    .hero-slides { position: absolute; inset: 0; }
    .hero-slides .hero-bg { opacity: 0; object-position: 50% 55%; animation: slide 30s linear infinite; }
    .hero-slides .hero-bg:nth-child(1) { animation-delay: 0s; }
    .hero-slides .hero-bg:nth-child(2) { animation-delay: 6s; }
    .hero-slides .hero-bg:nth-child(3) { animation-delay: 12s; }
    .hero-slides .hero-bg:nth-child(4) { animation-delay: 18s; }
    .hero-slides .hero-bg:nth-child(5) { animation-delay: 24s; }
    @keyframes slide {
      0% { opacity: 0; transform: scale(1.1); }
      5% { opacity: 1; }
      20% { opacity: 1; }
      26% { opacity: 0; transform: scale(1); }
      100% { opacity: 0; transform: scale(1); }
    }
    /* The first photo shows straight away on the first pass. */
    .hero-slides .hero-bg:nth-child(1) { animation-name: slide-first, slide; animation-duration: 6s, 30s; animation-delay: 0s, 30s; animation-iteration-count: 1, infinite; animation-timing-function: linear; animation-fill-mode: forwards, none; }
    @keyframes slide-first {
      0% { opacity: 1; transform: scale(1.06); }
      80% { opacity: 1; }
      100% { opacity: 0; transform: scale(1); }
    }
    @media (max-width: 560px) { .hero-slides { inset: 0 0 auto; height: 300px; } .hero-slides .hero-bg { height: 300px; } }
    @media (prefers-reduced-motion: reduce) {
      .hero-slides .hero-bg { animation: none; opacity: 0; }
      .hero-slides .hero-bg:first-child { opacity: 1; }
    }
    .stages.three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .stage .numeral { font-style: normal; letter-spacing: 0.02em; }
    .more { margin-top: var(--space-5); text-align: center; }
    .pg-photo figcaption { margin-top: 10px; }
    .facts { display: grid; gap: 12px; margin: var(--space-4) 0; padding: 0; list-style: none; }
    .facts li { display: flex; align-items: center; gap: 14px; font-size: 17px; }
    .sch { margin-top: 10px; }
    .sch strong { font-family: var(--font-serif); font-size: 22px; color: var(--gold-text); }

    /* The weekly cycle: a gold line draws across the four nodes when the list is revealed. */
    .cycle { position: relative; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 28px; margin: var(--space-5) 0 0; padding: 0; list-style: none; }
    .cycle::before, .cycle::after { content: ''; position: absolute; top: 27px; left: 28px; right: 28px; height: 2px; }
    .cycle::before { background: rgb(255 255 255 / 0.16); }
    .cycle::after { background: linear-gradient(90deg, var(--gold-deep), var(--gold)); transform-origin: left; transition: transform 1600ms var(--ease-out) 300ms; }
    .cycle.reveal-armed:not(.is-revealed)::after { transform: scaleX(0); }
    .cycle li { position: relative; }
    .node {
      position: relative; z-index: 1; display: grid; place-items: center; width: 56px; height: 56px;
      border: 2px solid var(--gold); border-radius: 50%; background: var(--navy-deep);
      font-family: var(--font-serif); font-size: 24px; font-weight: 600; color: var(--gold);
      transition: background-color 400ms var(--ease-out), color 400ms var(--ease-out);
      transition-delay: calc(500ms + var(--i) * 350ms);
    }
    .cycle.is-revealed .node, .cycle:not(.reveal-armed) .node { background: var(--gold); color: var(--navy-deep); }
    .day { margin-top: var(--space-3); font-size: 13px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold); }
    .cycle h3 { margin-top: 6px; font-size: 24px; color: var(--white); }
    .cycle p:last-child { margin-top: 8px; color: var(--on-navy-soft); }
    @media (max-width: 900px) {
      .stages.three { grid-template-columns: 1fr; }
      .cycle { grid-template-columns: 1fr 1fr; }
      .cycle::before, .cycle::after { display: none; }
    }
    @media (max-width: 520px) { .cycle { grid-template-columns: 1fr; } }
    @media (prefers-reduced-motion: reduce) { .cycle::after, .node { transition: none; } }
  `,
})
export class PuHomePage {
  protected readonly year = ADMISSION_YEAR;
  protected readonly ticker = TICKER;
  protected readonly highlights = HIGHLIGHTS;
  protected readonly figures = FIGURES;
  protected readonly combinations = COMBINATIONS;
  protected readonly testing = TESTING;
  protected readonly scholarship = SCHOLARSHIP;
  protected readonly life = [
    { icon: 'home', text: 'Separate hostels for boys and girls on campus' },
    { icon: 'clock', text: 'A planned day from 6 am to 10 pm' },
    { icon: 'meal', text: 'Vegetarian meals planned by dietitians; Jain food available' },
    { icon: 'camera', text: 'CCTV surveillance round the clock; doctor on call' },
    { icon: 'bus', text: 'GPS-tracked buses within a 35 km radius' },
  ];
  protected readonly steps = [
    { title: 'Send an enquiry', text: 'Use the form, call the college or visit the campus in Sandur.' },
    { title: 'Fill in the application', text: 'Apply online with the student’s details, Class 10 marks and a photo.' },
    { title: 'Hear from the admissions office', text: 'The office will contact you about the application fee and the next steps.' },
  ];
}
