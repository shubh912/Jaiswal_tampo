import supabase from './db-client.js';

function clean(value, max) {
  return String(value ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

function parseRating(value) {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= 5 ? n : null;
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
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const wantsAll = String(req.query.all || '') === '1';
      if (wantsAll) {
        const owner = await getOwner(req);
        if (!owner) return res.status(401).json({ error: 'Unauthorized' });
        const { data, error } = await supabase.from('testimonials').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        return res.status(200).json(data || []);
      }
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return res.status(200).json(data || []);
    }

    const owner = await getOwner(req);
    if (!owner) return res.status(401).json({ error: 'Unauthorized' });

    if (req.method === 'POST') {
      const b = req.body || {};
      const author = clean(b.author_name, 60);
      const quote = clean(b.quote, 600);
      if (author.length < 2) return res.status(400).json({ error: 'Please enter the customer name.' });
      if (quote.length < 10) return res.status(400).json({ error: 'Please enter the feedback text (at least 10 characters).' });
      const { data, error } = await supabase
        .from('testimonials')
        .insert({
          author_name: author,
          location: clean(b.location, 60) || null,
          rating: parseRating(b.rating),
          quote,
          is_published: Boolean(b.is_published),
        })
        .select('*')
        .single();
      if (error) throw error;
      return res.status(201).json(data);
    }

    if (req.method === 'PUT') {
      const b = req.body || {};
      if (!b.id) return res.status(400).json({ error: 'Missing testimonial id.' });
      const update = {};
      if (b.author_name !== undefined) {
        const author = clean(b.author_name, 60);
        if (author.length < 2) return res.status(400).json({ error: 'Please enter the customer name.' });
        update.author_name = author;
      }
      if (b.location !== undefined) update.location = clean(b.location, 60) || null;
      if (b.rating !== undefined) update.rating = parseRating(b.rating);
      if (b.quote !== undefined) {
        const quote = clean(b.quote, 600);
        if (quote.length < 10) return res.status(400).json({ error: 'Please enter the feedback text (at least 10 characters).' });
        update.quote = quote;
      }
      if (b.is_published !== undefined) update.is_published = Boolean(b.is_published);
      if (!Object.keys(update).length) return res.status(400).json({ error: 'Nothing to update.' });
      const { data, error } = await supabase.from('testimonials').update(update).eq('id', b.id).select('*').single();
      if (error) throw error;
      return res.status(200).json(data);
    }

    if (req.method === 'DELETE') {
      const { id } = req.body || {};
      if (!id) return res.status(400).json({ error: 'Missing testimonial id.' });
      const { error } = await supabase.from('testimonials').delete().eq('id', id);
      if (error) throw error;
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API error:', err);
    return res.status(500).json({ error: err.message || 'Request failed.' });
  }
}
