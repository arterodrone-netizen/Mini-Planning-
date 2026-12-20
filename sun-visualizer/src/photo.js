// Mode Photo : calculs (lumières du jour, alignements, éclipses, étoiles filantes, Voie lactée, constellations)
import { sunHorizontal, sunEquatorial, localSiderealDeg, equToHorizontal, localToUtc, tzOffsetMinutes, analyseDay } from './astro.js';
import { moonHorizontal, moonEcliptic, sunEclipticLon, findPhase, analyseMoon } from './moon.js';
import { SHOWERS, DEEP } from './deepsky.js';
import { CLINES } from './constlines.js';

const D2R = Math.PI / 180, R2D = 180 / Math.PI;
const norm360 = (x) => ((x % 360) + 360) % 360;
const angDiff = (a, b) => ((a - b + 540) % 360) - 180;
const DAY = 86400000;
const offOf = (place) => Math.round(place.lon / 15) * 60;

export function localYMD(place, utc) {
  const off = place.tz ? tzOffsetMinutes(place.tz, utc) : offOf(place);
  const d = new Date(utc + off * 60000);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), wd: d.getUTCDay(), min: d.getUTCHours() * 60 + d.getUTCMinutes() };
}
const toUtc = (place, y, m, d, min) => localToUtc(y, m, d, min, place.tz, offOf(place));

// ---------- Horizon réel (enregistré par l'utilisateur) ----------
// profil : 180 cases de 2°, hauteur de l'horizon en degrés (null = pas mesuré)
export function horizonAlt(prof, az) {
  if (!prof) return 0;
  const n = prof.length, x = norm360(az) / (360 / n);
  const i = Math.floor(x) % n, j = (i + 1) % n, f = x - Math.floor(x);
  const a = prof[i], b = prof[j];
  if (a == null && b == null) return 0;
  if (a == null) return b;
  if (b == null) return a;
  return a + (b - a) * f;
}
// comble les trous (interpolation circulaire) et lisse légèrement
export function finishHorizon(raw) {
  const n = raw.length, idx = [];
  for (let i = 0; i < n; i++) if (raw[i] != null) idx.push(i);
  if (idx.length < 3) return null;
  const out = new Array(n);
  for (let i = 0; i < n; i++) {
    if (raw[i] != null) { out[i] = raw[i]; continue; }
    let a = idx[idx.length - 1], b = idx[0];
    for (const k of idx) { if (k < i) a = k; else { b = k; break; } }
    const da = (i - a + n) % n, db = (b - i + n) % n;
    out[i] = (raw[a] * db + raw[b] * da) / (da + db);
  }
  return out.map((v, i) => +((out[(i + n - 1) % n] + 2 * v + out[(i + 1) % n]) / 4).toFixed(2));
}

// instant où un astre franchit la hauteur « h(az) » (montant ou descendant) entre t0 et t1, par dichotomie
function crossAt(pos, t0, t1, hf, rising) {
  let a = t0, b = t1;
  for (let k = 0; k < 16; k++) {
    const m = (a + b) / 2, p = pos(m), up = p.alt > hf(p.az);
    if (up === rising) b = m; else a = m;
  }
  const t = (a + b) / 2;
  return { t, ...pos(t) };
}
// tous les passages d'un astre sur l'horizon (réel ou plat) dans la journée locale
function crossings(pos, place, y, m, d, hf, stepMin) {
  const out = [];
  const t0 = toUtc(place, y, m, d, 0);
  let prev = pos(t0), pu = prev.alt > hf(prev.az);
  for (let min = stepMin; min <= 1440; min += stepMin) {
    const t = t0 + min * 60000, p = pos(t), u = p.alt > hf(p.az);
    if (u !== pu) out.push({ rising: u, ...crossAt(pos, t - stepMin * 60000, t, hf, u) });
    pu = u;
  }
  return out;
}
const sunPos = (place) => (t) => sunHorizontal(t, place.lat, place.lon);
const moonPos = (place) => (t) => { const m = moonHorizontal(t, place.lat, place.lon); return { alt: m.alt, az: m.az, illum: m.illum }; };

