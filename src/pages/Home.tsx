import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  PhoneCall,
  Truck,
  Users,
} from 'lucide-react';
import { SERVICES } from '../config/business.js';
import { useSiteData } from '../hooks/useSiteData';
import { useSeo } from '../hooks/useSeo';
import { formatPhoneDisplay, telHref, waHref } from '../lib/format';
import { WA_MESSAGES } from '../lib/whatsapp';
import CtaBand from '../components/CtaBand';
import FaqSection from '../components/FaqSection';
import Picture from '../components/Picture';
import Reveal from '../components/Reveal';
import ServiceAreaSection from '../components/ServiceAreaSection';
import ServiceIcon from '../components/ServiceIcon';
import TestimonialsSection from '../components/TestimonialsSection';
import VehicleGallery from '../components/VehicleGallery';

const REASONS = [
  {
    icon: MapPin,
    title: 'Based in Ayodhya',
    text: 'You speak directly with a local tempo service that knows Ayodhya and its routes — no call centre in between.',
  },
  {
    icon: Truck,
    title: 'One call for every load',
    text: 'Goods transportation, house shifting, commercial consignments and all types of pickup requirements are handled by JTS.',
  },
  {
    icon: ClipboardCheck,
    title: 'Vehicle matched to your load',
    text: 'Share the quantity, size and route. JTS suggests a suitable vehicle — cargo three-wheeler, pickup, mini truck or larger truck.',
  },
  {
    icon: CheckCircle2,
    title: 'Clear details before you confirm',
    text: 'Vehicle type, availability and charges are discussed on call or WhatsApp before you commit to anything.',
  },
  {
    icon: MessageCircle,
    title: 'Easy to reach on call or WhatsApp',
    text: 'Call or message +91 63062 81618, or use the enquiry form on this website to prepare a WhatsApp message with your details.',
  },
  {
    icon: Users,
    title: 'For families and businesses',
    text: 'From a single fridge or sofa to a full house shift or shop stock, the trip is planned around what you need to move.',
  },
];

const STEPS = [
  {
    title: 'Share your requirement',
    text: 'Call or WhatsApp +91 63062 81618, or send the enquiry form with your pickup location, destination, goods details and preferred date.',
  },
  {
    title: 'Get the vehicle and charge details',
    text: 'JTS checks availability and tells you which vehicle suits your load and what the charges will be.',
  },
  {
    title: 'Confirm your booking',
    text: 'Your booking is confirmed only when JTS confirms the vehicle, date and charges with you. The website form or a WhatsApp message alone does not confirm a booking.',
  },
  {
    title: 'Move your goods',
    text: 'On the agreed date, the vehicle reaches your pickup point and your goods are transported to the destination.',
  },
];

