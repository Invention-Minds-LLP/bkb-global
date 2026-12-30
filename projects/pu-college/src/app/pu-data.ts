/* Facts for the BKG PU College website. Sources: bkgpucollege.com (home, Life@BKG, exam pages,
   contact), the PU enquiry and application forms on bkgedu.in, and the college's 2025 admission
   flyers and fee-scholarship letter (16 January 2025). Nothing here is invented. */

export const ADMISSION_YEAR = '2027–28';

export const PU_CONTACT = {
  phones: [
    { label: '08395-260477', href: 'tel:+918395260477' },
    { label: '+91 63666 44472', href: 'tel:+916366644472' },
    { label: '+91 63666 88872', href: 'tel:+916366688872' },
  ],
  email: { label: 'info@bkgpucollege.com', href: 'mailto:info@bkgpucollege.com' },
  address: ['Ballari Road, Krishna Nagar', 'Sandur-583119, Ballari District', 'Karnataka'],
  maps: 'https://www.google.com/maps/search/?api=1&query=BKG+PU+College+Sandur',
  hours: 'Monday to Saturday',
  facebook: 'https://www.facebook.com/profile.php?id=100092441900091',
  instagram: 'https://www.instagram.com/bkg_pu_college/',
  /** Admissions desk in Bengaluru, from the 2025 flyers. */
  cityOffice: {
    name: 'Corporate office, Bengaluru',
    address: ['No. 59, BKG Sapphire, 4th Floor', 'Railway Parallel Road, Kumara Park West', 'Bengaluru 560020'],
    phone: { label: '080-2356 1477', href: 'tel:+918023561477' },
  },
};

export interface Combination {
  code: string;
  stream: 'Science' | 'Commerce';
  subjects: string[];
  programmes: string[];
  leadsTo: string;
}

/* Combinations from the enquiry form and flyers; integrated programmes from the flyers. */
export const COMBINATIONS: Combination[] = [
  { code: 'PCMB', stream: 'Science', subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
    programmes: ['NEET + KCET', 'JEE (Main and Advanced) + KCET', 'KCET'],
    leadsTo: 'Medicine, dentistry, AYUSH, agriculture, veterinary science and engineering.' },
  { code: 'PCMCs', stream: 'Science', subjects: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'],
    programmes: ['JEE (Main and Advanced) + KCET', 'KCET'],
    leadsTo: 'Engineering, architecture, planning and computing.' },
  { code: 'EABS', stream: 'Commerce', subjects: ['Economics', 'Accountancy', 'Business Studies', 'Statistics'],
    programmes: ['CA Foundation', 'CMA Foundation', 'CS (CSEET)'],
    leadsTo: 'Chartered accountancy, company secretaryship, cost accounting, B.Com, BBA and management.' },
];

/** Second languages taught, from the subject toppers on the 2024–25 results flyer. */
export const LANGUAGES = ['English', 'Kannada', 'Sanskrit', 'Hindi'];

/* Course types from the PU enquiry form. */
export const COURSE_TYPES = [
  { name: '1st PU', text: 'The two-year PU course in Science or Commerce with an integrated programme, starting after Class 10.' },
  { name: '2nd PU', text: 'Admission to the second year of the PU course.' },
  { name: 'Long term', text: 'For students who have completed Class 12 and missed NEET at the first attempt: Physics, Chemistry and Biology, with daily practice tests.' },
  { name: 'Crash course', text: 'A short course of intensive revision ahead of the entrance exams.' },
];

export interface Exam {
  id: string;
  name: string;
  full: string;
  stream: 'Science' | 'Commerce';
  text: string;
}

