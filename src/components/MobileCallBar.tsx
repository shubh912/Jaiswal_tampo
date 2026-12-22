import { Link } from 'react-router-dom';
import { FileText, MessageCircle, PhoneCall } from 'lucide-react';
import { useSiteData } from '../hooks/useSiteData';
import { telHref, waHref } from '../lib/format';
import { WA_MESSAGES } from '../lib/whatsapp';

/** Sticky call / WhatsApp / enquiry bar for phones and small tablets. */
export default function MobileCallBar() {
  const { profile } = useSiteData();
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 shadow-[0_-6px_24px_rgba(2,11,46,0.14)] backdrop-blur md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <nav aria-label="Quick contact" className="grid grid-cols-3 gap-2 px-3 py-2">
        <a href={telHref(profile.phone)} className="btn btn-red h-12 w-full px-2 text-[15px]">
          <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" /> Call Now
        </a>
        <a
          href={waHref(profile.whatsapp, WA_MESSAGES.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-wa h-12 w-full px-2 text-[15px]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" /> WhatsApp
        </a>
        <Link to="/contact#enquiry" className="btn h-12 w-full border border-navy-900/15 bg-navy-50 px-2 text-[15px] text-navy-950 hover:bg-navy-100">
          <FileText className="h-4 w-4 shrink-0" aria-hidden="true" /> Enquire
        </Link>
      </nav>
    </div>
  );
}
