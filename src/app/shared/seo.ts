import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

export const SITE_URL = 'https://bkgglobalschool.com';
const SITE_NAME = 'BKG Global School';
const DEFAULT_DESCRIPTION =
  'BKG Global School is a CBSE day and residential school for boys and girls in Sandur, Karnataka, from Pre-KG to Class X.';
const DEFAULT_IMAGE = `${SITE_URL}/images/bkg/campus-front.jpg`;

/**
 * Sets the page title, meta description, canonical URL and Open Graph tags from each
 * route's `title` and `data.description` (and optional `data.image`).
 */
@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const pageTitle = this.buildTitle(snapshot) ?? SITE_NAME;
    let route = snapshot.root;
    while (route.firstChild) route = route.firstChild;
    const description: string = route.data['description'] ?? DEFAULT_DESCRIPTION;
    const image: string = route.data['image'] ? `${SITE_URL}/${route.data['image']}` : DEFAULT_IMAGE;
    const path = snapshot.url.split(/[?#]/)[0];
    const url = SITE_URL + (path === '/' ? '/' : `${path}/`);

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