// ---------- Lumières d'une journée ----------
export function dayLights(y, m, d, place, prof) {
  const A = analyseDay(y, m, d, place), M = analyseMoon(y, m, d, place);
  const t = (min) => (min == null ? null : toUtc(place, y, m, d, min));
  const sunAz = (tt) => (tt == null ? null : sunHorizontal(tt, place.lat, place.lon).az);
  const out = {
    polarDay: A.polarDay, polarNight: A.polarNight,
    blueAm: [t(A.civilDawn), t(A.blueStartMorning)], goldAm: [t(A.blueStartMorning), t(A.goldenEndMorning)],
    goldPm: [t(A.goldenStartEvening), t(A.blueEndEvening)], bluePm: [t(A.blueEndEvening), t(A.civilDusk)],
    sunrise: t(A.sunrise), sunset: t(A.sunset), riseAz: A.sunriseAz, setAz: A.sunsetAz,
    moonrise: t(M.rise), moonset: t(M.set), moonRiseAz: M.riseAz, moonSetAz: M.setAz,
  };
  out.goldAmAz = sunAz(out.goldAm[0]); out.goldPmAz = sunAz(out.goldPm[1]);
  out.blueAmAz = sunAz(out.blueAm[0]); out.bluePmAz = sunAz(out.bluePm[1]);
  if (out.moonrise != null || out.moonset != null) {
    const mm = moonHorizontal(out.moonrise ?? out.moonset, place.lat, place.lon);
    out.moonIllum = mm.illum;
  }
  // avec l'horizon réel : lever et coucher derrière le relief
  if (prof) {
    const hf = (az) => horizonAlt(prof, az);
    const cs = crossings(sunPos(place), place, y, m, d, hf, 10);
    const r = cs.find((c) => c.rising), s = cs.find((c) => !c.rising);
    out.realRise = r ? r.t : null; out.realSet = s ? s.t : null;
    const cm = crossings(moonPos(place), place, y, m, d, hf, 10);
    const mr = cm.find((c) => c.rising), ms = cm.find((c) => !c.rising);
    out.realMoonrise = mr ? mr.t : null; out.realMoonset = ms ? ms.t : null;
  }
  return out;
}

// ---------- Alignements ----------
// Dates (12 prochains mois) où le Soleil ou la Lune se lève / se couche dans la direction visée.
// az, alt : direction visée (alt = hauteur du sommet du repère ou de l'horizon)
export function findAlignments(place, az, alt, fromUtc, days = 366, onProgress) {
  const hf = () => alt;
  const res = [];
  const L0 = localYMD(place, fromUtc);
  const base = Date.UTC(L0.y, L0.m - 1, L0.d);
  const sp = sunPos(place), mp = moonPos(place);
  for (let k = 0; k < days; k++) {
    const dd = new Date(base + k * DAY), y = dd.getUTCFullYear(), m = dd.getUTCMonth() + 1, d = dd.getUTCDate();
    for (const [body, pos, step, tol] of [['sun', sp, 20, 1.2], ['moon', mp, 20, 2.5]]) {
      for (const c of crossings(pos, place, y, m, d, hf, step)) {
        const dA = angDiff(c.az, az);
        if (Math.abs(dA) > tol) continue;
        if (c.t < fromUtc) continue;
        res.push({ body, rising: c.rising, t: c.t, az: c.az, dAz: dA, illum: body === 'moon' ? moonHorizontal(c.t, place.lat, place.lon).illum : 1 });
      }
    }
    if (onProgress && k % 30 === 29) onProgress(k / days);
  }
  // Soleil : il repasse plusieurs jours de suite près de la direction, on garde le meilleur de chaque série
  const best = [];
  for (const r of res.sort((a, b) => a.t - b.t)) {
    const last = best.findLast((b) => b.body === r.body && b.rising === r.rising);
    if (r.body === 'sun' && last && r.t - last.t < 4 * DAY) {
      if (Math.abs(r.dAz) < Math.abs(last.dAz)) best[best.indexOf(last)] = r;
      continue;
    }
    best.push(r);
  }
  return best.sort((a, b) => a.t - b.t);
}