/* Entrance exams the college prepares students for (its exam pages and flyers). */
export const EXAMS: Exam[] = [
  { id: 'jee', name: 'JEE Main', full: 'Joint Entrance Examination (Main)', stream: 'Science',
    text: 'The national engineering entrance exam, regarded as one of the most challenging undergraduate admission tests. Its rank is used for NITs, IIITs and other centrally funded institutes, and it is the qualifier for JEE Advanced.' },
  { id: 'jee-advanced', name: 'JEE Advanced', full: 'Joint Entrance Examination (Advanced)', stream: 'Science',
    text: 'Students who qualify in JEE Main can sit JEE Advanced, the final screening for admission to the IITs.' },
  { id: 'neet', name: 'NEET (UG)', full: 'National Eligibility cum Entrance Test', stream: 'Science',
    text: 'The national entrance exam, conducted by the National Testing Agency, for MBBS, BDS and other undergraduate medical courses in government and private colleges.' },
  { id: 'kcet', name: 'KCET', full: 'Karnataka Common Entrance Test', stream: 'Science',
    text: 'Conducted by the Karnataka Examinations Authority for engineering, technology, pharmacy, agriculture (farm science) and veterinary courses in Karnataka.' },
  { id: 'comedk', name: 'COMEDK UGET', full: 'Consortium of Medical, Engineering and Dental Colleges of Karnataka', stream: 'Science',
    text: 'The entrance test for engineering and architecture at the many private colleges in Karnataka that accept COMEDK scores.' },
  { id: 'bitsat', name: 'BITSAT', full: 'BITS Admission Test', stream: 'Science',
    text: 'The separate entrance test for engineering and other programmes at the BITS Pilani, Goa and Hyderabad campuses.' },
  { id: 'nata', name: 'NATA', full: 'National Aptitude Test in Architecture', stream: 'Science',
    text: 'The entrance exam for Bachelor of Architecture courses in government and private colleges of architecture.' },
  { id: 'iiser', name: 'IISER IAT', full: 'IISER Aptitude Test', stream: 'Science',
    text: 'The entrance test for the science programmes of the Indian Institutes of Science Education and Research. A BKG student placed 2nd in India.' },
  { id: 'afmc', name: 'AFMC', full: 'Armed Forces Medical College', stream: 'Science',
    text: 'MBBS at AFMC leads to a commission in the medical services of the defence forces. Admission needs Class 12 with English, Physics, Chemistry and Biology.' },
  { id: 'nda', name: 'NDA', full: 'National Defence Academy', stream: 'Science',
    text: 'The entrance to the joint training academy of the Army, Navy and Air Force, after Class 12.' },
  { id: 'ca', name: 'CA Foundation', full: 'Chartered Accountancy Foundation', stream: 'Commerce',
    text: 'The entry level of the Chartered Accountancy course. Students register after appearing for the Class 12 board exams. Commerce students are also prepared for commerce olympiads.' },
  { id: 'cma-cs', name: 'CMA and CS', full: 'Cost and Management Accountancy, Company Secretary (CSEET)', stream: 'Commerce',
    text: 'Foundation-level preparation for cost accountancy and the Company Secretary Executive Entrance Test.' },
];

/* PU board results 2024–25 (results flyer). */
export const BOARD_RESULTS = {
  year: '2024–25',
  streams: [
    { stream: 'Science', distinction: 34.4, firstClass: 52.5,
      topper: { name: 'Yashwanth Sai G', marks: 591, of: 600, state: '9th', district: '2nd' } },
    { stream: 'Commerce', distinction: 51.6, firstClass: 41.9,
      topper: { name: 'W Spoorti K', marks: 594, of: 600, state: '6th', district: '1st' } },
  ],
};

/* Highest marks out of 100 by subject, PU board 2024–25 (results flyer). */
export const SUBJECT_TOPS = {
  Science: [['Physics', 100], ['Mathematics', 100], ['Biology', 100], ['Sanskrit', 100], ['Kannada', 99], ['Chemistry', 98], ['Computer Science', 98], ['Hindi', 96], ['English', 95]] as [string, number][],
  Commerce: [['Economics', 100], ['Accountancy', 100], ['Statistics', 100], ['Business Studies', 100], ['Sanskrit', 100], ['Kannada', 99], ['Hindi', 96], ['English', 95]] as [string, number][],
};

/* JEE Main results across the years (JEE flyer, April 2025). */
export const JEE_RESULTS = [
  { year: '2024–25', name: 'Yashwanth Sai Gudapatti', air: '2444', category: 'GEN-EWS', note: 'Ballari district 1st · Percentile: B.Planning 99.29, B.E/B.Tech 98.83, B.Arch 97.93 · JEE Advanced rank 2102' },
  { year: '2022–23', name: 'N Md Akhil', air: '6853', category: 'GEN-EWS', note: '96.25 percentile' },
  { year: '2021–22', name: 'Ananya I Shirol', air: '8750', category: 'OBC-NCL', note: '96.31 percentile' },
];

