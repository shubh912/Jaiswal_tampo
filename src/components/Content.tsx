import type { ReactNode } from 'react';
import { CheckCircle2, Info, Lightbulb, TriangleAlert } from 'lucide-react';

export function CheckList({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function StepList({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="space-y-6">
      {steps.map((step, i) => (
        <li key={step.title} className="flex gap-4">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-red font-display text-xl font-bold text-white"
            aria-hidden="true"
          >
            {i + 1}
          </span>
          <div>
            <h3 className="font-display text-xl font-bold leading-tight text-navy-950 sm:text-2xl">{step.title}</h3>
            <p className="mt-1.5 leading-relaxed text-muted">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Callout({
  tone = 'info',
  title,
  children,
}: {
  tone?: 'info' | 'warn' | 'tip';
  title?: string;
  children: ReactNode;
}) {
  const styles = {
    info: 'border-navy-900/15 bg-navy-50 text-navy-950',
    warn: 'border-brand-yellow bg-brand-yellow-light text-navy-950',
    tip: 'border-wa/25 bg-[#eef8f2] text-navy-950',
  }[tone];
  const Icon = tone === 'warn' ? TriangleAlert : tone === 'tip' ? Lightbulb : Info;
  return (
    <div className={`rounded-2xl border p-5 ${styles}`}>
      <div className="flex gap-3">
        <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
        <div>
          {title ? <p className="font-display text-xl font-bold leading-tight">{title}</p> : null}
          <div className="mt-1 text-[15px] leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  intro,
  center = false,
  id,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  center?: boolean;
  id?: string;
}) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? <p className="eyebrow text-brand-red">{eyebrow}</p> : null}
      <h2 id={id} className="h2 mt-2">
        {title}
      </h2>
      {intro ? <div className="lead mt-3">{intro}</div> : null}
    </div>
  );
}
