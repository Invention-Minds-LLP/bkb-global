import { Component, input } from '@angular/core';
import { RevealDirective } from './reveal.directive';

export interface FaqItem {
  q: string;
  a: string;
}

/** Accordion of questions and answers (native details/summary), first item open. */
@Component({
  selector: 'app-faq-list',
  imports: [RevealDirective],
  template: `
    <div class="list">
      @for (f of items(); track f.q; let i = $index) {
        <details [open]="i === 0 && openFirst()" appReveal="{{ 80 + (i % 6) * 70 }}" revealFrom="right">
          <summary>
            <span>{{ f.q }}</span>
            <span class="icon" aria-hidden="true"></span>
          </summary>
          <p>{{ f.a }}</p>
        </details>
      }
    </div>
  `,
  styles: `
    :host { display: block; }
    .list { display: grid; gap: 12px; }
    details {
      border: 1px solid var(--line);
      border-radius: var(--radius-l);
      background: var(--white);
      transition: border-color 250ms var(--ease-out), box-shadow 250ms var(--ease-out);
    }
    details[open] { border-color: var(--gold); box-shadow: 0 16px 32px rgb(11 24 56 / 0.08); }
    summary {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      padding: 20px 24px;
      font-family: var(--font-serif);
      font-size: 20px;
      font-weight: 600;
      color: var(--navy-deep);
      cursor: pointer;
      list-style: none;
    }
    summary::-webkit-details-marker { display: none; }
    .icon {
      position: relative;
      flex: none;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: var(--navy-soft);
      transition: background 250ms var(--ease-out), transform 300ms var(--ease-out);
    }
    .icon::before, .icon::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 12px;
      height: 2px;
      margin: -1px 0 0 -6px;
      background: var(--navy);
    }
    .icon::after { transform: rotate(90deg); transition: transform 300ms var(--ease-out); }
    details[open] .icon { background: var(--gold); transform: rotate(180deg); }
    details[open] .icon::after { transform: rotate(0); }
    details p { padding: 0 24px 22px; color: var(--ink-soft); }
  `,
})
export class FaqList {
  readonly items = input.required<FaqItem[]>();
  readonly openFirst = input(true);
}
