export type EnquiryValues = {
  name: string;
  phone: string;
  service: string;
  pickup: string;
  destination: string;
  goods: string;
  preferred_date: string;
  requirements: string;
  website: string;
  form_started_at: number;
};

export const SERVICE_OPTIONS = [
  'Not sure / General enquiry',
  'Goods Transportation',
  'House Shifting',
  'Commercial Goods Transportation',
  'Tempo & Pickup Services',
];

export const SERVICE_KEY_TO_NAME: Record<string, string> = {
  goods: 'Goods Transportation',
  house: 'House Shifting',
  commercial: 'Commercial Goods Transportation',
  pickup: 'Tempo & Pickup Services',
};

/** Normalises an Indian mobile number to 10 digits, or returns null. */
export function normalizeIndianMobile(raw: string): string | null {
  let d = String(raw || '').replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  else if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

export function validateEnquiry(v: EnquiryValues, today: string): Record<string, string> {
  const errors: Record<string, string> = {};
  const name = v.name.trim();
  if (name.length < 2) errors.name = 'Please enter your name (at least 2 characters).';
  else if (name.length > 80) errors.name = 'Please keep your name under 80 characters.';

  if (!v.phone.trim()) errors.phone = 'Please enter your mobile number.';
  else if (!normalizeIndianMobile(v.phone))
    errors.phone = 'Enter a valid 10-digit Indian mobile number (for example 98765 43210).';

  if (v.pickup.trim().length < 2) errors.pickup = 'Please enter the pickup location.';
  if (v.destination.trim().length < 2) errors.destination = 'Please enter the destination.';

  const goods = v.goods.trim();
  if (goods.length < 5) errors.goods = 'Please describe the goods you want to move (at least 5 characters).';
  else if (goods.length > 600) errors.goods = 'Please keep the goods description under 600 characters.';

  if (v.requirements.trim().length > 800)
    errors.requirements = 'Please keep additional requirements under 800 characters.';

  if (v.preferred_date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v.preferred_date)) {
      errors.preferred_date = 'Please choose a valid date.';
    } else if (v.preferred_date < today) {
      errors.preferred_date = 'Preferred date cannot be in the past.';
    } else {
      const max = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
      if (v.preferred_date > max) errors.preferred_date = 'Please choose a date within the next 12 months.';
    }
  }
  return errors;
}