// ---------- Éclipses ----------
const R_E = 6378.14, AU = 149597870.7;
function sunSemi(t) {
  const doy = (t / DAY) % 365.25;
  return 0.26656 * (1 + 0.0167 * Math.cos(((doy - 3) / 365.25) * 2 * Math.PI)); // degrés
}
// fraction de la surface du Soleil couverte (deux disques de rayons R et r, distance c)
export function obscuration(R, r, c) {
  if (c >= R + r) return 0;
  if (c <= Math.abs(R - r)) return r >= R ? 1 : (r * r) / (R * R);
  const a = Math.acos((c * c + R * R - r * r) / (2 * c * R)), b = Math.acos((c * c + r * r - R * R) / (2 * c * r));
  const A = R * R * a + r * r * b - 0.5 * Math.sqrt(Math.max(0, (-c + R + r) * (c + R - r) * (c - R + r) * (c + R + r)));
  return A / (Math.PI * R * R);
}
function sepDeg(ra1, de1, ra2, de2) {
  const c = Math.sin(de1 * D2R) * Math.sin(de2 * D2R) + Math.cos(de1 * D2R) * Math.cos(de2 * D2R) * Math.cos((ra1 - ra2) * D2R);
  return Math.acos(Math.max(-1, Math.min(1, c))) * R2D;
}
// Éclipse de Lune : géométrie de l'ombre de la Terre (Meeus), au moment le plus proche du centre de l'ombre
export function lunarAt(t) {
  const ec = moonEcliptic(t), sl = sunEclipticLon(t);
  const dl = angDiff(ec.lon, sl + 180) * Math.cos(ec.lat * D2R);
  const sep = Math.hypot(dl, ec.lat);
  const pm = Math.asin(R_E / ec.dist) * R2D, ps = 0.00244, ss = sunSemi(t), sm = Math.asin(1737.4 / ec.dist) * R2D;
  const ru = 1.02 * (pm + ps - ss), rp = 1.02 * (pm + ps + ss);
  return { sep, dl, db: ec.lat, ru, rp, sm, um: (ru + sm - sep) / (2 * sm), pm: (rp + sm - sep) / (2 * sm) };
}
function minimize(f, a, b, it = 40) {
  for (let k = 0; k < it; k++) {
    const m1 = a + (b - a) / 3, m2 = b - (b - a) / 3;
    if (f(m1) < f(m2)) b = m2; else a = m1;
  }
  return (a + b) / 2;
}
export function findEclipses(place, fromUtc, months = 24) {
  const out = [];
  let t = fromUtc - 20 * DAY;
  const end = fromUtc + months * 30.6 * DAY;
  // pleines Lunes : éclipses de Lune
  while (t < end) {
    const fm = findPhase(t, 180, 1);
    if (!fm || fm > end) break;
    t = fm + 2 * DAY;
    const tm = minimize((x) => lunarAt(x).sep, fm - 6 * 3600000, fm + 6 * 3600000);
    const g = lunarAt(tm);
    if (g.pm <= 0) continue;
    const kind = g.um >= 1 ? 'total' : g.um > 0 ? 'partial' : 'penumbral';
    // début et fin de la phase dans l'ombre (ou la pénombre)
    const lim = kind === 'penumbral' ? (x) => lunarAt(x).pm > 0 : (x) => lunarAt(x).um > 0;
    const edge = (dir) => { let a = tm, b = tm + dir * 5 * 3600000; for (let k = 0; k < 30; k++) { const m = (a + b) / 2; if (lim(m)) a = m; else b = m; } return a; };
    const t0 = edge(-1), t1 = edge(1);
    const altAt = (x) => moonHorizontal(x, place.lat, place.lon).alt;
    const amax = altAt(tm), a0 = altAt(t0), a1 = altAt(t1);
    const vis = amax > 0 ? 'max' : a0 > 0 || a1 > 0 ? 'part' : 'none';
    out.push({ type: 'lunar', kind, t: tm, t0, t1, mag: kind === 'penumbral' ? g.pm : g.um, vis, alt: amax, az: moonHorizontal(tm, place.lat, place.lon).az });
  }
  // nouvelles Lunes : éclipses de Soleil (vues d'ici : part du Soleil cachée)
  t = fromUtc - 20 * DAY;
  while (t < end) {
    const nm = findPhase(t, 0, 1);
    if (!nm || nm > end) break;
    t = nm + 2 * DAY;
    const ec = moonEcliptic(nm);
    if (Math.abs(ec.lat) > 1.6) continue;
    // géométrie globale : distance de l'axe de l'ombre au centre de la Terre (rayons terrestres)
    const geo = (x) => { const e = moonEcliptic(x), sl = sunEclipticLon(x); return Math.hypot(angDiff(e.lon, sl) * Math.cos(e.lat * D2R), e.lat); };
    const tg = minimize(geo, nm - 8 * 3600000, nm + 8 * 3600000);
    const eg = moonEcliptic(tg), gamma = (eg.dist * Math.sin(geo(tg) * D2R)) / R_E;
    if (gamma > 1.57) continue; // la pénombre manque la Terre
    const mSemiSurf = Math.asin(1737.4 / (eg.dist - R_E)) * R2D;
    const kind = gamma < 0.997 ? (mSemiSurf > sunSemi(tg) ? 'total' : 'annular') : 'partial';
    // vue d'ici
    const loc = (x) => {
      const s = sunEquatorial(x), mo = moonHorizontal(x, place.lat, place.lon);
      const sh = equToHorizontal(s.ra, s.dec, localSiderealDeg(x, place.lon), place.lat);
      return { c: sepDeg(s.ra, s.dec, mo.ra, mo.dec), r: mo.semi, alt: sh.alt, az: sh.az };
    };
    let best = null;
    for (let x = tg - 4 * 3600000; x <= tg + 4 * 3600000; x += 120000) {
      const L = loc(x);
      const ob = L.alt > -0.8 ? obscuration(sunSemi(x), L.r, L.c) : 0;
      if (ob > 0 && (!best || ob > best.ob)) best = { t: x, ob, alt: L.alt, az: L.az };
    }
    if (best) {
      const tb = minimize((x) => { const L = loc(x); return L.alt > -0.8 ? -obscuration(sunSemi(x), L.r, L.c) : 1; }, best.t - 120000, best.t + 120000, 30);
      const L = loc(tb), ob = L.alt > -0.8 ? obscuration(sunSemi(tb), L.r, L.c) : best.ob;
      if (ob >= best.ob) best = { t: tb, ob, alt: L.alt, az: L.az };
    }
    out.push({ type: 'solar', kind, t: best ? best.t : tg, mag: best ? best.ob : 0, vis: best && best.ob > 0.005 ? 'max' : 'none', alt: best ? best.alt : null, az: best ? best.az : null });
  }
  return out.filter((e) => (e.t1 || e.t) >= fromUtc).sort((a, b) => a.t - b.t);
}

