import { Link, useSearchParams } from 'react-router-dom';
import { Clock, ExternalLink, MapPin, MessageCircle, PhoneCall } from 'lucide-react';
import { useSiteData } from '../hooks/useSiteData';
import { useSeo } from '../hooks/useSeo';
import { Callout, CheckList, SectionIntro, StepList } from '../components/Content';
import EnquiryForm from '../components/EnquiryForm';
import FaqSection from '../components/FaqSection';
import MapEmbed from '../components/MapEmbed';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { DAYS } from '../config/business.js';
import { formatPhoneDisplay, formatTime, hoursSummary, telHref, waHref } from '../lib/format';
import { WA_MESSAGES } from '../lib/whatsapp';

const AFTER_STEPS = [
  {
    title: 'Your enquiry is saved',
    text: 'The details you submit are stored so Jaiswal Tempo Service can review your requirement and contact you.',
  },
  {
    title: 'You send the prepared WhatsApp message',
    text: 'A formatted WhatsApp message with your details is created for you. Open WhatsApp and send it to JTS, or call directly.',
  },
  {
    title: 'JTS confirms your booking',
    text: 'JTS checks vehicle availability and replies with the vehicle, date and charges. Your booking is confirmed only after JTS confirms it with you.',
  },
];

export default function Contact() {
  const site = useSiteData();
  const { profile } = site;
  const [searchParams] = useSearchParams();
  useSeo('contact', profile, site.areas);

  const phoneText = formatPhoneDisplay(profile.phone);
  const summary = hoursSummary(profile.hours);
  const serviceParam = searchParams.get('service') || undefined;
  const address = `${profile.address_line}, ${profile.address_locality}, ${profile.address_region} ${profile.address_postal_code}`;

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Contact Jaiswal Tempo Service"
        crumbs={[{ name: 'Contact Us', path: '/contact' }]}
        intro={
          <>
            Call or WhatsApp <strong className="font-semibold text-white">{phoneText}</strong>, or send the enquiry
            form below with your pickup location, destination, goods details and preferred date. JTS will confirm
            vehicle availability and charges with you directly.
          </>
        }
      />

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div className="space-y-5">
            <Reveal>
              <div className="card p-6">
                <h2 className="font-display text-2xl font-bold text-navy-950">Ways to reach JTS</h2>
                <ul className="mt-5 space-y-4 text-[15px]">
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-red text-white">
                      <PhoneCall className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-[0.14em] text-muted">Call us</span>
                      <a href={telHref(profile.phone)} className="mt-0.5 block font-display text-2xl font-bold text-navy-950 hover:text-brand-red">
                        {phoneText}
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-wa text-white">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-[0.14em] text-muted">WhatsApp</span>
                      <a
                        href={waHref(profile.whatsapp, WA_MESSAGES.general)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block font-display text-2xl font-bold text-navy-950 hover:text-wa"
                      >
                        Chat with JTS
                      </a>
                      <span className="text-sm text-muted">Share your pickup, destination and goods details.</span>
                    </span>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-brand-yellow">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-[0.14em] text-muted">Address</span>
                      <address className="mt-0.5 not-italic leading-relaxed text-navy-950">{address}</address>
                      <a
                        href={profile.maps_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-arrow mt-1 text-sm"
                      >
                        Open in Google Maps <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-900">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-xs font-bold uppercase tracking-[0.14em] text-muted">Business hours</span>
                      {profile.hours.length ? (
                        <>
                          <dl className="mt-1.5 space-y-1 text-sm text-navy-950">
                            {DAYS.map((day) => {
                              const h = profile.hours.find((x) => x.day === day);
                              return (
                                <div key={day} className="flex justify-between gap-4">
                                  <dt className="text-muted">{day}</dt>
                                  <dd className="font-medium">{h ? `${formatTime(h.open)} – ${formatTime(h.close)}` : 'Closed'}</dd>
                                </div>
                              );
                            })}
                          </dl>
                          {profile.hours_note ? <p className="mt-2 text-sm text-muted">{profile.hours_note}</p> : null}
                        </>
                      ) : (
                        <span className="mt-0.5 block leading-relaxed text-navy-950">
                          Not published yet. Call or WhatsApp {phoneText} to confirm current timings.
                        </span>
                      )}
                    </span>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="rounded-2xl border border-line bg-surface p-6">
                <h2 className="font-display text-2xl font-bold text-navy-950">What should I include in my enquiry?</h2>
                <CheckList
                  className="mt-4 text-[15px] text-muted"
                  items={[
                    'Pickup address and destination address',
                    'A short list of goods with approximate quantity or size',
                    'Preferred date and time',
                    'Floor or lift details at both ends',
                    'Any loading or unloading help you need',
                  ]}
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={60}>
            <div id="enquiry" className="scroll-mt-28">
              <EnquiryForm defaultServiceKey={serviceParam} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-surface" aria-labelledby="after-title">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <SectionIntro
              id="after-title"
              eyebrow="After you send"
              title="What happens after I send an enquiry?"
              intro="Here is exactly what happens once you press send — so there is no confusion about whether your booking is confirmed."
            />
            <div className="mt-6">
              <StepList steps={AFTER_STEPS} />
            </div>
            <div className="mt-6">
              <Callout tone="warn" title="Your booking is not confirmed until JTS confirms it">
                Submitting the form or sending a WhatsApp message only shares your requirement. Jaiswal Tempo Service
                confirms the vehicle, date and charges with you by call or WhatsApp before your booking is confirmed.
              </Callout>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <MapEmbed />
          </Reveal>
        </div>
      </section>

      <FaqSection
        id="contact-faqs"
        categories={['booking']}
        eyebrow="Booking FAQs"
        title="Booking and enquiry questions"
        intro="Short answers about booking a tempo, getting charges and confirming your trip."
      />

      <section className="border-t border-line bg-white py-10">
        <div className="container-x flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-muted">
            Prefer to talk it through? Call JTS on{' '}
            <a href={telHref(profile.phone)} className="font-semibold text-brand-red underline">
              {phoneText}
            </a>
            .
          </p>
          <Link to="/service-areas" className="btn btn-outline">
            <MapPin className="h-4 w-4" aria-hidden="true" /> Check service areas
          </Link>
        </div>
      </section>
    </>
  );
}
