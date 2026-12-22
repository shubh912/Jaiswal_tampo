import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, PhoneCall } from 'lucide-react';
import { useSiteData } from '../hooks/useSiteData';
import { useSeo } from '../hooks/useSeo';
import { Callout, SectionIntro, StepList } from '../components/Content';
import CtaBand from '../components/CtaBand';
import FaqSection from '../components/FaqSection';
import MapEmbed from '../components/MapEmbed';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import ErrorBox from '../components/States';
import { formatPhoneDisplay, telHref } from '../lib/format';

const AVAILABILITY_STEPS = [
  {
    title: 'Share your pickup and destination',
    text: 'Call or WhatsApp +91 63062 81618 with the pickup location, destination and your preferred date.',
  },
  {
    title: 'Tell JTS what you need to move',
    text: 'A short list of goods, approximate quantity or size and any loading help you need.',
  },
  {
    title: 'Get availability and charges confirmed',
    text: 'JTS confirms whether the trip can be covered, which vehicle suits your load and what the charges will be.',
  },
];

export default function ServiceAreas() {
  const site = useSiteData();
  const { profile, areas, loading, error, refresh } = site;
  useSeo('areas', profile, areas);
  const phoneText = formatPhoneDisplay(profile.phone);

  return (
    <>
      <PageHero
        eyebrow="Service Areas"
        title="Tempo Service Areas Around Ayodhya"
        crumbs={[{ name: 'Service Areas', path: '/service-areas' }]}
        image={{
          base: 'ayodhya-temple-facade-uttar-pradesh',
          widths: [480, 768, 867],
          width: 867,
          height: 650,
          alt: 'Ornate temple facade in Ayodhya, Uttar Pradesh',
        }}
        intro={
          <>
            Jaiswal Tempo Service is based in Ayodhya (Faizabad), Uttar Pradesh. This page explains where we are based
            and how service availability is confirmed for your pickup and destination locations.
          </>
        }
      />

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <Reveal>
            <SectionIntro
              eyebrow="Base location"
              title="Where is Jaiswal Tempo Service based?"
              intro="Our base is in Ayodhya, Uttar Pradesh. If you are planning a move or a delivery, call or WhatsApp first to confirm directions and availability."
            />
            <div className="card mt-6 p-5">
              <p className="flex items-start gap-3 text-[15px] leading-relaxed text-muted">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                <span>
                  <strong className="block font-semibold text-navy-950">{profile.name}</strong>
                  {profile.address_line}, {profile.address_locality}, {profile.address_region}{' '}
                  {profile.address_postal_code}
                </span>
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={telHref(profile.phone)} className="btn btn-red btn-sm">
                  <PhoneCall className="h-4 w-4" aria-hidden="true" /> {phoneText}
                </a>
                <a
                  href={profile.maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  Open Google Maps listing
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <MapEmbed />
          </Reveal>
        </div>
      </section>

      <section className="section bg-surface" aria-labelledby="areas-list-title">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow text-brand-red">Coverage</p>
            <h2 id="areas-list-title" className="h2 mt-2">
              Which areas does Jaiswal Tempo Service serve?
            </h2>
            <p className="lead mt-3">
              We only list places we have confirmed. Ayodhya (Faizabad) is our base; for any other locality, town or
              route, share your pickup and destination and JTS will confirm whether the trip can be covered.
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-3xl">
            {loading ? (
              <div className="grid gap-3 sm:grid-cols-2" aria-hidden="true">
                {[0, 1].map((i) => (
                  <div key={i} className="h-24 animate-pulse rounded-2xl border border-line bg-white" />
                ))}
                <span className="sr-only">Loading service areas…</span>
              </div>
            ) : error ? (
              <ErrorBox message={error} onRetry={refresh} />
            ) : areas.length ? (
              <ul className="grid gap-3 sm:grid-cols-2">
                {areas.map((a) => (
                  <li key={a.id} className="card flex items-start gap-3 p-5">
                    <span
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        a.kind === 'base' ? 'bg-navy-900 text-brand-yellow' : 'bg-brand-red-light text-brand-red'
                      }`}
                    >
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold leading-tight text-navy-950">
                        {a.name}
                        {a.kind === 'base' ? (
                          <span className="ml-2 rounded-full bg-navy-50 px-2 py-0.5 align-middle text-[11px] font-bold uppercase tracking-wider text-navy-800">
                            Base
                          </span>
                        ) : null}
                      </h3>
                      {a.note ? <p className="mt-1 text-sm leading-relaxed text-muted">{a.note}</p> : null}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-2xl border border-dashed border-navy-900/20 bg-white p-6 text-center text-muted">
                Our base is Ayodhya (Faizabad), Uttar Pradesh. Call or WhatsApp {phoneText} to check availability for
                your location.
              </p>
            )}
          </div>

          <div className="mx-auto mt-6 max-w-3xl">
            <Callout tone="info" title="Do you handle outstation or nearby-district transport?">
              Outstation requirements are considered on request. Share your pickup location, destination and goods
              details, and JTS will confirm whether the trip can be covered and what the charges will be.
            </Callout>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-12">
          <Reveal>
            <SectionIntro
              eyebrow="Check availability"
              title="How do I check availability in my area?"
              intro="Availability depends on your pickup location, destination, load and date. Here is the quickest way to check."
            />
            <div className="mt-6">
              <StepList steps={AVAILABILITY_STEPS} />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contact#enquiry" className="btn btn-red">
                Send an enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/tempo-pickup-service" className="btn btn-outline">
                Tempo &amp; pickup services
              </Link>
            </div>
          </Reveal>
          <aside className="card h-fit p-6">
            <h2 className="font-display text-2xl font-bold text-navy-950">Popular service pages</h2>
            <ul className="mt-4 space-y-2 text-[15px]">
              {[
                { to: '/goods-transportation', label: 'Goods Transportation in Ayodhya' },
                { to: '/house-shifting', label: 'House Shifting in Ayodhya' },
                { to: '/commercial-transportation', label: 'Commercial Goods Transportation' },
                { to: '/tempo-pickup-service', label: 'Tempo & Pickup Services' },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="flex items-center justify-between gap-3 rounded-xl border border-line px-3.5 py-3 font-semibold text-navy-950 transition-colors hover:border-navy-900/25 hover:bg-navy-50"
                  >
                    {l.label}
                    <ArrowRight className="h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <FaqSection
        id="area-faqs"
        categories={['general']}
        eyebrow="Service area FAQs"
        title="Service areas and timings: questions answered"
        intro="Common questions about where JTS operates and when you can reach the business."
      />

      <CtaBand
        eyebrow="Check your location"
        title="Not sure if JTS covers your area?"
        text="Send your pickup and destination locations on WhatsApp or call +91 63062 81618. Jaiswal Tempo Service will confirm availability and charges with you directly."
      />
    </>
  );
}
