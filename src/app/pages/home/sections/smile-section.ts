import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { Particles } from '../../../shared/particles';
import { RevealDirective } from '../../../shared/reveal.directive';

/* BKG-SMILE: the five fundamental principles of the school's curriculum (Curriculum page). */
const SMILE = [
  { letter: 'S', title: 'Spiritual resilience', text: 'Yoga, meditation, Saraswati Vandana and the chanting of slokas bring calm and focus to the day.',
    detail: 'Aksharabhyasam, Agnihotram, pranayama, meditation with instrumental music',
    photos: [['meditation-hall.jpg', 'Students meditating cross-legged in the meditation hall'],
      ['meditation-boys.jpg', 'Boys with folded hands at prayer in the meditation hall'],
      ['smile-meditation.jpg', 'Girls seated cross-legged in meditation in the hall'],
      ['meditation-girls.jpg', 'Girls meditating with closed eyes in the hall'],
      ['smile-puja.jpg', 'Two boys offering prayers at the shrine']] },
  { letter: 'M', title: 'Mental intelligence', text: 'Questioning, enquiry and independent thinking, with a scientific, solution-oriented outlook.',
    detail: 'Seminars, debates, quizzes, research, self and peer assessment',
    photos: [['student-speaker.jpg', 'A student addressing the whole school from the lectern at morning assembly'],
      ['group-work-table.jpg', 'Five students working through their books together at a classroom table'],
      ['chess.jpg', 'Two students in blazers playing chess'],
      ['rooftop-telescope.jpg', 'The school telescope on the rooftop, with the Sandur hills behind'],
      ['classwork-from-above.jpg', 'Students working through their notebooks together, seen from above'],
      ['worksheet-pair.jpg', 'Two students solving a worksheet together in class']] },
  { letter: 'I', title: 'Infrastructure & facilities', text: 'Smart classrooms, science and English language labs, and a 4.5-acre playing area.',
    detail: '17-acre campus, swimming pool, basketball and tennis courts',
    photos: [['campus-aerial-hills.jpg', 'The BKG campus from the air, with the Sandur hills behind'],
      ['main-entrance.jpg', 'The main entrance with its tall columns and round-window gable'],
      ['smart-classroom.jpg', 'Students at work in a classroom with an interactive board'],
      ['academic-block.jpg', 'One of the four-storey academic blocks, seen across the playing field'],
      ['pool-dive.jpg', 'A student diving into the school swimming pool'],
      ['courts-and-field.jpg', 'The basketball courts and playing field, with the Sandur hills behind']] },
  { letter: 'L', title: 'Laboratory-based teaching', text: 'Experiments, models, research and exploration: children learn by doing.',
    detail: 'Montessori lab, science hub, model making, field visits',
    photos: [['science-lab.jpg', 'Students looking through microscopes in the science lab'],
      ['seed-experiment.jpg', 'Students planting seeds in a tray for a science activity'],
      ['smile-montessori.jpg', 'Pre-primary children working with Montessori map puzzles'],
      ['lab-specimens.jpg', 'Specimen jars in the science laboratory'],
      ['model-exhibit.jpg', 'A student-made model on display in a classroom'],
      ['smile-exhibition.jpg', 'Two students in blazers beside their model at a classroom exhibition']] },
  { letter: 'E', title: 'Emotional intelligence', text: 'Visual and performing arts, life skills and pastoral care for confident, happy children.',
    detail: 'Arts, drama, puppetry, counselling, life-skill studio',
    photos: [['art-class.jpg', 'Students drawing and colouring in the art room'],
      ['friends-laughing.jpg', 'Four students laughing together on a bench'],
      ['pre-primary-rabbits.jpg', 'Pre-primary children running on the lawn with the school rabbits'],
      ['pre-primary-action-song.jpg', 'Pre-primary children doing an action song in their classroom'],
      ['lunch-friends.jpg', 'Two students smiling at lunch in the dining hall'],
      ['basketball-court.jpg', 'Boys playing basketball on the outdoor court']] },
];

