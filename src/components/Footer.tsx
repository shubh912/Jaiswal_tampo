import { Link } from 'react-router-dom';
import { Clock, MapPin, MessageCircle, PhoneCall } from 'lucide-react';
import { SERVICES } from '../config/business.js';
import { useSiteData } from '../hooks/useSiteData';
import { formatPhoneDisplay, hoursSummary, telHref, waHref } from '../lib/format';
import { WA_MESSAGES } from '../lib/whatsapp';
import Logo from './Logo';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Service Areas', to: '/service-areas' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
];

export default function Footer() {
  const { profile } = useSiteData();
  const summary = hoursSummary(profile.hours);
  const year = new Date().getFullYear();

  return (
    <footer className="dark-section bg-navy-950 text-white/75">
      <div aria-hidden="true" className="h-1.5 w-full bg-gradient-to-r from-brand-red via-brand-yellow to-brand-red" />
      <div className="container-x grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.25fr] lg:py-16">
        <div>
          <Logo variant="dark" />
          <p className="mt-4 font-display text-xl font-semibold text-brand-yellow">“{profile.tagline}”</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
            Jaiswal Tempo Service (JTS) is a tempo and pickup service based in Ayodhya, Uttar Pradesh, for goods
            transportation, house shifting, commercial goods and all types of pickup requirements.
          </p>
          <a
            href={profile.maps_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-brand-yellow"
          >
            <MapPin className="h-4 w-4 text-brand-red" aria-hidden="true" /> View our Google Maps listing
          </a>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-white">Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICES.map((s) => (
              <li key={s.key}>
                <Link to={s.path} className="hover:text-brand-yellow">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-white">Quick Links</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {QUICK_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-brand-yellow">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-white">Contact</h2>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li>
              <a href={telHref(profile.phone)} className="flex items-start gap-2.5 font-semibold text-white hover:text-brand-yellow">
                <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                {formatPhoneDisplay(profile.phone)}
              </a>
            </li>
            <li>
              <a
                href={waHref(profile.whatsapp, WA_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-white/85 hover:text-brand-yellow"
              >
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                WhatsApp your requirement
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
              <address className="not-italic leading-relaxed">
                {profile.address_line}, {profile.address_locality}, {profile.address_region} {profile.address_postal_code}
              </address>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
              <span>
                {summary ? (
                  <>
                    {summary}
                    {profile.hours_note ? <span className="block text-white/60">{profile.hours_note}</span> : null}
                  </>
                ) : (
                  'Business hours not published yet — call or WhatsApp to confirm timings.'
                )}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Jaiswal Tempo Service, Ayodhya. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link to="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link to="/owner" className="hover:text-white">
              Owner Login
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
