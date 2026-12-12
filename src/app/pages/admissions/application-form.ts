import { AppFormConfig, Field, Step, appFieldNames } from '../../shared/application-form';

/*
 * The school's online application, rebuilt from the six-step form on bkgedu.in
 * (same information, cleaned up: Pre-KG to Class IX only, labelled fields, one review step).
 * Submissions go to the "admission-application" Netlify form; its field names are mirrored in index.html.
 */

export const ACADEMIC_YEAR = '2027–28';

const CLASSES = ['Pre-KG', 'LKG', 'UKG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9'];
/** Residential places are for Class V to X. */
const BOARDING_CLASSES = ['Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9'];

const req = (f: Omit<Field, 'required'>): Field => ({ ...f, required: true });

const STEPS: Step[] = [
  {
    title: 'Your child',
    intro: 'Tell us about the student and the class they will join.',
    groups: [
      { heading: 'Admission', fields: [
        req({ name: 'classSought', label: 'Class sought', kind: 'select', options: CLASSES, error: 'Please choose the class.' }),
        req({ name: 'studentType', label: 'Day scholar or residential', kind: 'choice', options: ['Day scholar', 'Residential'], error: 'Please choose one.' }),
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
        { name: 'specialNeeds', label: 'Any special needs or medical conditions we should know about', kind: 'text', wide: true, placeholder: 'Nil' },
      ] },
      { heading: 'School and family', fields: [
        { name: 'previousSchool', label: 'Present or previous school', kind: 'text', wide: true },
        { name: 'previousClass', label: 'Class studying in now', kind: 'text' },
        { name: 'hobbies', label: 'Hobbies and interests', kind: 'text' },
        { name: 'siblings', label: 'Brother or sister: name, age and class', kind: 'text', wide: true },
      ] },
    ],
  },
  {
    title: 'Parents',
    intro: 'Details of the father, mother or guardian.',
    groups: [
      { heading: 'Father', fields: [
        req({ name: 'fatherName', label: 'Father’s name', kind: 'text', wide: true }),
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
      { heading: 'Guardian (if the child lives with a guardian)', fields: [
        { name: 'guardianName', label: 'Guardian’s name', kind: 'text' },
        { name: 'guardianRelation', label: 'Relationship to the child', kind: 'text' },
      ] },
    ],
  },
  {
    title: 'Contact & more',
    intro: 'How the admissions office can reach you, and why you chose BKG.',
    groups: [
      { heading: 'Contact', fields: [
        req({ name: 'mobile', label: 'Mobile number', kind: 'tel', autocomplete: 'tel', inputmode: 'tel', error: 'Please enter a 10-digit mobile number.' }),
        { name: 'altMobile', label: 'Alternate number', kind: 'tel', inputmode: 'tel' },
        req({ name: 'email', label: 'Email', kind: 'email', autocomplete: 'email', wide: true, error: 'Please enter a valid email address.' }),
        req({ name: 'address', label: 'Residential address', kind: 'textarea', autocomplete: 'street-address', wide: true }),
        req({ name: 'city', label: 'City or town', kind: 'text', autocomplete: 'address-level2' }),
        req({ name: 'pin', label: 'PIN code', kind: 'text', autocomplete: 'postal-code', inputmode: 'numeric', error: 'Please enter a 6-digit PIN code.' }),
      ] },
      { heading: 'About your application', fields: [
        { name: 'reasons', label: 'Why are you seeking admission at BKG?', kind: 'textarea', wide: true },
        { name: 'ref1', label: 'Reference 1: name and phone', kind: 'text' },
        { name: 'ref2', label: 'Reference 2: name and phone', kind: 'text' },
        { name: 'ref3', label: 'Reference 3: name and phone', kind: 'text', wide: true },
      ] },
    ],
  },
];

export const SCHOOL_APPLICATION: AppFormConfig = {
  formName: 'admission-application',
  year: ACADEMIC_YEAR,
  steps: STEPS,
  summary: ['classSought', 'studentType'],
  nextSteps: 'about the application fee and the next steps: the entrance test and the interview',
  declaration: 'I declare that the information given is true and complete. I understand that admission depends on the entrance test and the interview, and that the school will use these details only for admission.',
  check: (value) =>
    value('studentType') === 'Residential' && !!value('classSought') && !BOARDING_CLASSES.includes(value('classSought'))
      ? 'Residential places are for Class 5 and above. Please choose “Day scholar” or a higher class.'
      : null,
};

/** Every field name the Netlify form must know about (mirrored in index.html). */
export const APPLICATION_FIELDS = appFieldNames(SCHOOL_APPLICATION);
