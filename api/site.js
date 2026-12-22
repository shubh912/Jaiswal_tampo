import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const [profileRes, areasRes, vehiclesRes, faqsRes, testimonialsRes] = await Promise.all([
      supabase.from('business_profile').select('*').eq('id', 1).maybeSingle(),
      supabase
        .from('service_areas')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })
        .order('id', { ascending: true }),
      supabase
        .from('vehicles')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })
        .order('id', { ascending: true }),
      supabase
        .from('faqs')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })
        .order('id', { ascending: true }),
      supabase
        .from('testimonials')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false }),
    ]);

    const results = [profileRes, areasRes, vehiclesRes, faqsRes, testimonialsRes];
    const errors = results.map((r) => r.error).filter(Boolean);
    if (errors.length) console.error('site query errors:', errors.map((e) => e.message));
    if (errors.length === results.length) throw new Error('Database unavailable');

    // Always serve fresh data: the owner edits hours, testimonials, service
    // areas and gallery items from the dashboard and expects changes to appear
    // on the public website immediately.
    res.setHeader('Cache-Control', 'no-store, max-age=0');
    res.setHeader('CDN-Cache-Control', 'no-store');
    return res.status(200).json({
      profile: profileRes.data || null,
      areas: areasRes.data || [],
      vehicles: vehiclesRes.data || [],
      faqs: faqsRes.data || [],
      testimonials: testimonialsRes.data || [],
    });
  } catch (err) {
    console.error('API error:', err);
    return res.status(500).json({ error: 'Could not load site data.' });
  }
}
