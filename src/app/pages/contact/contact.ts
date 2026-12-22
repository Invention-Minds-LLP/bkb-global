import { Component } from '@angular/core';
import { ContactForm } from '../../shared/contact-form';
import { CtaBand } from '../../shared/cta-band';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { Particles } from '../../shared/particles';
import { RevealDirective } from '../../shared/reveal.directive';
import { CONTACT, TIMINGS } from '../../shared/school-data';

/* Distances from the school's Sandur & Campus page. */
const DISTANCES = [
  { place: 'Jindal Airport', km: '17 km' },
  { place: 'Toranagallu railway station', km: '23 km' },
  { place: 'Hosapete railway station', km: '28 km' },
  { place: 'NH 13, Bengaluru – Bijapur highway', km: '25 km' },
];

@Component({
  selector: 'app-contact-page',
  imports: [PageHero, CtaBand, ContactForm, RevealDirective, Particles, Icon],
  template: `
    <app-page-hero title="Contact & directions" kicker="Reach us" image="entrance-arch.jpg" focus="50% 55%"
      lede="Call, write or visit. The school is on Ballari Road, Krishna Nagar, in Sandur."
      [crumbs]="[{ label: 'Contact' }]" />

    <section class="pg-section" aria-labelledby="reach-title">
      <div class="wrap pg-split top">
        <div>
          <p class="eyebrow" appReveal>Get in touch</p>
          <h2 class="section-title" id="reach-title" appReveal="80">We would be glad to hear from you</h2>

          <ul class="cards">
            <li class="pg-card" appReveal="100" revealFrom="left">
              <span class="pg-icon"><app-icon name="pin" /></span>
              <h3>Visit</h3>
              <address>
                @for (line of contact.address; track line) { {{ line }}<br /> }
              </address>
              <a class="more" [href]="contact.maps" target="_blank" rel="noopener">Get directions
                <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
            </li>
            <li class="pg-card" appReveal="180" revealFrom="left">
              <span class="pg-icon"><app-icon name="phone" /></span>
              <h3>Call</h3>
              <p><a [href]="contact.phone1.href">{{ contact.phone1.label }}</a><br />
                <a [href]="contact.phone2.href">{{ contact.phone2.label }}</a></p>
              <a class="more" [href]="contact.whatsapp" target="_blank" rel="noopener">Message on WhatsApp
                <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
            </li>
            <li class="pg-card" appReveal="260" revealFrom="left">
              <span class="pg-icon"><app-icon name="mail" /></span>
              <h3>Email</h3>
              <p><a [href]="contact.email.href">{{ contact.email.label }}</a></p>
            </li>
          </ul>

          <h3 class="timings-title" appReveal>School timings</h3>
          <dl class="timings">
            @for (t of timings; track t.who; let i = $index) {
              <div appReveal="{{ i * 90 }}" revealFrom="left">
                <dt>{{ t.who }}</dt>
                <dd>{{ t.when }}@if (t.note) { <span>{{ t.note }}</span> }</dd>
              </div>
            }
          </dl>
        </div>

        <aside class="pg-form-card gold-cap" appReveal="200" revealFrom="right" aria-labelledby="form-title">
          <h2 id="form-title">Send a message</h2>
          <p>For admissions, fees, boarding or anything else. The office will reply by phone or email.</p>
          <app-contact-form />
        </aside>
      </div>
    </section>

    <section class="pg-section navy has-particles travel" aria-labelledby="travel-title">
      <img class="bg" src="images/bkg/campus-aerial-wide.jpg" width="1600" height="1066" alt="" loading="lazy" />
      <div class="shade" aria-hidden="true"></div>
      <app-particles [density]="1" [opacity]="0.55" />
      <div class="wrap">
        <p class="eyebrow" appReveal>Getting here</p>
        <h2 class="section-title light" id="travel-title" appReveal="80">How to reach Sandur</h2>
        <p class="section-lede light" appReveal="140">Sandur lies south-east of Hosapete, close to Hampi, among green hills
          known as the “Ooty of Karnataka”.</p>
        <dl class="pg-facts distances">
          @for (d of distances; track d.place; let i = $index) {
            <div appReveal="{{ 150 + i * 110 }}" revealFrom="up"><dt>{{ d.place }}</dt><dd>{{ d.km }}</dd></div>
          }
        </dl>
        <a class="btn btn-gold" [href]="contact.maps" target="_blank" rel="noopener" appReveal="300">Open in Google Maps</a>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    :host { display: block; }
    .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 16px; margin: var(--space-4) 0 0; padding: 0; list-style: none; }
    .cards .pg-card { padding: 24px; }
    .cards address { font-style: normal; color: var(--ink-soft); }
    .cards p a { color: var(--navy-deep); font-weight: 700; text-decoration: none; }
    .cards p a:hover { text-decoration: underline; }
    .timings-title { margin-top: var(--space-5); font-size: 26px; }
    .timings { margin: 12px 0 0; }
    .timings div { padding: 16px 0; border-top: 1px solid var(--line); }
    .timings dt { font-family: var(--font-serif); font-size: 19px; font-weight: 600; color: var(--navy-deep); }
    .timings dd { margin: 4px 0 0; color: var(--ink-soft); }
    .timings dd span { display: block; font-size: 14px; font-weight: 600; color: var(--gold-text); }
    .travel { background: var(--navy-deep); }
    .travel .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -2; }
    .travel .shade { position: absolute; inset: 0; z-index: -1; background: linear-gradient(90deg, rgb(11 24 56 / 0.92) 0%, rgb(11 24 56 / 0.7) 55%, rgb(11 24 56 / 0.35) 100%); }
    .distances { margin: var(--space-5) 0 var(--space-5); }
  `,
})
export class ContactPage {
  protected readonly contact = CONTACT;
  protected readonly timings = TIMINGS;
  protected readonly distances = DISTANCES;
}
