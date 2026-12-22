import type { ReactNode } from 'react';
import { MessageCircle, PhoneCall } from 'lucide-react';
import { useSiteData } from '../hooks/useSiteData';
import { formatPhoneDisplay, telHref, waHref } from '../lib/format';
import { WA_MESSAGES } from '../lib/whatsapp';
import Breadcrumbs from './Breadcrumbs';
import Picture from './Picture';

type HeroImage = { base: string; widths: number[]; width: number; height: number; alt: string };

export default function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  image,
  waKey = 'general',
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  crumbs: { name: string; path?: string }[];
  image?: HeroImage;
  waKey?: string;
}) {
  const { profile } = useSiteData();
  return (
    <section className="hero-dark relative overflow-hidden bg-navy-950 text-white">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-navy-700/40 blur-3xl"
      />
      <div
        className={`container-x relative py-10 sm:py-14 ${
          image ? 'grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center' : ''
        }`}
      >
        <div>
          <Breadcrumbs items={crumbs} light />
          {eyebrow ? <p className="eyebrow mt-5 text-brand-yellow">{eyebrow}</p> : null}
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.04] sm:text-5xl lg:text-[3.6rem]">
            {title}
          </h1>
          {intro ? <div className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{intro}</div> : null}
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={telHref(profile.phone)} className="btn btn-red">
              <PhoneCall className="h-4 w-4" aria-hidden="true" /> Call {formatPhoneDisplay(profile.phone)}
            </a>
            <a
              href={waHref(profile.whatsapp, WA_MESSAGES[waKey] || WA_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>
        {image ? (
          <div className="relative">
            <div className="relative z-10 overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Picture
                base={image.base}
                widths={image.widths}
                width={image.width}
                height={image.height}
                alt={image.alt}
                sizes="(min-width: 1024px) 520px, 100vw"
                imgClassName="aspect-[4/3] h-full w-full object-cover"
                loading="eager"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 h-24 w-24 rounded-tr-3xl border-r-4 border-t-4 border-brand-yellow"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
