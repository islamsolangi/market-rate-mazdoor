module.exports = async function handler(req, res) {
  try {
    const r = await fetch(process.env.SUPABASE_URL + '/rest/v1/mazdoor?select=*', {
      headers: {
        'apikey': process.env.SUPABASE_ANON_KEY,
        'Authorization': 'Bearer ' + process.env.SUPABASE_ANON_KEY
      }
    });
    const data = await r.json().catch(() => ([]));
    if (!r.ok) return res.status(r.status).json({ error: data });

    const list = (Array.isArray(data) ? data : []).map(function (m, i) {
      return {
        id: String(m.id || (i + 1)),
        name: m.name || '',
        skill: m.skill || '',
        city: m.city || '',
        phone: String(m.phone || ''),
        daily_rate: Number(m.daily_rate || 0),
        experience: Number(m.experience || 0),
        created_at: m.created_at || new Date().toISOString()
      };
    });

    return res.status(200).json(list);
  } catch (e) {
    return res.status(500).json({ error: String(e) });
  }
}
