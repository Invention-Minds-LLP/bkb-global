# BKG Global School: website build plan (all pages)

Prepared by Invention Minds · 11 December 2026 · based on a full scan of the live site https://bkgglobalschool.com (48 URLs) and the approved homepage in this repository.

**Summary.** The live site has 48 URLs, but only about 15 carry real content. The rest are empty, placeholder ("Lorem Ipsum") or broken-image pages. We propose a cleaner site of **24 pages** in **7 menu groups**, all built from the components of the approved homepage. Old addresses will 301-redirect to the new ones. The biggest decisions still open are **how forms are delivered** (enquiry, contact and the online application with fee payment) and the **content and photos the school must supply** (section 8).

---

## 1. The live site today

### 1.1 Current menu

| Menu | Sub-pages | Note |
|---|---|---|
| @ BKG | Chairman's message · Leadership · Our mission & vision · Sandur & campus · Why BKG · VR tour | The "@ BKG" parent link points to the expired domain cngroups.com |
| Admission | Online application (leaves the site for bkgedu.in) · Front office · Fee structure | |
| Academics | Curriculum · Early years (Pre-primary) · Key Stage 1 (Grades 1–5) · Key Stage 2 (Grades 6–10) · KKare | The page addresses don't match their labels: "Key Stage 1" lives at `/early-year/`, "Pre-primary" at `/foundation/` |
| Life @ BKG | none | |
| Happenings | Past · Present · Future (calendar) | |
| Reach us | none | |
| Mandatory Public Disclosure | none | |

Footer: Home, Admissions, Apply Now, Academics, Curriculum, Life @ BKG, Happenings, Reach Us (most point to the expired cngroups.com), Mandatory Public Disclosure, Blog; phones 08395-260477 and 094826 84477; info@bkgglobalschool.com; Facebook and WhatsApp.

### 1.2 Every page, what it has, and what we do with it

Words = visible words in the page body. Broken = images that fail to load.

