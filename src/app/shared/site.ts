import { InjectionToken } from '@angular/core';

/* Everything that differs between the two BKG websites built from this codebase
   (BKG Global School and BKG PU College). Shared layout pieces read it with inject(SITE). */

export interface NavLink {
  label: string;
  link: string;
  fragment?: string;
  note?: string;
}

export interface NavGroup {
  key: string;
  label: string;
  /** Route prefix that marks this group as current. */
  base: string;
  link?: string;
  fragment?: string;
  children?: NavLink[];
}

export interface Phone {
  label: string;
  href: string;
}

export interface Campus {
  /** Short name in the campus switcher. */
  label: string;
  url: string;
  current: boolean;
}

export interface SiteConfig {
  id: 'school' | 'pu';
  name: string;
  /** Production origin, no trailing slash. */
  url: string;
  defaultDescription: string;
  /** Social preview image, relative to the site root. */
  defaultImage: string;
  logo: { src: string; width: number; height: number; alt: string };
  /** Left side of the utility bar above the header. */
  utilityNote: string;
  utilityLink?: { label: string; link: string };
  campuses: Campus[];
  nav: NavGroup[];
  navCta: { label: string; link: string };
  contact: {
    phones: Phone[];
    email: { label: string; href: string };
    address: string[];
    maps: string;
  };
  /** Closing band at the end of inner pages. */
  cta: {
    eyebrow: string;
    heading: string;
    text: string;
    button: { label: string; link: string; fragment?: string };
  };
  /** Subjects offered in the contact form, and the Netlify form names. */
  contactSubjects: string[];
  forms: { contact: string };
  footer: {
    motto: string;
    about: string;
    columns: { title: string; links: NavLink[] }[];
    notice: { title: string; text: string; link?: { label: string; link: string }; after?: string };
    legal: string[];
  };
}

export const SITE = new InjectionToken<SiteConfig>('SITE');

/** Campuses in the switcher, marking the one this site belongs to. */
export function campuses(current: SiteConfig['id']): Campus[] {
  return [
    { label: 'BKG Global School', url: 'https://bkgglobalschool.com', current: current === 'school' },
    { label: 'BKG PU College', url: 'https://bkgpucollege.com', current: current === 'pu' },
  ];
}
