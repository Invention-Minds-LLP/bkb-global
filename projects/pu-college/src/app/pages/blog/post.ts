import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CtaBand } from '../../../../../../src/app/shared/cta-band';
import { PageHero } from '../../../../../../src/app/shared/page-hero';
import { RevealDirective } from '../../../../../../src/app/shared/reveal.directive';
import { PuEnquiryForm } from '../../enquiry-form';
import { ADMISSION_YEAR } from '../../pu-data';
import { POSTS } from './posts';

@Component({
  selector: 'app-pu-post-page',
  imports: [PageHero, CtaBand, RevealDirective, RouterLink, DatePipe, PuEnquiryForm],
  template: `
    @if (post(); as p) {
      <app-page-hero [title]="p.title" kicker="BKG PU blog" [image]="p.image" focus="50% 40%"
        [crumbs]="[{ label: 'Blog', link: '/blog' }, { label: p.title }]">
        <p class="byline"><time [attr.datetime]="p.date">{{ p.date | date: 'd MMMM yyyy' }}</time> · {{ p.minutes }} min read · BKG PU College</p>
      </app-page-hero>

      <section class="pg-section" aria-label="Article">
        <div class="wrap layout">
          <article class="prose article">
            @for (b of p.blocks; track $index) {
              @switch (b.t) {
                @case ('h2') { <h2>{{ b.x }}</h2> }
                @case ('h3') { <h3>{{ b.x }}</h3> }
                @case ('q') { <h3 class="q">{{ b.x }}</h3> }
                @case ('p') { <p>{{ b.x }}</p> }
                @case ('ul') { <ul class="pg-list">@for (li of b.items; track $index) { <li>{{ li }}</li> }</ul> }
                @case ('ol') { <ol>@for (li of b.items; track $index) { <li>{{ li }}</li> }</ol> }
                @case ('table') {
                  <div class="table"><table>
                    @for (row of b.rows; track $index; let first = $first) {
                      <tr>@for (c of row; track $index) { @if (first) { <th>{{ c }}</th> } @else { <td>{{ c }}</td> } }</tr>
                    }
                  </table></div>
                }
              }
            }
          </article>

          <aside class="side">
            <div class="pg-form-card">
              <p class="eyebrow">Admissions {{ year }}</p>
              <h2 class="side-title">Prepare with BKG</h2>
              <p class="side-lede">PU with integrated JEE, NEET and K-CET coaching in Sandur.</p>
              <app-pu-enquiry-form idPrefix="post" />
            </div>
          </aside>
        </div>
      </section>

      @if (others().length) {
        <section class="pg-section paper" aria-labelledby="more-title">
          <div class="wrap">
            <h2 class="section-title" id="more-title" appReveal>More from the blog</h2>
            <ul class="more">
              @for (o of others(); track o.slug; let i = $index) {
                <li appReveal="{{ i * 110 }}">
                  <a [routerLink]="['/blog', o.slug]">
                    <img [src]="o.image" [alt]="o.alt" loading="lazy" />
                    <span><time [attr.datetime]="o.date">{{ o.date | date: 'd MMMM yyyy' }}</time><strong>{{ o.title }}</strong></span>
                  </a>
                </li>
              }
            </ul>
          </div>
        </section>
      }

      <app-cta-band />
    }
  `,
  styles: `
    :host { display: block; }
    .byline { margin-top: 14px; font-size: 16px; color: var(--on-navy-soft); }
    .layout { display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: clamp(32px, 5vw, 72px); align-items: start; }
    .article { max-width: 72ch; }
    .article h2 { margin-top: 1.6em; font-size: clamp(26px, 2.4vw, 32px); }
    .article h3 { margin-top: 1.4em; font-size: 22px; }
    .article h3.q { color: var(--navy); }
    .article p, .article li { font-size: 18px; line-height: 1.75; }
    .article > :first-child { margin-top: 0; }
    .article > p:first-child { font-size: 21px; color: var(--navy-deep); }
    .article ol { padding-left: 1.3em; }
    .table { overflow-x: auto; margin: 1.4em 0; }
    table { width: 100%; border-collapse: collapse; font-size: 16px; }
    th, td { padding: 10px 14px; border: 1px solid var(--line); text-align: left; vertical-align: top; }
    th { background: var(--navy); color: var(--white); }
    .side { position: sticky; top: 110px; }
    .side-title { font-size: 26px; margin-top: 6px; }
    .side-lede { margin: 6px 0 16px; color: var(--ink-soft); }
    .more { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin: var(--space-4) 0 0; padding: 0; list-style: none; }
    .more a { display: grid; grid-template-columns: 120px 1fr; gap: 16px; align-items: center; height: 100%; padding: 12px; border: 1px solid var(--line); border-radius: var(--radius-l); background: var(--white); color: inherit; text-decoration: none; transition: border-color 200ms; }
    .more a:hover { border-color: var(--gold); }
    .more img { width: 120px; height: 90px; object-fit: cover; border-radius: 10px; }
    .more span { display: grid; gap: 4px; }
    .more time { font-size: 13px; color: var(--ink-soft); }
    .more strong { font-family: var(--font-serif); font-size: 18px; line-height: 1.3; color: var(--navy-deep); }
    @media (max-width: 1080px) { .layout { grid-template-columns: 1fr; } .side { position: static; max-width: 560px; } .more { grid-template-columns: 1fr; } }
  `,
})
export class PuPostPage {
  /** Route parameter, bound by withComponentInputBinding. */
  readonly slug = input<string>('');
  protected readonly year = ADMISSION_YEAR;
  private readonly router = inject(Router);
  protected readonly post = computed(() => {
    const p = POSTS.find((x) => x.slug === this.slug());
    if (!p && this.slug()) queueMicrotask(() => this.router.navigateByUrl('/blog'));
    return p;
  });
  protected readonly others = computed(() => POSTS.filter((p) => p.slug !== this.slug()).slice(0, 3));
}
