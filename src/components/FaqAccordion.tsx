import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Faq } from '../hooks/useSiteData';

export default function FaqAccordion({ items }: { items: Faq[] }) {
  const [openId, setOpenId] = useState<number | null>(items[0]?.id ?? null);
  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
      {items.map((item) => {
        const open = openId === item.id;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                id={`faq-q-${item.id}`}
                aria-expanded={open}
                aria-controls={`faq-a-${item.id}`}
                onClick={() => setOpenId(open ? null : item.id)}
                className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left text-[17px] font-semibold text-navy-950 transition-colors hover:bg-navy-50 sm:px-6"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`mt-1 h-5 w-5 shrink-0 text-brand-red transition-transform ${open ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={`faq-a-${item.id}`}
              role="region"
              aria-labelledby={`faq-q-${item.id}`}
              hidden={!open}
              className="px-5 pb-5 text-[15px] leading-relaxed text-muted sm:px-6"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
