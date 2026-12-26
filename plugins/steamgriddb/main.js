const API = 'https://www.steamgriddb.com/api/v2';

async function api(path) {
  const { token } = await estrade.settings();
  if (!token) return [];
  const r = await estrade.fetch(API + path, { type: 'json', headers: { Authorization: `Bearer ${token}` } });
  if (r.status === 401) throw new Error('SteamGridDB refused the API key');
  return r.ok && r.data && Array.isArray(r.data.data) ? r.data.data : [];
}

estrade.covers.provide(async (game) => {
  const filter = '?dimensions=600x900&mimes=image/png,image/jpeg&types=static';
  let grids = game.steam ? await api(`/grids/steam/${game.steam}${filter}`) : [];
  if (!grids.length) {
    const [hit] = await api(`/search/autocomplete/${encodeURIComponent(game.name)}`);
    // A wrong cover is worse than none: the names must match
    const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
    if (!hit || plain(hit.name) !== plain(game.name)) return null;
    grids = await api(`/grids/game/${hit.id}${filter}`);
  }
  return grids.length ? grids[0].url : null;
});
