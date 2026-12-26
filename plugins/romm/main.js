// RomM platform slug -> Estrade console code
const CONSOLES = {
  nes: 'nes', famicom: 'nes', snes: 'snes', sfam: 'snes', n64: 'n64', ngc: 'gc', wii: 'wii', wiiu: 'wiiu', switch: 'switch',
  gb: 'gb', gbc: 'gbc', gba: 'gba', nds: 'ds', '3ds': '3ds', new3ds: '3ds',
  psx: 'ps1', ps: 'ps1', ps2: 'ps2', ps3: 'ps3', psp: 'psp', xbox360: 'x360',
  genesis: 'md', 'genesis-slash-megadrive': 'md', sms: 'sms', gamegear: 'gg', saturn: 'saturn', dc: 'dc',
  tg16: 'pce', 'turbografx16--1': 'pce', arcade: 'arcade',
};
const fr = estrade.info.lang === 'fr';

async function login() {
  const { server, token } = await estrade.settings();
  if (!server || !token) throw new Error(fr ? 'Remplis d’abord l’adresse et le jeton dans les réglages.' : 'Fill in the address and the token in the settings first.');
  return { server, headers: { Authorization: `Bearer ${token.trim()}` } };
}

estrade.library.provide({
  async list() {
    const { server, headers } = await login();
    const games = [], PAGE = 500;
    for (let offset = 0; offset < 20000; offset += PAGE) {
      const r = await estrade.fetch(`${server}/api/roms?limit=${PAGE}&offset=${offset}&order_by=name&with_provider_metadata=false`, { type: 'json', headers });
      if (r.status === 401 || r.status === 403) throw new Error(fr ? 'RomM a refusé le jeton.' : 'RomM refused the token.');
      if (!r.ok || !r.data || !Array.isArray(r.data.items)) throw new Error(fr ? `RomM a répondu ${r.status}.` : `RomM answered ${r.status}.`);
      for (const g of r.data.items) {
        // A game made of several files would arrive as a .zip the emulator cannot read
        if (g.missing_from_fs || g.has_multiple_files) continue;
        games.push({ id: JSON.stringify([g.id, g.fs_name]), name: g.name || g.fs_name_no_tags, console: CONSOLES[g.platform_slug] || CONSOLES[g.platform_fs_slug] || g.platform_display_name, file: g.fs_name, size: g.fs_size_bytes });
      }
      if (r.data.items.length < PAGE) break;
    }
    return games;
  },
  async download(id) {
    const { server, headers } = await login(), [rom, name] = JSON.parse(id);
    return { url: `${server}/api/roms/${rom}/content/${encodeURIComponent(name)}`, headers };
  },
});
