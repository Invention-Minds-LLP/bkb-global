import { Component } from '@angular/core';
import { ContactForm } from '../../../../../../src/app/shared/contact-form';
import { CtaBand } from '../../../../../../src/app/shared/cta-band';
import { Icon } from '../../../../../../src/app/shared/icon';
import { PageHero } from '../../../../../../src/app/shared/page-hero';
import { Particles } from '../../../../../../src/app/shared/particles';
import { RevealDirective } from '../../../../../../src/app/shared/reveal.directive';
import { DISTANCES, PU_CONTACT } from '../../pu-data';

@Component({
  selector: 'app-pu-contact-page',
  imports: [PageHero, CtaBand, ContactForm, RevealDirective, Particles, Icon],
  template: `
    <app-page-hero title="Contact & directions" kicker="Reach us" image="images/pu/campus-building.jpg" focus="50% 45%"
      lede="Call, write or visit. The college is on Ballari Road, Krishna Nagar, in Sandur."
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
              <address>@for (line of c.address; track line) { {{ line }}<br /> }</address>
              <a class="more" [href]="c.maps" target="_blank" rel="noopener">Get directions</a>
            </li>
            <li class="pg-card" appReveal="180" revealFrom="left">
              <span class="pg-icon"><app-icon name="phone" /></span>
              <h3>Call</h3>
              <p>@for (p of c.phones; track p.label) { <a [href]="p.href">{{ p.label }}</a><br /> }</p>
            </li>
            <li class="pg-card" appReveal="260" revealFrom="left">
              <span class="pg-icon"><app-icon name="mail" /></span>
              <h3>Email</h3>
              <p><a [href]="c.email.href">{{ c.email.label }}</a></p>
              <p class="hours">College hours: {{ c.hours }}</p>
            </li>
            <li class="pg-card" appReveal="340" revealFrom="left">
              <span class="pg-icon"><app-icon name="bank" /></span>
              <h3>{{ c.cityOffice.name }}</h3>
              <address>@for (line of c.cityOffice.address; track line) { {{ line }}<br /> }</address>
              <p><a [href]="c.cityOffice.phone.href">{{ c.cityOffice.phone.label }}</a></p>
            </li>
          </ul>

          <p class="social" appReveal>Follow the college on
            <a [href]="c.facebook" target="_blank" rel="noopener">Facebook</a> and
            <a [href]="c.instagram" target="_blank" rel="noopener">Instagram</a>.</p>
        </div>

        <aside class="pg-form-card gold-cap" appReveal="200" revealFrom="right" aria-labelledby="form-title">
          <h2 id="form-title">Send a message</h2>
          <p>For admissions, fees, hostel or anything else. The office will reply by phone or email.</p>
          <app-contact-form />
        </aside>
      </div>
    </section>

    <section class="pg-section navy has-particles travel" aria-labelledby="travel-title">
      <img class="bg" src="images/pu/campus-sunset.jpg" width="1600" height="1271" alt="" loading="lazy" />
      <div class="shade" aria-hidden="true"></div>
      <app-particles [density]="1" [opacity]="0.55" />
      <div class="wrap">
        <p class="eyebrow" appReveal>Getting here</p>
        <h2 class="section-title light" id="travel-title" appReveal="80">How to reach Sandur</h2>
        <p class="section-lede light" appReveal="140">Sandur lies south-east of Hosapete, close to Hampi, among green hills
          known as the “Ooty of Karnataka”.</p>
        <dl class="pg-facts distances">
          @for (d of distances; track d.place; let i = $index) {
            <div appReveal="{{ 150 + i * 110 }}" revealFrom="up"><dt>{{ d.place }}</dt><dd>{{ d.km }} km</dd></div>
          }
        </dl>
        <a class="btn btn-gold" [href]="c.maps" target="_blank" rel="noopener" appReveal="300">Open in Google Maps</a>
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
    .cards .more { color: var(--navy); font-weight: 700; }
    .hours { margin-top: 8px; font-size: 15px; color: var(--ink-soft); }
    .social { margin-top: var(--space-4); color: var(--ink-soft); }
    .social a { color: var(--navy); font-weight: 700; }
    .travel { background: var(--navy-deep); }
    .travel .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -2; }
    .travel .shade { position: absolute; inset: 0; z-index: -1; background: linear-gradient(90deg, rgb(11 24 56 / 0.92) 0%, rgb(11 24 56 / 0.7) 55%, rgb(11 24 56 / 0.35) 100%); }
    .distances { margin: var(--space-5) 0; }
  `,
})
export class PuContactPage {
  protected readonly c = PU_CONTACT;
  protected readonly distances = DISTANCES;
}
