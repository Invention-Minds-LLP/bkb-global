import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Particles } from '../shared/particles';
import { RevealDirective } from '../shared/reveal.directive';
import { SITE } from '../shared/site';

@Component({
  selector: 'app-site-footer',
  imports: [Particles, RevealDirective, RouterLink],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.css',
})
export class SiteFooter {
  protected readonly site = inject(SITE);
  protected readonly year = new Date().getFullYear();
}
