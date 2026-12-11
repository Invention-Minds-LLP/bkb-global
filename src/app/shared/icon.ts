import { Component, computed, input } from '@angular/core';

/* Thin outline icons on a 24-unit grid, drawn in the same style as the floating learning icons. */
const PATHS: Record<string, string> = {
  book: 'M3 6c3-1.6 6-1.6 9 0 3-1.6 6-1.6 9 0v12c-3-1.6-6-1.6-9 0-3-1.6-6-1.6-9 0zM12 6v12',
  bulb: 'M9.5 17.5h5M10.5 20.5h3M12 3a6 6 0 0 0-3.9 10.6c.8.7 1.3 1.6 1.4 2.9h5c.1-1.3.6-2.2 1.4-2.9A6 6 0 0 0 12 3z',
  pencil: 'M4 20l1.2-4.2L15.8 5.2a1.8 1.8 0 0 1 2.6 0l.4.4a1.8 1.8 0 0 1 0 2.6L8.2 18.8zM14 7l3 3',
  cap: 'M2 9.5l10-5 10 5-10 5zM6 11.5v4.5c3.5 2.6 8.5 2.6 12 0v-4.5M22 9.5v5.5',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18zM3 12h18M12 3c3.2 3.4 3.2 14.6 0 18M12 3c-3.2 3.4-3.2 14.6 0 18',
  flask: 'M9 3h6M10 3v6l-5 8.6A2.2 2.2 0 0 0 7 21h10a2.2 2.2 0 0 0 2-3.4L14 9V3M7.5 15h9',
  star: 'M12 3.5l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z',
  shield: 'M12 2.5l8 3v6c0 5-3.5 8.6-8 10-4.5-1.4-8-5-8-10v-6zM8.5 12l2.5 2.5 4.5-5',
  heart: 'M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z',
  home: 'M3.5 11L12 4l8.5 7M6 9.5V20h12V9.5M10 20v-5.5h4V20',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18zM12 7.5V12l3 2',
  users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.6-3.6 3.2-5.6 6.5-5.6s5.9 2 6.5 5.6M16 4.3a3.4 3.4 0 0 1 0 6.4M18 14.6c2 .7 3.2 2.5 3.5 5.4',
  leaf: 'M5 19C5 10 10 5 20 4c-.4 9.8-5.6 15-15 15zM5 19l8-8',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8',
  bus: 'M5 4h14a1 1 0 0 1 1 1v12H4V5a1 1 0 0 1 1-1zM4 11h16M7.5 20v-3M16.5 20v-3M7.5 14h.01M16.5 14h.01',
  camera: 'M3.5 7.5h4l1.5-2.5h6l1.5 2.5h4v12h-17zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
  cross: 'M9 3.5h6v5.5h5.5v6H15v5.5H9V15H3.5V9H9z',
  meal: 'M7 3v7a2 2 0 0 0 2 2v9M11 3v7a2 2 0 0 1-2 2M7 3v5M17 21V3c-2 1.5-3 4-3 7v3h3',
  monitor: 'M3 4.5h18v11.5H3zM8.5 20h7M12 16v4',
  file: 'M6 2.5h8l4.5 4.5v14.5H6zM14 2.5V7h4.5M9 12.5h6M9 16h6',
  download: 'M12 3.5v11M7.5 10l4.5 4.5 4.5-4.5M4.5 18.5v2h15v-2',
  phone: 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z',
  mail: 'M3 5.5h18v13H3zM3 6.5l9 6.5 9-6.5',
  pin: 'M12 21.5s-7-6.3-7-12a7 7 0 0 1 14 0c0 5.7-7 12-7 12zM12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  bank: 'M3 9.5L12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20.5h18',
  music: 'M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM20 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM9 18V5.5l11-2V16',
  ball: 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18zM12 7.5l3.8 2.8-1.5 4.4H9.7l-1.5-4.4zM12 3v4.5M15.8 10.3l4.6-1.5M14.3 14.7l2.8 4M9.7 14.7l-2.8 4M8.2 10.3L3.6 8.8',
};

@Component({
  selector: 'app-icon',
  template: `<svg aria-hidden="true" viewBox="0 0 24 24" [attr.width]="size()" [attr.height]="size()">
    <path [attr.d]="d()" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
  </svg>`,
  styles: `:host { display: inline-flex; } svg { display: block; }`,
})
export class Icon {
  readonly name = input.required<string>();
  readonly size = input(26);
  protected readonly d = computed(() => PATHS[this.name()] ?? PATHS['star']);
}