/* Other JEE, KCET and NATA ranks (2025–26 admissions flyer). */
export const MORE_RANKS = [
  { name: 'Harish Gouda', exam: 'JEE Main', rank: 'AIR 1735' },
  { name: 'Jashwanth M R', exam: 'JEE Main', rank: '97 percentile' },
  { name: 'E Abhinav', exam: 'JEE Main', rank: '83 percentile' },
  { name: 'P Channaveera Prabhu', exam: 'JEE Main', rank: '78 percentile' },
  { name: 'M D Rayyan Jaffar', exam: 'JEE Main', rank: '78 percentile' },
  { name: 'Nikhil Sai', exam: 'JEE Main', rank: '76 percentile' },
  { name: 'Hoysala Naik', exam: 'JEE Main', rank: 'AIR 3353 (ST)' },
  { name: 'Akash Talavar', exam: 'JEE Main', rank: 'AIR 7816 (ST)' },
  { name: 'Deepa Shivamurthy', exam: 'JEE Main', rank: 'AIR 7854 (ST)' },
  { name: 'Samyuktha', exam: 'NATA', rank: 'AIR 8798' },
  { name: 'Ananya I Shirol', exam: 'KCET', rank: 'B.Sc Agriculture 413 · Engineering 1043' },
  { name: 'Karishma B', exam: 'KCET', rank: 'Engineering 2818' },
  { name: 'Akanksha K', exam: 'KCET', rank: 'B.Sc Agriculture 4034 · Engineering 6490' },
  { name: 'N Md Akhil', exam: 'KCET', rank: 'Engineering 5276' },
];

/* Commerce professional-exam results of alumni (2025–26 admissions flyer). */
export const COMMERCE_RESULTS = [
  { name: 'K. Arjun', result: 'CA Intermediate, Jan 2025: 395/600 (65.83%), first class. CA Foundation, Dec 2023: 308/400 (77%). CMA Foundation, Dec 2023: 330/400 (82.5%), distinction.' },
  { name: 'Arihanth Dhoka', result: 'CA Foundation: 285/400 (71.25%), distinction.' },
  { name: 'Raghu P', result: 'CA Foundation: 213/400. CMA Foundation: 232/400 (58%).' },
  { name: 'Harshita Jain', result: 'CA Foundation: 218/400.' },
];

/* Where BKG students went next (flyer "Our bright BKGians in prestigious colleges in India"). */
export const ALUMNI = [
  { name: 'Akshara', course: 'MBBS', college: 'Shri Atal Bihari Vajpayee Medical College & Research Institute, Bengaluru' },
  { name: 'Pratham B', course: 'MBBS', college: 'JJM Medical College, Davanagere' },
  { name: 'P Sharanya', course: 'MBBS', college: 'Vijayanagara Institute of Medical Sciences, Ballari' },
  { name: 'Santosh Kumar R', course: 'MBBS', college: 'Chamarajanagar Institute of Medical Sciences' },
  { name: 'Ramprasad', course: 'MBBS', college: 'Khaja Bandanawaz Institute of Medical Sciences, Kalaburagi' },
  { name: 'Ananya I Shirol', course: 'CS Engineering', college: 'RV College of Engineering, Bengaluru' },
  { name: 'N Md Akhil', course: 'CS Engineering', college: 'RV College of Engineering, Bengaluru' },
  { name: 'Vidwath B R', course: 'CS Engineering', college: 'PES University, Bengaluru' },
  { name: 'Samyuktha', course: 'B.Arch', college: 'BMS College of Architecture, Bengaluru' },
  { name: 'Akhilesh K M', course: 'CS Engineering', college: 'SJCE, Mysuru' },
  { name: 'Ganesh Jain', course: 'BFM', college: 'Mumbai University' },
  { name: 'Prasanna Machakanur', course: 'BBA', college: 'PES University, Bengaluru' },
];

/* Fee scholarship for talented but financially needy students (letter dated 16 January 2025). */
export const SCHOLARSHIP = [
  { board: 'CBSE / ICSE', full: '95% and above', half: '93% to below 95%' },
  { board: 'Karnataka State Board (SSLC)', full: '610 to 625 out of 625', half: '590 to 609 out of 625' },
  { board: 'Other state boards', full: '98% and above', half: '95% to below 98%' },
];

