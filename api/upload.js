import supabase from './db-client.js';

const ALLOWED = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
};
const MAX_BYTES = 4 * 1024 * 1024;

async function getOwner(req) {
  const token = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) return null;
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data?.user) return null;
  return data.user;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const owner = await getOwner(req);
    if (!owner) return res.status(401).json({ error: 'Unauthorized' });

    const { fileName, fileBase64, contentType } = req.body || {};
    if (!fileBase64 || typeof fileBase64 !== 'string') return res.status(400).json({ error: 'No image was received.' });
    if (!ALLOWED[contentType]) return res.status(400).json({ error: 'Please upload a JPG, PNG, WebP or AVIF image.' });

    const buffer = Buffer.from(fileBase64, 'base64');
    if (!buffer.length) return res.status(400).json({ error: 'The image file is empty.' });
    if (buffer.length > MAX_BYTES) return res.status(400).json({ error: 'Image is larger than 4 MB. Please upload a smaller image.' });

    const safeBase = String(fileName || 'gallery')
      .replace(/\.[a-zA-Z0-9]+$/, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'gallery';
    const path = `gallery/${Date.now()}-${safeBase}.${ALLOWED[contentType]}`;

    const { error } = await supabase.storage.from('site-media').upload(path, buffer, {
      contentType,
      upsert: false,
      cacheControl: '31536000',
    });
    if (error) throw error;

    const { data } = supabase.storage.from('site-media').getPublicUrl(path);
    return res.status(200).json({ url: data.publicUrl });
  } catch (err) {
    console.error('Upload error:', err);
    return res.status(500).json({ error: 'Image upload failed. Please try again.' });
  }
}