| Live URL | What it contains | Words | Images (broken) | Decision |
|---|---|---|---|---|
| `/` | Slider, founder quote, SMILE, testimonials, YouTube campus video | 369 | 12 (1) | **Done**: the new homepage |
| `/chairmans-message/` | Full chairman's message (Sri B. Rudra Gouda), portrait | 254 | 1 (0) | **Keep**, new design |
| `/leadership/` | Founder Smt. B. Kamalamma, trustees Sri B. Naganagouda and Sri B. K. Basavaraj; names only | 18 | 3 (2) | **Keep**, needs photos and short bios |
| `/our-mission-vision/` | Mission and vision, two sentences | 52 | 0 | **Merge** into About |
| `/campus/` | About Sandur (Gandhi quote, history, distances, climate) plus a campus amenities gallery | 216 | 11 (10) | **Keep**, rebuild the gallery |
| `/why-bkg/` | Why BKG text (holistic aim, 8 competencies, Kalyana Karnataka) | 185 | 1 (1) | **Merge** into About |
| `/vr-tour/` | "Coming soon" | 2 | 0 | **Replace** with Virtual tour (video now; 360° when available) |
| `/admissions/` | Step-by-step procedure, payment guidelines, PDF form (on the dead domain) | 283 | 0 | **Keep**, rewritten |
| `/apply-now/` | A second application form (Contact Form 7, see section 2) | 38 | 0 | **Drop**: one application route only |
| `bkgedu.in/school-application-form/` | 6-step online application (Elementor), ~50 fields | | | **Decide** (section 2.3) |
| `/front-office/` | Offline application process, DD/cheque, entrance test (English, Maths, Language, Intelligence), Pre-KG–IX | 247 | 0 | **Merge** into Admissions |
| `/fees-structure/` | Payment modes, two HDFC accounts, rules, PDF (2025–26 revised; heading still says 2024–25) | 217 | 0 | **Keep** as Fee structure |
| `/fee-structure/` | Unfinished duplicate full of Lorem Ipsum | 98 | 0 | **Drop**, redirect |
| `/academics/` | One sentence | 33 | 1 (1) | **Rebuild** as Academics overview |
| `/curriculum/` | BKG-SMILE framework, teaching methods, traditions | 262 | 1 (0) | **Keep** |
| `/foundation/` | Pre-primary learning centres (13 corners), Montessori lab, creative arts zone | 120 | 13 (5) | **Keep** as Early Years |
| `/early-year/` | Key Stage 1 (Grades 1–5) text | 211 | 12 (6) | **Keep** as Primary |
| `/middle-year/` | Key Stage 2 (Grades 6–10) text | 232 | 12 (5) | **Keep** as Middle & High School |
| `/kkare/` | Triangular integration, Grand Parenting Programme | 67 | 1 (0) | **Keep**, expanded |
| `/life-bkg/` | Residential campus, pastoral care, safety and health, food | 402 | 10 (5) | **Keep**, split into Boarding and Student life |
| `/student-life/` | Four "Suryanamaskar" placeholders | 28 | 4 | **Drop** |
| `/bkg_happenings/` | Past / Present / Future tabs with an empty calendar | 45 | 2 (2) | **Rebuild** as Happenings |
| `/past/`, `/present/` | Event cards (Sports Day, Founder's Day, Graduation; Janmashtami, Varamahalakshmi, Kargil Diwas, Nagara Panchami) | 6–15 | all broken | **Merge** into Happenings |
| `/krishna-janmashtami/`, `/varamahalakshmi/`, `/kargil-diwas/`, `/nagara-panchami/` | Photo-only event pages | 3–7 | 3–7 (mostly broken) | **Merge** into the Events gallery |
| `/founders-day/`, `/graduation-day/`, `/culturals/` | Lorem Ipsum only | ~100 | 1 | **Drop** until real content exists |
| `/calendar/`, `/events/` | Empty | 1 | 0 | **Replace** with Academic calendar |
| `/contact-us/` | Timings, contact form, address, map link | 60 | 1 (0) | **Keep** |
| `/mandatory-public-disclosure/` | Table of 14 CBSE documents (PDFs) | 129 | 0 | **Keep** (required by CBSE) |
| `/blog/` + 7 posts | 6 real posts (1,000–1,450 words) plus "What is Lorem Ipsum?" | | | **Keep** the 6, **drop** the Lorem post |
| `/top-10-practical-life-skills…/` | Duplicate of a blog post | 1,202 | | **Drop**, redirect to the blog post |
| `/testimonial-item/*` (3) | Single-testimonial pages | ~27 | | **Drop**; testimonials live in sections |
| `/category/*` | Blog archives | | | **Drop** (the blog has its own index) |

---

## 2. Forms on the live site

### 2.1 "Send a message" (Contact Form 7, id 2319): on all 48 pages

Fields: First name*, Last name*, Your number*, Your e-mail*, Subject, Message → **Send a message**.
Problems: it repeats at the bottom of every page with no context, has no labels (placeholders only), uses a number field for the phone, and gives no consent text or spam protection.

### 2.2 "Apply Now" (Contact Form 7, id 2337): `/apply-now/` only

Fields: Passport photo (file)*, Student full name*, Student email*, Date of birth*, Gender (Male / Female / Others), Nationality (India, China, America, Russia, Australian), Address, Mobile*, Message → **Send**.
Problems: duplicates the real application below, has an odd nationality list, and isn't linked from the menu. **Drop it.**

### 2.3 Online application (Elementor multi-step): bkgedu.in/school-application-form/

Six steps, about 50 fields:

- **Admission:** Academic year (2026–27 / 2027–28); Registration for (Pre-KG to 12th grade).
- **Student:** Passport photo (file); Name; Special child (Nil / Blind / Deaf / Handicapped / Dyslexic / Spastic / Other); Blood group; Date of birth; Gender; Height (cm); Weight (kg); Nationality; Religion; Caste; Identification marks; Sibling age and class; Hobbies; Mother tongue; Category (SC / ST / OBC / Other).
- **Father / guardian:** Particulars; Qualification; Annual income; Office name and address, city, PIN; Own business; Office address.
- **Mother:** Particulars; Qualification; Annual income; City; PIN.
- **Contact:** Email; Occupation; Designation; Residential address, city, PIN.
- **Reasons and references:** Reasons for seeking admission; 3 references (name and number); a Yes/No question*; Declaration checkbox.

Problems:
- No payment step, although the admissions page says the application fee must be paid online.
- Grade options include 11th and 12th, which the school doesn't offer.
- The form lives on another domain.
- The older PDF form is hosted on the expired cngroups.com.

### 2.4 Blog comments (WordPress)

Comment*, Name*, Email*, Website, cookie consent. **Drop**; it's unmoderated spam risk on a static site.

### 2.5 Forms the new site needs

| Form | Where | Fields | Delivery options |
|---|---|---|---|
| **Admission enquiry / campus visit** (built: `app-visit-form`) | Homepage hero, Admissions, Contact, every page's closing band | Stage sought, Parent's name, Mobile or email, Preferred visit time | Netlify Forms (email to the office, spam filtering) or a Google Sheet; no server needed |
| **Contact** | Contact page | Name, Mobile, Email, Subject (Admissions / Fees / Transport / General), Message, consent | Same as above |
| **Online application** | Admissions → Apply online | The six steps above, cleaned up (Pre-KG to Class IX only, proper date picker, photo upload, document checklist) | **Decision needed:** (a) keep linking to the bkgedu.in form short term, or (b) rebuild it in the new site with Netlify Functions + a payment gateway (Razorpay or HDFC SmartGateway) so the application fee is paid online, as the admissions page promises |
| **Career / staff application** (optional) | Careers page | Name, Position, Experience, CV upload | Only if the school wants it |

All forms need: visible labels, Indian mobile validation, a consent line, a thank-you state, and an email to info@bkgglobalschool.com. The current site's Content-Security-Policy allows `form-action 'self'`; a payment gateway will need its domain added.

---

## 3. Proposed sitemap and navigation

Header (same design as the approved homepage): utility bar · logo · 7 menu groups with dropdowns · **Admissions 2026–27** button. On mobile, the menu becomes accordion groups.

| Menu | Page | New URL | Redirect from |
|---|---|---|---|
| Home | Homepage (done) | `/` | |
| About | About BKG (story, mission, vision, why BKG) | `/about/` | `/our-mission-vision/`, `/why-bkg/` |
| | Chairman's message | `/about/chairman/` | `/chairmans-message/` |
| | Leadership | `/about/leadership/` | `/leadership/` |
| | Campus & Sandur | `/about/campus/` | `/campus/` |
| | Virtual tour | `/about/virtual-tour/` | `/vr-tour/` |
| Academics | Academics overview | `/academics/` | |
| | Curriculum & BKG-SMILE | `/academics/curriculum/` | `/curriculum/` |
| | Early Years (Pre-KG, LKG, UKG) | `/academics/early-years/` | `/foundation/` |
| | Primary (Grades 1–5) | `/academics/primary/` | `/early-year/` |
| | Middle & High School (Grades 6–10) | `/academics/middle-high/` | `/middle-year/` |
| | KKare | `/academics/kkare/` | `/kkare/` |
| Boarding | Residential life | `/boarding/` | `/life-bkg/` |
| | Safety, health & food | `/boarding/safety-health/` | |
| Admissions | Admission process | `/admissions/` | `/front-office/` |
| | Apply online | `/admissions/apply/` | `/apply-now/` |
| | Fee structure | `/admissions/fees/` | `/fees-structure/`, `/fee-structure/` |
| | Admission FAQ | `/admissions/faq/` | |
| Achievements | Awards & certificates | `/achievements/` | |
| | Achievers & results | `/achievements/results/` | |
| Happenings | Events & gallery | `/happenings/` | `/bkg_happenings/`, `/past/`, `/present/`, the 4 event pages |
| | Academic calendar | `/happenings/calendar/` | `/calendar/`, `/events/` |
| | Blog (index and 6 posts) | `/blog/` and `/blog/<post>/` | the duplicate post, `/category/*` |
| Contact | Contact & directions | `/contact/` | `/contact-us/` |
| Footer | Mandatory public disclosure | `/mandatory-public-disclosure/` | (same URL, keep for CBSE) |
| Footer | Privacy policy · Terms (needed for forms and payments) | `/privacy/`, `/terms/` | |

Dropped and redirected: `/student-life/`, `/culturals/`, `/founders-day/`, `/graduation-day/`, `/testimonial-item/*`, `/blog/what-is-lorem-ipsum/`.

---

## 4. Page specifications

Every inner page uses the same frame: **header → page hero (new, smaller than the homepage hero, with breadcrumb) → sections → closing admissions band → footer**. Section components named below are the homepage's (`src/app/pages/home/sections/`), moved to `src/app/shared/` when a second page needs them.

| Page | Sections (in order) | Content source | Photos we have | Still needed from the school |
|---|---|---|---|---|
| **About BKG** | Hero · Our story (BKG Group, Sandur, 17 acres) · Mission & vision (two quote cards) · Why BKG (competency grid, reuse `why-bkg`) · Figures band · Founder's philosophy · Quality wheel · CTA band | `/why-bkg/`, `/our-mission-vision/`, home | campus-front, campus-boys-hostel, moment-assembly | Founding year (directories say 2017 or 2018) |
| **Chairman's message** | Hero · Portrait + full letter (pull quote) · Founder card · CTA | `/chairmans-message/` (full text) | chairman-portrait, founder | none |
| **Leadership** | Hero · Founder, trustees and principal cards (photo, role, 2-line bio) · Founder's legacy | `/leadership/` | founder (Sri B. Kumara Gouda) | Photos and bios: Smt. B. Kamalamma, Sri B. Naganagouda, Sri B. K. Basavaraj; **principal's name, photo, message** |
| **Campus & Sandur** | Hero · Campus band (reuse `campus`) · Amenities grid (academic block, hostels, sports, pool, labs, amphitheatre, dining) · Gallery with lightbox · Map & distances | `/campus/` | campus-front, campus-boys-hostel, football, moment-swimming, science-lab, computer-lab, sandur | Photos of girls' hostel, amphitheatre, dining hall, guest house, library |
| **Virtual tour** | Hero · Campus video (YouTube GByDjPu5QEw) · Photo walk-through by area · Book a visit form | YouTube embed | campus set | 360° tour if commissioned |
| **Academics overview** | Hero · Four stages (reuse stage cards) · SMILE summary · Teaching methods · Results teaser · CTA | `/academics/`, `/curriculum/` | science-lab, smile-models, smile-exhibition | CBSE board results (Class X) |
| **Curriculum & SMILE** | Hero · SMILE section (reuse, the client's favourite) · Pedagogy list · Traditions (Aksharabhyasa, Agnihotram…) · Life sketches of great personalities | `/curriculum/` | smile-* set, agnihotram | none |
| **Early Years** | Hero · Learning centres grid (13 corners from the live page) · Montessori lab · Creative arts zone · Daily rhythm · Timings (8:30–12:30) | `/foundation/` | smile-montessori, smile-kids-activity, art-painting | More pre-primary classroom photos |
| **Primary (1–5)** | Hero · Approach (nature, scientific temper, reading, toys gallery, Janapadaloka) · Life-skill studio · Timings | `/early-year/` | smile-exhibition, smile-models, art-painting | Photos of Grades 1–5 classrooms |
| **Middle & High (6–10)** | Hero · Approach · Project method · Activities (seminars, debates, quiz) · Board preparation · Field visits | `/middle-year/` | science-lab, smile-space, moment-band | Class X results; labs list |
| **KKare** | Hero · Triangular integration (3 cards) · Grand Parenting Programme (GMP / GFP) · Technology | `/kkare/` | computer-lab | Diagram source (live page uses an image "Group-123") |
| **Residential life** | Hero · Separate hostels for boys and girls (Grades V–X) · A day in boarding (6 am–10 pm) · Care team · Food (vegetarian, own farm, dieticians) · CTA | `/life-bkg/` | campus-boys-hostel, moment-mealtime-prayer, moment-yoga | Boarding fee, hostel interiors, daily timetable |
| **Safety, health & food** | Hero · Safety (CCTV, RFID, GPS buses, female chaperones) · Health (ANANYA hospital doctor on call, ambulance, nurse) · Drills | `/life-bkg/` | moment-march, moment-ncc | Transport routes (if they want them listed) |
| **Admission process** | Hero · 4 steps (reuse `admissions`) · Eligibility and entrance test · Documents checklist · Offline option (front office) · Enquiry form | `/admissions/`, `/front-office/` | moment-guests | Age criteria per class; document list |
| **Apply online** | Hero · Steps · Embedded or linked application form (section 2.5) · Payment info | bkgedu.in form | | **Payment gateway decision and merchant account** |
| **Fee structure** | Hero · Download current PDF · Payment modes and bank accounts (school and foundation) · Rules · Accounts office hours | `/fees-structure/` | | **2026–27 fee PDF** (live heading says 2024–25) |
| **Admission FAQ** | Hero · FAQ accordion (reuse `faq`) · Contact | home FAQ plus admissions questions | | Answers to confirm |
| **Awards & certificates** | Hero · Certificates wall with lightbox (reuse `awards`, all 18) | home | awards/award-01…19 | Award titles and years for each |
| **Achievers & results** | Hero · Achiever cards (reuse `achievers`) · Board results table | home | achievers/* (user-approved) | School's own Class X results |
| **Events & gallery** | Hero · Upcoming events · Past events by category (Festivals, National days, Sports, Annual days) · Photo gallery with filters and lightbox | `/past/`, `/present/` | all moment-* photos, school-champions | Event photos with dates; the 54 OneDrive photos |
| **Academic calendar** | Hero · Term dates and holidays list · Download PDF | MPD "Annual academic calendar" PDF | | 2026–27 calendar |
| **Blog** | Index (cards) · Post template (title, date, author, hero image, body, related posts, enquiry CTA) | 6 live posts | post images from live site | Who writes future posts |
| **Contact** | Hero · Contact cards (address, phones, email, timings) · Contact form · Map (static image linking to Google Maps; the CSP blocks iframes) · Directions (airport 17 km, stations) | `/contact-us/` | campus-front | Confirm numbers: the Figma shows **+91 70220 09757**; the live site shows 08395-260477 and 094826 84477 |
| **Mandatory public disclosure** | Hero · Section A–E tables in CBSE format · 14 PDFs re-hosted on the new site | `/mandatory-public-disclosure/` | | Current PDFs (re-download all 14 before switch-over) |
| **Privacy / Terms** | Plain text pages | new | | School approval |

---

## 5. Design pattern to keep on every page

These are taken from the approved homepage and must not drift.

**Look**
- Navy `#13285e` and deep navy `#0b1838`, crest gold `#c9a24c`, white and paper `#f6f7fb`. Professional, photo-led, Bishop Cotton style.
- **All headings h1–h6 in Times New Roman**; body text as on the homepage.
- One H1 per page, in the page hero. Section titles use `.section-title` with the short gold rule; intros use `.section-lede`.
- Cards are 12px rounded with the inset `.gold-cap`. Buttons are `.btn-gold`, `.btn-navy`, `.btn-outline` and `.btn-outline-light`.

**Motion**
- `appReveal` with `revealFrom` (left/right for paired columns, zoom for figures, flip for cards, up/down for lists).
- `appCountUp` for numbers.
- `app-particles` (floating learning icons) on navy bands, with fewer on white sections.
- Everything static under reduced motion.

**Content rules**
- **Only BKG Global School photos.** Never PU College or stock photos; the one exception is the achiever portraits.
- Every image gets descriptive alt text, and is converted to WebP at 1600px maximum.
- No placeholder text ships. Every fact comes from the school or its existing pages.

**Header and footer**
- Shared on every page. The header menu changes from `#anchors` to real routes, with dropdowns.
- The footer keeps the credit "Designed and developed by Invention Minds".

**New shared components needed**

| Component | Used on |
|---|---|
| `page-hero` (photo, navy shade, breadcrumb, H1, one-line lede) | every inner page |
| `breadcrumb` | every inner page |
| `cta-band` (admissions strip + enquiry button) | end of every page |
| `gallery` with lightbox and filters | Campus, Events, Awards |
| `doc-table` (numbered rows with PDF links) | Mandatory disclosure, Fees, Calendar |
| `timeline` / day-schedule list | Boarding day, Calendar |
| `profile-card` (photo, name, role, bio) | Leadership |
| `blog-card` and post layout | Blog |
| Header dropdown / mobile accordion menu | site-wide |

---

## 6. Technical requirements

| Area | What to do |
|---|---|
| Routing | One lazy-loaded Angular route per page (section 3); 404 page |
| **SEO rendering** | Turn on Angular **prerendering** (static HTML for every route). Today the site is a client-only app, so Google sees an empty page until JavaScript runs |
| Per-page SEO | Unique title and meta description, canonical, Open Graph image, JSON-LD (EducationalOrganization, BreadcrumbList, FAQPage, Article for posts) |
| Sitemap & robots | Generate `sitemap.xml` at build; `robots.txt` |
| Redirects | All old URLs in section 3 as 301s in `netlify.toml`; http → https; www → apex |
| Forms | Netlify Forms (or chosen backend), spam honeypot, email notification; update CSP `form-action` / `connect-src` for any third party |
| Payments (if chosen) | Gateway integration via Netlify Function, plus a receipt email, refund and privacy policy pages |
| Analytics | GA4 (`G-03Q696593Y` already exists on the live site) and Search Console; CSP must allow googletagmanager |
| Documents | Re-host all PDFs (14 MPD files, fee structure, admission form) under `/docs/`; the live ones sit on the old WordPress server and the expired domain |
| Images | WebP, width/height set, lazy loading below the fold |
| Accessibility | Labels on all fields, focus states, contrast, keyboard menu |
| Go-live | Freeze content, download every live PDF and photo, switch DNS, submit the sitemap, monitor 404s for 2 weeks |

---

## 7. Build order

| Phase | Pages | Why first |
|---|---|---|
| 1. Foundation | Shared header with routes and dropdowns, page hero, breadcrumb, CTA band, routing, prerender, redirects | Everything else depends on it |
| 2. Admissions | Admission process, Fee structure, Apply online, Admission FAQ, Contact | Drives enquiries; most-visited by parents |
| 3. About | About BKG, Chairman, Leadership, Campus & Sandur, Virtual tour | Trust pages for executive parents |
| 4. Academics & Boarding | Overview, Curriculum & SMILE, Early Years, Primary, Middle & High, KKare, Residential life, Safety & health | Core content, mostly existing text |
| 5. Proof & news | Awards, Achievers & results, Events & gallery, Calendar, Blog (index + 6 posts) | Needs the most photos from the school |
| 6. Compliance & launch | Mandatory disclosure, Privacy, Terms, 404, sitemap, analytics, go-live | Required before switching the domain |

---

## 8. What we need from the school

- [ ] Principal's name, photo and message; photos and short bios of Smt. B. Kamalamma, Sri B. Naganagouda and Sri B. K. Basavaraj
- [ ] Fee structure PDF for **2026–27**, and the boarding / hostel fee
- [ ] Academic calendar 2026–27 (term dates, holidays, events)
- [ ] Class X board results (recent years) and toppers, with consent
- [ ] Event photos with names and dates; access to the 54 photos in the OneDrive "media ghar share photos" folder
- [ ] Photos of the girls' hostel, dining hall, library, amphitheatre, labs and pre-primary classrooms
- [ ] Titles and years for each of the 18 award certificates
- [ ] Parent testimonials with written permission (the 3 on the live site: Himanshu Tiwari, Jyothi Karibasappa, Veerana Gouda)
- [ ] Decision on the online application: keep the bkgedu.in form, or rebuild it with online fee payment; if payment, a gateway merchant account (Razorpay or HDFC)
- [ ] Who receives form emails (admissions vs office), and the correct phone numbers (Figma +91 70220 09757 vs live 08395-260477 / 094826 84477)
- [ ] Age criteria per class and the admission documents checklist
- [ ] Current versions of all 14 Mandatory Public Disclosure documents
- [ ] Approval of the Privacy policy and Terms text
- [ ] Hosting and domain access for the switch-over (DNS for bkgglobalschool.com)
