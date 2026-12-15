// Nuages volumétriques : la lumière du Soleil (ou de la Lune) traverse réellement chaque nuage.
// Diffusion simple + multiple (gouttelettes d'eau : diffusion surtout vers l'avant, d'où le
// liseré d'argent), lumière bleue du ciel sur les faces à l'ombre, lumière du sol sur les bases,
// couleur du Soleil calculée à l'altitude du nuage (les nuages hauts restent roses après le
// coucher), brume entre l'observateur et le nuage. Unités : km, observateur à l'origine.
import { GLSL_ATMOSPHERE } from './atmosphere.js';

// Types de nuages proposés. base / top : altitude (km) ; sc : taille du motif (km) ;
// cov : couverture ; shape : [fondu de la base, sommet minimal, érosion, densité] ; wind : km/min.
export const CLOUD_TYPES = [
  { id: 'st', name: 'Stratus', sub: 'Couche grise et basse, ciel couvert', alt: '0,4 à 1 km', base: 0.45, top: 1.5, sc: 7, cov: 0.95, shape: [0.12, 1, 0.22, 2.0], vs: 1.6, wind: 0.2, evolve: 0.002 },
  { id: 'sc', name: 'Stratocumulus', sub: 'Bancs gris et blancs en rouleaux', alt: '1 à 2 km', base: 1.0, top: 1.95, sc: 3.4, cov: 0.62, shape: [0.22, 0.8, 0.35, 0.85], vs: 1.9, wind: 0.25, evolve: 0.004 },
  { id: 'cu', name: 'Cumulus', sub: 'Petits moutons blancs de beau temps', alt: '1 à 3 km', base: 1.3, top: 3.1, sc: 4.2, cov: 0.27, shape: [0.07, 0.5, 0.45, 1], vs: 1.0, wind: 0.25, evolve: 0.006 },
  { id: 'cg', name: 'Cumulus bourgeonnants', sub: 'Grandes tours blanches d’été', alt: '1 à 6 km', base: 1.3, top: 6.2, sc: 8, cov: 0.26, shape: [0.04, 0.42, 0.4, 1], vs: 0.85, wind: 0.22, evolve: 0.005 },
  { id: 'ac', name: 'Altocumulus', sub: 'Ciel pommelé, petits flocons', alt: '3,5 à 4,5 km', base: 3.6, top: 4.35, sc: 2.8, cov: 0.55, shape: [0.25, 0.85, 0.35, 0.7], vs: 1.4, wind: 0.45, evolve: 0.005 },
];
export const CLOUD_FLAT = [
  { id: 'ci', name: 'Cirrus', sub: 'Filaments de glace très hauts', alt: '8 à 10 km' },
  { id: 'cs', name: 'Voile d’altitude', sub: 'Voile laiteux, halo autour du Soleil', alt: '7 à 9 km' },
];
export const CLOUD_ALL = [...CLOUD_TYPES, ...CLOUD_FLAT];