// ---------- Nuits : obscurité et Lune (échantillons toutes les 20 min) ----------
const nightCache = new Map();
export function nightsAhead(place, fromUtc, n) {
  const L0 = localYMD(place, fromUtc - 12 * 3600000);
  const key = place.lat + ',' + place.lon + '/' + L0.y + '-' + L0.m + '-' + L0.d + '/' + n;
  if (nightCache.has(key)) return nightCache.get(key);
  const base = Date.UTC(L0.y, L0.m - 1, L0.d), out = [];
  for (let k = 0; k < n; k++) {
    const dd = new Date(base + k * DAY), y = dd.getUTCFullYear(), m = dd.getUTCMonth() + 1, d = dd.getUTCDate();
    const t0 = toUtc(place, y, m, d, 720), S = [];
    for (let i = 0; i <= 72; i++) {
      const t = t0 + i * 1200000, s = sunHorizontal(t, place.lat, place.lon);
      if (s.geoAlt < -12) S.push({ t, sun: s.geoAlt, lst: localSiderealDeg(t, place.lon) });
    }
    out.push({ y, m, d, t0, S });
  }
  nightCache.set(key, out);
  if (nightCache.size > 6) nightCache.delete(nightCache.keys().next().value);
  return out;
}

// ---------- Étoiles filantes : les pics des 12 prochains mois ----------
export function showersAhead(place, fromUtc) {
  const L = localYMD(place, fromUtc), out = [];
  for (const s of SHOWERS) {
    let y = L.y;
    if (Date.UTC(y, s.peak[0] - 1, s.peak[1]) < Date.UTC(L.y, L.m - 1, L.d) - 2 * DAY) y++;
    // nuit du pic : du soir du jour indiqué au matin suivant ; meilleur moment : radiant haut, nuit noire
    const t0 = toUtc(place, y, s.peak[0], s.peak[1], 1080);
    let best = null, moonAlt = -90, illum = 0;
    for (let i = 0; i <= 42; i++) {
      const t = t0 + i * 1200000, sun = sunHorizontal(t, place.lat, place.lon).geoAlt;
      if (sun > -12) continue;
      const h = equToHorizontal(s.ra, s.dec, localSiderealDeg(t, place.lon), place.lat);
      const mo = moonHorizontal(t, place.lat, place.lon);
      const moonK = mo.alt > 0 ? mo.illum : 0;
      const f = Math.max(0, Math.sin(h.alt * D2R)) * (1 - 0.7 * moonK);
      if (!best || f > best.f) { best = { f, t, alt: h.alt, az: h.az }; moonAlt = mo.alt; illum = mo.illum; }
    }
    const moon = !best || moonAlt <= 0 || illum < 0.25 ? 0 : illum < 0.6 ? 1 : 2;
    const rate = best ? Math.round(s.zhr * Math.max(0, Math.sin(Math.max(0, best.alt) * D2R)) * (1 - 0.6 * (moon / 2))) : 0;
    out.push({ ...s, y, t: best ? best.t : t0, best, moon, illum, rate, visible: !!best && best.alt > 10 });
  }
  return out.sort((a, b) => a.t - b.t);
}

