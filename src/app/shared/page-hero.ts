import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Particles } from './particles';

export interface Crumb {
  label: string;
  link?: string;
}

/**
 * The opening band of every inner page: a school photo under a navy shade, floating
 * learning icons, a breadcrumb, a gold kicker, the page's only H1 and a one-line lede.
 * Same visual language as the homepage hero, at about half the height.
 */
@Component({
  selector: 'app-page-hero',
  imports: [RouterLink, Particles],
  template: `
    <section class="page-hero" [attr.aria-labelledby]="'page-title'">
      <img class="bg" [src]="image().includes('/') ? image() : 'images/bkg/' + image()" alt="" fetchpriority="high" [style.object-position]="focus()" />
      <div class="shade" aria-hidden="true"></div>
      <app-particles [density]="1.2" [opacity]="0.7" />
      <div class="wrap inner">
        <nav class="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a routerLink="/">Home</a></li>
            @for (c of crumbs(); track c.label; let last = $last) {
              <li>
                @if (c.link && !last) { <a [routerLink]="c.link">{{ c.label }}</a> }
                @else { <span [attr.aria-current]="last ? 'page' : null">{{ c.label }}</span> }
              </li>
            }
          </ol>
        </nav>
        @if (kicker()) { <p class="kicker">{{ kicker() }}</p> }
        <h1 id="page-title">{{ title() }}</h1>
        @if (lede()) { <p class="lede">{{ lede() }}</p> }
        <ng-content />
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .page-hero {
      position: relative;
      display: flex;
      align-items: flex-end;
      min-height: clamp(380px, 52vh, 520px);
      padding: clamp(40px, 5vw, 64px) var(--gutter) clamp(48px, 6vw, 80px);
      overflow: hidden;
      isolation: isolate;
      background: var(--navy-deep);
    }
    .bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      animation: settle 16s var(--ease-out) both;
    }
    @keyframes settle { from { transform: scale(1.08); } to { transform: scale(1); } }
    .shade {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(90deg, rgb(11 24 56 / 0.94) 0%, rgb(11 24 56 / 0.78) 45%, rgb(11 24 56 / 0.3) 100%),
        linear-gradient(0deg, rgb(11 24 56 / 0.55) 0%, transparent 45%);
    }
    .inner { position: relative; }
    .crumbs ol {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 0;
      margin: 0 0 var(--space-4);
      padding: 0;
      list-style: none;
      font-size: 14px;
      color: var(--on-navy-soft);
      animation: rise 900ms var(--ease-out) both;
    }
    .crumbs li + li::before {
      content: '/';
      margin: 0 10px;
      color: var(--gold);
    }
    .crumbs a { color: var(--on-navy-soft); text-decoration: none; }
    .crumbs a:hover { color: var(--white); text-decoration: underline; }
    .crumbs [aria-current] { color: var(--white); }
    .kicker {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      margin-bottom: var(--space-2);
      color: var(--gold);
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      animation: rise 1000ms var(--ease-out) 80ms both;
    }
    .kicker::before { content: ''; width: 28px; height: 2px; background: var(--gold); }
    h1 {
      max-width: 20ch;
      font-size: clamp(40px, 5vw, 68px);
      line-height: 1.05;
      letter-spacing: -0.02em;
      color: var(--white);
      animation: rise 1100ms var(--ease-out) 120ms both;
    }
    .lede {
      margin-top: var(--space-3);
      max-width: 58ch;
      font-size: clamp(17px, 1.3vw, 20px);
      line-height: 1.6;
      color: var(--on-navy-soft);
      animation: rise 1100ms var(--ease-out) 260ms both;
    }
    @keyframes rise { from { opacity: 0; transform: translateY(18px); } }
    @media (max-width: 560px) {
      .shade { background: linear-gradient(180deg, rgb(11 24 56 / 0.72) 0%, rgb(11 24 56 / 0.92) 70%); }
    }
    @media (prefers-reduced-motion: reduce) { .bg { animation: none; } }
  `,
})
export class PageHero {
  readonly title = input.required<string>();
  readonly kicker = input('');
  readonly lede = input('');
  /** File name inside public/images/bkg/, or a path from the site root such as images/pu/x.jpg. */
  readonly image = input('campus-front.jpg');
  /** CSS object-position for the photo. */
  readonly focus = input('50% 50%');
  readonly crumbs = input<Crumb[]>([]);
}
