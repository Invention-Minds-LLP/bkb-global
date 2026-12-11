import { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { HomePage } from './pages/home/home';

const T = (page: string) => `${page} | BKG Global School, Sandur`;

export const routes: Routes = [
  { path: '', component: HomePage, title: 'BKG Global School | CBSE Day & Residential School in Sandur, Karnataka',
    data: { description: 'BKG Global School is a CBSE day and residential school for boys and girls in Sandur, Karnataka, from Pre-KG to Class X. Admissions open for 2026–27.' } },

  // About
  { path: 'about', title: T('About BKG'), loadComponent: () => import('./pages/about/about').then((m) => m.AboutPage),
    data: { description: 'The story, mission and vision of BKG Global School, a CBSE day and residential school of the BKG Group in Sandur, Karnataka.' } },
  { path: 'about/chairman', title: T('Chairman’s message'), loadComponent: () => import('./pages/about/chairman').then((m) => m.ChairmanPage),
    data: { description: 'A message from Sri B. Rudra Gouda, Chairman and Managing Trustee of BKG Global School, Sandur.', image: 'images/bkg/chairman-portrait.webp' } },
  { path: 'about/leadership', title: T('Leadership'), loadComponent: () => import('./pages/about/leadership').then((m) => m.LeadershipPage),
    data: { description: 'The founders and trustees who lead BKG Global School and the BKG Group of Institutions in Sandur.' } },
  { path: 'about/campus', title: T('Campus & Sandur'), loadComponent: () => import('./pages/about/campus').then((m) => m.CampusPage),
    data: { description: 'A 17-acre campus in Sandur, the “Ooty of Karnataka”: hostels, sports, pool and labs, 17 km from Jindal Airport and close to Hampi.', image: 'images/bkg/sandur.jpg' } },
  { path: 'about/virtual-tour', title: T('Virtual tour'), loadComponent: () => import('./pages/about/virtual-tour').then((m) => m.VirtualTourPage),
    data: { description: 'Take a video tour of the BKG Global School campus in Sandur, then book a visit to see it in person.' } },

  // Academics
  { path: 'academics', title: T('Academics'), loadComponent: () => import('./pages/academics/academics').then((m) => m.AcademicsPage),
    data: { description: 'CBSE academics at BKG Global School, Sandur, from Pre-KG to Class X: the BKG-SMILE framework, four stages and KKare.', image: 'images/bkg/science-lab.jpg' } },
  { path: 'academics/curriculum', title: T('Curriculum & BKG-SMILE'), loadComponent: () => import('./pages/academics/curriculum').then((m) => m.CurriculumPage),
    data: { description: 'The BKG-SMILE curriculum: Spiritual resilience, Mental intelligence, Infrastructure, Laboratory-based teaching and Emotional intelligence.' } },
  { path: 'academics/early-years', title: T('Early Years: Pre-KG, LKG and UKG'), loadComponent: () => import('./pages/academics/early-years').then((m) => m.EarlyYearsPage),
    data: { description: 'Pre-primary at BKG Global School, Sandur: thirteen learning areas, a Montessori lab and a creative arts zone for Pre-KG, LKG and UKG.' } },
  { path: 'academics/primary', title: T('Primary: Class 1 to 5'), loadComponent: () => import('./pages/academics/primary').then((m) => m.PrimaryPage),
    data: { description: 'Primary school (Class 1 to 5) at BKG Global School, Sandur: scientific temper, reading, values and learning by doing.' } },
  { path: 'academics/middle-high', title: T('Middle & High School: Class 6 to 10'), loadComponent: () => import('./pages/academics/middle-high').then((m) => m.MiddleHighPage),
    data: { description: 'Middle and high school (Class 6 to 10) at BKG Global School, Sandur: collaborative learning, projects, debates and CBSE board preparation.' } },
  { path: 'academics/kkare', title: T('KKare'), loadComponent: () => import('./pages/academics/kkare').then((m) => m.KkarePage),
    data: { description: 'KKare at BKG Global School: academic integration, technology integration and the Grand Parenting Programme.' } },

  // Boarding
  { path: 'boarding', title: T('Residential life'), loadComponent: () => import('./pages/boarding/boarding').then((m) => m.BoardingPage),
    data: { description: 'Separate residential campus for boys and girls, Class V to X, at BKG Global School, Sandur: a home away from home.', image: 'images/bkg/campus-boys-hostel.jpg' } },
  { path: 'boarding/safety-health', title: T('Safety, health & food'), loadComponent: () => import('./pages/boarding/safety-health').then((m) => m.SafetyHealthPage),
    data: { description: 'How BKG Global School keeps children safe and healthy: 24/7 CCTV, RFID, GPS buses, doctor on call and vegetarian meals planned by dieticians.' } },

  // Admissions
  { path: 'admissions', title: T('Admissions 2026–27'), loadComponent: () => import('./pages/admissions/admissions').then((m) => m.AdmissionsPage),
    data: { description: 'Admissions open for 2026–27 at BKG Global School, Sandur, Pre-KG to Class IX: how to apply, the entrance test, interview and campus visits.' } },
  { path: 'admissions/apply', title: T('Apply online'), loadComponent: () => import('./pages/admissions/apply').then((m) => m.ApplyPage),
    data: { description: 'Apply online to BKG Global School, Sandur: what you need, how to fill in the form and how the application fee is paid.' } },
  { path: 'admissions/fees', title: T('Fee structure'), loadComponent: () => import('./pages/admissions/fees').then((m) => m.FeesPage),
    data: { description: 'BKG Global School fee structure, payment modes, official bank accounts and fee rules. Accounts office open 9 am to 4 pm.' } },
  { path: 'admissions/faq', title: T('Admission FAQ'), loadComponent: () => import('./pages/admissions/faq').then((m) => m.AdmissionFaqPage),
    data: { description: 'Answers to common questions about admission, fees, boarding and school life at BKG Global School, Sandur.' } },

  // Achievements and happenings
  { path: 'achievements', title: T('Achievements'), loadComponent: () => import('./pages/achievements/achievements').then((m) => m.AchievementsPage),
    data: { description: '100% CBSE Class X pass rate three years running, national school rankings, olympiad honours and student achievers at BKG, Sandur.', image: 'images/bkg/school-champions.jpg' } },
  { path: 'happenings', title: T('Happenings'), loadComponent: () => import('./pages/happenings/happenings').then((m) => m.HappeningsPage),
    data: { description: 'Events, celebrations and photos from BKG Global School, Sandur, and what is coming up in the 2026–27 school calendar.', image: 'images/bkg/moment-folk-dance.jpg' } },
  { path: 'happenings/calendar', title: T('Academic calendar 2026–27'), loadComponent: () => import('./pages/happenings/calendar').then((m) => m.CalendarPage),
    data: { description: 'BKG Global School academic calendar 2026–27: assessments, parent–teacher meetings, holidays and celebrations, month by month.' } },
  { path: 'blog', title: T('Blog'), loadComponent: () => import('./pages/blog/blog').then((m) => m.BlogPage),
    data: { description: 'Articles for parents from BKG Global School, Sandur: early childhood, CBSE learning, board exam preparation and life skills.' } },
  { path: 'blog/:slug', loadComponent: () => import('./pages/blog/post').then((m) => m.PostPage),
    title: (r) => import('./pages/blog/posts').then((m) => T(m.POSTS.find((p) => p.slug === r.params['slug'])?.title ?? 'Blog')),
    resolve: {
      description: (r: ActivatedRouteSnapshot) => import('./pages/blog/posts').then((m) => m.POSTS.find((p) => p.slug === r.params['slug'])?.description),
      image: (r: ActivatedRouteSnapshot) => import('./pages/blog/posts').then((m) => {
        const p = m.POSTS.find((x) => x.slug === r.params['slug']);
        return p ? `images/bkg/${p.image}` : undefined;
      }),
    } },

  // Contact and compliance
  { path: 'contact', title: T('Contact & directions'), loadComponent: () => import('./pages/contact/contact').then((m) => m.ContactPage),
    data: { description: 'Contact BKG Global School, Ballari Road, Krishnanagar, Sandur 583119. Phone 08395-260477, email info@bkgglobalschool.com.' } },
  { path: 'mandatory-public-disclosure', title: T('Mandatory public disclosure'), loadComponent: () => import('./pages/disclosure/disclosure').then((m) => m.DisclosurePage),
    data: { description: 'CBSE mandatory public disclosure of BKG Global School, Sandur (Affiliation No. 830975): certificates, fee structure, calendar and results.' } },

  { path: '**', title: T('Page not found'), loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFoundPage),
    data: { description: 'This page could not be found.' } },
];
