import { Component } from '@angular/core';
import { SiteFooter } from '../../layout/site-footer';
import { SiteHeader } from '../../layout/site-header';
import { CountUpDirective } from '../../shared/count-up.directive';
import { Particles } from '../../shared/particles';
import { RevealDirective } from '../../shared/reveal.directive';
import { AchieversSection } from './sections/achievers-section';
import { AdmissionsSection } from './sections/admissions-section';
import { AwardsSection } from './sections/awards-section';
import { CampusSection } from './sections/campus-section';
import { FaqSection } from './sections/faq-section';
import { HappeningsSection } from './sections/happenings-section';
import { LifeSection } from './sections/life-section';
import { MomentsSection } from './sections/moments-section';
import { ParentsSection } from './sections/parents-section';
import { PuCollegeSection } from './sections/pu-college-section';
import { QualityWheelSection } from './sections/quality-wheel-section';
import { SmileSection } from './sections/smile-section';
import { WelcomeSection } from './sections/welcome-section';
import { WhyBkgSection } from './sections/why-bkg-section';
import { StageOption, VisitForm } from './visit-form';

interface Stage extends StageOption {
  numeral: string;
  summary: string;
}

/* Stages and descriptions from bkgglobalschool.com (Foundation, Key Stage 1, Key Stage 2 pages). */
export const STAGES: Stage[] = [
  { id: 'pre-primary', numeral: 'I', name: 'Pre-Primary', classes: 'Pre-KG, LKG, UKG',
    summary: 'Hands-on discovery in a Montessori lab, story junction, science hub, sandpit and toys museum.' },
  { id: 'primary', numeral: 'II', name: 'Primary', classes: 'Class 1 to 5',
    summary: 'Scientific temper through observation and experiment, and a love of reading that lasts a lifetime.' },
  { id: 'middle', numeral: 'III', name: 'Middle School', classes: 'Class 6 to 8',
    summary: 'Collaborative learning, projects, debates and experiments that build curiosity and confidence.' },
  { id: 'high', numeral: 'IV', name: 'High School', classes: 'Class 9 and 10',
    summary: 'CBSE board years, with the board syllabus taught alongside a competitive-exam approach.' },
];

/* Campus figures from the client's Figma design and the school's Life @ BKG page. */
const FIGURES = [
  { value: 17, suffix: '', unit: 'acres', label: 'Campus in the hills of Sandur' },
  { value: 3, suffix: ' lakh', unit: 'sq ft', label: 'Of learning and residential space' },
  { value: 400, suffix: '', unit: 'm', label: 'Athletics track' },
  { value: 100, suffix: '%', unit: '', label: 'CBSE curriculum' },
];

const TICKER = [
  'Admissions open for 2026–27',
  'Click here for registration',
  'World-class learning',
  'Where global education shapes future leaders',
];

@Component({
  selector: 'app-home',
  imports: [
    SiteHeader, SiteFooter, VisitForm, RevealDirective, CountUpDirective, Particles,
    WelcomeSection, WhyBkgSection, SmileSection, QualityWheelSection, AwardsSection, AchieversSection,
    LifeSection, MomentsSection, CampusSection, HappeningsSection, PuCollegeSection,
    AdmissionsSection, FaqSection, ParentsSection,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomePage {
  protected readonly stages = STAGES;
  protected readonly figures = FIGURES;
  protected readonly ticker = TICKER;
}
