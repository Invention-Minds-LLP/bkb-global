import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../../shared/reveal.directive';
import { TIMINGS } from '../../../shared/school-data';

const LINKS = [
  { label: 'Fee structure', link: '/admissions/fees' },
  { label: 'Admission process', link: '/admissions' },
  { label: 'Contact & directions', link: '/contact' },
  { label: 'Mandatory public disclosure', link: '/mandatory-public-disclosure' },
];

@Component({
  selector: 'app-parents-section',
  imports: [RevealDirective, RouterLink],
  template: `
    <section class="parents" id="parents" aria-labelledby="parents-title">
      <div class="wrap grid">
        <div appReveal revealFrom="left">
          <h2 class="section-title" id="parents-title">For BKG parents</h2>
          <dl class="timings">
            @for (t of timings; track t.who) {
              <div>
                <dt>{{ t.who }}</dt>
                <dd>{{ t.when }}@if (t.note) { <span>{{ t.note }}</span> }</dd>
              </div>
            }
          </dl>
        </div>
        <nav class="links" aria-label="Parent resources">
          @for (l of links; track l.link; let i = $index) {
            <a [routerLink]="l.link" appReveal="{{ i * 110 }}" revealFrom="right">
              {{ l.label }}
              <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </a>
          }
        </nav>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .parents { padding: var(--space-6) var(--gutter); background: var(--navy-soft); }
    .grid { display: grid; grid-template-columns: 1.3fr 1fr; gap: clamp(40px, 6vw, 96px); align-items: end; }
    .timings { display: grid; gap: 0; margin: var(--space-4) 0 0; }
    .timings div { padding: 18px 0; border-top: 1px solid #c6cee2; }
    .timings dt { font-family: var(--font-serif); font-size: 20px; font-weight: 600; color: var(--navy-deep); }
    .timings dd { margin: 4px 0 0; color: var(--ink-soft); }
    .timings dd span { display: block; font-size: 14px; color: var(--gold-text); font-weight: 600; }
    .links { display: grid; gap: 10px; }
    .links a {
      display: flex;
      justify-content: space-between;
      align-items: center;
      min-height: 58px;
      padding: 0 22px;
      background: var(--white);
      border-radius: var(--radius);
      font-weight: 700;
      color: var(--navy-deep);
      text-decoration: none;
      transition: background 180ms var(--ease-out), color 180ms var(--ease-out);
    }
    .links a svg { color: var(--gold-deep); transition: transform 240ms var(--ease-out); }
    .links a:hover { background: var(--navy); color: var(--white); }
    .links a:hover svg { color: var(--gold); transform: translateX(3px); }
    @media (max-width: 860px) { .grid { grid-template-columns: 1fr; } }
  `,
})
export class ParentsSection {
  protected readonly timings = TIMINGS;
  protected readonly links = LINKS;
}
