import { useSiteData } from '../hooks/useSiteData';
import FaqAccordion from './FaqAccordion';
import ErrorBox from './States';

export default function FaqSection({
  categories,
  title = 'Frequently asked questions',
  intro,
  id = 'faqs',
  eyebrow = 'Answers',
}: {
  categories: string[];
  title?: string;
  intro?: string;
  id?: string;
  eyebrow?: string;
}) {
  const { faqs, loading, error, refresh } = useSiteData();
  const items = faqs.filter((f) => categories.includes(f.category));

  return (
    <section id={id} className="section bg-white" aria-labelledby={`${id}-title`}>
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-brand-red">{eyebrow}</p>
          <h2 id={`${id}-title`} className="h2 mt-2">
            {title}
          </h2>
          {intro ? <p className="lead mt-3">{intro}</p> : null}
        </div>
        <div className="mx-auto mt-8 max-w-3xl">
          {loading ? (
            <div className="space-y-3" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-16 animate-pulse rounded-2xl border border-line bg-surface" />
              ))}
              <span className="sr-only">Loading questions…</span>
            </div>
          ) : error ? (
            <ErrorBox message={error} onRetry={refresh} />
          ) : items.length ? (
            <FaqAccordion items={items} />
          ) : (
            <p className="rounded-2xl border border-dashed border-navy-900/20 bg-surface p-6 text-center text-muted">
              Have a question about booking a tempo or pickup? Call or WhatsApp +91 63062 81618.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
