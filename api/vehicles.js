import supabase from './db-client.js';

function clean(value, max) {
  return String(value ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

function validImageUrl(value) {
  const url = clean(value, 400);
  if (url.startsWith('/images/') || /^https:\/\//i.test(url)) return url;
  return null;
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
      let query = supabase.from('vehicles').select('*').order('sort_order', { ascending: true }).order('id', { ascending: true });
      if (wantsAll) {
        const owner = await getOwner(req);
        if (!owner) return res.status(401).json({ error: 'Unauthorized' });
      } else {
        query = query.eq('is_published', true);
      }
      const { data, error } = await query;
      if (error) throw error;
      return res.status(200).json(data || []);
    }

    const owner = await getOwner(req);
    if (!owner) return res.status(401).json({ error: 'Unauthorized' });

    if (req.method === 'POST') {
      const b = req.body || {};
      const name = clean(b.name, 80);
      const imageUrl = validImageUrl(b.image_url);
      if (name.length < 2) return res.status(400).json({ error: 'Please enter a vehicle name.' });
      if (!imageUrl) return res.status(400).json({ error: 'Please upload an image or enter a valid image URL.' });
      const { data, error } = await supabase
        .from('vehicles')
        .insert({
          name,
          description: clean(b.description, 300) || null,
          image_url: imageUrl,
          alt_text: clean(b.alt_text, 160) || name,
          sort_order: Number.isFinite(Number(b.sort_order)) ? Number(b.sort_order) : 50,
          is_published: b.is_published === undefined ? true : Boolean(b.is_published),
        })
        .select('*')
        .single();
      if (error) throw error;
      return res.status(201).json(data);
    }

    if (req.method === 'PUT') {
      const b = req.body || {};
      if (!b.id) return res.status(400).json({ error: 'Missing vehicle id.' });
      const update = {};
      if (b.name !== undefined) {
        const name = clean(b.name, 80);
        if (name.length < 2) return res.status(400).json({ error: 'Please enter a vehicle name.' });
        update.name = name;
      }
      if (b.description !== undefined) update.description = clean(b.description, 300) || null;
      if (b.alt_text !== undefined) update.alt_text = clean(b.alt_text, 160) || null;
      if (b.image_url !== undefined) {
        const imageUrl = validImageUrl(b.image_url);
        if (!imageUrl) return res.status(400).json({ error: 'Please enter a valid image URL.' });
        update.image_url = imageUrl;
      }
      if (b.sort_order !== undefined && Number.isFinite(Number(b.sort_order))) update.sort_order = Number(b.sort_order);
      if (b.is_published !== undefined) update.is_published = Boolean(b.is_published);
      if (!Object.keys(update).length) return res.status(400).json({ error: 'Nothing to update.' });
      const { data, error } = await supabase.from('vehicles').update(update).eq('id', b.id).select('*').single();
      if (error) throw error;
      return res.status(200).json(data);
    }

    if (req.method === 'DELETE') {
      const { id } = req.body || {};
      if (!id) return res.status(400).json({ error: 'Missing vehicle id.' });
      const { error } = await supabase.from('vehicles').delete().eq('id', id);
      if (error) throw error;
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API error:', err);
    return res.status(500).json({ error: err.message || 'Request failed.' });
  }
}
