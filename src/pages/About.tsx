import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, MapPin, PhoneCall } from 'lucide-react';
import { SERVICES } from '../config/business.js';
import { useSiteData } from '../hooks/useSiteData';
import { useSeo } from '../hooks/useSeo';
import { CheckList, SectionIntro } from '../components/Content';
import CtaBand from '../components/CtaBand';
import PageHero from '../components/PageHero';
import Picture from '../components/Picture';
import Reveal from '../components/Reveal';
import ServiceIcon from '../components/ServiceIcon';
import { formatPhoneDisplay, hoursSummary, telHref } from '../lib/format';

export default function About() {
  const site = useSiteData();
  const { profile } = site;
  useSeo('about', profile, site.areas);
  const summary = hoursSummary(profile.hours);
  const phoneText = formatPhoneDisplay(profile.phone);

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="About Jaiswal Tempo Service"
        crumbs={[{ name: 'About Us', path: '/about' }]}
        intro={
          <>
            Jaiswal Tempo Service (JTS) is a tempo and pickup service based in Ayodhya, Uttar Pradesh. We help
            families, shopkeepers, traders and businesses move goods — from a single appliance to a complete house
            shift — with clear communication before every trip.
          </>
        }
      />

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
          <Reveal>
            <SectionIntro
              eyebrow="Who we are"
              title="What is Jaiswal Tempo Service?"
              intro="Jaiswal Tempo Service, known locally as JTS, is a tempo and pickup service based in Ayodhya (Faizabad), Uttar Pradesh."
            />
            <div className="mt-4 space-y-4 leading-relaxed text-muted">
              <p>
                Our work covers goods transportation, house shifting, commercial goods transportation and all types of
                pickup and tempo requirements. Whether you are moving your home, sending stock to your shop or need a
                pickup for a single item, you can call or WhatsApp JTS directly and explain what you need.
              </p>
              <p>
                Our banner puts our approach in four words: <strong className="text-navy-950">“{profile.tagline}”</strong>.
                That line guides how we take bookings, handle goods and keep customers informed — from the first call
                to the final delivery.
              </p>
              <p>
                We are a local service, so you speak directly with the people who arrange your vehicle. No call
                centre, no middlemen — just a clear discussion about your load, the vehicle and the charges before
                you confirm.
              </p>
            </div>
            <CheckList
              className="mt-6 text-muted"
              items={[
                'Based in Ayodhya (Faizabad), Uttar Pradesh',
                'Goods transportation, house shifting and commercial goods movement',
                'All types of pickup and tempo requirements',
                'Direct contact on call or WhatsApp',
              ]}
            />
          </Reveal>

          <Reveal delay={100}>
            <figure className="overflow-hidden rounded-3xl border border-line bg-surface shadow-sm">
              <Picture
                base="jaiswal-tempo-service-banner-ayodhya"
                widths={[640, 960, 1600]}
                width={1600}
                height={914}
                alt="Jaiswal Tempo Service (JTS) banner — Safe Journey Our Priority, Ayodhya, call 6306281618"
                sizes="(min-width: 1024px) 560px, 100vw"
                imgClassName="h-auto w-full"
              />
              <figcaption className="border-t border-line bg-white px-5 py-3 text-sm text-muted">
                Our business banner — Jaiswal Tempo Service, Ayodhya. “{profile.tagline}”
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="section bg-surface" aria-labelledby="about-services-title">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow text-brand-red">What we do</p>
              <h2 id="about-services-title" className="h2 mt-2">
                What does Jaiswal Tempo Service do?
              </h2>
              <p className="lead mt-3">
                Four services, one point of contact. Choose the one that matches your requirement to see how it
                works.
              </p>
            </div>
          </Reveal>
          <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <li key={s.key}>
                <Reveal delay={i * 70} className="h-full">
                  <Link to={s.path} className="card group flex h-full flex-col p-5 transition-shadow hover:shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-brand-yellow">
                      <ServiceIcon name={s.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-navy-950">{s.name}</h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{s.summary}</p>
                    <span className="link-arrow mt-4">
                      Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="about-work-title">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal>
            <p className="eyebrow text-brand-red">How we work</p>
            <h2 id="about-work-title" className="h2 mt-2">
              How does Jaiswal Tempo Service work?
            </h2>
            <p className="lead mt-3">
              Our process is built on three simple habits: talk directly, plan for the actual load, and confirm
              everything before the vehicle is sent.
            </p>
            <div className="mt-6 rounded-2xl border border-brand-yellow bg-brand-yellow-light p-5">
              <p className="font-display text-2xl font-bold leading-tight text-navy-950">
                “{profile.tagline}”
              </p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-navy-950/80">
                Our tagline is a reminder of what matters on every trip: careful handling, sensible driving and clear
                communication with the customer.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: 'Direct communication',
                  text: 'You speak with JTS directly on call or WhatsApp — the same people who arrange your vehicle.',
                },
                {
                  title: 'Right vehicle for the load',
                  text: 'Vehicle type is decided after understanding the quantity, size, route and access at both ends.',
                },
                {
                  title: 'Clear confirmation',
                  text: 'Availability, vehicle and charges are confirmed with you before your booking is treated as confirmed.',
                },
                {
                  title: 'Careful handling',
                  text: 'Goods are loaded with care, and fragile or heavy items are discussed in advance so they are handled properly.',
                },
              ].map((item) => (
                <div key={item.title} className="card h-full p-5">
                  <h3 className="font-display text-xl font-bold leading-tight text-navy-950">{item.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-surface" aria-labelledby="business-info-title">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <div className="text-center">
                <p className="eyebrow text-brand-red">Business information</p>
                <h2 id="business-info-title" className="h2 mt-2">
                  Jaiswal Tempo Service — business details
                </h2>
                <p className="lead mt-3">
                  The details below match our Google Maps listing and the phone number printed on our banner.
                </p>
              </div>
              <dl className="card mt-8 divide-y divide-line overflow-hidden text-[15px]">
                {[
                  { label: 'Business name', value: 'Jaiswal Tempo Service (JTS)' },
                  {
                    label: 'Services',
                    value: 'Goods transportation, house shifting, commercial goods transportation, all types of pickup and tempo services',
                  },
                  { label: 'Tagline', value: `“${profile.tagline}”` },
                  {
                    label: 'Phone',
                    value: (
                      <a href={telHref(profile.phone)} className="font-semibold text-brand-red hover:underline">
                        {phoneText}
                      </a>
                    ),
                  },
                  {
                    label: 'Address',
                    value: `${profile.address_line}, ${profile.address_locality}, ${profile.address_region} ${profile.address_postal_code}`,
                  },
                  {
                    label: 'Business hours',
                    value: summary
                      ? `${summary}${profile.hours_note ? ` — ${profile.hours_note}` : ''}`
                      : 'Not published yet — call or WhatsApp to confirm current timings.',
                  },
                  {
                    label: 'Google Maps',
                    value: (
                      <a
                        href={profile.maps_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-brand-red hover:underline"
                      >
                        View our listing <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ),
                  },
                ].map((row) => (
                  <div key={row.label} className="grid gap-1 px-5 py-4 sm:grid-cols-[180px_1fr] sm:gap-4 sm:px-6">
                    <dt className="font-semibold text-navy-950">{row.label}</dt>
                    <dd className="text-muted">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a href={telHref(profile.phone)} className="btn btn-red">
                  <PhoneCall className="h-4 w-4" aria-hidden="true" /> Call {phoneText}
                </a>
                <Link to="/contact" className="btn btn-outline">
                  <MapPin className="h-4 w-4" aria-hidden="true" /> Contact &amp; location
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Book with JTS"
        title="Have a load to move in Ayodhya?"
        text="Call or WhatsApp Jaiswal Tempo Service with your pickup location, destination and goods details. JTS will confirm the vehicle, availability and charges with you directly."
      />
    </>
  );
}
