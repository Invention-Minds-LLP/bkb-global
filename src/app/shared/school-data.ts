/* Facts shared across pages. Every value here comes from bkgglobalschool.com or the school. */

export interface StageOption {
  id: string;
  name: string;
  classes: string;
}

export interface Stage extends StageOption {
  numeral: string;
  summary: string;
  route: string;
}

/* Stages and descriptions from the Foundation, Key Stage 1 and Key Stage 2 pages. */
export const STAGES: Stage[] = [
  { id: 'pre-primary', numeral: 'I', name: 'Pre-Primary', classes: 'Pre-KG, LKG, UKG', route: '/academics/early-years',
    summary: 'Hands-on discovery in a Montessori lab, story junction, science hub, sandpit and toys museum.' },
  { id: 'primary', numeral: 'II', name: 'Primary', classes: 'Class 1 to 5', route: '/academics/primary',
    summary: 'Scientific temper through observation and experiment, and a love of reading that lasts a lifetime.' },
  { id: 'middle', numeral: 'III', name: 'Middle School', classes: 'Class 6 to 8', route: '/academics/middle-high',
    summary: 'Collaborative learning, projects, debates and experiments that build curiosity and confidence.' },
  { id: 'high', numeral: 'IV', name: 'High School', classes: 'Class 9 and 10', route: '/academics/middle-high',
    summary: 'CBSE board years, with the board syllabus taught alongside a competitive-exam approach.' },
];

export const CONTACT = {
  phone1: { label: '08395-260477', href: 'tel:+918395260477' },
  phone2: { label: '094826 84477', href: 'tel:+919482684477' },
  email: { label: 'info@bkgglobalschool.com', href: 'mailto:info@bkgglobalschool.com' },
  whatsapp: 'https://api.whatsapp.com/send?phone=919482684477',
  facebook: 'https://www.facebook.com/Bkgglobalschool/',
  address: ['Ballari Road, Krishnanagar', 'Sandur, Ballari District', 'Karnataka 583119'],
  maps: 'https://www.google.com/maps/search/?api=1&query=BKG+Global+School+Sandur',
};

/** The school's existing online application form (BKG Group admissions portal). */
export const APPLICATION_FORM_URL = 'https://bkgedu.in/school-application-form/';

/* School timings from the Contact page; accounts office hours from the Fees page. */
export const TIMINGS = [
  { who: 'Pre-primary (Pre-KG, LKG, UKG)', when: 'Monday to Friday, 8:30 am – 12:30 pm', note: 'All Saturdays off' },
  { who: 'Class 1 onwards', when: 'Monday to Friday, 8:30 am – 3:30 pm · Saturday, 8:30 am – 12:30 pm', note: 'Second Saturdays off' },
  { who: 'Accounts office (fee payment)', when: 'Every working day, 9:00 am – 4:00 pm', note: '' },
];
