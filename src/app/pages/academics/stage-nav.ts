import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';

const PAGES = [
  { key: 'early-years', numeral: 'I', name: 'Early Years', classes: 'Pre-KG, LKG, UKG', link: '/academics/early-years' },
  { key: 'primary', numeral: 'II', name: 'Primary', classes: 'Class 1 to 5', link: '/academics/primary' },
  { key: 'middle-high', numeral: 'III–IV', name: 'Middle & High School', classes: 'Class 6 to 10', link: '/academics/middle-high' },
];

/** "Other stages" strip at the foot of each stage page. */
@Component({
  selector: 'app-stage-nav',
  imports: [RouterLink, RevealDirective],
  template: `
    <nav class="pg-section paper tight" aria-label="School stages">
      <div class="wrap">
        <p class="eyebrow" appReveal>The stages at BKG</p>
        <ol class="row">
          @for (p of pages; track p.key; let i = $index) {
            <li appReveal="{{ i * 100 }}">
              @if (p.key === current()) {
                <span class="stage here" aria-current="page">
                  <span class="n">{{ p.numeral }}</span><span class="t">{{ p.name }}</span><span class="c">{{ p.classes }} · You are here</span>
                </span>
              } @else {
                <a class="stage" [routerLink]="p.link">
                  <span class="n">{{ p.numeral }}</span><span class="t">{{ p.name }}</span><span class="c">{{ p.classes }}</span>
                </a>
              }
            </li>
          }
        </ol>
      </div>
    </nav>
  `,
  styles: `
    :host { display: block; }
    .row { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin: var(--space-3) 0 0; padding: 0; list-style: none; }
    .stage {
      display: grid;
      gap: 2px;
      height: 100%;
      padding: 20px 24px;
      border: 1px solid var(--line);
      border-radius: var(--radius-l);
      background: var(--white);
      color: var(--ink);
      text-decoration: none;
      transition: border-color 250ms var(--ease-out), transform 250ms var(--ease-out);
    }
    a.stage:hover { border-color: var(--gold); transform: translateY(-3px); }
    .here { background: var(--navy); border-color: var(--navy); color: var(--white); }
    .n { font-family: var(--font-serif); font-size: 24px; font-style: italic; color: var(--gold-deep); }
    .here .n { color: var(--gold); }
    .t { font-family: var(--font-serif); font-size: 22px; font-weight: 600; color: var(--navy-deep); }
    .here .t { color: var(--white); }
    .c { font-size: 14px; color: var(--ink-soft); }
    .here .c { color: var(--on-navy-soft); }
    @media (max-width: 760px) { .row { grid-template-columns: 1fr; } }
  `,
})
export class StageNav {
  readonly current = input.required<string>();
  protected readonly pages = PAGES;
}
