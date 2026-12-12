import { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { POSTS } from './pages/blog/posts';
import { PuHomePage } from './pages/home/home';

const T = (page: string) => `${page} | BKG PU College, Sandur`;
const post = (r: ActivatedRouteSnapshot) => import('./pages/blog/posts').then((m) => m.POSTS.find((p) => p.slug === r.params['slug']));

export const routes: Routes = [
  { path: '', component: PuHomePage, title: 'BKG PU College, Sandur | Science & Commerce with JEE, NEET and K-CET coaching',
    data: { description: 'BKG PU College, Sandur: a day and residential PU college for boys and girls. Science (PCMB, PCMCs) and Commerce (EABS) with integrated JEE, NEET, K-CET and CA Foundation coaching. Admissions open for 2027–28.' } },

  { path: 'about', title: T('About the college'), loadComponent: () => import('./pages/about/about').then((m) => m.PuAboutPage),
    data: { description: 'BKG PU College is a day and residential college for boys and girls in Sandur, Karnataka, run by the BKG Group of Institutions.' } },
  { path: 'about/chairman', title: T('Chairman’s message'), loadComponent: () => import('./pages/about/chairman').then((m) => m.PuChairmanPage),
    data: { description: 'A message from Sri B. Rudra Gouda, Chairman and Managing Trustee of the BKG Group of Institutions, Sandur.', image: 'images/bkg/chairman-portrait.webp' } },
  { path: 'about/campus', title: T('Campus & Sandur'), loadComponent: () => import('./pages/about/campus').then((m) => m.PuCampusPage),
    data: { description: 'A 17-acre residential campus in Sandur, the “Ooty of Karnataka”: labs, astronomy centre, library, hostels, pool and sports, 17 km from Jindal Airport.', image: 'images/pu/campus-sunset.jpg' } },

  { path: 'courses', title: T('Courses & combinations'), loadComponent: () => import('./pages/courses/courses').then((m) => m.CoursesPage),
    data: { description: 'PU Science (PCMB, PCMCs) and Commerce (EABS) at BKG PU College, Sandur, with integrated JEE, NEET, K-CET, CA, CMA and CS Foundation programmes.' } },
  { path: 'courses/entrance-exams', title: T('Entrance exam coaching'), loadComponent: () => import('./pages/courses/exams').then((m) => m.ExamsPage),
    data: { description: 'Integrated coaching at BKG PU College for JEE Main and Advanced, NEET, K-CET, COMEDK, BITSAT, NATA, IISER, AFMC, NDA and CA Foundation.' } },
  { path: 'courses/teaching', title: T('Tests & study material'), loadComponent: () => import('./pages/courses/teaching').then((m) => m.TeachingPage),
    data: { description: 'How BKG PU College prepares students: a PU-level test every Friday, a competitive model exam every Monday, BKG study material and reference books.' } },

  { path: 'results', title: T('Results'), loadComponent: () => import('./pages/results/results').then((m) => m.ResultsPage),
    data: { description: 'BKG PU College results: PU board toppers with state ranks 6 and 9 in 2024–25, JEE Main AIR 2444, NEET medical seats, K-CET ranks and CA Foundation results.', image: 'images/bkg/achievers/yashwanth.webp' } },
  { path: 'campus-life', title: T('Hostel & campus life'), loadComponent: () => import('./pages/campus-life/campus-life').then((m) => m.CampusLifePage),
    data: { description: 'Hostels for boys and girls with extended study hours, vegetarian and Jain food, round-the-clock security, sports and transport at BKG PU College, Sandur.', image: 'images/pu/study-hall.jpg' } },

  { path: 'admissions', title: T('Admissions 2027–28'), loadComponent: () => import('./pages/admissions/admissions').then((m) => m.PuAdmissionsPage),
    data: { description: 'Admissions open for 2027–28 at BKG PU College, Sandur: 1st PU Science and Commerce, long-term and crash courses, fee scholarships and Article 371(J) reservation.' } },
  { path: 'admissions/apply', title: T('Apply online'), loadComponent: () => import('./pages/admissions/apply').then((m) => m.PuApplyPage),
    data: { description: 'Apply online to BKG PU College, Sandur: what you need and how to fill in the application form.' } },

  // Until the blog has articles, /blog falls through to the not-found page.
  { path: 'blog', canMatch: [() => POSTS.length > 0], title: T('Blog'), loadComponent: () => import('./pages/blog/blog').then((m) => m.PuBlogPage),
    data: { description: 'Guides for PU students from BKG PU College, Sandur: JEE, NEET and K-CET preparation and choosing the right path.' } },
  { path: 'blog/:slug', canMatch: [() => POSTS.length > 0], loadComponent: () => import('./pages/blog/post').then((m) => m.PuPostPage),
    title: (r) => post(r).then((p) => T(p?.title ?? 'Blog')),
    resolve: {
      description: (r: ActivatedRouteSnapshot) => post(r).then((p) => p?.description),
      image: (r: ActivatedRouteSnapshot) => post(r).then((p) => p?.image),
    } },

  { path: 'contact', title: T('Contact & directions'), loadComponent: () => import('./pages/contact/contact').then((m) => m.PuContactPage),
    data: { description: 'Contact BKG PU College, Ballari Road, Krishnanagar, Sandur 583119. Phone 08395-260477, +91 63666 44472, email info@bkgpucollege.com.' } },

  { path: '**', title: T('Page not found'), loadComponent: () => import('./pages/not-found').then((m) => m.PuNotFoundPage),
    data: { description: 'This page could not be found.' } },
];
