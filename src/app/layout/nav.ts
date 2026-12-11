/* Site navigation. */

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

export const NAV: NavGroup[] = [
  { key: 'about', label: 'About', base: '/about', children: [
    { label: 'About BKG', link: '/about', note: 'Our story, mission and vision' },
    { label: 'Chairman’s message', link: '/about/chairman' },
    { label: 'Leadership', link: '/about/leadership' },
    { label: 'Campus & Sandur', link: '/about/campus' },
    { label: 'Virtual tour', link: '/about/virtual-tour' },
  ] },
  { key: 'academics', label: 'Academics', base: '/academics', children: [
    { label: 'Academics overview', link: '/academics', note: 'Pre-KG to Class X, CBSE' },
    { label: 'Curriculum & BKG-SMILE', link: '/academics/curriculum' },
    { label: 'Early Years (Pre-KG to UKG)', link: '/academics/early-years' },
    { label: 'Primary (Class 1 to 5)', link: '/academics/primary' },
    { label: 'Middle & High School (Class 6 to 10)', link: '/academics/middle-high' },
    { label: 'KKare', link: '/academics/kkare' },
  ] },
  { key: 'boarding', label: 'Boarding', base: '/boarding', children: [
    { label: 'Residential life', link: '/boarding', note: 'Class V to X, boys and girls' },
    { label: 'Safety, health & food', link: '/boarding/safety-health' },
  ] },
  { key: 'admissions', label: 'Admissions', base: '/admissions', children: [
    { label: 'Admission process', link: '/admissions', note: 'Admissions open for 2027–28' },
    { label: 'Apply online', link: '/admissions/apply' },
    { label: 'Fee structure', link: '/admissions/fees' },
    { label: 'Admission FAQ', link: '/admissions/faq' },
  ] },
  { key: 'achievements', label: 'Achievements', base: '/achievements', link: '/achievements' },
  { key: 'happenings', label: 'Happenings', base: '/happenings', children: [
    { label: 'Events & gallery', link: '/happenings', note: 'What’s on and recent moments' },
    { label: 'Academic calendar 2026–27', link: '/happenings/calendar' },
    { label: 'Blog', link: '/blog' },
  ] },
  { key: 'contact', label: 'Contact', base: '/contact', link: '/contact' },
];
