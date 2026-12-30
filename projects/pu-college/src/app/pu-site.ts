import { GROUP_SOCIAL, SiteConfig, campuses } from '../../../../src/app/shared/site';
import { POSTS } from './pages/blog/posts';
import { ADMISSION_YEAR, PU_CONTACT } from './pu-data';

/** The blog appears in the menus only once it has articles. */
const hasBlog = POSTS.length > 0;

/* BKG PU College: values for the shared header, footer, closing band, forms and SEO. */
export const PU_SITE: SiteConfig = {
  id: 'pu',
  name: 'BKG PU College',
  url: 'https://bkgpucollege.com',
  defaultDescription:
    'BKG PU College, Sandur: a day and residential PU college for boys and girls, with Science (PCMB, PCMCs) and Commerce (EABS) and integrated coaching for JEE, NEET, KCET and CA Foundation.',
  defaultImage: 'images/pu/campus-building.jpg',
  logo: { src: 'images/bkg/logos/bkg-pu-college-logo.png', width: 853, height: 462, alt: 'BKG PU College, Sandur' },
  utilityNote: 'Day & residential PU college, Sandur · Science & Commerce',
  utilityLink: { label: 'Results', link: '/results' },
  campuses: campuses('pu'),
  nav: [
    { key: 'about', label: 'About', base: '/about', children: [
      { label: 'About BKG PU College', link: '/about', note: 'Who we are and how we teach' },
      { label: 'Chairman’s message', link: '/about/chairman' },
      { label: 'Campus & Sandur', link: '/about/campus' },
    ] },
    { key: 'courses', label: 'Courses', base: '/courses', children: [
      { label: 'Courses & combinations', link: '/courses', note: 'PCMB, PCMCs and EABS' },
      { label: 'Entrance exam coaching', link: '/courses/entrance-exams', note: 'JEE, NEET, KCET, CA and more' },
      { label: 'Tests & study material', link: '/courses/teaching' },
    ] },
    { key: 'results', label: 'Results', base: '/results', link: '/results' },
    { key: 'campus-life', label: 'Campus life', base: '/campus-life', link: '/campus-life' },
    { key: 'admissions', label: 'Admissions', base: '/admissions', children: [
      { label: 'Admissions & enquiry', link: '/admissions', note: `Admissions open for ${ADMISSION_YEAR}` },
      { label: 'Apply online', link: '/admissions/apply' },
      { label: 'Fee scholarships', link: '/admissions', fragment: 'scholarships' },
    ] },
    ...(hasBlog ? [{ key: 'blog', label: 'Blog', base: '/blog', link: '/blog' }] : []),
    { key: 'contact', label: 'Contact', base: '/contact', link: '/contact' },
  ],
  navCta: { label: `Admissions ${ADMISSION_YEAR}`, link: '/admissions' },
  contact: {
    phones: PU_CONTACT.phones,
    email: PU_CONTACT.email,
    address: PU_CONTACT.address,
    maps: PU_CONTACT.maps,
    // The college lists no WhatsApp number of its own; the group's admissions WhatsApp is used.
    whatsapp: 'https://api.whatsapp.com/send?phone=919482684477',
    social: [
      { label: 'Facebook', icon: 'facebook', url: PU_CONTACT.facebook },
      { label: 'Instagram', icon: 'instagram', url: PU_CONTACT.instagram },
      ...GROUP_SOCIAL,
    ],
  },
  cta: {
    eyebrow: `Admissions ${ADMISSION_YEAR}`,
    heading: 'Visit BKG PU College',
    text: 'Come to the campus in Sandur, meet the faculty and ask about Science and Commerce, entrance coaching and hostel places.',
    button: { label: 'Send an enquiry', link: '/admissions', fragment: 'enquiry' },
  },
  contactSubjects: ['Admissions', 'Courses and coaching', 'Hostel', 'Transport', 'Something else'],
  forms: { contact: 'pu-contact' },
  footer: {
    motto: 'Sujnana · Samriddhi · Sukshema',
    about: 'A day and residential PU college for boys and girls in Sandur, Karnataka, with Science and Commerce. A BKG Group institution.',
    columns: [
      { title: 'The college', links: [
        { label: 'About BKG PU College', link: '/about' },
        { label: 'Chairman’s message', link: '/about/chairman' },
        { label: 'Campus & Sandur', link: '/about/campus' },
        { label: 'Courses & combinations', link: '/courses' },
        { label: 'Entrance exam coaching', link: '/courses/entrance-exams' },
        { label: 'Campus life', link: '/campus-life' },
      ] },
      { title: 'Admissions', links: [
        { label: 'Admissions & enquiry', link: '/admissions' },
        { label: 'Apply online', link: '/admissions/apply' },
        { label: 'Fee scholarships', link: '/admissions', fragment: 'scholarships' },
        { label: 'Results', link: '/results' },
        ...(hasBlog ? [{ label: 'Blog', link: '/blog' }] : []),
        { label: 'Contact & directions', link: '/contact' },
      ] },
    ],
    notice: {
      title: 'Confirm before you pay',
      text: 'Apply on this website or at the college office in Sandur. Before you pay any fee, confirm the amount and the account with the college office on 08395-260477, or ',
      link: { label: 'contact us', link: '/contact' },
      after: '.',
    },
    legal: ['A BKG Group of Institutions college'],
  },
};
