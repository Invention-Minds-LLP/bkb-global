import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SITE } from './site';

/**
 * Sets the page title, meta description, canonical URL and Open Graph tags from each
 * route's `title` and `data.description` (and optional `data.image`).
 */
@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);
  private readonly site = inject(SITE);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const origin = this.site.url;
    const pageTitle = this.buildTitle(snapshot) ?? this.site.name;
    let route = snapshot.root;
    while (route.firstChild) route = route.firstChild;
    const description: string = route.data['description'] ?? this.site.defaultDescription;
    const image = `${origin}/${route.data['image'] ?? this.site.defaultImage}`;
    const path = snapshot.url.split(/[?#]/)[0];
    const url = origin + (path === '/' ? '/' : `${path}/`);

    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: image });

    let canonical = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.doc.createElement('link');
      canonical.rel = 'canonical';
      this.doc.head.appendChild(canonical);
    }
    canonical.href = url;
  }
}
