import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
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
import { STAGES } from '../../shared/school-data';
import { VisitForm } from '../../shared/visit-form';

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
    RouterLink, VisitForm, RevealDirective, CountUpDirective, Particles,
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
