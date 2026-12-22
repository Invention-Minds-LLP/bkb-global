import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { Particles } from '../../../shared/particles';
import { RevealDirective } from '../../../shared/reveal.directive';

/* BKG-SMILE: the five fundamental principles of the school's curriculum (Curriculum page). */
const SMILE = [
  { letter: 'S', title: 'Spiritual resilience', text: 'Yoga, meditation, Saraswati Vandana and the chanting of slokas bring calm and focus to the day.',
    detail: 'Aksharabhyasam, Agnihotram, pranayama, meditation with instrumental music',
    photos: [['smile-havan.jpg', 'A rangoli and brass lamps laid out in the prayer hall'],
      ['smile-meditation.jpg', 'Girls seated cross-legged in meditation in the hall'],
      ['smile-puja.jpg', 'Two boys offering prayers at the shrine']] },
  { letter: 'M', title: 'Mental intelligence', text: 'Questioning, enquiry and independent thinking, with a scientific, solution-oriented outlook.',
    detail: 'Seminars, debates, quizzes, research, self and peer assessment',
    photos: [['smile-space.jpg', 'A primary student reading at her desk in class'],
      ['smile-models.jpg', 'Two senior students in blazers with the school telescope on the rooftop'],
      ['computer-lab.jpg', 'The computer lab with rows of workstations']] },
  { letter: 'I', title: 'Infrastructure & facilities', text: 'Smart classrooms, science and English language labs, and a 4.5-acre playing area.',
    detail: '17-acre campus, swimming pool, basketball and tennis courts',
    photos: [['campus-front.jpg', 'The BKG main building and the circular garden in front'],
      ['moment-swimming.jpg', 'Students swimming lengths in the school pool'],
      ['basketball.jpg', 'Students playing basketball on the outdoor court']] },
  { letter: 'L', title: 'Laboratory-based teaching', text: 'Experiments, models, research and exploration: children learn by doing.',
    detail: 'Montessori lab, science hub, model making, field visits',
    photos: [['science-lab.jpg', 'Students looking through microscopes in the science lab'],
      ['smile-montessori.jpg', 'Pre-primary children working with Montessori map puzzles'],
      ['smile-exhibition.jpg', 'Two students in blazers beside their model at a classroom exhibition']] },
  { letter: 'E', title: 'Emotional intelligence', text: 'Visual and performing arts, life skills and pastoral care for confident, happy children.',
    detail: 'Arts, drama, puppetry, counselling, life-skill studio',
    photos: [['moment-dance.jpg', 'Two students playing badminton in the indoor hall'],
      ['smile-kids-activity.jpg', 'Pre-primary children running on the lawn with the school rabbits'],
      ['art-painting.jpg', 'A student in a navy blazer drawing in the art room']] },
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

        <div class="photos" aria-live="polite">
          @for (p of smile; track p.letter; let i = $index) {
            <div class="set" [class.on]="i === active()" [attr.aria-hidden]="i === active() ? null : 'true'">
              @for (ph of p.photos; track ph[0]; let j = $index) {
                <figure [class]="'ph ph' + j">
                  <img [src]="'images/bkg/' + ph[0]" [alt]="i === active() ? ph[1] : ''" loading="lazy" />
                </figure>
              }
              <p class="set-label"><span>{{ p.letter }}</span>{{ p.title }}</p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './smile-section.css',
})
export class SmileSection {
  protected readonly smile = SMILE;
  protected readonly active = signal(1);
  protected hovering = false;

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      let visible = false;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.3 });
      io.observe(this.host);
      // A slow spotlight moves across S-M-I-L-E while the section is on screen and not being explored.
      const timer = setInterval(() => {
        if (visible && !this.hovering) this.active.update((i) => (i + 1) % SMILE.length);
      }, 3200);
      destroyRef.onDestroy(() => {
        io.disconnect();
        clearInterval(timer);
      });
    });
  }

  protected select(i: number): void {
    this.active.set(i);
  }
}
