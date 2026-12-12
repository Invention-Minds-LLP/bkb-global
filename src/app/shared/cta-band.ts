import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Particles } from './particles';
import { RevealDirective } from './reveal.directive';
import { SITE } from './site';

/**
 * The closing band of every inner page: admissions call to action on navy,
 * with floating learning icons. Override the heading and text per page if needed.
 */
@Component({
  selector: 'app-cta-band',
  imports: [RouterLink, Particles, RevealDirective],
  template: `
    <section class="cta has-particles" aria-labelledby="cta-title">
      <app-particles [density]="1.3" [opacity]="0.6" />
      <div class="wrap row">
        <div appReveal revealFrom="left">
          <p class="eyebrow">{{ site.cta.eyebrow }}</p>
          <h2 id="cta-title">{{ heading() || site.cta.heading }}</h2>
          <p class="text">{{ text() || site.cta.text }}</p>
        </div>
        <div class="actions" appReveal="150" revealFrom="right">
          <a class="btn btn-gold" [routerLink]="site.cta.button.link" [fragment]="site.cta.button.fragment">
            {{ site.cta.button.label }}
            <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
          <a class="btn btn-outline-light" [href]="site.contact.phones[0].href">Call {{ site.contact.phones[0].label }}</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .cta {
      padding: clamp(56px, 7vw, 96px) var(--gutter);
      background: var(--navy-deep);
      color: var(--white);
    }
    .cta::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      top: 0;
      height: 4px;
      background: linear-gradient(90deg, var(--gold-deep), var(--gold) 50%, var(--gold-deep));
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-4);
    }
    .eyebrow {
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--gold);
    }
    h2 {
      margin-top: 10px;
      max-width: 22ch;
      font-size: clamp(30px, 3.4vw, 46px);
      color: var(--white);
    }
    .text { margin-top: var(--space-2); max-width: 56ch; color: var(--on-navy-soft); }
    .actions { display: flex; flex-wrap: wrap; gap: 14px; }
    @media (max-width: 560px) { .actions .btn { flex: 1 1 100%; } }
  `,
})
export class CtaBand {
  /** Defaults to the site's closing band text. */
  readonly heading = input('');
  readonly text = input('');
  protected readonly site = inject(SITE);
}
