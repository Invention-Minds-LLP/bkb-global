import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Particles } from '../shared/particles';
import { RevealDirective } from '../shared/reveal.directive';

const QUICK_LINKS = [
  { label: 'About BKG', link: '/about' },
  { label: 'Chairman’s message', link: '/about/chairman' },
  { label: 'Leadership', link: '/about/leadership' },
  { label: 'Campus & Sandur', link: '/about/campus' },
  { label: 'Curriculum & BKG-SMILE', link: '/academics/curriculum' },
  { label: 'Residential life', link: '/boarding' },
];

const ADMISSION_LINKS = [
  { label: 'Admission process', link: '/admissions' },
  { label: 'Apply online', link: '/admissions/apply' },
  { label: 'Fee structure', link: '/admissions/fees' },
  { label: 'Admission FAQ', link: '/admissions/faq' },
  { label: 'Contact & directions', link: '/contact' },
  { label: 'Mandatory public disclosure', link: '/mandatory-public-disclosure' },
];

@Component({
  selector: 'app-site-footer',
  imports: [Particles, RevealDirective, RouterLink],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.css',
})
export class SiteFooter {
  protected readonly quickLinks = QUICK_LINKS;
  protected readonly admissionLinks = ADMISSION_LINKS;
  protected readonly year = new Date().getFullYear();
}