// ---------- Voie lactée : périodes où le centre galactique est bien placé, sans Lune ----------
const MW = DEEP.find((o) => o.id === 'MW');
export function milkyWayWindows(place, fromUtc, days = 365) {
  const N = nightsAhead(place, fromUtc, days), good = [];
  for (const n of N) {
    let a = null, b = null, maxAlt = -90, bestT = null;
    for (const q of n.S) {
      if (q.sun > -16) continue;
      const h = equToHorizontal(MW.ra, MW.dec, q.lst, place.lat);
      if (h.alt < 10) continue;
      const mo = moonHorizontal(q.t, place.lat, place.lon);
      if (mo.alt > -2 && mo.illum > 0.15) continue;
      if (a == null) a = q.t;
      b = q.t;
      if (h.alt > maxAlt) { maxAlt = h.alt; bestT = q.t; }
    }
    if (a != null && b - a >= 40 * 60000) good.push({ ...n, a, b, maxAlt, bestT });
  }
  // nuits consécutives regroupées en périodes
  const win = [];
  for (const g of good) {
    const w = win[win.length - 1];
    if (w && g.t0 - w.last.t0 <= 1.5 * DAY) { w.last = g; w.n++; if (g.maxAlt > w.best.maxAlt + 0.5 || (g.b - g.a) > (w.best.b - w.best.a) + 1800000) w.best = g; } else win.push({ first: g, last: g, best: g, n: 1 });
  }
  return win;
}

