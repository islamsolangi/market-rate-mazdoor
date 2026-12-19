module.exports = async function handler(req, res) {
  const r = await fetch(`${process.env.SUPABASE_URL}/rest/v1/mazdoor?select=*&order=created_at.desc`, {
    headers: {
      'apikey': process.env.SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${process.env.SUPABASE_ANON_KEY}`
    }
  });
  const data = await r.json().catch(() => ([]));
  if (!r.ok) return res.status(r.status).json({ error: data });
  return res.status(200).json(data);
}
