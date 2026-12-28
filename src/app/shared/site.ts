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
    /** WhatsApp chat link for the side contact bar. */
    whatsapp: string;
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

/* Where each website lives, for links from one site to the other (campus switch, PU section on the school home).
 * - Local testing (localhost): the two dev servers, `npm start` on 4200 and `npm run start:pu` on 4300.
 * - Netlify test sites (*.netlify.app): each other's netlify.app address (TEST below).
 * - Optional override: SCHOOL_URL and PU_URL environment variables on Netlify, passed in by scripts/build-site.mjs.
 * - Anywhere else (the real domains after launch): bkgglobalschool.com and bkgpucollege.com. */
declare const SCHOOL_URL: string | undefined;
declare const PU_URL: string | undefined;
const LIVE = { school: 'https://bkgglobalschool.com', pu: 'https://bkgpucollege.com' };
const LOCAL = { school: 'http://localhost:4200', pu: 'http://localhost:4300' };
/** The Netlify test sites, used whenever a page is opened on a netlify.app address (including deploy previews). */
const TEST = { school: 'https://bkg-global.netlify.app', pu: 'https://bkg-global-pu.netlify.app' };

export function siteUrl(id: SiteConfig['id']): string {
  const host = typeof location !== 'undefined' ? location.hostname : '';
  if (/^(localhost|127\.0\.0\.1)$/.test(host)) return LOCAL[id];
  const built = id === 'school' ? (typeof SCHOOL_URL !== 'undefined' ? SCHOOL_URL : '') : typeof PU_URL !== 'undefined' ? PU_URL : '';
  if (built) return built.replace(/\/$/, '');
  return host.endsWith('.netlify.app') ? TEST[id] : LIVE[id];
}

/** The bkgedu.in page with the campus flight (the virtual tour). */
export function tourUrl(): string {
  const host = typeof location !== 'undefined' ? location.hostname : '';
  if (/^(localhost|127\.0\.0\.1)$/.test(host)) return 'http://localhost:8080/';
  return host.endsWith('.netlify.app') ? 'https://bkg-global-edu.netlify.app/' : 'https://bkgedu.in/';
}

/** Campuses in the switcher, marking the one this site belongs to. */
export function campuses(current: SiteConfig['id']): Campus[] {
  return [
    { label: 'BKG Global School', url: siteUrl('school'), current: current === 'school' },
    { label: 'BKG PU College', url: siteUrl('pu'), current: current === 'pu' },
  ];
}