export default function Home() {
  const site = useSiteData();
  const { profile } = site;
  useSeo('home', profile, site.areas);
  const phoneText = formatPhoneDisplay(profile.phone);

  return (
    <>
      {/* ============================== HERO ============================== */}
      <section className="hero-dark relative overflow-hidden bg-navy-950 text-white">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 opacity-80" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-0 h-[34rem] w-[34rem] rounded-full bg-navy-700/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-brand-red/20 blur-3xl"
        />
        <div className="container-x relative grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-12 lg:py-20">
          <div>
            <p className="eyebrow text-brand-yellow">
              <MapPin className="h-4 w-4" aria-hidden="true" /> Ayodhya, Uttar Pradesh · Tempo &amp; Pickup Service
            </p>
            <h1 className="mt-4 font-display text-[2.35rem] font-extrabold leading-[1.03] sm:text-5xl lg:text-[3.9rem] xl:text-[4.35rem]">
              Reliable Tempo &amp; Goods Transportation Service in{' '}
              <span className="text-brand-yellow">Ayodhya</span>
            </h1>
            <p className="mt-4 font-display text-2xl font-semibold tracking-wide text-white sm:text-[1.7rem]">
              “{profile.tagline}”
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Jaiswal Tempo Service (JTS) is a local tempo and pickup service based in Ayodhya. Call or WhatsApp{' '}
              <a
                href={telHref(profile.phone)}
                className="font-semibold text-white underline decoration-brand-yellow decoration-2 underline-offset-4 hover:text-brand-yellow"
              >
                {phoneText}
              </a>{' '}
              for goods transportation, house shifting, commercial goods movement and all types of pickup requirements.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href={telHref(profile.phone)} className="btn btn-red btn-lg">
                <PhoneCall className="h-5 w-5" aria-hidden="true" /> Call Now
              </a>
              <a
                href={waHref(profile.whatsapp, WA_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa btn-lg"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp
              </a>
              <Link to="/contact#enquiry" className="btn btn-outline-light btn-lg">
                Send an enquiry <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>

            <ul className="mt-7 grid gap-x-6 gap-y-2 text-sm text-white/85 sm:grid-cols-2">
              {['Goods Transportation', 'House Shifting', 'Commercial Goods', 'All Types of Pickup Service'].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="relative z-10 overflow-hidden rounded-3xl border border-white/10 bg-navy-900 shadow-2xl">
              <Picture
                base="indian-trucks-highway-sunset-ayodhya-tempo"
                widths={[480, 768, 940]}
                width={940}
                height={627}
                alt="Indian goods trucks on a highway at sunset — tempo and goods transportation near Ayodhya"
                sizes="(min-width: 1024px) 560px, 100vw"
                loading="eager"
                fetchPriority="high"
                imgClassName="aspect-[4/3] h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950 via-navy-950/75 to-transparent p-5 pt-20">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="font-display text-2xl font-bold leading-none sm:text-[1.7rem]">Jaiswal Tempo Service</p>
                    <p className="mt-1.5 text-sm text-white/75">Ayodhya (Faizabad), Uttar Pradesh</p>
                  </div>
                  <a href={telHref(profile.phone)} className="btn btn-yellow btn-sm shrink-0">
                    <PhoneCall className="h-4 w-4" aria-hidden="true" /> {phoneText}
                  </a>
                </div>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 h-24 w-24 rounded-bl-3xl border-b-4 border-l-4 border-brand-yellow"
            />
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-24 w-24 rounded-tr-3xl border-r-4 border-t-4 border-brand-red"
            />
          </div>
        </div>
      </section>

      {/* ============================== FACT STRIP ============================== */}
      <section aria-label="Business at a glance" className="border-b border-line bg-white">
        <div className="container-x grid gap-4 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:py-7">
          {[
            { icon: MapPin, label: 'Local base', value: 'Ayodhya (Faizabad), Uttar Pradesh' },
            { icon: PhoneCall, label: 'Call or WhatsApp', value: phoneText, href: telHref(profile.phone) },
            { icon: Truck, label: 'Services', value: 'Goods · House shifting · Commercial · Pickup' },
            { icon: Navigation, label: 'Google Maps', value: 'View our listing', href: profile.maps_url, external: true },
          ].map((item) => {
            const Icon = item.icon;
            const inner = (
              <>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-900">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-muted">{item.label}</span>
                  <span className="mt-0.5 block font-semibold leading-snug text-navy-950">{item.value}</span>
                </span>
              </>
            );
            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex items-start gap-3 rounded-2xl border border-line p-3.5 transition-colors hover:border-navy-900/25 hover:bg-navy-50"
              >
                {inner}
              </a>
            ) : (
              <div key={item.label} className="flex items-start gap-3 rounded-2xl border border-line p-3.5">
                {inner}
              </div>
            );
          })}
        </div>
      </section>

      {/* ============================== SERVICES ============================== */}
      <section id="services" className="section bg-surface" aria-labelledby="services-title">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow text-brand-red">Our services</p>
              <h2 id="services-title" className="h2 mt-2">
                What services does Jaiswal Tempo Service provide?
              </h2>
              <p className="lead mt-3">
                JTS provides goods transportation, house shifting, commercial goods transportation and all types of
                pickup and tempo services in Ayodhya, Uttar Pradesh. Choose a service to see how it works.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <Reveal key={s.key} delay={i * 70} className="h-full">
                <article className="card group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lg">
                  <div className="aspect-[16/10] overflow-hidden bg-navy-100">
                    <Picture
                      base={s.image.base}
                      widths={s.image.widths}
                      width={s.image.width}
                      height={s.image.height}
                      alt={s.image.alt}
                      sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 100vw"
                      imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-brand-yellow">
                      <ServiceIcon name={s.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-navy-950">{s.name}</h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{s.summary}</p>
                    <Link to={s.path} className="link-arrow mt-4">
                      Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================== WHY CHOOSE ============================== */}
      <section className="section bg-white" aria-labelledby="why-title">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-brand-red">Why JTS</p>
              <h2 id="why-title" className="h2 mt-2">
                Why choose Jaiswal Tempo Service?
              </h2>
              <p className="lead mt-3">
                JTS keeps the process simple: tell us what you need to move, get clear details, and confirm only when
                everything is agreed. Here is what you can expect when you call or WhatsApp.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={telHref(profile.phone)} className="btn btn-red">
                  <PhoneCall className="h-4 w-4" aria-hidden="true" /> Call {phoneText}
                </a>
                <Link to="/about" className="btn btn-outline">
                  About JTS <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-8 hidden overflow-hidden rounded-2xl border border-line lg:block">
                <Picture
                  base="jts-tata-ace-mini-truck-ayodhya"
                  widths={[480, 768, 850]}
                  width={850}
                  height={500}
                  alt="White JTS-branded Tata Ace mini truck used for tempo and goods transport in Ayodhya"
                  sizes="(min-width: 1024px) 420px, 100vw"
                  imgClassName="aspect-[16/10] h-full w-full object-cover"
                />
                <p className="bg-surface px-4 py-2.5 text-xs text-muted">
                  Our JTS-branded mini truck, from the Jaiswal Tempo Service banner.
                </p>
              </div>
            </div>
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2">
            {REASONS.map((r, i) => {
              const Icon = r.icon;
              return (
                <li key={r.title}>
                  <Reveal delay={i * 60} className="h-full">
                    <div className="card h-full p-5">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-red-light text-brand-red">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-3 font-display text-xl font-bold leading-tight text-navy-950">{r.title}</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{r.text}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ============================== BOOKING PROCESS ============================== */}
      <section className="hero-dark relative overflow-hidden bg-navy-950 text-white" aria-labelledby="process-title">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="container-x relative py-14 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow text-brand-yellow">Booking process</p>
            <h2 id="process-title" className="mt-2 font-display text-3xl font-bold leading-[1.08] sm:text-4xl lg:text-[2.65rem]">
              How do I book a tempo or pickup in Ayodhya?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/80 sm:text-lg">
              Booking with JTS takes one call or WhatsApp message. Here is exactly how it works, from your first
              message to the day your goods move.
            </p>
          </div>

          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 80} className="h-full">
                  <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-yellow font-display text-2xl font-extrabold text-navy-950">
                      {i + 1}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold leading-tight sm:text-2xl">{step.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-white/75">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-brand-yellow/40 bg-brand-yellow/10 p-5 text-center text-[15px] leading-relaxed text-white/90">
            <strong className="font-semibold text-brand-yellow">Please note:</strong> sending the enquiry form or a
            WhatsApp message does not confirm a booking. Your booking is confirmed only when Jaiswal Tempo Service
            confirms the vehicle, date and charges with you.
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={telHref(profile.phone)} className="btn btn-red btn-lg">
              <PhoneCall className="h-5 w-5" aria-hidden="true" /> Call {phoneText}
            </a>
            <a
              href={waHref(profile.whatsapp, WA_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa btn-lg"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp JTS
            </a>
            <Link to="/contact#enquiry" className="btn btn-outline-light btn-lg">
              Send an enquiry <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================== VEHICLE GALLERY ============================== */}
      <VehicleGallery />

      {/* ============================== SERVICE AREAS + MAP ============================== */}
      <ServiceAreaSection />

      {/* ============================== TESTIMONIALS ============================== */}
      <TestimonialsSection />

      {/* ============================== FAQS ============================== */}
      <FaqSection
        categories={['general', 'booking']}
        eyebrow="Common questions"
        title="Tempo and goods transport in Ayodhya: your questions answered"
        intro="Short, straight answers about booking a tempo or pickup, charges, service areas and timings. If your question is not here, call or WhatsApp +91 63062 81618."
      />

      {/* ============================== FINAL CTA ============================== */}
      <CtaBand
        eyebrow="Book now"
        title="Ready to book a tempo or pickup in Ayodhya?"
        text="Tell us what you need to move, where from and where to. Jaiswal Tempo Service will confirm the vehicle, availability and charges with you directly."
      />

      {/* Hidden link for crawlers to the Google Maps listing */}
      <div className="sr-only">
        <a href={profile.maps_url} target="_blank" rel="noopener noreferrer">
          Jaiswal Tempo Service on Google Maps <ExternalLink aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
