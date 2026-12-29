import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE, tourUrl } from '../shared/site';

/* Icon-only contact bar fixed to the right edge (a strip along the bottom on phones), the same as on bkgedu.in.
   Admissions, call, WhatsApp, and the virtual tour (the campus film on the school website). */
@Component({
  selector: 'app-quick-bar',
  imports: [RouterLink],
  template: `
    <nav class="quick" aria-label="Quick contact">
      <a [routerLink]="site.navCta.link" [attr.data-tip]="site.navCta.label" [attr.aria-label]="site.navCta.label">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4M9 15l2 2 4-4" /></svg>
      </a>
      <a [href]="phone.href" [attr.data-tip]="'Call ' + phone.label" [attr.aria-label]="'Call ' + phone.label">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h2.6l1.4 4.2-2 1.3a12 12 0 0 0 6.4 6.4l1.3-2 4.2 1.4v2.6a2 2 0 0 1-2.1 2A17 17 0 0 1 4.6 5.6a2 2 0 0 1 2-2.1z" /></svg>
      </a>
      <a [href]="site.contact.whatsapp" target="_blank" rel="noopener" data-tip="WhatsApp" aria-label="WhatsApp (opens in a new tab)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.2-4A8.5 8.5 0 1 1 8 18.8z" /><path d="M9 8.5c0 3.2 2.8 6.5 6.5 6.5l1-1.6-2-1-1 .9a5 5 0 0 1-2.8-2.8l.9-1-1-2z" /></svg>
      </a>
      @if (site.id === 'school') {
        <a class="accent" routerLink="/about/virtual-tour" data-tip="Virtual tour" aria-label="Virtual tour: the campus film">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M10 8.8v6.4l5.2-3.2z" /></svg>
        </a>
      } @else {
        <a class="accent" [href]="tour" target="_blank" rel="noopener" data-tip="Virtual tour" aria-label="Virtual tour: the campus film (opens in a new tab)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M10 8.8v6.4l5.2-3.2z" /></svg>
        </a>
      }
    </nav>
  `,
  styles: `
    .quick {
      position: fixed;
      right: 0;
      top: 50%;
      z-index: 60;
      display: flex;
      flex-direction: column;
      translate: 0 -50%;
      border-radius: 14px 0 0 14px;
      box-shadow: 0 12px 32px rgb(0 0 0 / 0.28);
    }
    a {
      position: relative;
      display: grid;
      place-items: center;
      width: 54px;
      height: 54px;
      background: var(--navy);
      color: #fff;
      border-bottom: 1px solid rgb(255 255 255 / 0.12);
      transition: background 200ms;
    }
    a:first-child { border-radius: 14px 0 0 0; }
    a:last-child { border-bottom: 0; border-radius: 0 0 0 14px; }
    a.accent { background: var(--gold); color: var(--navy-deep); }
    a:hover, a:focus-visible { background: var(--navy-deep); outline: none; }
    a.accent:hover, a.accent:focus-visible { background: #b38c35; }
    svg {
      width: 24px;
      height: 24px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    a::after {
      content: attr(data-tip);
      position: absolute;
      right: calc(100% + 10px);
      top: 50%;
      padding: 7px 12px;
      border-radius: 8px;
      background: var(--navy-deep);
      color: #fff;
      font: 15px/1.2 'Times New Roman', Times, serif;
      white-space: nowrap;
      opacity: 0;
      translate: 6px -50%;
      pointer-events: none;
      transition: opacity 180ms, translate 180ms;
    }
    a:hover::after, a:focus-visible::after { opacity: 1; translate: 0 -50%; }
    @media (max-width: 640px) {
      .quick {
        top: auto;
        bottom: 0;
        left: 0;
        flex-direction: row;
        translate: none;
        border-radius: 0;
        box-shadow: 0 -6px 20px rgb(0 0 0 / 0.25);
      }
      a, a:first-child, a:last-child {
        flex: 1;
        width: auto;
        height: 52px;
        border-radius: 0;
        border-bottom: 0;
        border-right: 1px solid rgb(255 255 255 / 0.12);
      }
      a:last-child { border-right: 0; }
      a::after { display: none; }
    }
  `,
})
export class QuickBar {
  protected readonly site = inject(SITE);
  protected readonly phone = this.site.contact.phones[0];
  protected readonly tour = tourUrl();
}
