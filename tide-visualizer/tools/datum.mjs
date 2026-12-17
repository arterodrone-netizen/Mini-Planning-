// Zéro des cartes des ports sans référence SHOM : plus basse mer astronomique sur 19 ans.
// Usage : node tools/datum.mjs   (modifie data/ports.json)
import { createTidePredictor } from '@neaps/tide-predictor';
import fs from 'fs';
const f = 'data/ports.json', d = JSON.parse(fs.readFileSync(f));
for (const p of d.ports) {
  if (p.ram && p.ram.nm != null) { delete p.z0; continue; }
  const pr = createTidePredictor(p.cons.map(([name, amplitude, phase]) => ({ name, amplitude, phase })));
  let min = Infinity;
  for (let y = 2020; y < 2039; y++) {
    for (const e of pr.getExtremesPrediction({ start: new Date(Date.UTC(y, 0, 1)), end: new Date(Date.UTC(y + 1, 0, 1)) }))
      if (e.low && e.level < min) min = e.level;
  }
  p.z0 = Math.round(-min * 100) / 100;
  console.log(p.name, p.z0);
}
fs.writeFileSync(f, JSON.stringify(d));
