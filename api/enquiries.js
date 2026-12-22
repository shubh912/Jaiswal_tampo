import crypto from 'node:crypto';
import supabase from './db-client.js';

const LIMITS = { name: 80, pickup: 140, destination: 140, goods: 600, requirements: 800, service: 60 };
const SERVICE_NAMES = new Set([
  'Not sure / General enquiry',
  'Goods Transportation',
  'House Shifting',
  'Commercial Goods Transportation',
  'Tempo & Pickup Services',
]);
const STATUSES = new Set(['new', 'contacted', 'closed']);

function clean(value, max) {
  return String(value ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

function normalizePhone(raw) {
  let d = String(raw ?? '').replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  else if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

function istToday() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
}

function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function buildWhatsAppMessage(e) {
  const lines = [
    '*New Enquiry — Jaiswal Tempo Service*',
    '',
    `*Ref:* ${e.ref}`,
    `*Name:* ${e.name}`,
    `*Phone:* +91 ${e.phone}`,
    e.service ? `*Service:* ${e.service}` : null,
    `*Pickup location:* ${e.pickup}`,
    `*Destination:* ${e.destination}`,
    `*Goods description:* ${e.goods}`,
    e.preferred_date ? `*Preferred date:* ${formatDate(e.preferred_date)}` : null,
    e.requirements ? `*Additional requirements:* ${e.requirements}` : null,
    '',
    'Sent from the Jaiswal Tempo Service website.',
  ];
  return lines.filter((line) => line !== null).join('\n');
}

function ipHash(req) {
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const ip = fwd || req.socket?.remoteAddress || 'unknown';
  const salt = process.env.ENQUIRY_SALT || 'jts-ayodhya-enquiry';
  return crypto.createHash('sha256').update(ip + salt).digest('hex').slice(0, 32);
}

async function getOwner(req) {
  const token = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) return null;
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data?.user) return null;
  return data.user;
}

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

export default async function handler(req, res) {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    // ---------- Public: create an enquiry ----------
    if (req.method === 'POST') {
      const body = req.body || {};

      // Honeypot: real visitors never fill this hidden field.
      if (clean(body.website, 120)) {
        return res.status(400).json({ error: 'Your enquiry could not be submitted. Please call or WhatsApp +91 63062 81618.' });
      }

      // Time trap: forms submitted within 2 seconds are almost always bots.
      const started = Number(body.form_started_at || 0);
      if (!started || started > Date.now() || Date.now() - started < 2000) {
        return res.status(400).json({ error: 'Please take a moment to check your details and submit the form again.' });
      }

      const name = clean(body.name, LIMITS.name);
      const phone = normalizePhone(body.phone);
      const service = SERVICE_NAMES.has(clean(body.service, LIMITS.service))
        ? clean(body.service, LIMITS.service)
        : 'Not sure / General enquiry';
      const pickup = clean(body.pickup, LIMITS.pickup);
      const destination = clean(body.destination, LIMITS.destination);
      const goods = clean(body.goods, LIMITS.goods);
      const requirements = clean(body.requirements, LIMITS.requirements);
      const preferredDate = clean(body.preferred_date, 10);

      const errors = {};
      if (name.length < 2) errors.name = 'Please enter your name.';
      if (!phone) errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
      if (pickup.length < 2) errors.pickup = 'Please enter the pickup location.';
      if (destination.length < 2) errors.destination = 'Please enter the destination.';
      if (goods.length < 5) errors.goods = 'Please describe the goods you want to move.';

      let dateValue = null;
      if (preferredDate) {
        const today = istToday();
        const max = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate) || preferredDate < today || preferredDate > max) {
          errors.preferred_date = 'Please choose a valid preferred date (today or later, within 12 months).';
        } else {
          dateValue = preferredDate;
        }
      }
      if (Object.keys(errors).length) return res.status(400).json({ error: 'Please check the highlighted fields.', errors });

      // Simple database-backed rate limit: max 3 enquiries per IP hash per 10 minutes.
      const hash = ipHash(req);
      const tenMinAgo = new Date(Date.now() - 10 * 60 * 1000).toISOString();
      const { count } = await supabase
        .from('enquiries')
        .select('id', { count: 'exact', head: true })
        .eq('ip_hash', hash)
        .gte('created_at', tenMinAgo);
      if ((count || 0) >= 3) {
        return res.status(429).json({ error: 'Too many enquiries were sent from this connection. Please call or WhatsApp +91 63062 81618.' });
      }

      const { data, error } = await supabase
        .from('enquiries')
        .insert({
          name,
          phone,
          phone_e164: '+91' + phone,
          service,
          pickup,
          destination,
          goods,
          preferred_date: dateValue,
          requirements: requirements || null,
          status: 'new',
          source: 'website',
          ip_hash: hash,
        })
        .select('id, created_at')
        .single();
      if (error) throw error;

      const ref = 'JTS-' + String(data.id).padStart(4, '0');
      const whatsappMessage = buildWhatsAppMessage({
        ref,
        name,
        phone,
        service,
        pickup,
        destination,
        goods,
        preferred_date: dateValue,
        requirements,
      });
      const whatsappUrl = `https://wa.me/916306281618?text=${encodeURIComponent(whatsappMessage)}`;

      return res.status(201).json({ ok: true, id: data.id, ref, whatsapp_url: whatsappUrl, whatsapp_message: whatsappMessage });
    }

    // ---------- Owner-only actions ----------
    const owner = await getOwner(req);
    if (!owner) return res.status(401).json({ error: 'Unauthorized' });

    if (req.method === 'GET') {
      const { data, error } = await supabase
        .from('enquiries')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(300);
      if (error) throw error;
      return res.status(200).json(data || []);
    }

    if (req.method === 'PUT') {
      const { id, status } = req.body || {};
      if (!id || !STATUSES.has(status)) return res.status(400).json({ error: 'Invalid status update.' });
      const { data, error } = await supabase
        .from('enquiries')
        .update({ status })
        .eq('id', id)
        .select('*')
        .single();
      if (error) throw error;
      return res.status(200).json(data);
    }

    if (req.method === 'DELETE') {
      const { id } = req.body || {};
      if (!id) return res.status(400).json({ error: 'Missing enquiry id.' });
      const { error } = await supabase.from('enquiries').delete().eq('id', id);
      if (error) throw error;
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API error:', err);
    return res.status(500).json({ error: 'Something went wrong. Please call or WhatsApp +91 63062 81618.' });
  }
}
