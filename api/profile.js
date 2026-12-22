import supabase from './db-client.js';
import { DAYS } from '../src/config/business.js';

function clean(value, max) {
  return String(value ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

function normalizeHours(input) {
  if (!Array.isArray(input)) return [];
  const map = new Map();
  for (const item of input) {
    if (!item || !DAYS.includes(item.day)) continue;
    if (item.closed) continue;
    const open = String(item.open || '');
    const close = String(item.close || '');
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(open) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(close)) continue;
    map.set(item.day, { day: item.day, open, close });
  }
  return DAYS.filter((d) => map.has(d)).map((d) => map.get(d));
}

async function getOwner(req) {
  const token = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) return null;
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data?.user) return null;
  return data.user;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    const owner = await getOwner(req);
    if (!owner) return res.status(401).json({ error: 'Unauthorized' });

    if (req.method === 'GET') {
      const { data, error } = await supabase.from('business_profile').select('*').eq('id', 1).maybeSingle();
      if (error) throw error;
      return res.status(200).json(data || null);
    }

    if (req.method === 'PUT') {
      const b = req.body || {};
      const phone = clean(b.phone, 20).replace(/[\s-]/g, '');
      const whatsapp = clean(b.whatsapp, 20).replace(/[\s-]/g, '');
      const email = clean(b.email, 120);
      const addressLine = clean(b.address_line, 160);
      const locality = clean(b.address_locality, 80);
      const region = clean(b.address_region, 80);
      const postal = clean(b.address_postal_code, 10);
      const mapsUrl = clean(b.maps_url, 300);

      if (!/^\+?[0-9]{10,15}$/.test(phone)) {
        return res.status(400).json({ error: 'Enter a valid phone number with country code, for example +916306281618.' });
      }
      if (!/^[0-9]{10,15}$/.test(whatsapp)) {
        return res.status(400).json({ error: 'Enter the WhatsApp number as digits with country code, for example 916306281618.' });
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ error: 'Enter a valid email address or leave it blank.' });
      }
      if (addressLine.length < 4) return res.status(400).json({ error: 'Address line is required.' });
      if (mapsUrl && !/^https?:\/\//i.test(mapsUrl)) {
        return res.status(400).json({ error: 'Google Maps link must start with https://' });
      }

      const update = {
        phone: phone.startsWith('+') ? phone : '+' + phone,
        whatsapp,
        email,
        address_line: addressLine,
        address_locality: locality,
        address_region: region,
        address_postal_code: postal,
        maps_url: mapsUrl,
        hours: normalizeHours(b.hours),
        hours_note: clean(b.hours_note, 200),
        updated_at: new Date().toISOString(),
      };

      const { data, error } = await supabase
        .from('business_profile')
        .update(update)
        .eq('id', 1)
        .select('*')
        .single();
      if (error) throw error;
      return res.status(200).json(data);
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API error:', err);
    return res.status(500).json({ error: err.message || 'Could not update business information.' });
  }
}
