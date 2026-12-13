import { AppFormConfig, Field, Step, appFieldNames } from '../../../../src/app/shared/application-form';
import { ADMISSION_YEAR } from './pu-data';

/*
 * The BKG PU College application, rebuilt from "Student Application Form" on bkgedu.in
 * (/pu-college-application-form/): same information, labelled fields, one review step.
 * Submissions go to the "pu-application" Netlify form; field names are mirrored in index.html.
 */

const req = (f: Omit<Field, 'required'>): Field => ({ ...f, required: true });

export const PROGRAMMES = ['PU + NEET', 'PU + JEE', 'PU + KCET', 'PU Commerce + CA Foundation'];
export const COMBINATION_CODES = ['PCMB', 'PCMCs', 'EABS'];

const STEPS: Step[] = [
  {
    title: 'Student',
    intro: 'Tell us about the student and the course they will join.',
    groups: [
      { heading: 'Course', fields: [
        req({ name: 'programme', label: 'Interested in', kind: 'select', options: PROGRAMMES, error: 'Please choose a programme.' }),
        req({ name: 'combination', label: 'Combination', kind: 'select', options: COMBINATION_CODES, error: 'Please choose a combination.' }),
        req({ name: 'studentType', label: 'Day scholar or hosteller', kind: 'choice', options: ['Day scholar', 'Hosteller'], wide: true, error: 'Please choose one.' }),
      ] },
      { heading: 'Student', fields: [
        req({ name: 'studentName', label: 'Student’s full name', kind: 'text', autocomplete: 'off', wide: true }),
        req({ name: 'dob', label: 'Date of birth', kind: 'date' }),
        req({ name: 'gender', label: 'Gender', kind: 'choice', options: ['Male', 'Female', 'Other'] }),
        { name: 'bloodGroup', label: 'Blood group', kind: 'select', options: ['A+', 'A−', 'B+', 'B−', 'AB+', 'AB−', 'O+', 'O−', 'Not known'] },
        req({ name: 'motherTongue', label: 'Mother tongue', kind: 'text' }),
        req({ name: 'nationality', label: 'Nationality', kind: 'text', placeholder: 'Indian', initial: 'Indian' }),
        { name: 'religion', label: 'Religion', kind: 'text' },
        { name: 'caste', label: 'Caste', kind: 'text' },
        { name: 'category', label: 'Category', kind: 'select', options: ['General', 'OBC', 'SC', 'ST'] },
        { name: 'height', label: 'Height (cm)', kind: 'text', inputmode: 'numeric' },
        { name: 'weight', label: 'Weight (kg)', kind: 'text', inputmode: 'numeric' },
        { name: 'identificationMarks', label: 'Identification marks', kind: 'text', wide: true },
        { name: 'specialNeeds', label: 'Special needs', kind: 'select', options: ['None', 'Visual impairment', 'Hearing impairment', 'Physical disability', 'Dyslexia', 'Other'] },
        { name: 'hobbies', label: 'Hobbies and interests', kind: 'text' },
        { name: 'siblings', label: 'Brother or sister: name, age and class', kind: 'text', wide: true },
      ] },
    ],
  },
  {
    title: 'Class 10',
    intro: 'The student’s school and marks. If the Class 10 result is not out yet, give the expected marks.',
    groups: [
      { heading: 'School', fields: [
        req({ name: 'previousSchool', label: 'School the student attends or last attended', kind: 'text', wide: true }),
        req({ name: 'syllabus', label: 'Class 10 board', kind: 'select', options: ['SSLC (Karnataka State)', 'CBSE', 'ICSE', 'IGCSE', 'Other state board'] }),
        { name: 'expected10', label: 'Class 10 percentage (or expected)', kind: 'text', inputmode: 'decimal' },
      ] },
      { heading: 'Marks in Science and Mathematics', fields: [
        { name: 'sci9', label: 'Class 9 Science', kind: 'text', inputmode: 'numeric' },
        { name: 'math9', label: 'Class 9 Mathematics', kind: 'text', inputmode: 'numeric' },
        { name: 'sci10', label: 'Class 10 Science', kind: 'text', inputmode: 'numeric' },
        { name: 'math10', label: 'Class 10 Mathematics', kind: 'text', inputmode: 'numeric' },
      ] },
      { heading: 'Kalyana Karnataka region', fields: [
        req({ name: 'kalyanaKarnataka', wide: true, kind: 'choice', options: ['Yes', 'No'],
          label: 'Does the student belong to the Kalyana Karnataka region (Bidar, Kalaburagi, Yadgir, Raichur, Koppal, Ballari or Vijayanagara), under Article 371(J)?' }),
      ] },
    ],
  },
  {
    title: 'Parents',
    intro: 'Details of the father, mother or guardian.',
    groups: [
      { heading: 'Father or guardian', fields: [
        req({ name: 'fatherName', label: 'Father’s or guardian’s name', kind: 'text', wide: true }),
        { name: 'fatherQualification', label: 'Qualification', kind: 'text' },
        { name: 'fatherOccupation', label: 'Occupation', kind: 'text' },
        { name: 'fatherDesignation', label: 'Designation', kind: 'text' },
        { name: 'fatherIncome', label: 'Annual income', kind: 'text' },
        { name: 'fatherOffice', label: 'Office or business name and address', kind: 'textarea', wide: true },
      ] },
      { heading: 'Mother', fields: [
        req({ name: 'motherName', label: 'Mother’s name', kind: 'text', wide: true }),
        { name: 'motherQualification', label: 'Qualification', kind: 'text' },
        { name: 'motherOccupation', label: 'Occupation', kind: 'text' },
        { name: 'motherDesignation', label: 'Designation', kind: 'text' },
        { name: 'motherIncome', label: 'Annual income', kind: 'text' },
      ] },
    ],
  },
  {
    title: 'Contact & more',
    intro: 'How the admissions office can reach you, and why you chose BKG PU College.',
    groups: [
      { heading: 'Contact', fields: [
        req({ name: 'mobile', label: 'Mobile number (WhatsApp)', kind: 'tel', autocomplete: 'tel', inputmode: 'tel', error: 'Please enter a 10-digit mobile number.' }),
        { name: 'altMobile', label: 'Alternate number', kind: 'tel', inputmode: 'tel' },
        req({ name: 'email', label: 'Email', kind: 'email', autocomplete: 'email', wide: true, error: 'Please enter a valid email address.' }),
        req({ name: 'address', label: 'Residential address', kind: 'textarea', autocomplete: 'street-address', wide: true }),
        req({ name: 'city', label: 'City or town', kind: 'text', autocomplete: 'address-level2' }),
        req({ name: 'pin', label: 'PIN code', kind: 'text', autocomplete: 'postal-code', inputmode: 'numeric', error: 'Please enter a 6-digit PIN code.' }),
      ] },
      { heading: 'About your application', fields: [
        { name: 'reasons', label: 'Why are you seeking admission to BKG PU College?', kind: 'textarea', wide: true },
        { name: 'ref1', label: 'Reference 1 (a BKG student or parent): name and phone', kind: 'text', wide: true },
        { name: 'ref2', label: 'Reference 2: name and phone', kind: 'text' },
        { name: 'ref3', label: 'Reference 3: name and phone', kind: 'text' },
      ] },
    ],
  },
];

export const PU_APPLICATION: AppFormConfig = {
  formName: 'pu-application',
  year: ADMISSION_YEAR,
  steps: STEPS,
  summary: ['programme', 'combination', 'studentType'],
  nextSteps: 'about the application fee and the next steps',
  declaration: 'I declare that the information given is true and complete, and I understand that the college will use these details only for admission.',
  check: (value) => {
    const p = value('programme');
    const c = value('combination');
    if (!p || !c) return null;
    if (p.includes('Commerce') && c !== 'EABS') return 'The Commerce programme goes with the EABS combination.';
    if (!p.includes('Commerce') && c === 'EABS') return 'EABS is the Commerce combination. For a Science programme, choose PCMB or PCMCs.';
    if (p === 'PU + NEET' && c !== 'PCMB') return 'NEET needs Biology: please choose PCMB.';
    return null;
  },
};

export const PU_APPLICATION_FIELDS = appFieldNames(PU_APPLICATION);
