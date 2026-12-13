import { Component, computed, signal } from '@angular/core';
import { RevealDirective } from '../../../shared/reveal.directive';

interface Stat {
  label: string;
  value: string;
}

interface Achiever {
  name: string;
  photo?: string;
  alumni?: boolean;
  headline: Stat;
  stats: Stat[];
}

interface Track {
  id: string;
  label: string;
  blurb: string;
  people: Achiever[];
}

/* Student results from the "Our Achievers" section of the client's Figma (BKG PU College page). */
const rank = (label: string, n: number): Stat => ({ label, value: `Rank ${n}` });
const neet = (name: string, photo: string | undefined, college: string, stream: string): Achiever => ({
  name, photo, headline: { label: 'Stream', value: stream }, stats: [{ label: 'Student placed', value: college }],
});

const TRACKS: Track[] = [
  { id: 'commerce', label: 'Commerce', blurb: 'PU board toppers in the Commerce stream', people: [
    { name: 'Nandini', photo: 'nandini', headline: { label: 'Percentage', value: '99%' }, stats: [{ label: 'State rank', value: '7th' }, { label: 'District rank', value: '2nd' }, { label: 'Stream', value: 'Commerce' }] },
    { name: 'H Varshini', photo: 'varshini', headline: { label: 'Percentage', value: '99%' }, stats: [{ label: 'State rank', value: '10th' }, { label: 'District rank', value: '4th' }, { label: 'Stream', value: 'Commerce' }] },
    { name: 'Jahnvi Sharma', photo: 'jahnvi', headline: { label: 'Percentage', value: '99%' }, stats: [{ label: 'State rank', value: '10th' }, { label: 'District rank', value: '4th' }, { label: 'Stream', value: 'Commerce' }] },
    { name: 'Sumedha Patil', photo: 'sumedha', headline: { label: 'Percentage', value: '98%' }, stats: [{ label: 'State rank', value: '11th' }, { label: 'District rank', value: '5th' }, { label: 'Stream', value: 'Commerce' }] },
  ] },
  { id: 'kcet', label: 'KCET', blurb: 'Karnataka Common Entrance Test ranks', people: [
    { name: 'Yashwanth Sai Gudapatti', photo: 'yashwanth', alumni: true, headline: { label: 'B.Sc Agriculture', value: '145' }, stats: [rank('Engineering', 333), rank('BNYS', 535), rank('BVSc', 1206)] },
    { name: 'Jashwanth M R', photo: 'jashwanth', headline: { label: 'Engineering', value: '3990' }, stats: [] },
    { name: 'E Abhinav', photo: 'abhinav', headline: { label: 'Engineering', value: '7676' }, stats: [] },
    { name: 'Sai Dhanareddy', photo: 'sai', headline: { label: 'Engineering', value: '11091' }, stats: [] },
    { name: 'Anshika Singh', photo: 'anshika', headline: { label: 'BPO', value: '5803' }, stats: [rank('Engineering', 20164)] },
    { name: 'Uday Kumar Meti', photo: 'uday', headline: { label: 'BPT', value: '17901' }, stats: [rank('B.Sc AHS', 17901), rank('D-Pharma', 17904)] },
    { name: 'Naveen Kumar', photo: 'naveen', headline: { label: 'Food Science', value: '17584' }, stats: [rank('BPT', 18109), rank('D-Pharma', 18112), rank('Engineering', 20558)] },
    { name: 'Sharon Shiney K', photo: 'sharon', headline: { label: 'BPT', value: '5313' }, stats: [rank('B.Sc AHS', 5313), rank('D-Pharma', 5314), rank('BPO', 12800), rank('Engineering', 22756)] },
    { name: 'P Channaveera Prabhu', photo: 'channaveera', headline: { label: 'Veterinary Science', value: '4276' }, stats: [rank('B.Sc Agriculture', 4861), rank('Food Science', 4861), rank('BPT', 6699), rank('B.Sc AHS', 6699)] },
  ] },
  { id: 'neet', label: 'NEET', blurb: 'Medical, dental and Ayurveda seats through NEET', people: [
    neet('Riddhi Taleda', 'riddhi-t', 'Kempegowda Institute of Medical Sciences (KIMS) Bangalore', 'Medicine'),
    neet('Akash Talavar', 'akash', 'Koppal Institute of Medical Sciences, Koppal', 'Medicine'),
    neet('Dhanush Y', 'dhanush', 'Subbaiah Institute of Medical Sciences and Research Centre Shivamogga', 'Medicine'),
    neet('Clinton N M', 'clinton', 'Vijayanagara Institute of Medical College & Research Institute Ballari', 'Dentistry'),
    neet('Subramanya M', undefined, 'Sharavathi Dental College & Hospital, Shivamogga', 'Dentistry'),
    neet('Kanchana', 'kanchana', 'Sharavathi Dental College & Hospital, Shivamogga', 'Dentistry'),
    neet('Nagarathna A', 'nagarathna', 'Dr Ravi Patil Ayurvedic Medical College, Belgaum', 'Ayurveda'),
    neet('Nikitha C', 'nikitha', 'SJG Ayurvedic Medical College, Koppal', 'Ayurveda'),
  ] },
  { id: 'jee', label: 'JEE & IISER', blurb: 'National engineering and science entrance exams', people: [
    { name: 'Yashwanth Sai Gudapatti', photo: 'yashwanth', headline: { label: 'All India rank, IAT (IISER)', value: '2nd' }, stats: [rank('JEE Advanced', 2102)] },
  ] },
  { id: 'cseet', label: 'CSEET', blurb: 'Company Secretary Executive Entrance Test', people: [
    { name: 'Raksha Taleda', photo: 'raksha', headline: { label: 'Marks', value: '134/200' }, stats: [{ label: 'Percentage', value: '67%' }, { label: 'Session', value: 'July 2024' }] },
    { name: 'P Riddhi Jain', photo: 'riddhi-j', headline: { label: 'Marks', value: '100/200' }, stats: [{ label: 'Session', value: 'Nov 2024' }] },
  ] },
];

