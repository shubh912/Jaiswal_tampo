import { MessageCircle, MessageSquareQuote, Star } from 'lucide-react';
import { useSiteData } from '../hooks/useSiteData';
import { waHref } from '../lib/format';
import { WA_MESSAGES } from '../lib/whatsapp';
import ErrorBox from './States';

export default function TestimonialsSection() {
  const { testimonials, loading, error, refresh, profile } = useSiteData();

  return (
    <section className="section bg-surface" aria-labelledby="testimonials-title">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-brand-red">Customer feedback</p>
          <h2 id="testimonials-title" className="h2 mt-2">
            What do customers say about JTS?
          </h2>
          <p className="lead mt-3">
            We publish only genuine feedback shared directly with Jaiswal Tempo Service. Reviews appear here as
            customers share them — nothing is invented or copied from other sites.
          </p>
        </div>

        <div className="mt-9">
          {loading ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-48 animate-pulse rounded-2xl border border-line bg-white" />
              ))}
              <span className="sr-only">Loading customer feedback…</span>
            </div>
          ) : error ? (
            <ErrorBox message={error} onRetry={refresh} />
          ) : testimonials.length ? (
            <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <li key={t.id} className="card flex h-full flex-col p-6">
                  {t.rating ? (
                    <div className="flex items-center gap-0.5" aria-label={`Rated ${t.rating} out of 5`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`h-4 w-4 ${n <= t.rating! ? 'fill-brand-yellow text-brand-yellow' : 'text-line'}`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  ) : (
                    <MessageSquareQuote className="h-6 w-6 text-brand-red" aria-hidden="true" />
                  )}
                  <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-ink">
                    <p>“{t.quote}”</p>
                  </blockquote>
                  <footer className="mt-4 border-t border-line pt-3 text-sm">
                    <p className="font-semibold text-navy-950">{t.author_name}</p>
                    {t.location ? <p className="text-muted">{t.location}</p> : null}
                  </footer>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mx-auto max-w-2xl rounded-2xl border border-dashed border-navy-900/20 bg-white p-6 text-center sm:p-8">
              <MessageSquareQuote className="mx-auto h-8 w-8 text-brand-red" aria-hidden="true" />
              <h3 className="mt-3 font-display text-2xl font-bold text-navy-950">No customer reviews published yet</h3>
              <p className="mt-2 leading-relaxed text-muted">
                We have not published any reviews on this website yet. If you have used Jaiswal Tempo Service, we
                would be glad to hear about your experience on WhatsApp.
              </p>
              <a
                href={waHref(profile.whatsapp, WA_MESSAGES.feedback)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa mt-5"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Share feedback on WhatsApp
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
