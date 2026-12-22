import supabase from './db-client.js';

const KINDS = new Set(['base', 'locality', 'route']);

function clean(value, max) {
  return String(value ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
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
      let query = supabase.from('service_areas').select('*').order('sort_order', { ascending: true }).order('id', { ascending: true });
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
      if (name.length < 2) return res.status(400).json({ error: 'Please enter the area name.' });
      const kind = KINDS.has(b.kind) ? b.kind : 'locality';
      const { data, error } = await supabase
        .from('service_areas')
        .insert({
          name,
          kind,
          note: clean(b.note, 200) || null,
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
      if (!b.id) return res.status(400).json({ error: 'Missing area id.' });
      const update = {};
      if (b.name !== undefined) {
        const name = clean(b.name, 80);
        if (name.length < 2) return res.status(400).json({ error: 'Please enter the area name.' });
        update.name = name;
      }
      if (b.kind !== undefined && KINDS.has(b.kind)) update.kind = b.kind;
      if (b.note !== undefined) update.note = clean(b.note, 200) || null;
      if (b.sort_order !== undefined && Number.isFinite(Number(b.sort_order))) update.sort_order = Number(b.sort_order);
      if (b.is_published !== undefined) update.is_published = Boolean(b.is_published);
      if (!Object.keys(update).length) return res.status(400).json({ error: 'Nothing to update.' });
      const { data, error } = await supabase.from('service_areas').update(update).eq('id', b.id).select('*').single();
      if (error) throw error;
      return res.status(200).json(data);
    }

    if (req.method === 'DELETE') {
      const { id } = req.body || {};
      if (!id) return res.status(400).json({ error: 'Missing area id.' });
      const { error } = await supabase.from('service_areas').delete().eq('id', id);
      if (error) throw error;
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API error:', err);
    return res.status(500).json({ error: err.message || 'Request failed.' });
  }
}