// ---------- Constellations ----------
// [abréviation, nom, étoile la plus brillante, une phrase]
export const CONSTS = [
  ['UMa', 'Grande Ourse', 'Alioth', 'Zeus changea la nymphe Callisto en ourse et la plaça au ciel ; sa « casserole » est le repère le plus connu du ciel du nord.'],
  ['UMi', 'Petite Ourse', 'l’étoile Polaire', 'Le bout de sa queue est l’étoile Polaire, qui montre le nord depuis des siècles.'],
  ['Cas', 'Cassiopée', 'Schédar', 'La reine vaniteuse, punie et assise sur son trône : un grand « W » facile à repérer.'],
  ['Cep', 'Céphée', 'Alderamin', 'Le roi d’Éthiopie, époux de Cassiopée, dessiné comme une petite maison.'],
  ['Dra', 'Dragon', 'Eltanin', 'Le dragon Ladon, qui gardait les pommes d’or du jardin des Hespérides.'],
  ['And', 'Andromède', 'Alphératz', 'La princesse enchaînée à un rocher, sauvée par Persée ; elle abrite la galaxie d’Andromède.'],
  ['Per', 'Persée', 'Mirfak', 'Le héros qui vainquit Méduse ; c’est de lui que semblent venir les Perséides d’août.'],
  ['Peg', 'Pégase', 'Enif', 'Le cheval ailé né du sang de Méduse, reconnaissable à son grand carré.'],
  ['Aur', 'Cocher', 'Capella', 'Un conducteur de char qui porte une chèvre : Capella, « la petite chèvre ».'],
  ['Tau', 'Taureau', 'Aldébaran', 'Zeus changé en taureau blanc ; son œil rouge est Aldébaran, près des Pléiades.'],
  ['Ori', 'Orion', 'Rigel', 'Le chasseur géant, avec ses trois étoiles alignées en ceinture : la reine des nuits d’hiver.'],
  ['Gem', 'Gémeaux', 'Pollux', 'Les jumeaux Castor et Pollux, inséparables, que Zeus réunit dans le ciel.'],
  ['CMa', 'Grand Chien', 'Sirius', 'Le chien d’Orion, avec Sirius, l’étoile la plus brillante de tout le ciel nocturne.'],
  ['CMi', 'Petit Chien', 'Procyon', 'Le second chien d’Orion : deux étoiles seulement, dont la brillante Procyon.'],
  ['Lep', 'Lièvre', 'Arneb', 'Le lièvre poursuivi par Orion et ses chiens, caché sous les pieds du chasseur.'],
  ['Cnc', 'Cancer', 'Tarf', 'Le crabe envoyé contre Hercule, écrasé sous son pied ; il abrite l’amas de la Ruche.'],
  ['Leo', 'Lion', 'Régulus', 'Le lion de Némée, vaincu par Hercule : une tête en forme de point d’interrogation à l’envers.'],
  ['Vir', 'Vierge', 'l’Épi (Spica)', 'La déesse des moissons, qui tient un épi de blé : l’étoile Spica.'],
  ['Boo', 'Bouvier', 'Arcturus', 'Le gardien de l’Ourse, en forme de cerf-volant, avec l’orangée Arcturus.'],
  ['CrB', 'Couronne boréale', 'Alphecca', 'La couronne de la princesse Ariane, lancée au ciel par Dionysos.'],
  ['Her', 'Hercule', 'Kornephoros', 'Le héros aux douze travaux, la tête en bas ; il cache le bel amas M13.'],
  ['Lyr', 'Lyre', 'Véga', 'La lyre d’Orphée, dont la musique charmait même les pierres ; Véga y brille en été.'],
  ['Cyg', 'Cygne', 'Deneb', 'Zeus en cygne, qui vole le long de la Voie lactée ; on l’appelle aussi la Croix du Nord.'],
  ['Aql', 'Aigle', 'Altaïr', 'L’aigle qui portait la foudre de Zeus ; Altaïr forme avec Véga et Deneb le Triangle d’été.'],
  ['Del', 'Dauphin', 'Rotanev', 'Le dauphin qui ramena la néréide Amphitrite à Poséidon : petit mais très joli.'],
  ['Oph', 'Ophiuchus', 'Rasalhague', 'Le guérisseur Asclépios, qui tient un serpent ; le Soleil le traverse en décembre.'],
  ['Sco', 'Scorpion', 'Antarès', 'Le scorpion qui piqua Orion : les deux ne sont jamais dans le ciel en même temps.'],
  ['Sgr', 'Sagittaire', 'Kaus Australis', 'Le centaure archer, en forme de théière, qui vise le cœur de la Voie lactée.'],
  ['Lib', 'Balance', 'Zubeneschamali', 'La balance de la justice ; ses étoiles étaient autrefois les pinces du Scorpion.'],
  ['Cap', 'Capricorne', 'Deneb Algedi', 'Le dieu Pan, mi-chèvre mi-poisson, qui plongea dans le Nil pour fuir un monstre.'],
  ['Aqr', 'Verseau', 'Sadalsuud', 'Ganymède, l’échanson des dieux, qui verse l’eau d’une jarre.'],
  ['Psc', 'Poissons', 'Alpherg', 'Aphrodite et son fils Éros, changés en poissons et liés par une corde.'],
  ['Ari', 'Bélier', 'Hamal', 'Le bélier à la toison d’or, que Jason partit chercher avec les Argonautes.'],
  ['Cet', 'Baleine', 'Diphda', 'Le monstre marin qui devait dévorer Andromède, changé en pierre par Persée.'],
  ['Eri', 'Éridan', 'Achernar', 'Un long fleuve céleste qui serpente du pied d’Orion jusqu’au ciel austral.'],
  ['Hya', 'Hydre', 'Alphard', 'Le serpent d’eau aux nombreuses têtes, la plus grande des constellations.'],
  ['Crv', 'Corbeau', 'Gienah', 'Le corbeau d’Apollon, puni pour un mensonge et privé d’eau pour toujours.'],
  ['Cen', 'Centaure', 'Alpha du Centaure', 'Le sage centaure Chiron ; son étoile Alpha est le Soleil le plus proche de nous.'],
  ['Cru', 'Croix du Sud', 'Acrux', 'La plus petite constellation, symbole du ciel austral, qui montre le pôle Sud.'],
  ['Car', 'Carène', 'Canopus', 'La coque du navire Argo des Argonautes ; Canopus est la 2e étoile la plus brillante.'],
];
// centre, taille, lignes
let CDATA = null;
export function constData(names) {
  if (CDATA) return CDATA;
  CDATA = CONSTS.map(([id, name, star, myth]) => {
    const lines = CLINES[id] || [];
    const pts = [];
    for (const pl of lines) for (let i = 0; i < pl.length; i += 2) pts.push([pl[i], pl[i + 1]]);
    // centre : moyenne des directions
    let x = 0, y = 0, z = 0;
    for (const [r, d] of pts) { x += Math.cos(d * D2R) * Math.cos(r * D2R); y += Math.cos(d * D2R) * Math.sin(r * D2R); z += Math.sin(d * D2R); }
    const ra = norm360(Math.atan2(y, x) * R2D), dec = Math.atan2(z, Math.hypot(x, y)) * R2D;
    let rad = 2;
    for (const [r, d] of pts) rad = Math.max(rad, sepDeg(ra, dec, r, d));
    const n = names && names.find((c) => c[0] === id);
    return { id: 'C' + id, abbr: id, name, star, myth, type: 'const', con: name, ra, dec, mag: 2, size: [rad * 2.3 * 60, rad * 2.3 * 60], pa: 0, how: 0, look: 'const', lines, desc: `Étoile la plus brillante : ${star}. ${myth}`, label: n ? n[1] : name };
  });
  return CDATA;
}
const SEASONS = ['en hiver', 'en hiver', 'au printemps', 'au printemps', 'au printemps', 'en été', 'en été', 'en été', 'en automne', 'en automne', 'en automne', 'en hiver'];
// visibilité ce soir et prochaine bonne nuit
export function constVisibility(c, place, fromUtc) {
  const N = nightsAhead(place, fromUtc, 1);
  const rate = (n) => {
    let best = null;
    for (const q of n.S) {
      const h = equToHorizontal(c.ra, c.dec, q.lst, place.lat);
      if (!best || h.alt > best.alt) best = { t: q.t, alt: h.alt, az: h.az };
    }
    if (!best) return { f: 0 };
    best.edge = best.t === n.S[0].t ? 'start' : best.t === n.S[n.S.length - 1].t ? 'end' : '';
    return { ...best, f: best.alt < 5 ? 0 : best.alt < 20 ? 0.3 : best.alt < 35 ? 0.6 : 0.9 };
  };
  const tonight = rate(N[0]);
  // jamais assez haute d'ici ?
  const maxAlt = 90 - Math.abs(place.lat - c.dec);
  // saison : mois où elle passe au plus haut vers 22 h (temps sidéral à minuit ≈ 0° vers le 22 septembre)
  const doy = (265 + (c.ra + 30) / 0.9856) % 365.25;
  const m = Math.min(11, Math.floor(doy / 30.44));
  let best = tonight;
  const target = maxAlt >= 35 ? 0.9 : maxAlt >= 20 ? 0.6 : 0.3;
  if (tonight.f < target && maxAlt > 6) {
    // prochaine nuit où elle est bien placée (pas de 3 jours)
    const L = localYMD(place, fromUtc);
    for (let k = 3; k < 366 && best.f < target; k += 3) {
      const dd = new Date(Date.UTC(L.y, L.m - 1, L.d) + k * DAY);
      const t0 = toUtc(place, dd.getUTCFullYear(), dd.getUTCMonth() + 1, dd.getUTCDate(), 720);
      const S = [];
      for (let i = 0; i <= 36; i++) {
        const t = t0 + i * 2400000, s = sunHorizontal(t, place.lat, place.lon);
        if (s.geoAlt < -12) S.push({ t, lst: localSiderealDeg(t, place.lon) });
      }
      const r = rate({ S });
      if (r.f > best.f) best = r;
    }
  }
  return { tonight, best, never: maxAlt < 5, low: maxAlt < 20, season: SEASONS[m] };
}

// ---------- Rappel dans le calendrier (.ics, alerte 30 min avant) ----------
const icsDate = (t) => new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
export function icsEvent(title, t0, t1, where, desc) {
  const uid = 'sv-' + t0 + '-' + Math.random().toString(36).slice(2) + '@sunvisualizer';
  const esc = (s) => String(s || '').replace(/[\\;,]/g, (c) => '\\' + c).replace(/\n/g, '\\n');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Sun Visualizer//FR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
    'UID:' + uid, 'DTSTAMP:' + icsDate(Date.now()), 'DTSTART:' + icsDate(t0), 'DTEND:' + icsDate(Math.max(t1 || 0, t0 + 15 * 60000)),
    'SUMMARY:' + esc(title), 'LOCATION:' + esc(where), 'DESCRIPTION:' + esc(desc),
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(title), 'TRIGGER:-PT30M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
}