// ---------- Bruit 3D périodique (généré une fois sur le GPU) ----------
export const NOISE_SIZE = 128;
export const noiseFrag = /* glsl */ `
uniform float zSlice;
uniform float useCdf;
uniform float cdfR[33];
uniform float cdfG[33];
uniform float cdfB[33];
uniform float cdfA[33];
varying vec2 vUv;
vec3 hash33(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx);
}
float worley(vec3 p, float f) {
  p *= f;
  vec3 i = floor(p), fr = fract(p);
  float d = 1e9;
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
    vec3 o = vec3(float(x), float(y), float(z));
    vec3 c = mod(i + o, f);
    vec3 pt = o + hash33(c + 0.5) - fr;
    d = min(d, dot(pt, pt));
  }
  return 1.0 - clamp(sqrt(d), 0.0, 1.0);
}
float gnoise(vec3 p, float f) {
  p *= f;
  vec3 i = floor(p), fr = fract(p);
  vec3 u = fr * fr * fr * (fr * (fr * 6.0 - 15.0) + 10.0);
  float r[8];
  for (int k = 0; k < 8; k++) {
    vec3 o = vec3(float(k & 1), float((k >> 1) & 1), float((k >> 2) & 1));
    vec3 g = normalize(hash33(mod(i + o, f) + 0.5) * 2.0 - 1.0);
    r[k] = dot(g, fr - o);
  }
  return mix(mix(mix(r[0], r[1], u.x), mix(r[2], r[3], u.x), u.y), mix(mix(r[4], r[5], u.x), mix(r[6], r[7], u.x), u.y), u.z);
}
float lut(float x, float c[33]) {
  float t = clamp(x, 0.0, 1.0) * 32.0;
  int i = int(min(floor(t), 31.0));
  return mix(c[i], c[i + 1], t - float(i));
}
void main() {
  vec3 p = vec3(vUv, zSlice);
  float pf = gnoise(p, 4.0) * 0.57 + gnoise(p, 8.0) * 0.29 + gnoise(p, 16.0) * 0.14;
  pf = clamp(pf * 0.9 + 0.5, 0.0, 1.0);
  float wf = worley(p, 4.0) * 0.625 + worley(p, 8.0) * 0.25 + worley(p, 16.0) * 0.125;
  // perlin-worley : formes rondes et gonflées des cumulus
  float R = clamp((pf - (wf - 1.0)) / (2.0 - wf), 0.0, 1.0);
  R = R * 0.55 + wf * 0.45;
  // détail : bourgeonnements fins
  float G = worley(p, 8.0) * 0.625 + worley(p, 16.0) * 0.25 + worley(p, 32.0) * 0.125;
  // grande échelle : où se forment les nuages
  float B = clamp((gnoise(p, 2.0) * 0.7 + gnoise(p, 4.0) * 0.3) * 1.1 + 0.5, 0.0, 1.0);
  float A = worley(p, 2.0) * 0.7 + worley(p, 4.0) * 0.3;
  if (useCdf > 0.5) { R = lut(R, cdfR); G = lut(G, cdfG); B = lut(B, cdfB); A = lut(A, cdfA); }
  gl_FragColor = vec4(R, G, B, A);
}
`;

