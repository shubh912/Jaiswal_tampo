import { Link } from 'react-router-dom';
import { FileText, MessageCircle, PhoneCall } from 'lucide-react';
import { useSiteData } from '../hooks/useSiteData';
import { formatPhoneDisplay, telHref, waHref } from '../lib/format';
import { WA_MESSAGES } from '../lib/whatsapp';

export default function CtaBand({
  title = 'Ready to book a tempo or pickup in Ayodhya?',
  text,
  serviceKey,
  eyebrow = 'Book your vehicle',
}: {
  title?: string;
  text?: string;
  serviceKey?: string;
  eyebrow?: string;
}) {
  const { profile } = useSiteData();
  const waMsg = WA_MESSAGES[serviceKey || 'general'] || WA_MESSAGES.general;
  const enquiryLink = `/contact${serviceKey ? `?service=${serviceKey}` : ''}#enquiry`;
  return (
    <section className="hero-dark relative overflow-hidden bg-navy-950 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(27,69,184,0.55),transparent_55%)]"
      />
      <div aria-hidden="true" className="absolute left-0 top-0 h-full w-2 bg-gradient-to-b from-brand-red via-brand-yellow to-brand-red" />
      <div className="container-x relative flex flex-col items-start gap-7 py-12 sm:py-14 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow text-brand-yellow">{eyebrow}</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
          <p className="mt-3 text-white/80">
            {text ||
              `Call or WhatsApp ${formatPhoneDisplay(profile.phone)} with your pickup location, destination, goods details and preferred date. JTS confirms vehicle availability and charges before your booking is confirmed.`}
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
          <a href={telHref(profile.phone)} className="btn btn-red btn-lg">
            <PhoneCall className="h-5 w-5" aria-hidden="true" /> Call {formatPhoneDisplay(profile.phone)}
          </a>
          <a
            href={waHref(profile.whatsapp, waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa btn-lg"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp
          </a>
          <Link to={enquiryLink} className="btn btn-outline-light btn-lg">
            <FileText className="h-5 w-5" aria-hidden="true" /> Send enquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
