import { BIOME_RLE } from './biomedata.js';

// Décors : M tempéré, D désert, S steppe/savane, T tropical, B boréal, N toundra, P polaire
export const BIOMES = {
  M: { name: 'Tempéré' }, D: { name: 'Désert' }, S: { name: 'Steppe' }, T: { name: 'Tropical' },
  B: { name: 'Boréal' }, N: { name: 'Toundra' }, P: { name: 'Polaire' },
};
const W = 720, H = 360;
let grid = null;
function decode() {
  grid = new Uint8Array(W * H);
  const rows = BIOME_RLE.split('|');
  for (let r = 0; r < H; r++) {
    const s = rows[r];
    let c = 0;
    for (let i = 0; i < s.length;) {
      const ch = s.charCodeAt(i++);
      let n = 0;
      while (i < s.length && s.charCodeAt(i) >= 48 && s.charCodeAt(i) <= 57) n = n * 10 + (s.charCodeAt(i++) - 48);
      n = n || 1;
      grid.fill(ch, r * W + c, r * W + c + n);
      c += n;
    }
  }
}
const cell = (r, c) => grid[r * W + ((c % W) + W) % W];

// Décor du lieu ; en mer ou sur une côte non couverte, le décor le plus fréquent alentour (≈ 300 km)
export function biomeAt(lat, lon) {
  if (!grid) decode();
  const r0 = Math.min(H - 1, Math.max(0, Math.floor((lat + 90) / 0.5)));
  const c0 = Math.floor((((lon + 180) % 360 + 360) % 360) / 0.5);
  const v = cell(r0, c0);
  if (v !== 46) return String.fromCharCode(v);
  for (let k = 1; k <= 6; k++) {
    const cnt = {};
    let best = null;
    for (let dr = -k; dr <= k; dr++) for (let dc = -k; dc <= k; dc++) {
      if (Math.max(Math.abs(dr), Math.abs(dc)) !== k) continue;
      const r = r0 + dr;
      if (r < 0 || r >= H) continue;
      const x = cell(r, c0 + dc);
      if (x === 46) continue;
      cnt[x] = (cnt[x] || 0) + 1;
      if (!best || cnt[x] > cnt[best]) best = x;
    }
    if (best) return String.fromCharCode(best);
  }
  return 'M';
}
