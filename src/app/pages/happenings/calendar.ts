import { DatePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { CALENDAR, CALENDAR_PDF, EventKind, KIND_LABELS } from '../../shared/calendar-data';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { RevealDirective } from '../../shared/reveal.directive';

const KINDS = Object.keys(KIND_LABELS) as EventKind[];

/* June 2026 to May 2027; the calendar's opening Aksharabhyasam (31 May) is shown with June. */
const MONTHS = Array.from({ length: 12 }, (_, i) => {
  const d = new Date(2026, 5 + i, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
});

function monthOf(date: string): string {
  return date < '2026-06-01' ? '2026-06' : date.slice(0, 7);
}

@Component({
  selector: 'app-calendar-page',
  imports: [PageHero, CtaBand, RevealDirective, Icon, DatePipe],
  template: `
    <app-page-hero title="Academic calendar 2026–27" kicker="Happenings" image="assembly-salute.jpg" focus="50% 55%"
      lede="Assessments, parent–teacher meetings, holidays and celebrations, month by month, from the school’s official calendar."
      [crumbs]="[{ label: 'Happenings', link: '/happenings' }, { label: 'Academic calendar' }]" />

    <section class="pg-section" aria-labelledby="cal-title">
      <div class="wrap">
        <div class="top">
          <h2 class="section-title" id="cal-title" appReveal revealFrom="left">{{ month() + '-01' | date: 'MMMM yyyy' }}</h2>
          <a class="btn btn-outline" [href]="pdf" target="_blank" rel="noopener" appReveal="100" revealFrom="right">
            <app-icon name="download" [size]="18" /> Signed calendar (PDF)
          </a>
        </div>

        <div class="months" role="tablist" aria-label="Month">
          @for (m of months; track m) {
            <button type="button" role="tab" [attr.aria-selected]="m === month()" [class.on]="m === month()" [class.now]="m === thisMonth"
              (click)="month.set(m)">
              <span>{{ m + '-01' | date: 'MMM' }}</span><small>{{ m + '-01' | date: 'yyyy' }}</small>
            </button>
          }
        </div>

        <div class="kinds" role="group" aria-label="Show">
          @for (k of kinds; track k) {
            <button type="button" [class]="'k-' + k" [class.off]="!shownKinds().has(k)" [attr.aria-pressed]="shownKinds().has(k)" (click)="toggle(k)">
              <span class="sw" aria-hidden="true"></span>{{ labels[k] }}
            </button>
          }
        </div>

        <ol class="events" role="tabpanel" aria-labelledby="cal-title">
          @for (e of events(); track e.date + e.text; let i = $index) {
            <li [class]="'k-' + e.kind" [class.past]="(e.end ?? e.date) < today" [style.--d]="i * 30 + 'ms'">
              <time [attr.datetime]="e.date">
                <span class="d">{{ e.date | date: 'd' }}</span><span class="w">{{ e.date | date: 'EEE' }}</span>
              </time>
              <div>
                <p class="what">{{ e.text }}</p>
                <p class="meta"><span class="sw" aria-hidden="true"></span>{{ labels[e.kind] }}
                  @if (e.end) { · until {{ e.end | date: 'EEE d MMMM' }} }</p>
              </div>
            </li>
          } @empty {
            <li class="empty">Nothing in the selected categories this month.</li>
          }
        </ol>
        <p class="note">Dates are from the school’s signed 2026–27 calendar. If a date matters to your plans, please confirm it
          with the school office on 08395-260477.</p>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    :host { display: block; }
    .top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: var(--space-3); }
    .top .btn { display: inline-flex; align-items: center; gap: 10px; }

    .months { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 6px; margin-top: var(--space-4); }
    .months button { position: relative; display: grid; padding: 10px 4px; border: 1px solid var(--line); border-radius: 12px; background: var(--white); color: var(--navy-deep); font: inherit; cursor: pointer; transition: background 200ms, color 200ms, border-color 200ms; }
    .months span { font-family: var(--font-serif); font-size: 18px; font-weight: 700; }
    .months small { font-size: 12px; color: var(--ink-soft); }
    .months button:hover { border-color: var(--navy); }
    .months button.on { background: var(--navy); border-color: var(--navy); color: var(--white); }
    .months button.on small { color: var(--gold); }
    .months button.now::after { content: ''; position: absolute; top: 6px; right: 6px; width: 7px; height: 7px; border-radius: 50%; background: var(--gold); }

    .kinds { display: flex; flex-wrap: wrap; gap: 8px; margin-top: var(--space-3); }
    .kinds button { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border: 1px solid var(--line); border-radius: 999px; background: var(--white); color: var(--ink); font: inherit; font-size: 15px; cursor: pointer; transition: opacity 200ms; }
    .kinds button.off { opacity: 0.45; text-decoration: line-through; }
    .sw { display: inline-block; flex: none; width: 10px; height: 10px; border-radius: 50%; background: var(--c); }
    .k-event { --c: var(--navy); }
    .k-exam { --c: #b4432f; }
    .k-ptm { --c: #2f7d5b; }
    .k-break { --c: var(--gold); }
    .k-day { --c: #6a7aa6; }
    .k-pp { --c: #c47aa0; }

    .events { display: grid; gap: 10px; margin: var(--space-4) 0 0; padding: 0; list-style: none; }
    .events li { display: flex; gap: 20px; align-items: center; padding: 14px 18px; border: 1px solid var(--line); border-left-width: 1px; border-radius: 14px; background: var(--white); animation: in 400ms var(--ease-out) both; animation-delay: var(--d); }
    @keyframes in { from { opacity: 0; transform: translateX(-10px); } }
    .events li.past { background: var(--paper); }
    .events li.past .what { color: var(--ink-soft); }
    .events time { flex: none; display: grid; justify-items: center; width: 58px; padding: 6px 0; border-radius: 10px; background: color-mix(in srgb, var(--c) 12%, white); }
    .events .d { font-family: var(--font-serif); font-size: 26px; font-weight: 700; line-height: 1; color: var(--navy-deep); }
    .events .w { font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--ink-soft); }
    .what { font-family: var(--font-serif); font-size: 19px; line-height: 1.3; color: var(--navy-deep); }
    .meta { display: flex; align-items: center; gap: 8px; margin-top: 2px; font-size: 14px; color: var(--ink-soft); }
    .empty { justify-content: center; color: var(--ink-soft); }
    .note { margin-top: var(--space-4); font-size: 15px; color: var(--ink-soft); }

    @media (max-width: 900px) { .months { grid-template-columns: repeat(6, minmax(0, 1fr)); } }
    @media (max-width: 480px) { .months { grid-template-columns: repeat(4, minmax(0, 1fr)); } .events li { gap: 14px; padding: 12px; } }
    @media (prefers-reduced-motion: reduce) { .events li { animation: none; } }
  `,
})
export class CalendarPage {
  protected readonly pdf = CALENDAR_PDF;
  protected readonly labels = KIND_LABELS;
  protected readonly kinds = KINDS;
  protected readonly months = MONTHS;
  protected readonly today = new Date().toISOString().slice(0, 10);
  protected readonly thisMonth = this.today.slice(0, 7);
  protected readonly month = signal(MONTHS.includes(this.thisMonth) ? this.thisMonth : MONTHS[0]);
  protected readonly shownKinds = signal(new Set<EventKind>(KINDS));
  protected readonly events = computed(() =>
    CALENDAR.filter((e) => monthOf(e.date) === this.month() && this.shownKinds().has(e.kind)),
  );

  protected toggle(k: EventKind): void {
    const next = new Set(this.shownKinds());
    if (next.has(k)) next.delete(k);
    else next.add(k);
    this.shownKinds.set(next);
  }
}
