module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const r = await fetch(`${process.env.SUPABASE_URL}/rest/v1/mazdoor`, {
    method: 'POST',
    headers: {
      'apikey': process.env.SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${process.env.SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    },
    body: JSON.stringify(req.body)
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) return res.status(r.status).json(data);
  return res.status(200).json(data);
}