// ---------- Rendu des nuages (passe en basse résolution) ----------
export const cloudFrag = /* glsl */ `
precision highp float;
precision highp sampler3D;
${GLSL_ATMOSPHERE}
varying vec2 vUv;
uniform highp sampler3D noiseTex;
uniform mat4 projInv;
uniform mat4 camWorld;
uniform float probe;
uniform vec4 lGeo[5];
uniform vec4 lShape[5];
uniform vec4 lWind[5];
uniform vec3 keyDir;
uniform vec3 keyCol;
uniform vec3 skyAmb;
uniform vec3 gndAmb;
uniform vec4 flat1; // cirrus : quantité, décalage x, décalage z, —
uniform vec4 flat2; // voile : quantité, décalage x, décalage z, —
uniform float uQ;       // qualité : 0 économie, 1 normale, 2 haute
uniform float passJit;  // affinage progressif : décalage du pas pour cette passe
uniform vec2 uvJit;     // affinage progressif : décalage sous le pixel
uniform float phaseN;   // affinage progressif : motif n×n (0 = tous les pixels)
uniform float phase;    // affinage progressif : case du motif calculée à cette passe
uniform vec2 phaseOff;  // affinage : position de la case dans le motif
uniform vec2 accSize;   // affinage : taille de l'image affinée
uniform float shMode;   // 1 : carte des ombres des nuages sur le sol
uniform float shSpan;   // demi-largeur de la carte des ombres (km)

const vec3 P0 = vec3(0.0, RG + OBS, 0.0);
const float SIG = 42.0; // extinction des gouttelettes (1/km par unité de densité)

float remap(float v, float a, float b, float c, float d) { return c + (v - a) * (d - c) / (b - a); }
float hg(float mu, float g) { float g2 = g * g; return (1.0 - g2) / (4.0 * PI * pow(1.0 + g2 - 2.0 * g * mu, 1.5)); }

// distance de sortie d'une sphère de rayon r centrée sur la Terre
float shell(vec3 d, float r) {
  float b = dot(P0, d);
  float c = dot(P0, P0) - r * r;
  return -b + sqrt(max(0.0, b * b - c));
}
// première intersection (t > 0) d'un rayon partant de p avec la sphère de rayon r ; -1 si aucune
float sphereHit(vec3 p, vec3 d, float r) {
  float b = dot(p, d);
  float c = dot(p, p) - r * r;
  float h = b * b - c;
  if (h < 0.0) return -1.0;
  h = sqrt(h);
  float t = -b - h;
  if (t > 0.0) return t;
  t = -b + h;
  return t > 0.0 ? t : -1.0;
}
// lumière (Soleil ou Lune) arrivant à un point de l'atmosphère, ombre de la Terre adoucie
vec3 keyAt(vec3 p) {
  float b = dot(p, keyDir);
  float rmin = b < 0.0 ? sqrt(max(0.0, dot(p, p) - b * b)) : length(p);
  // la réfraction courbe les rayons rasants : l'ombre de la Terre commence un peu plus bas
  float sh = smoothstep(RG - 3.0, RG - 0.8, rmin);
  if (sh <= 0.0) return vec3(0.0);
  return extinction(opticalToSun(p, keyDir)) * sh * keyCol;
}
// transmittance de l'air entre l'observateur et un point (brume, rougissement au loin)
vec3 airTo(vec3 d, float len) {
  vec3 od = vec3(0.0);
  float ds = len / 8.0;
  for (int i = 0; i < 8; i++) {
    vec3 q = P0 + d * ((float(i) + 0.5) * ds);
    float h = length(q) - RG;
    od += vec3(exp(-h / HR), exp(-h / HM), max(0.0, 1.0 - abs(h - 25.0) / 15.0)) * ds;
  }
  return extinction(od);
}

float dens(int i, vec3 q, bool hq, float lod) {
  vec4 G = lGeo[i];
  float alt = length(q) - RG;
  float h = (alt - G.x) / (G.y - G.x);
  if (h <= 0.0 || h >= 1.0) return 0.0;
  vec4 S = lShape[i];
  vec4 W = lWind[i];
  vec2 xz = q.xz + W.xy;
  vec4 wm = texture(noiseTex, vec3(xz / (G.z * 8.0), 0.37));
  float cov = clamp(G.w * (0.3 + 1.4 * wm.b), 0.0, 1.0);
  // les cellules les plus fournies montent plus haut
  float topH = mix(S.y, 1.0, clamp(wm.a * 1.2 - 0.1, 0.0, 1.0));
  float prof = smoothstep(0.0, S.x, h) * (1.0 - smoothstep(topH * 0.55, topH, h));
  if (prof <= 0.0) return 0.0;
  vec3 nc = vec3(xz.x / G.z, alt / G.z * W.w + W.z, xz.y / G.z);
  if (hq && uQ > 0.5) {
    // tourbillons : les coordonnées sont tordues par un bruit plus fin (bords en volutes)
    vec4 tw = texture(noiseTex, nc * 1.7 + vec3(0.31, 0.17, 0.53));
    nc += (tw.rgb - 0.5) * (0.07 + 0.05 * h) * lod;
  }
  float base = texture(noiseTex, nc).r;
  float d = remap(base * prof, 1.0 - cov, 1.0, 0.0, 1.0);
  if (d <= 0.0) return 0.0;
  if (hq) {
    float det = texture(noiseTex, nc * 4.0).g;
    if (uQ > 1.5) det = det * 0.72 + texture(noiseTex, nc * 11.0 + vec3(0.5, 0.2, 0.7)).g * 0.28 * lod + 0.14 * (1.0 - lod);
    // base effilochée, sommet en choux-fleurs
    float er = mix(1.0 - det, det, clamp(h * 3.0, 0.0, 1.0)) * S.z * lod;
    d = remap(d, er, 1.0, 0.0, 1.0);
  }
  return clamp(d, 0.0, 1.0) * S.w;
}

// ombre portée par les autres couches sur un point (qualité haute) : bandes d'ombre au coucher
float layerShadow(int self, vec3 q) {
  float tau = 0.0;
  for (int j = 0; j < 5; j++) {
    if (j == self || lGeo[j].w <= 0.0) continue;
    vec4 G = lGeo[j];
    float hm = (G.x + G.y) * 0.5;
    float t = sphereHit(q, keyDir, RG + hm);
    if (t < 0.0 || t > 400.0) continue;
    vec3 pt = q + keyDir * t;
    float sn = abs(dot(normalize(pt), keyDir));
    float path = min((G.y - G.x) / max(sn, 0.06), 30.0);
    float dd = dens(j, pt, false, 1.0) + dens(j, pt + keyDir * path * 0.25, false, 1.0);
    tau += dd * 0.5 * SIG * path * 0.35;
  }
  return exp(-tau);
}

// une couche : renvoie la lumière diffusée (rgb) et la transmittance (a) ; tHit : distance moyenne
vec4 marchLayer(int i, vec3 d, float jit, out float tHit) {
  tHit = 0.0;
  vec4 G = lGeo[i];
  float t0 = shell(d, RG + G.x), t1 = shell(d, RG + G.y);
  float farEnd = uQ > 1.5 ? 250.0 : 170.0;
  if (t0 > farEnd) return vec4(0.0, 0.0, 0.0, 1.0);
  t1 = min(t1, t0 + 28.0);
  float len = t1 - t0;
  // pendant le mouvement, calcul léger ; le surcroît de précision est réservé à l'affinage à l'arrêt
  float qm = phaseN > 0.5 ? uQ : 0.0;
  float stepK = qm > 1.5 ? 0.055 : qm > 0.5 ? 0.075 : 0.09;
  float nMax = qm > 1.5 ? 96.0 : qm > 0.5 ? 64.0 : 44.0;
  int N = int(clamp(ceil(len / stepK), 10.0, nMax));
  // au loin, les petits détails disparaissent (évite le grain)
  float lod = clamp(1.0 - (t0 - 4.0) / (G.z * 9.0), 0.15, 1.0);
  float dt = len / float(N);
  vec3 kE = keyAt(P0 + d * (t0 + len * 0.5) + vec3(0.0, (G.y - G.x) * 0.3, 0.0));
  bool lit = dot(kE, vec3(1.0)) > 1e-9;
  // au loin, décalage régulier plutôt qu'aléatoire (pas de grain à l'horizon)
  float jf = mix(jit, 0.5, smoothstep(15.0, 60.0, t0) * (phaseN > 0.5 ? 0.3 : 1.0));
  float mu = dot(d, keyDir);
  float ph = mix(hg(mu, 0.82), hg(mu, -0.25), 0.22);
  float ph2 = hg(mu, 0.45);
  float reach = clamp((G.y - G.x) * 1.4, 0.6, 3.2);
  vec3 acc = vec3(0.0);
  float T = 1.0, wsum = 0.0;
  int LK = qm > 1.5 ? 8 : qm > 0.5 ? 6 : 5;
  for (int s = 0; s < 96; s++) {
    if (s >= N) break;
    float t = t0 + (float(s) + jf) * dt;
    vec3 q = P0 + d * t;
    float den = dens(i, q, true, lod);
    if (den > 0.003) {
      float alt = length(q) - RG;
      float hf = clamp((alt - G.x) / (G.y - G.x), 0.0, 1.0);
      vec3 S = vec3(0.0);
      if (lit) {
        float od = 0.0, lt = 0.0;
        // même portée totale quel que soit le nombre d'échantillons, plus serrés près du point
        float sig2 = 40.0 * 3.0 / float((LK - 1) * LK * (LK + 1));
        for (int k = 0; k < 8; k++) {
          if (k >= LK) break;
          float st = reach * (0.04 * 5.0 / float(LK) + 0.06 * float(k * k + k) * sig2);
          od += dens(i, q + keyDir * (lt + st * 0.5), false, 1.0) * st;
          lt += st;
        }
        float tau = SIG * od;
        // diffusion simple (vers l'avant : liseré d'argent) + diffusion multiple (blanc lumineux)
        float single = ph * exp(-tau) + 0.5 * ph2 * exp(-tau * 0.35);
        float multi = 0.12 * exp(-tau * 0.09) + 0.025 * exp(-tau * 0.025);
        float powder = mix(1.0, 1.0 - exp(-den * SIG * 0.12), 0.6 * clamp(0.5 - mu * 0.5, 0.0, 1.0));
        S = kE * (single + multi * powder);
        if (qm > 1.5) S *= layerShadow(i, q);
      }
      // ciel bleu au-dessus, sol en dessous ; un peu moins au cœur du nuage
      // lumière du ciel venue d'en haut (atténuée par l'épaisseur au-dessus), lumière du sol en dessous
      float up = exp(-SIG * den * (G.y - alt) * 0.06);
      S += skyAmb * (0.45 + 0.55 * hf) * (0.25 + 0.75 * up) + gndAmb * (1.0 - hf) * 0.6;
      float a = exp(-SIG * den * dt);
      float w = T * (1.0 - a);
      acc += S * w;
      tHit += t * w; wsum += w;
      T *= a;
      if (T < 0.012) { T = 0.0; break; }
    }
  }
  tHit = wsum > 0.0 ? tHit / wsum : t0;
  // très loin, les nuages se fondent dans la brume de l'horizon
  float far = uQ > 1.5 ? 1.0 - smoothstep(110.0, 245.0, t0) : 1.0 - smoothstep(70.0, 165.0, t0);
  return vec4(acc * far, 1.0 - (1.0 - T) * far);
}

// cirrus et voile : couches fines, cristaux de glace
vec4 flatLayer(vec3 d, float alt, vec4 P, bool veil, out float tc) {
  tc = shell(d, RG + alt);
  vec3 p = P0 + d * tc;
  vec2 xz = p.xz + P.yz;
  float tau;
  if (veil) {
    float n = texture(noiseTex, vec3(xz / 60.0, 0.71)).b;
    float n2 = texture(noiseTex, vec3(xz / 9.0, 0.29)).r;
    tau = P.x * (0.18 + 0.32 * n + 0.1 * n2);
  } else {
    // filaments étirés dans le sens du vent
    vec2 u = vec2(xz.x / 30.0, xz.y / 7.0);
    float n = texture(noiseTex, vec3(u.x, 0.11, u.y)).b;
    float s1 = texture(noiseTex, vec3(u.x * 3.0, 0.53, u.y * 0.7)).r;
    float s2 = texture(noiseTex, vec3(u.x * 9.0, 0.83, u.y * 1.6)).g;
    float m = smoothstep(0.42, 0.9, n * 0.75 + s1 * 0.45 - 0.2) * (0.55 + 0.45 * s2);
    tau = P.x * m * 0.75;
  }
  if (tau <= 0.001) return vec4(0.0, 0.0, 0.0, 1.0);
  vec3 kE = keyAt(p);
  if (uQ > 1.5) kE *= layerShadow(-1, p);
  float mu = dot(d, keyDir);
  vec3 ph = vec3(mix(hg(mu, 0.8), hg(mu, 0.1), 0.35));
  if (veil) {
    // halo de 22° (réfraction dans les prismes de glace), bord intérieur rougeâtre
    float ang = acos(clamp(mu, -1.0, 1.0));
    vec3 c = vec3(0.3788, 0.3840, 0.3892);
    vec3 hl = exp(-pow((vec3(ang) - c) / 0.011, vec3(2.0)));
    ph += hl * 0.32 + 0.05 * smoothstep(0.37, 0.45, ang) * exp(-(ang - 0.4) * 3.0);
    ph *= mix(0.75, 1.0, smoothstep(0.30, 0.37, ang));
  }
  float a = 1.0 - exp(-tau);
  vec3 L = (kE * ph * 1.3 + skyAmb * 0.55) * a;
  return vec4(L, 1.0 - a);
}

vec3 rayDir(vec2 uv) {
  if (probe > 0.5) {
    int k = int(floor(gl_FragCoord.x));
    if (k == 0) return keyDir;
    if (k == 1) return vec3(0.0, 1.0, 0.0);
    float az = float(k) * 0.9 + 0.3;
    float e = k < 5 ? 0.95 : 0.38;
    return vec3(cos(e) * cos(az), sin(e), cos(e) * sin(az));
  }
  vec4 v = projInv * vec4((uv + uvJit) * 2.0 - 1.0, 1.0, 1.0);
  return normalize(mat3(camWorld) * (v.xyz / v.w));
}

// carte des ombres des nuages sur le sol (autour de l'observateur) : transmittance vers le Soleil
float groundShadow() {
  vec2 g = (vUv * 2.0 - 1.0) * shSpan;
  vec3 p = P0 + vec3(g.x, 0.0, g.y);
  if (keyDir.y < 0.0) return 1.0;
  float tau = 0.0;
  for (int j = 0; j < 5; j++) {
    if (lGeo[j].w <= 0.0) continue;
    vec4 G = lGeo[j];
    float ta = sphereHit(p, keyDir, RG + G.x), tb = sphereHit(p, keyDir, RG + G.y);
    if (ta < 0.0 || tb < 0.0) continue;
    tb = min(tb, ta + 25.0);
    float ds = (tb - ta) / 8.0;
    for (int k = 0; k < 8; k++) tau += dens(j, p + keyDir * (ta + (float(k) + 0.5) * ds), false, 1.0) * ds;
  }
  return exp(-SIG * tau);
}

void main() {
  if (shMode > 0.5) { gl_FragColor = vec4(groundShadow(), 0.0, 0.0, 1.0); return; }
  // affinage : cette petite image calcule une case du motif n×n de l'image affinée
  vec2 uvP = phaseN > 0.5 ? (floor(gl_FragCoord.xy) * phaseN + phaseOff + 0.5) / accSize : vUv;
  vec3 d = rayDir(uvP);
  if (d.y < -0.02) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  d.y = max(d.y, 0.0005);
  d = normalize(d);
  // décalage du pas tiré d'après le point de l'image finale (pas celui de la petite image d'affinage)
  vec2 pix = phaseN > 0.5 ? floor(gl_FragCoord.xy) * phaseN + phaseOff : gl_FragCoord.xy;
  float jit = fract(52.9829189 * fract(dot(pix, vec2(0.06711056, 0.00583715))) + passJit);
  vec3 C = vec3(0.0);
  float Tv = 1.0, Traw = 1.0;
  for (int i = 0; i < 5; i++) {
    if (lGeo[i].w <= 0.0) continue;
    if (Traw < 0.012) break;
    float th;
    vec4 r = marchLayer(i, d, jit, th);
    if (r.a >= 0.999) continue;
    vec3 air = airTo(d, th);
    float al = dot(air, vec3(0.2126, 0.7152, 0.0722));
    C += Tv * air * r.rgb;
    Tv *= 1.0 - al * (1.0 - r.a);
    Traw *= r.a;
  }
  if (flat2.x > 0.0 && Traw > 0.012) {
    float th;
    vec4 r = flatLayer(d, 8.0, flat2, true, th);
    vec3 air = airTo(d, th);
    C += Tv * air * r.rgb;
    Tv *= 1.0 - dot(air, vec3(0.2126, 0.7152, 0.0722)) * (1.0 - r.a);
    Traw *= r.a;
  }
  if (flat1.x > 0.0 && Traw > 0.012) {
    float th;
    vec4 r = flatLayer(d, 9.5, flat1, false, th);
    vec3 air = airTo(d, th);
    C += Tv * air * r.rgb;
    Tv *= 1.0 - dot(air, vec3(0.2126, 0.7152, 0.0722)) * (1.0 - r.a);
    Traw *= r.a;
  }
  if (probe > 0.5) {
    // sonde : lumière directe (pixel 0) et ciel moyen (pixels 1 à 8), encodés sur 8 bits
    if (int(floor(gl_FragCoord.x)) == 0) { gl_FragColor = vec4(0.0, 0.0, 0.0, Traw); return; }
    gl_FragColor = vec4(C / (C + 1.0), Tv);
    return;
  }
  gl_FragColor = vec4(C, Tv);
}
`;
