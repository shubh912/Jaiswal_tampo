import { useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { BUSINESS } from '../config/business.js';
import { useSiteData } from '../hooks/useSiteData';

/**
 * Google Maps integration with a lightweight click-to-load facade: the iframe
 * (and its scripts) only load after the visitor asks for the map, keeping the
 * page fast. The "Open in Google Maps" link always works without JavaScript.
 */
export default function MapEmbed({ className = '' }: { className?: string }) {
  const { profile } = useSiteData();
  const [loaded, setLoaded] = useState(false);
  const mapsUrl = profile.maps_url || BUSINESS.mapsUrl;
  const address = `${profile.address_line}, ${profile.address_locality}, ${profile.address_region} ${profile.address_postal_code}`;

  return (
    <div className={`overflow-hidden rounded-3xl border border-line bg-navy-50 shadow-sm ${className}`}>
      <div className="relative aspect-[16/10] w-full sm:aspect-[16/9]">
        {loaded ? (
          <iframe
            title={`Google Map showing the location of ${profile.name}, Ayodhya`}
            src={BUSINESS.mapsEmbedUrl}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_20%_20%,#ffffff_0%,#e6eaf7_55%,#d5dcf2_100%)] p-6 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(3,21,100,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(3,21,100,0.07) 1px, transparent 1px)',
                backgroundSize: '38px 38px',
              }}
            />
            <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-brand-red text-white shadow-lg">
              <MapPin className="h-7 w-7" aria-hidden="true" />
            </span>
            <div className="relative">
              <p className="font-display text-2xl font-bold text-navy-950">{profile.name}</p>
              <p className="mx-auto mt-1 max-w-md text-sm leading-relaxed text-muted">{address}</p>
            </div>
            <div className="relative mt-1 flex flex-wrap justify-center gap-2.5">
              <button type="button" onClick={() => setLoaded(true)} className="btn btn-navy">
                <MapPin className="h-4 w-4" aria-hidden="true" /> Load Google Map
              </button>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <ExternalLink className="h-4 w-4" aria-hidden="true" /> Open in Google Maps
              </a>
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-1 border-t border-line bg-white px-5 py-3.5 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted">
          <span className="font-semibold text-navy-950">Address:</span> {address}
        </p>
        <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="link-arrow shrink-0 text-sm">
          Google Maps listing <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
