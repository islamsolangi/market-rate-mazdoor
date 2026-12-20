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

    const list = (Array.isArray(data) ? data : []).map(function (m) {
      return {
        id: m.id || '',
        name: m.name || '',
        skill: m.skill || m.category || '',
        city: m.city || m.area || '',
        phone: m.phone || m.mobile || '',
        daily_rate: Number(m.daily_rate || m.daily_wage || m.wage || 0),
        daily_wage: Number(m.daily_wage || m.daily_rate || m.wage || 0),
        wage: Number(m.wage || m.daily_rate || m.daily_wage || 0),
        experience: m.experience || '',
        created_at: m.created_at || ''
      };
    });

    return res.status(200).json(list);
  } catch (e) {
    return res.status(500).json({ error: String(e) });
  }
}
