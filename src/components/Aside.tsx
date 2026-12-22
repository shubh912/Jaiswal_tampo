import { Link } from 'react-router-dom';
import { ArrowRight, Clock, FileText, MessageCircle, PhoneCall } from 'lucide-react';
import { SERVICES } from '../config/business.js';
import { useSiteData } from '../hooks/useSiteData';
import { formatPhoneDisplay, hoursSummary, telHref, waHref } from '../lib/format';
import { WA_MESSAGES } from '../lib/whatsapp';
import ServiceIcon from './ServiceIcon';

/** Compact contact card used in page sidebars. */
export function ContactCard({ waKey = 'general' }: { waKey?: string }) {
  const { profile } = useSiteData();
  const summary = hoursSummary(profile.hours);
  return (
    <div className="hero-dark rounded-3xl bg-navy-950 p-6 text-white sm:p-7">
      <p className="eyebrow text-brand-yellow">Talk to JTS</p>
      <h2 className="mt-2 font-display text-2xl font-bold leading-tight sm:text-3xl">Have a question about your load?</h2>
      <p className="mt-2 text-sm leading-relaxed text-white/75">
        Call or WhatsApp with your pickup location, destination and goods details. JTS will confirm the right vehicle
        and charges before you book.
      </p>
      <div className="mt-5 space-y-3">
        <a href={telHref(profile.phone)} className="btn btn-red w-full">
          <PhoneCall className="h-4 w-4" aria-hidden="true" /> {formatPhoneDisplay(profile.phone)}
        </a>
        <a
          href={waHref(profile.whatsapp, WA_MESSAGES[waKey] || WA_MESSAGES.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-wa w-full"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp JTS
        </a>
        <Link to={`/contact?service=${waKey}#enquiry`} className="btn btn-outline-light w-full">
          <FileText className="h-4 w-4" aria-hidden="true" /> Send an enquiry
        </Link>
      </div>
      <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-white/65">
        <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-yellow" aria-hidden="true" />
        {summary ? `${summary}${profile.hours_note ? ` · ${profile.hours_note}` : ''}` : 'Business hours are not published yet — call or WhatsApp to confirm timings.'}
      </p>
    </div>
  );
}

/** Links to the other three services. */
export function RelatedServices({ currentKey }: { currentKey: string }) {
  const others = SERVICES.filter((s) => s.key !== currentKey);
  return (
    <div className="card p-6">
      <h2 className="font-display text-2xl font-bold text-navy-950">Other services from JTS</h2>
      <ul className="mt-4 space-y-2">
        {others.map((s) => (
          <li key={s.key}>
            <Link
              to={s.path}
              className="flex items-center gap-3 rounded-xl border border-line px-3 py-3 transition-colors hover:border-navy-900/25 hover:bg-navy-50"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-brand-yellow">
                <ServiceIcon name={s.icon} className="h-4 w-4" />
              </span>
              <span className="flex-1 text-sm font-semibold text-navy-950">{s.name}</span>
              <ArrowRight className="h-4 w-4 text-brand-red" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
