import { NAV } from './layout/nav';
import { CONTACT } from './shared/school-data';
import { GROUP_SOCIAL, SiteConfig, campuses } from './shared/site';

/* BKG Global School: values for the shared header, footer, closing band, forms and SEO. */
export const SCHOOL_SITE: SiteConfig = {
  id: 'school',
  name: 'BKG Global School',
  url: 'https://bkgglobalschool.com',
  defaultDescription:
    'BKG Global School is a CBSE day and residential school for boys and girls in Sandur, Karnataka, from Pre-KG to Class X.',
  defaultImage: 'images/bkg/campus-front.jpg',
  logo: { src: 'images/bkg/logo.png', width: 853, height: 462, alt: 'BKG Global School, Sandur' },
  utilityNote: 'CBSE Affiliation No. 830975 · Day & residential school, Sandur',
  utilityLink: { label: 'Mandatory disclosure', link: '/mandatory-public-disclosure' },
  campuses: campuses('school'),
  nav: NAV,
  navCta: { label: 'Admissions 2027–28', link: '/admissions' },
  contact: {
    phones: [CONTACT.phone1, CONTACT.phone2],
    email: CONTACT.email,
    address: CONTACT.address,
    maps: CONTACT.maps,
    whatsapp: CONTACT.whatsapp,
    social: [
      { label: 'Facebook', icon: 'facebook', url: CONTACT.facebook },
      { label: 'Instagram', icon: 'instagram', url: CONTACT.instagram },
      ...GROUP_SOCIAL,
    ],
  },
  cta: {
    eyebrow: 'Admissions 2027–28',
    heading: 'See BKG for yourself',
    text: 'Visit the campus in Sandur, meet the teachers and ask about day and residential places.',
    button: { label: 'Book a campus visit', link: '/admissions', fragment: 'enquiry' },
  },
  contactSubjects: ['Admissions', 'Fees and payments', 'Residential (hostel)', 'Transport', 'Something else'],
  forms: { contact: 'contact' },
  footer: {
    motto: 'Sujnana · Samriddhi · Sukshema',
    about: 'A CBSE day and residential school for boys and girls in Sandur, Karnataka. A BKG Group institution.',
    columns: [
      { title: 'About BKG', links: [
        { label: 'About BKG', link: '/about' },
        { label: 'Chairman’s message', link: '/about/chairman' },
        { label: 'Leadership', link: '/about/leadership' },
        { label: 'Campus & Sandur', link: '/about/campus' },
        { label: 'Curriculum & BKG-SMILE', link: '/academics/curriculum' },
        { label: 'Residential life', link: '/boarding' },
      ] },
      { title: 'Admissions', links: [
        { label: 'Admission process', link: '/admissions' },
        { label: 'Apply online', link: '/admissions/apply' },
        { label: 'Fee structure', link: '/admissions/fees' },
        { label: 'Admission FAQ', link: '/admissions/faq' },
        { label: 'Contact & directions', link: '/contact' },
        { label: 'Mandatory public disclosure', link: '/mandatory-public-disclosure' },
      ] },
    ],
    notice: {
      title: 'Pay the school directly, and only the school',
      text: 'The application fee is not accepted in cash. School fees are paid at the accounts office (9:00 am – 4:00 pm) or into the “BKG Global School” bank account; hostel fees and caution deposit into the “BKG Foundation” account, as listed on the',
      link: { label: 'fee structure page', link: '/admissions/fees' },
      after: '. The school does not collect fees through agents or other websites. If in doubt, call 08395-260477 before you pay.',
    },
    legal: ['CBSE Affiliation No. 830975'],
  },
};
