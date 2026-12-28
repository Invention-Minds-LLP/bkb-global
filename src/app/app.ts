import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SiteFooter } from './layout/site-footer';
import { SiteHeader } from './layout/site-header';
import { QuickBar } from './layout/quick-bar';

@Component({
  imports: [RouterOutlet, SiteHeader, SiteFooter, QuickBar],
  selector: 'app-root',
  template: `
    <a class="skip-link" href="#main">Skip to main content</a>
    <app-site-header />
    <main id="main" tabindex="-1">
      <router-outlet />
    </main>
    <app-site-footer />
    <app-quick-bar />
  `,
  styles: `
    :host { display: block; overflow-x: clip; }
    main:focus { outline: none; }
    .skip-link {
      position: absolute;
      left: var(--gutter);
      top: -100px;
      z-index: 50;
      padding: 12px 16px;
      border-radius: var(--radius);
      background: var(--gold);
      color: var(--navy-deep);
      font-weight: 700;
    }
    .skip-link:focus { top: 12px; }
  `,
})
export class App {}
