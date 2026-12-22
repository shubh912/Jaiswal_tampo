import { DAYS } from '../config/business.js';

export type Hour = { day: string; open: string; close: string };

export function digits(value: string): string {
  return String(value || '').replace(/\D/g, '');
}

export function telHref(phone: string): string {
  const d = digits(phone);
  return 'tel:+' + d;
}

/** Formats +916306281618 as "+91 63062 81618". */
export function formatPhoneDisplay(phone: string): string {
  const d = digits(phone);
  if (d.length === 12 && d.startsWith('91')) return `+91 ${d.slice(2, 7)} ${d.slice(7)}`;
  if (d.length === 10) return `+91 ${d.slice(0, 5)} ${d.slice(5)}`;
  return phone;
}

export function waHref(whatsapp: string, text?: string): string {
  const n = digits(whatsapp);
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

export function formatTime(hhmm: string): string {
  const [hStr, mStr] = String(hhmm || '').split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${suffix}`;
}

const SHORT_DAY: Record<string, string> = {
  Monday: 'Mon',
  Tuesday: 'Tue',
  Wednesday: 'Wed',
  Thursday: 'Thu',
  Friday: 'Fri',
  Saturday: 'Sat',
  Sunday: 'Sun',
};

/** Compact one-line summary of opening hours, e.g. "Mon–Sat: 9:00 AM – 8:00 PM". */
export function hoursSummary(hours: Hour[] | null | undefined): string | null {
  if (!hours || !hours.length) return null;
  const byDay = new Map(hours.map((h) => [h.day, h]));
  const openDays = DAYS.filter((d) => byDay.has(d));
  if (!openDays.length) return null;
  if (openDays.length === 7) {
    const first = byDay.get('Monday')!;
    const same = DAYS.every((d) => {
      const h = byDay.get(d)!;
      return h.open === first.open && h.close === first.close;
    });
    if (same) return `Open daily: ${formatTime(first.open)} – ${formatTime(first.close)}`;
  }
  const parts: string[] = [];
  let i = 0;
  while (i < DAYS.length) {
    const h = byDay.get(DAYS[i]);
    if (!h) {
      i += 1;
      continue;
    }
    let j = i;
    while (j + 1 < DAYS.length) {
      const next = byDay.get(DAYS[j + 1]);
      if (next && next.open === h.open && next.close === h.close) j += 1;
      else break;
    }
    const label = j > i ? `${SHORT_DAY[DAYS[i]]}–${SHORT_DAY[DAYS[j]]}` : SHORT_DAY[DAYS[i]];
    parts.push(`${label}: ${formatTime(h.open)} – ${formatTime(h.close)}`);
    i = j + 1;
  }
  return parts.join(' · ');
}

/** Today's date in India Standard Time as YYYY-MM-DD. */
export function todayIST(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
}

export function formatDateLong(iso: string): string {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatDateTime(value: string): string {
  if (!value) return '';
  const dt = new Date(value);
  if (Number.isNaN(dt.getTime())) return value;
  return dt.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  });
}
