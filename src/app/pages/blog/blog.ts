import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { PageHero } from '../../shared/page-hero';
import { RevealDirective } from '../../shared/reveal.directive';
import { POSTS } from './posts';

@Component({
  selector: 'app-blog-page',
  imports: [PageHero, CtaBand, RevealDirective, RouterLink, DatePipe],
  template: `
    <app-page-hero title="The BKG blog" kicker="Happenings" image="smile-exhibition.jpg" focus="50% 40%"
      lede="Practical articles for parents on early childhood, CBSE learning, board exams and life skills."
      [crumbs]="[{ label: 'Happenings', link: '/happenings' }, { label: 'Blog' }]" />

    <section class="pg-section" aria-label="Articles">
      <div class="wrap">
        @if (lead; as p) {
          <article class="lead" appReveal revealFrom="zoom">
            <a [routerLink]="p.slug">
              <img [src]="'images/bkg/' + p.image" [alt]="p.alt" />
              <span class="body">
                <span class="meta"><time [attr.datetime]="p.date">{{ p.date | date: 'd MMMM yyyy' }}</time> · {{ p.minutes }} min read</span>
                <h2>{{ p.title }}</h2>
                <span class="desc">{{ p.description }}</span>
                <span class="btn btn-gold">Read the article</span>
              </span>
            </a>
          </article>
        }
        <ul class="list">
          @for (p of rest; track p.slug; let i = $index) {
            <li appReveal="{{ (i % 3) * 110 }}" revealFrom="up">
              <a [routerLink]="p.slug">
                <img [src]="'images/bkg/' + p.image" [alt]="p.alt" loading="lazy" />
                <span class="body">
                  <span class="meta"><time [attr.datetime]="p.date">{{ p.date | date: 'd MMMM yyyy' }}</time> · {{ p.minutes }} min read</span>
                  <h2>{{ p.title }}</h2>
                  <span class="desc">{{ p.description }}</span>
                </span>
              </a>
            </li>
          }
        </ul>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    :host { display: block; }
    a { display: grid; color: inherit; text-decoration: none; }
    img { width: 100%; height: 100%; object-fit: cover; transition: transform 800ms var(--ease-out); }
    a:hover img { transform: scale(1.04); }
    .body { display: grid; gap: 10px; align-content: center; }
    .meta { font-size: 14px; color: var(--ink-soft); }
    h2 { font-size: 24px; line-height: 1.25; color: var(--navy-deep); transition: color 200ms; }
    a:hover h2 { color: var(--navy); text-decoration: underline; text-decoration-color: var(--gold); text-underline-offset: 5px; }
    .desc { color: var(--ink-soft); }

    .lead a { grid-template-columns: 1.15fr 1fr; overflow: hidden; border-radius: 20px; background: var(--navy-deep); box-shadow: 0 30px 60px rgb(11 24 56 / 0.2); }
    .lead .body { padding: clamp(28px, 4vw, 56px); }
    .lead h2 { font-size: clamp(28px, 3vw, 40px); color: var(--white); }
    .lead .meta { color: var(--gold); }
    .lead .desc { color: var(--on-navy-soft); }
    .lead .btn { justify-self: start; margin-top: 8px; }
    .lead div, .lead img { min-height: 360px; }

    .list { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px; margin: var(--space-5) 0 0; padding: 0; list-style: none; }
    .list a { height: 100%; grid-template-rows: auto 1fr; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius-l); background: var(--white); transition: box-shadow 300ms var(--ease-out), transform 300ms var(--ease-out); }
    .list a:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgb(11 24 56 / 0.1); }
    .list img { aspect-ratio: 16 / 10; height: auto; }
    .list .body { align-content: start; padding: 22px 24px 28px; }

    @media (max-width: 860px) { .lead a { grid-template-columns: 1fr; } .lead img { min-height: 0; aspect-ratio: 16 / 9; } }
  `,
})
export class BlogPage {
  protected readonly lead = POSTS[0];
  protected readonly rest = POSTS.slice(1);
}
