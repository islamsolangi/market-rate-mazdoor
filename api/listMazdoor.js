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
      const skill = m.skill || m.profession || m.trade || m.category || '';
      const city = m.city || m.area || m.village || m.location || '';
      const phone = String(m.phone || m.mobile || m.whatsapp || '');
      const rate = Number(m.daily_rate || m.dailyRate || m.wage || m.rate || 0);
      const exp = Number(m.experience || m.experienceYears || m.years || 0);
      const created = m.created_at || m.createdAt || new Date().toISOString();

      return {
        id: String(m.id || (i + 1)),
        name: m.name || '',
        skill: skill,
        profession: skill,
        trade: skill,
        category: skill,
        city: city,
        area: city,
        village: city,
        location: city,
        phone: phone,
        mobile: phone,
        whatsapp: phone,
        daily_rate: rate,
        dailyRate: rate,
        wage: rate,
        rate: rate,
        experience: exp,
        experienceYears: exp,
        years: exp,
        description: m.description || '',
        note: m.description || '',
        created_at: created,
        createdAt: created
      };
    });

    return res.status(200).json(list);
  } catch (e) {
    return res.status(500).json({ error: String(e) });
  }
}
