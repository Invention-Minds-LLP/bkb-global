/*
 * Academic calendar 2026–27, transcribed from the school's signed calendar
 * (Mandatory Public Disclosure document 9, public/docs/disclosure/09-academic-calendar.pdf).
 */

export type EventKind = 'exam' | 'ptm' | 'event' | 'day' | 'break' | 'pp';

export interface CalendarEvent {
  /** ISO date, or the first day of a range. */
  date: string;
  /** Last day of a range, if any. */
  end?: string;
  text: string;
  kind: EventKind;
}

export const KIND_LABELS: Record<EventKind, string> = {
  event: 'School events',
  exam: 'Assessments & exams',
  ptm: 'Parent–teacher meetings',
  break: 'Holidays & breaks',
  day: 'Celebrations & national days',
  pp: 'Pre-primary activity days',
};

type Row = [string, string, EventKind] | [string, string, EventKind, string];

// [date, text, kind, end?]
const ROWS: Row[] = [
  ['2026-05-31', 'Aksharabhyasam for pre-primary and Vidyarambham for new students', 'event'],
  ['2026-06-05', 'World Environment Day', 'day'],
  ['2026-06-05', 'Green Day', 'pp'],
  ['2026-06-06', 'PA-1 parent–teacher meeting, Grade 10', 'ptm'],
  ['2026-06-20', 'International Yoga Day celebration', 'day'],
  ['2026-06-22', 'Subject enrichment 1 for PA-1', 'exam', '2026-06-27'],
  ['2026-06-26', 'Muharram', 'break'],
  ['2026-06-27', 'Rhymes with props', 'pp'],
  ['2026-06-29', 'Sant Kabir Jayanti', 'day'],
  ['2026-07-01', 'National Doctors’ Day', 'day'],
  ['2026-07-04', 'School pupil leader election', 'event'],
  ['2026-07-06', 'Periodic Assessment 1, Grades 1 to 9 (PA-2 for Grade 10)', 'exam', '2026-07-14'],
  ['2026-07-18', 'Investiture ceremony', 'event'],
  ['2026-07-23', 'Chandrashekhar Azad and Lokmanya Tilak Jayanti', 'day'],
  ['2026-07-24', 'Vegetables Day', 'pp'],
  ['2026-07-25', 'Boarders’ parents visit and outing for boarders', 'event'],
  ['2026-07-25', 'PA-1 parent–teacher meeting, Pre-primary and Grades 1 to 10', 'ptm'],
  ['2026-07-26', 'Kargil Vijay Diwas', 'day'],
  ['2026-07-29', 'Guru Purnima', 'day'],
  ['2026-08-01', 'Field trip, Pre-primary and Grades 1 to 5', 'event'],
  ['2026-08-07', 'Blue Colour Day', 'pp'],
  ['2026-08-15', 'Independence Day, Sangolli Rayanna and Sri Aurobindo Jayanti', 'day'],
  ['2026-08-17', 'Periodic Assessment 2, Grades 1 to 10', 'exam', '2026-08-25'],
  ['2026-08-17', 'Nagara Panchami', 'day'],
  ['2026-08-19', 'Tulsidas Jayanti', 'day'],
  ['2026-08-21', 'Sanskrit Saptah', 'day', '2026-08-28'],
  ['2026-08-22', 'Mathematical Shapes Day', 'pp'],
  ['2026-08-26', 'Eid-Milad', 'break'],
  ['2026-08-27', 'Raksha Bandhan and Varamahalakshmi Pooja celebration', 'day'],
  ['2026-08-28', 'Raksha Bandhan and Varamahalakshmi Pooja', 'break'],
  ['2026-08-31', 'Third Shravana Somavara', 'break'],
  ['2026-09-04', 'Krishna Janmashtami celebration', 'day'],
  ['2026-09-05', 'Teachers’ Day', 'day'],
  ['2026-09-07', 'Term 1, Grade 10', 'exam', '2026-09-12'],
  ['2026-09-11', 'Onam', 'day'],
  ['2026-09-12', 'Grandparents’ Day', 'event'],
  ['2026-09-12', 'PA-2 parent–teacher meeting, Grades 1 to 9', 'ptm'],
  ['2026-09-14', 'Gowri and Ganesh Chaturthi', 'break'],
  ['2026-09-14', 'Hindi Saptah', 'day', '2026-09-19'],
  ['2026-09-15', 'Engineers’ Day', 'day'],
  ['2026-09-16', 'Ganesh Visarjana and Ozone Day', 'day'],
  ['2026-09-17', 'Vishwakarma Jayanti and Kalyana Karnataka Diwas', 'day'],
  ['2026-09-18', 'Green Leafy Vegetables Day', 'pp'],
  ['2026-09-23', 'Bhagat Singh, Rajguru and Sukhdev Jayanti', 'day'],
  ['2026-09-25', 'Red Colour Day', 'pp'],
  ['2026-10-02', 'Gandhi Jayanti and Lal Bahadur Shastri Jayanti', 'break'],
  ['2026-10-05', 'Term 1 examinations, Pre-primary to Grade 9', 'exam', '2026-10-14'],
  ['2026-10-10', 'Dussehra break', 'break', '2026-10-20'],
  ['2026-10-14', 'Village Market', 'pp'],
  ['2026-10-15', 'Field trip, Grade 10', 'event'],
  ['2026-10-22', 'School reopens after Dussehra', 'event'],
  ['2026-10-23', 'Kittur Rani Chennamma Jayanti', 'day'],
  ['2026-10-24', 'World Karate Day celebration', 'day'],
  ['2026-10-24', 'Term 1 parent–teacher meeting, Pre-primary and Grades 1 to 10', 'ptm'],
  ['2026-10-26', 'Maharshi Valmiki Jayanti', 'day'],
  ['2026-10-31', 'Sardar Vallabhbhai Patel Jayanti', 'day'],
  ['2026-11-01', 'Karnataka Rajyotsava', 'break'],
  ['2026-11-03', 'Subject enrichment 2 for PA-3', 'exam', '2026-11-07'],
  ['2026-11-07', 'Karnataka Rajyotsava, Kanakadasa and Bipin Chandra Pal Jayanti celebration', 'day'],
  ['2026-11-08', 'Diwali break', 'break', '2026-11-11'],
  ['2026-11-12', 'BKG Memorial Day and Abul Kalam Azad Jayanti celebration', 'event'],
  ['2026-11-12', 'Field trip, Grade 8', 'event'],
  ['2026-11-13', 'Community Helpers Day', 'pp'],
  ['2026-11-14', 'Children’s Day', 'day'],
  ['2026-11-19', 'Rani Lakshmibai Jayanti', 'day'],
  ['2026-11-21', 'Periodic Assessment 3, Grades 1 to 9', 'exam', '2026-11-30'],
  ['2026-11-23', 'Guru Nanak Jayanti', 'day'],
  ['2026-11-26', 'Constitution Day and Kanakadasa Jayanti', 'day'],
  ['2026-11-28', 'Means of Transport and Road Safety', 'pp'],
  ['2026-12-05', 'PA-3 parent–teacher meeting, Grades 1 to 9', 'ptm'],
  ['2026-12-05', 'Field trip, Grade 9', 'event'],
  ['2026-12-09', 'Bhagavad Gita Jayanti', 'day'],
  ['2026-12-12', 'Annual Sports Day', 'event'],
  ['2026-12-12', 'Pink Colour Day', 'pp'],
  ['2026-12-18', 'Christmas Day', 'pp'],
  ['2026-12-22', 'Srinivasa Ramanujan Jayanti', 'day'],
  ['2026-12-24', 'Annual Day and Christmas celebration', 'event'],
  ['2026-12-25', 'Christmas', 'break'],
  ['2026-12-26', 'Winter break, Grades 1 to 10', 'break', '2027-01-01'],
  ['2026-12-29', 'BKG Founder’s Day and Kuvempu Jayanti', 'day'],
  ['2026-12-31', 'Field trip, Grades 6 and 7', 'event'],
  ['2027-01-04', 'BKG Founder’s Day and New Year celebration', 'event'],
  ['2027-01-05', 'Guru Gobind Singh Jayanti', 'day'],
  ['2027-01-09', 'Pick and Speak', 'pp'],
  ['2027-01-12', 'National Youth Day', 'day'],
  ['2027-01-13', 'Sankranti celebration', 'day'],
  ['2027-01-15', 'Makara Sankranti', 'break'],
  ['2027-01-22', 'Domestic and Wild Animals', 'pp'],
  ['2027-01-23', 'Subhash Chandra Bose Jayanti', 'day'],
  ['2027-01-26', 'Republic Day and Annual School Exhibition', 'event'],
  ['2027-01-27', 'Holiday after Republic Day events', 'break'],
  ['2027-01-28', 'Lala Lajpat Rai Jayanti', 'day'],
  ['2027-01-30', 'National Symbols', 'pp'],
  ['2027-02-01', 'Da Ra Bendre Jayanti celebration', 'day'],
  ['2027-02-04', 'Term 2, Grade 9', 'exam', '2027-02-10'],
  ['2027-02-06', 'Swimming Gala', 'event'],
  ['2027-02-06', 'Orange Colour Day', 'pp'],
  ['2027-02-08', 'Sankalp Diwas and G. S. Shivarudrappa Jayanti', 'day'],
  ['2027-02-11', 'Vasantha Panchami', 'day'],
  ['2027-02-13', 'Ratha Saptami and Sarojini Naidu Jayanti', 'day'],
  ['2027-02-13', 'White Colour Day', 'pp'],
  ['2027-02-14', 'Pulwama Black Day', 'day'],
  ['2027-02-15', 'Periodic Assessment 4, Grades 1 to 8 (PA-2 for Pre-primary)', 'exam', '2027-02-22'],
  ['2027-02-18', 'Ramakrishna Paramahamsa Jayanti', 'day'],
  ['2027-02-19', 'Shivaji Jayanti', 'day'],
  ['2027-02-20', 'Term 2 parent–teacher meeting, Grade 9', 'ptm'],
  ['2027-02-20', 'Black Colour Day', 'pp'],
  ['2027-02-26', 'Aquatic Animals', 'pp'],
  ['2027-02-27', 'PA-4 parent–teacher meeting, Grades 1 to 8', 'ptm'],
  ['2027-02-28', 'C. V. Raman Jayanti', 'day'],
  ['2027-03-05', 'Mahashivaratri celebration', 'day'],
  ['2027-03-06', 'Mahashivaratri', 'break'],
  ['2027-03-08', 'Women’s Day and Ramadan celebration', 'day'],
  ['2027-03-09', 'Ramadan', 'break'],
  ['2027-03-12', 'Graduation Day, Pre-primary and Grade 5', 'event'],
  ['2027-03-19', 'Flowers', 'pp'],
  ['2027-03-20', 'Holi celebration', 'day'],
  ['2027-03-22', 'Holi', 'break'],
  ['2027-03-23', 'Term 2 examinations, Grades 1 to 8', 'exam', '2027-03-31'],
  ['2027-03-23', 'Memorial service for Rajguru, Bhagat Singh and Sukhdev', 'day'],
  ['2027-03-26', 'Good Friday', 'break'],
  ['2027-04-01', 'Post-exam break, Grades 1 to 8', 'break', '2027-04-07'],
  ['2027-04-06', 'Ugadi', 'day'],
  ['2027-04-09', 'New session and bridge course, Grades 1 to 8', 'event', '2027-04-30'],
  ['2027-04-10', 'Results Day and parent–teacher meeting, Grades 1 to 8', 'ptm'],
  ['2027-04-13', 'Ambedkar Jayanti, Rama Navami and National Library Day celebration', 'day'],
  ['2027-04-14', 'Ambedkar Jayanti', 'break'],
  ['2027-04-15', 'Rama Navami', 'break'],
  ['2027-04-19', 'Mahavir Jayanti', 'break'],
  ['2027-04-22', 'Earth Day', 'day'],
  ['2027-05-01', 'Summer holidays, Pre-primary and Grades 1 to 8', 'break', '2027-05-31'],
];

export const CALENDAR: CalendarEvent[] = ROWS.map(([date, text, kind, end]) => ({ date, text, kind, ...(end ? { end } : {}) }));

export const CALENDAR_PDF = 'docs/disclosure/09-academic-calendar.pdf';

/** Events still to come (or under way) on the given day. */
export function upcoming(from: Date, kinds: EventKind[], count: number): CalendarEvent[] {
  const today = from.toISOString().slice(0, 10);
  return CALENDAR.filter((e) => kinds.includes(e.kind) && (e.end ?? e.date) >= today).slice(0, count);
}