/* Life@BKG page of bkgpucollege.com and the admission flyers. */
export const HOSTEL = [
  { icon: 'home', title: 'Separate hostels', text: 'Separate hostels for boys and girls within the campus: a home away from home.' },
  { icon: 'clock', title: '6 am to 10 pm', text: 'A fixed daily schedule, strictly monitored by senior lecturers and wardens, separately for boys and girls.' },
  { icon: 'book', title: 'Extended study hours', text: 'Extended hostel study hours every day, monitored by senior lecturers, to drive academic excellence.' },
  { icon: 'heart', title: 'Rooms and laundry', text: 'Room and washroom cleaning and laundry services are provided.' },
];

export const FOOD = [
  'Balanced, nutritious vegetarian meals, on a menu planned by expert dietitians.',
  'Jain food available.',
  'Premium ingredients, bakery products, milk, fruit, vegetables and purified water, from a well-equipped kitchen and bakery.',
];

export const SAFETY = [
  { icon: 'camera', text: 'A CCTV surveillance centre watches the campus round the clock.' },
  { icon: 'cross', text: 'Wardens and the staff nurse are trained by the ANANYA Hospital team; a doctor is on call.' },
  { icon: 'shield', text: 'Regular fire and emergency drills under the disaster management programme.' },
  { icon: 'bus', text: 'Buses with GPS, CCTV and speed governors, attendants on board, and drivers oriented by the RTO. Transport within a 35 km radius.' },
  { icon: 'users', text: 'Orientation and seminars for students on adolescent concerns, health and hygiene.' },
];

export const SPORTS = {
  outdoor: ['Cricket ground with batting nets', 'Full-size tennis courts', 'Sand volleyball court', 'Two full-size basketball courts', 'Half-Olympic swimming pool', '400 m track, football, kabaddi and kho-kho'],
  indoor: ['Two badminton courts', 'Two table tennis tables', 'Carrom, chess and board games', 'Indoor sports complex'],
};

export const FACILITIES = [
  { icon: 'flask', text: 'Physics, Chemistry and Biology labs' },
  { icon: 'monitor', text: 'Computer lab and digital classrooms' },
  { icon: 'star', text: 'Astronomy centre' },
  { icon: 'book', text: 'Library' },
  { icon: 'pencil', text: 'Mathematics lab' },
  { icon: 'music', text: 'Amphitheatre and indoor auditorium' },
  { icon: 'sun', text: 'Prayer and meditation hall, yoga' },
  { icon: 'meal', text: 'Dining hall and guest house' },
];

/* "Testing programs" and "Study materials" on the Life@BKG page. */
export const TESTING = [
  { day: 'Every Friday', title: 'PU-level test', text: 'A weekly test at the level of the PU board exams.' },
  { day: 'Every Monday', title: 'Competitive model exam', text: 'A weekly model exam for the competitive entrance exams.' },
  { day: 'After every test', title: 'Results to parents', text: 'Results are shared with students and with parents.' },
  { day: 'Board timetable', title: 'PUC exams', text: 'Scheduled PUC exams are held as per the board timetable.' },
];

export const REFERENCE_BOOKS = [
  { subject: 'Physics', books: ['NCERT books', 'Concepts of Physics (Parts 1 and 2), H.C. Verma', 'Problems in General Physics, I.E. Irodov', 'University Physics, Young and Freedman', 'Fundamentals of Physics, Halliday, Resnick and Walker'] },
  { subject: 'Chemistry', books: ['NCERT books', 'Organic Chemistry, Morrison and Boyd', 'Concise Inorganic Chemistry, J.D. Lee', 'A Modern Approach to Chemical Calculations, R.C. Mukherjee', 'Physical Chemistry, P. Bahadur', 'O.P. Tandon: Physical, Organic and Inorganic Chemistry'] },
  { subject: 'Mathematics', books: ['Trigonometry, S.L. Loney', 'Coordinate Geometry, S.L. Loney', 'IIT Mathematics, R.D. Sharma', 'Tata McGraw Hill Mathematics', 'Cengage Mathematics series', 'Higher Algebra, Hall and Knight'] },
];

/* Sandur and travel distances, from the Campus page. */
export const DISTANCES = [
  { place: 'Jindal (Vidyanagar) Airport', km: 17 },
  { place: 'Toranagallu railway station', km: 23 },
  { place: 'Hosapete railway station', km: 28 },
  { place: 'NH 13, Bengaluru–Vijayapura highway', km: 25 },
];