/* Headline results that open their tab. */
const HIGHLIGHTS = [
  { track: 'commerce', person: 0, value: '99%', text: 'Top score in PU Commerce, state rank 7' },
  { track: 'jee', person: 0, value: 'AIR 2', text: 'All India rank in the IISER Aptitude Test' },
  { track: 'neet', person: 0, value: '8', text: 'Medical, dental and Ayurveda seats via NEET' },
  { track: 'kcet', person: 0, value: '145', text: 'Best KCET rank, B.Sc Agriculture' },
];

@Component({
  selector: 'app-achievers-section',
  imports: [RevealDirective],
  template: `
    <section class="achievers" id="achievers" aria-labelledby="achievers-title">
      <div class="wrap">
        <div class="head">
          <div>
            <p class="eyebrow" appReveal>Our achievers</p>
            <h2 class="section-title" id="achievers-title" appReveal="80" revealFrom="left">
              A legacy of excellence, <em>a future of possibilities</em></h2>
          </div>
          <p class="section-lede" appReveal="160" revealFrom="right">Board toppers, entrance ranks and medical seats
            earned by BKG students, with expert faculty, regular tests and personal mentoring.</p>
        </div>

        <ul class="highlights">
          @for (h of highlights; track h.value; let i = $index) {
            <li appReveal="{{ i * 100 }}" revealFrom="zoom">
              <button type="button" (click)="jump(h.track, h.person)">
                <span class="hv">{{ h.value }}</span>
                <span class="ht">{{ h.text }}</span>
              </button>
            </li>
          }
        </ul>

        <div class="tabs" role="tablist" aria-label="Achievers by exam" appReveal="120">
          @for (t of tracks; track t.id) {
            <button type="button" role="tab" [id]="'ach-tab-' + t.id" [attr.aria-selected]="t.id === trackId()"
              aria-controls="ach-panel" [class.on]="t.id === trackId()" (click)="jump(t.id, 0)">
              {{ t.label }}<span>{{ t.people.length }}</span>
            </button>
          }
        </div>

        <div class="stage" id="ach-panel" role="tabpanel" [attr.aria-labelledby]="'ach-tab-' + trackId()">
          <article class="spotlight" aria-live="polite">
            @for (p of [person()]; track p.name + trackId()) {
              <div class="portrait">
                <span class="rings" aria-hidden="true"></span>
                <span class="ghost" aria-hidden="true">{{ p.headline.value }}</span>
                @if (p.photo) {
                  <img [src]="'images/bkg/achievers/' + p.photo + '.webp'" [alt]="'Portrait of ' + p.name" />
                } @else {
                  <span class="initials" aria-hidden="true">{{ initials(p.name) }}</span>
                }
              </div>
              <div class="info">
                <p class="track">{{ track().blurb }}</p>
                <h3>{{ p.name }}@if (p.alumni) { <small>Alumni</small> }</h3>
                <p class="big"><strong>{{ p.headline.value }}</strong><span>{{ p.headline.label }}</span></p>
                @if (p.stats.length) {
                  <dl>
                    @for (s of p.stats; track s.label) {
                      <div><dt>{{ s.label }}</dt><dd>{{ s.value }}</dd></div>
                    }
                  </dl>
                }
              </div>
            }
          </article>

          <ul class="roster" [class.single]="track().people.length === 1">
            @for (p of track().people; track p.name + trackId(); let i = $index) {
              <li [style.--d]="i * 60 + 'ms'">
                <button type="button" [class.on]="i === index()" [attr.aria-pressed]="i === index()" (click)="index.set(i)">
                  <span class="thumb">
                    @if (p.photo) {
                      <img [src]="'images/bkg/achievers/' + p.photo + '.webp'" alt="" loading="lazy" />
                    } @else {
                      <span>{{ initials(p.name) }}</span>
                    }
                  </span>
                  <span class="who">
                    <strong>{{ p.name }}</strong>
                    <span>{{ p.headline.label }} · {{ p.headline.value }}</span>
                  </span>
                </button>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .achievers { padding: var(--space-6) var(--gutter); background: var(--paper); }
    .head {
      display: grid;
      grid-template-columns: 1.1fr 1fr;
      gap: var(--space-4);
      align-items: end;
    }
    .eyebrow {
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--gold-text);
    }
    .section-title { margin-top: 10px; }
    .section-title em { font-weight: 400; color: var(--gold-deep); }
    .head .section-lede { margin-top: 0; }

    /* Headline results */
    .highlights {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
      margin: var(--space-5) 0 0;
      padding: 0;
      list-style: none;
    }
    .highlights button {
      display: grid;
      gap: 6px;
      width: 100%;
      height: 100%;
      padding: 20px 22px;
      border: 1px solid var(--line);
      border-radius: var(--radius-l);
      background: var(--white);
      color: inherit;
      font: inherit;
      text-align: left;
      cursor: pointer;
      transition: border-color 250ms var(--ease-out), transform 250ms var(--ease-out), box-shadow 250ms var(--ease-out);
    }
    .highlights button:hover { border-color: var(--gold); transform: translateY(-3px); box-shadow: 0 16px 30px rgb(11 24 56 / 0.08); }
    .hv { font-family: var(--font-serif); font-size: clamp(34px, 3.4vw, 46px); font-weight: 700; line-height: 1; color: var(--navy); }
    .ht { font-size: 15px; color: var(--ink-soft); }

    /* Exam tabs */
    .tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: var(--space-5);
    }
    .tabs button {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 10px 18px;
      border: 1px solid var(--line);
      border-radius: 999px;
      background: var(--white);
      color: var(--navy-deep);
      font: inherit;
      font-size: 17px;
      font-weight: 600;
      cursor: pointer;
      transition: background 200ms var(--ease-out), color 200ms var(--ease-out), border-color 200ms var(--ease-out);
    }
    .tabs button span {
      display: grid;
      place-items: center;
      min-width: 24px;
      height: 24px;
      border-radius: 999px;
      background: var(--navy-soft);
      font-size: 13px;
    }
    .tabs button:hover { border-color: var(--navy); }
    .tabs button.on { background: var(--navy); border-color: var(--navy); color: var(--white); }
    .tabs button.on span { background: var(--gold); color: var(--navy-deep); }

    /* Spotlight + roster */
    .stage {
      display: grid;
      grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
      gap: 24px;
      margin-top: var(--space-4);
      align-items: start;
    }
    .spotlight {
      display: grid;
      grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr);
      overflow: hidden;
      min-height: 440px;
      border-radius: 20px;
      background: radial-gradient(120% 90% at 0% 100%, #1d3a7e 0%, var(--navy-deep) 65%);
      color: var(--white);
      box-shadow: 0 30px 60px rgb(11 24 56 / 0.25);
    }
    .portrait {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: flex-end;
      overflow: hidden;
    }
    .rings {
      position: absolute;
      left: 50%;
      bottom: -30%;
      width: 130%;
      aspect-ratio: 1;
      border-radius: 50%;
      transform: translateX(-50%);
      background: repeating-radial-gradient(circle, rgb(201 162 76 / 0.28) 0 1.5px, transparent 1.5px 34px);
      animation: breathe 8s ease-in-out infinite;
    }
    @keyframes breathe { 50% { transform: translateX(-50%) scale(1.06); } }
    .ghost {
      position: absolute;
      top: 18px;
      left: 18px;
      font-family: var(--font-serif);
      font-size: clamp(60px, 7vw, 110px);
      font-weight: 700;
      line-height: 1;
      color: rgb(201 162 76 / 0.16);
      white-space: nowrap;
    }
    .portrait img {
      position: relative;
      width: auto;
      max-width: 90%;
      height: 92%;
      max-height: 400px;
      object-fit: contain;
      object-position: bottom;
      -webkit-mask-image: linear-gradient(to top, transparent 0, #000 22%);
      mask-image: linear-gradient(to top, transparent 0, #000 22%);
      filter: drop-shadow(0 20px 30px rgb(0 0 0 / 0.35));
      animation: lift 700ms var(--ease-out) both;
    }
    @keyframes lift { from { opacity: 0; transform: translateY(30px); } }
    .initials {
      position: relative;
      align-self: center;
      display: grid;
      place-items: center;
      width: 140px;
      height: 140px;
      border: 2px solid var(--gold);
      border-radius: 50%;
      color: var(--gold);
      font-family: var(--font-serif);
      font-size: 52px;
    }
    .info {
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 36px 32px 36px 8px;
      animation: fade 600ms var(--ease-out) both;
    }
    @keyframes fade { from { opacity: 0; transform: translateX(16px); } }
    .track { font-size: 14px; letter-spacing: 0.06em; color: var(--gold); }
    .info h3 { margin-top: 10px; font-size: clamp(26px, 2.4vw, 34px); color: var(--white); }
    .info h3 small {
      display: inline-block;
      margin-left: 10px;
      padding: 2px 10px;
      border: 1px solid rgb(201 162 76 / 0.6);
      border-radius: 999px;
      font-size: 13px;
      font-weight: 400;
      color: var(--gold);
      vertical-align: middle;
    }
    .big { display: grid; margin-top: 18px; padding-top: 18px; border-top: 1px solid rgb(255 255 255 / 0.14); }
    .big strong { font-family: var(--font-serif); font-size: clamp(48px, 5vw, 72px); line-height: 1; color: var(--gold); }
    .big span { margin-top: 6px; font-size: 16px; color: var(--on-navy-soft); }
    .info dl { display: grid; gap: 10px; margin-top: 20px; }
    .info dl div { display: flex; justify-content: space-between; gap: 16px; padding-bottom: 8px; border-bottom: 1px dashed rgb(255 255 255 / 0.15); }
    .info dt { font-size: 15px; color: var(--on-navy-soft); }
    .info dd { margin: 0; font-size: 16px; font-weight: 600; text-align: right; color: var(--white); }

    .roster {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .roster.single { grid-template-columns: 1fr; }
    .roster li { animation: fade 500ms var(--ease-out) both; animation-delay: var(--d); }
    .roster button {
      display: flex;
      align-items: center;
      gap: 14px;
      width: 100%;
      padding: 10px 14px 10px 10px;
      border: 1px solid var(--line);
      border-radius: 14px;
      background: var(--white);
      color: inherit;
      font: inherit;
      text-align: left;
      cursor: pointer;
      transition: border-color 200ms var(--ease-out), background 200ms var(--ease-out), box-shadow 200ms var(--ease-out);
    }
    .roster button:hover { border-color: var(--gold); }
    .roster button.on { border-color: var(--navy); background: var(--navy); box-shadow: 0 12px 24px rgb(11 24 56 / 0.18); }
    .thumb {
      flex: none;
      display: grid;
      place-items: end center;
      width: 60px;
      height: 60px;
      overflow: hidden;
      border: 2px solid var(--gold);
      border-radius: 50%;
      background: linear-gradient(160deg, #e9d6a6, var(--gold));
    }
    .thumb img { width: 100%; height: 100%; object-fit: cover; object-position: top; }
    .thumb span { align-self: center; font-family: var(--font-serif); font-size: 20px; color: var(--navy-deep); }
    .who { display: grid; min-width: 0; }
    .who strong { font-size: 17px; color: var(--navy-deep); line-height: 1.25; }
    .who span { font-size: 14px; color: var(--ink-soft); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .on .who strong { color: var(--white); }
    .on .who span { color: var(--gold); }

    @media (max-width: 1080px) {
      .stage { grid-template-columns: 1fr; }
      .highlights { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 640px) {
      .head { grid-template-columns: 1fr; }
      .spotlight { grid-template-columns: 1fr; }
      .portrait { height: 300px; }
      .info { padding: 24px; }
      .roster { grid-template-columns: 1fr; }
    }
    @media (prefers-reduced-motion: reduce) { .rings { animation: none; } }
  `,
})
export class AchieversSection {
  protected readonly tracks = TRACKS;
  protected readonly highlights = HIGHLIGHTS;
  protected readonly trackId = signal(TRACKS[0].id);
  protected readonly index = signal(0);
  protected readonly track = computed(() => TRACKS.find((t) => t.id === this.trackId())!);
  protected readonly person = computed(() => this.track().people[this.index()]);

  protected jump(trackId: string, i: number): void {
    this.trackId.set(trackId);
    this.index.set(i);
  }

  protected initials(name: string): string {
    return name.split(' ').filter(Boolean).map((w) => w[0]).slice(0, 2).join('');
  }
}
