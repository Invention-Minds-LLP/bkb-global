import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHero } from '../../../../../src/app/shared/page-hero';

@Component({
  selector: 'app-pu-not-found-page',
  imports: [PageHero, RouterLink],
  template: `
    <app-page-hero title="This page could not be found" kicker="Page not found" image="images/pu/campus-building.jpg"
      lede="The page may have moved when the website was redesigned. These links should help."
      [crumbs]="[{ label: 'Page not found' }]">
      <div class="links">
        <a class="btn btn-gold" routerLink="/">Go to the homepage</a>
        <a class="btn btn-outline-light" routerLink="/admissions">Admissions</a>
        <a class="btn btn-outline-light" routerLink="/contact">Contact the college</a>
      </div>
    </app-page-hero>
  `,
  styles: `
    :host { display: block; }
    .links { display: flex; flex-wrap: wrap; gap: 14px; margin-top: var(--space-4); }
  `,
})
export class PuNotFoundPage {}
