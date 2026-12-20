module.exports = async function handler(req, res) {
  try {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

    let body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    delete body.id;
    delete body.created_at;

    for (let i = 0; i < 15; i++) {
      const r = await fetch(process.env.SUPABASE_URL + '/rest/v1/mazdoor', {
        method: 'POST',
        headers: {
          'apikey': process.env.SUPABASE_ANON_KEY,
          'Authorization': 'Bearer ' + process.env.SUPABASE_ANON_KEY,
          'Content-Type': 'application/json',
          'Prefer': 'return=representation'
        },
        body: JSON.stringify(body)
      });

      const data = await r.json().catch(() => ({}));
      if (r.ok) return res.status(200).json(data);

      const msg = JSON.stringify(data);
      const m = msg.match(/'([a-zA-Z0-9_]+)' column/) || msg.match(/column \"?([a-zA-Z0-9_]+)\"?/);
      if (m && body.hasOwnProperty(m[1])) {
        delete body[m[1]];
        continue;
      }
      return res.status(r.status).json({ error: data, sent: body });
    }
    return res.status(400).json({ error: 'Too many retries' });
  } catch (e) {
    return res.status(500).json({ error: String(e) });
  }
}