@Component({
  selector: 'app-smile-section',
  imports: [Particles, RevealDirective],
  template: `
    <section class="smile has-particles" aria-labelledby="smile-title"
      (mouseenter)="hovering = true" (mouseleave)="hovering = false">
      <app-particles [density]="1" [opacity]="0.55" />
      <div class="wrap">
        <h2 class="section-title center light" id="smile-title" appReveal revealFrom="zoom">The BKG-SMILE way of education</h2>
        <p class="section-lede center light" appReveal="120">Five fundamental principles shape how every child learns at BKG.</p>

        <div class="word" aria-hidden="true">
          <span class="rail"><span class="rail-fill" [style.width.%]="(active() + 1) * 20"></span></span>
          @for (p of smile; track p.letter; let i = $index) {
            <span class="big" [class.on]="i === active()" [style.--i]="i">{{ p.letter }}</span>
          }
        </div>

        <ul class="grid">
          @for (p of smile; track p.letter; let i = $index) {
            <li appReveal="{{ i * 110 }}" [revealFrom]="i % 2 === 0 ? 'up' : 'down'"
              [class.on]="i === active()" tabindex="0"
              (mouseenter)="select(i)" (focus)="select(i)">
              <span class="tag" aria-hidden="true">{{ p.letter }}</span>
              <h3>{{ p.title }}</h3>
              <p>{{ p.text }}</p>
              <p class="detail">{{ p.detail }}</p>
            </li>
          }
        </ul>

        <div class="carousel" role="region" aria-roledescription="carousel"
          [attr.aria-label]="'Photos: ' + smile[active()].title" (focusin)="hovering = true" (focusout)="hovering = false">
          <p class="set-label"><span>{{ smile[active()].letter }}</span>{{ smile[active()].title }}</p>
          <div class="viewport">
            <ul class="track" [style.--i]="slide()" [style.--n]="smile[active()].photos.length">
              @for (ph of smile[active()].photos; track active() + ph[0]; let j = $index) {
                <li class="slide" [class.on]="j === slide()" role="group" aria-roledescription="slide"
                  [attr.aria-label]="(j + 1) + ' of ' + smile[active()].photos.length">
                  <img [src]="'images/bkg/' + ph[0]" [alt]="ph[1]" width="1600" height="1067"
                    [attr.loading]="j < 2 ? null : 'lazy'" (click)="go(j)" />
                </li>
              }
            </ul>
          </div>
          <div class="controls">
            <button type="button" class="arrow" (click)="step(-1)" aria-label="Previous photo">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <div class="dots">
              @for (ph of smile[active()].photos; track $index; let j = $index) {
                <button type="button" class="dot" [class.on]="j === slide()" (click)="go(j)"
                  [attr.aria-label]="'Show photo ' + (j + 1)" [attr.aria-current]="j === slide() ? 'true' : null"></button>
              }
            </div>
            <button type="button" class="arrow" (click)="step(1)" aria-label="Next photo">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './smile-section.css',
})
export class SmileSection {
  protected readonly smile = SMILE;
  protected readonly active = signal(1);
  protected readonly slide = signal(0);
  protected hovering = false;

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      let visible = false;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.3 });
      io.observe(this.host);
      // The carousel moves through each principle's photos, then the spotlight passes to the next letter.
      const timer = setInterval(() => {
        if (visible && !this.hovering) this.step(1);
      }, 3000);
      destroyRef.onDestroy(() => {
        io.disconnect();
        clearInterval(timer);
      });
    });
  }

  protected select(i: number): void {
    if (i === this.active()) return;
    this.active.set(i);
    this.slide.set(0);
  }

  protected go(j: number): void {
    this.slide.set(j);
  }

  /** Next or previous photo; past either end it moves on to the neighbouring letter. */
  protected step(d: number): void {
    const n = SMILE[this.active()].photos.length;
    const j = this.slide() + d;
    if (j >= n) {
      this.active.update((i) => (i + 1) % SMILE.length);
      this.slide.set(0);
    } else if (j < 0) {
      const i = (this.active() + SMILE.length - 1) % SMILE.length;
      this.active.set(i);
      this.slide.set(SMILE[i].photos.length - 1);
    } else {
      this.slide.set(j);
    }
  }
}
