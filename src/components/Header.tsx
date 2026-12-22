import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Clock, MapPin, Menu, MessageCircle, PhoneCall, X } from 'lucide-react';
import { SERVICES } from '../config/business.js';
import { useSiteData } from '../hooks/useSiteData';
import { formatPhoneDisplay, hoursSummary, telHref, waHref } from '../lib/format';
import { WA_MESSAGES } from '../lib/whatsapp';
import Logo from './Logo';
import ServiceIcon from './ServiceIcon';

const navClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex items-center rounded-lg px-3 py-2 text-[15px] font-semibold transition-colors ${
    isActive ? 'text-brand-red' : 'text-navy-950 hover:bg-navy-50 hover:text-navy-800'
  }`;

const mobileClass = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-12 items-center gap-2.5 rounded-xl px-3 text-base font-semibold transition-colors ${
    isActive ? 'bg-brand-red-light text-brand-red-dark' : 'text-navy-950 hover:bg-navy-50'
  }`;

export default function Header() {
  const { profile } = useSiteData();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const location = useLocation();
  const summary = hoursSummary(profile.hours);
  const phoneText = formatPhoneDisplay(profile.phone);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setServicesOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-navy-950 text-white/85 md:block">
        <div className="container-x flex h-9 items-center justify-between gap-4 text-[13px]">
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-brand-yellow" aria-hidden="true" />
            Ayodhya, Uttar Pradesh, India
          </p>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-brand-yellow" aria-hidden="true" />
              {summary ?? 'Call to confirm timings'}
            </span>
            <a href={telHref(profile.phone)} className="font-semibold text-white hover:text-brand-yellow">
              {phoneText}
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
        <div className="container-x flex h-16 items-center justify-between gap-2 lg:h-20">
          <Logo />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              <li>
                <NavLink to="/" end className={navClass}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className={navClass}>
                  About Us
                </NavLink>
              </li>
              <li ref={dropdownRef} className="relative">
                <button
                  type="button"
                  className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[15px] font-semibold text-navy-950 transition-colors hover:bg-navy-50 hover:text-navy-800"
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  onClick={() => setServicesOpen((o) => !o)}
                >
                  Services
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {servicesOpen && (
                  <ul
                    id="services-menu"
                    className="absolute left-0 top-full z-50 mt-3 w-[23rem] rounded-2xl border border-line bg-white p-2 shadow-xl"
                  >
                    {SERVICES.map((s) => (
                      <li key={s.key}>
                        <Link to={s.path} className="flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-navy-50">
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-brand-yellow">
                            <ServiceIcon name={s.icon} className="h-5 w-5" />
                          </span>
                          <span>
                            <span className="block font-semibold text-navy-950">{s.name}</span>
                            <span className="mt-0.5 block text-xs leading-snug text-muted">{s.summary}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                    <li className="mt-1 border-t border-line pt-1">
                      <Link
                        to="/contact#enquiry"
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-brand-red hover:bg-brand-red-light"
                      >
                        Send an enquiry <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  </ul>
                )}
              </li>
              <li>
                <NavLink to="/service-areas" className={navClass}>
                  Service Areas
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className={navClass}>
                  Contact Us
                </NavLink>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={telHref(profile.phone)} className="btn btn-red hidden sm:inline-flex">
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span className="xl:hidden">Call</span>
              <span className="hidden xl:inline">Call Now</span>
            </a>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-navy-950 hover:bg-navy-50 lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div id="mobile-menu" className="border-t border-line bg-white lg:hidden">
            <nav aria-label="Mobile" className="container-x max-h-[calc(100dvh-4rem)] overflow-y-auto py-4">
              <ul className="space-y-1">
                <li>
                  <NavLink to="/" end className={mobileClass}>
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/about" className={mobileClass}>
                    About Us
                  </NavLink>
                </li>
                <li className="pt-2">
                  <p className="px-3 pb-1 text-xs font-bold uppercase tracking-[0.18em] text-muted">Services</p>
                  <ul className="space-y-1">
                    {SERVICES.map((s) => (
                      <li key={s.key}>
                        <Link to={s.path} className="flex min-h-12 items-center gap-3 rounded-xl px-3 text-base font-semibold text-navy-950 hover:bg-navy-50">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-brand-yellow">
                            <ServiceIcon name={s.icon} className="h-4 w-4" />
                          </span>
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
                <li className="pt-1">
                  <NavLink to="/service-areas" className={mobileClass}>
                    Service Areas
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/contact" className={mobileClass}>
                    Contact Us
                  </NavLink>
                </li>
              </ul>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <a href={telHref(profile.phone)} className="btn btn-red w-full">
                  <PhoneCall className="h-4 w-4" aria-hidden="true" /> Call Now
                </a>
                <a
                  href={waHref(profile.whatsapp, WA_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-wa w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
