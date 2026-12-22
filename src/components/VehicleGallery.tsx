import { Link } from 'react-router-dom';
import { ArrowRight, Truck } from 'lucide-react';
import { useSiteData } from '../hooks/useSiteData';
import ErrorBox from './States';

export default function VehicleGallery() {
  const { vehicles, loading, error, refresh } = useSiteData();

  return (
    <section id="vehicles" className="section bg-surface" aria-labelledby="vehicles-title">
      <div className="container-x">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow text-brand-red">Vehicle gallery</p>
            <h2 id="vehicles-title" className="h2 mt-2">
              Which vehicles are available for tempo and pickup transport?
            </h2>
            <p className="lead mt-3">
              JTS arranges the vehicle around your load — from a cargo three-wheeler for a single item to a mini
              truck or larger goods truck for a full house shift or commercial consignment.
            </p>
          </div>
          <Link to="/tempo-pickup-service" className="link-arrow shrink-0">
            Explore tempo &amp; pickup services <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-9">
          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <div key={i} className="overflow-hidden rounded-2xl border border-line bg-white">
                  <div className="aspect-[4/3] animate-pulse bg-navy-100" />
                  <div className="space-y-2 p-5">
                    <div className="h-5 w-2/3 animate-pulse rounded bg-navy-100" />
                    <div className="h-4 w-full animate-pulse rounded bg-navy-50" />
                  </div>
                </div>
              ))}
              <span className="sr-only">Loading vehicle gallery…</span>
            </div>
          ) : error ? (
            <ErrorBox message={error} onRetry={refresh} />
          ) : vehicles.length ? (
            <>
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {vehicles.map((v) => (
                  <li key={v.id} className="card group overflow-hidden">
                    <div className="aspect-[4/3] overflow-hidden bg-navy-100">
                      <img
                        src={v.image_url}
                        alt={v.alt_text || v.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="flex items-start gap-2 font-display text-2xl font-bold leading-tight text-navy-950">
                        <Truck className="mt-1 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                        {v.name}
                      </h3>
                      {v.description ? <p className="mt-2 text-[15px] leading-relaxed text-muted">{v.description}</p> : null}
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-5 max-w-4xl text-sm leading-relaxed text-muted">
                Images show the JTS-branded mini truck from our own banner and representative vehicle types used for
                tempo and pickup transport. Vehicle availability for your load and date is confirmed by JTS on call
                or WhatsApp.
              </p>
            </>
          ) : (
            <p className="rounded-2xl border border-dashed border-navy-900/20 bg-white p-6 text-center text-muted">
              Vehicle photos are being added. Call or WhatsApp +91 63062 81618 to ask about the right vehicle for
              your load.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
