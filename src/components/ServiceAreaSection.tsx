import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { useSiteData } from '../hooks/useSiteData';
import MapEmbed from './MapEmbed';
import ErrorBox from './States';

export default function ServiceAreaSection() {
  const { areas, loading, error, refresh } = useSiteData();

  return (
    <section className="section bg-white" aria-labelledby="areas-title">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="eyebrow text-brand-red">Service areas</p>
            <h2 id="areas-title" className="h2 mt-2">
              Where does Jaiswal Tempo Service provide tempo services?
            </h2>
            <p className="lead mt-3">
              Jaiswal Tempo Service is based in Ayodhya (Faizabad), Uttar Pradesh. Share your pickup and destination
              locations and JTS will confirm whether the trip can be covered. Outstation requirements are considered
              on request.
            </p>

            <div className="mt-6">
              {loading ? (
                <div className="flex flex-wrap gap-2" aria-hidden="true">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="h-10 w-36 animate-pulse rounded-full bg-navy-50" />
                  ))}
                  <span className="sr-only">Loading service areas…</span>
                </div>
              ) : error ? (
                <ErrorBox message={error} onRetry={refresh} />
              ) : (
                <ul className="flex flex-wrap gap-2">
                  {areas.map((a) => (
                    <li
                      key={a.id}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold ${
                        a.kind === 'base'
                          ? 'border-navy-900 bg-navy-900 text-white'
                          : 'border-line bg-surface text-navy-950'
                      }`}
                    >
                      <MapPin className={`h-4 w-4 ${a.kind === 'base' ? 'text-brand-yellow' : 'text-brand-red'}`} aria-hidden="true" />
                      {a.name}
                      {a.kind === 'base' ? <span className="text-xs font-medium text-white/75">· base</span> : null}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              Don’t see your locality or town listed? Availability outside the base location is confirmed on call or
              WhatsApp — we do not list areas we have not confirmed.
            </p>

            <Link to="/service-areas" className="link-arrow mt-5">
              View service area details <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <MapEmbed />
        </div>
      </div>
    </section>
  );
}
