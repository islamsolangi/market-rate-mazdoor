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
      const rate = Number(m.daily_rate || m.daily_wage || m.wage || m.rate || 0);
      return Object.assign({}, m, {
        id: m.id || (i + 1),
        name: m.name || '',
        skill: m.skill || m.category || '',
        category: m.category || m.skill || '',
        city: m.city || m.area || '',
        area: m.area || m.city || '',
        phone: m.phone || m.mobile || '',
        mobile: m.mobile || m.phone || '',
        daily_rate: rate,
        daily_wage: rate,
        wage: rate,
        rate: rate,
        price: rate,
        experience: m.experience || '0',
        description: m.description || '',
        photo: m.photo || m.image || '',
        image: m.image || m.photo || '',
        rating: Number(m.rating || 0),
        available: true,
        created_at: m.created_at || new Date().toISOString()
      });
    });

    return res.status(200).json(list);
  } catch (e) {
    return res.status(500).json({ error: String(e) });
  }
}
