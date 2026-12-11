import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { CONTACT } from '../shared/school-data';
import { NAV, NavGroup } from './nav';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
  host: { '(document:keydown.escape)': 'closeAll()' },
})
export class SiteHeader {
  protected readonly nav = NAV;
  protected readonly contact = CONTACT;
  protected readonly menuOpen = signal(false);
  protected readonly openGroup = signal<string | null>(null);
  protected readonly scrolled = signal(false);
  protected readonly url = signal('/');

  private readonly router = inject(Router);

  constructor() {
    const destroyRef = inject(DestroyRef);
    const sub = this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e) => {
      this.url.set(e.urlAfterRedirects.split(/[?#]/)[0]);
      this.closeAll();
    });
    destroyRef.onDestroy(() => sub.unsubscribe());

    afterNextRender(() => {
      const onScroll = () => this.scrolled.set(window.scrollY > 24);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
    });
  }

  protected isCurrent(group: NavGroup): boolean {
    const u = this.url();
    return u === group.base || u.startsWith(group.base + '/');
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
    this.openGroup.set(null);
  }

  protected toggleGroup(key: string): void {
    this.openGroup.update((current) => (current === key ? null : key));
  }

  /** Close a desktop dropdown when focus leaves it. */
  protected onGroupFocusOut(event: FocusEvent, key: string): void {
    const next = event.relatedTarget as Node | null;
    const group = event.currentTarget as HTMLElement;
    if (!next || !group.contains(next)) {
      if (this.openGroup() === key && !this.menuOpen()) this.openGroup.set(null);
    }
  }

  protected closeAll(): void {
    this.menuOpen.set(false);
    this.openGroup.set(null);
  }
}
