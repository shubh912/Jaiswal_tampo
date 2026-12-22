import { Link } from 'react-router-dom';
import { ArrowRight, Home, MapPin, MessageCircle, PhoneCall } from 'lucide-react';
import { SERVICES } from '../config/business.js';
import { useSiteData } from '../hooks/useSiteData';
import { useSeo } from '../hooks/useSeo';
import { telHref, waHref } from '../lib/format';
import { WA_MESSAGES } from '../lib/whatsapp';

export default function NotFound() {
  const site = useSiteData();
  const { profile } = site;
  useSeo('notFound', profile, site.areas);

  return (
    <section className="hero-dark relative overflow-hidden bg-navy-950 text-white">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="container-x relative flex min-h-[62vh] flex-col items-center justify-center py-16 text-center sm:py-24">
        <p className="font-display text-7xl font-extrabold leading-none text-brand-yellow sm:text-8xl">404</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">Page not found</h1>
        <p className="mt-4 max-w-xl text-white/80">
          The page you are looking for has moved or does not exist. Use the links below to find what you need, or
          contact Jaiswal Tempo Service directly.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-yellow btn-lg">
            <Home className="h-5 w-5" aria-hidden="true" /> Go to homepage
          </Link>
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
        </div>
        <nav aria-label="Helpful links" className="mt-10 w-full max-w-3xl">
          <ul className="grid gap-2 text-left sm:grid-cols-2">
            {SERVICES.map((s) => (
              <li key={s.key}>
                <Link
                  to={s.path}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-[15px] font-semibold text-white transition-colors hover:border-brand-yellow/60 hover:bg-white/10"
                >
                  {s.name} <ArrowRight className="h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/service-areas"
                className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-[15px] font-semibold text-white transition-colors hover:border-brand-yellow/60 hover:bg-white/10"
              >
                Service Areas <MapPin className="h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-[15px] font-semibold text-white transition-colors hover:border-brand-yellow/60 hover:bg-white/10"
              >
                Contact Us <ArrowRight className="h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
}
