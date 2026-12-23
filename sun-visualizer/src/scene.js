// Scène 3D : champ minimaliste, ciel physique, étoiles, trajectoire du Soleil, vue « dôme ».
import * as THREE from 'three';
import { GLSL_ATMOSPHERE, MS_NH, MS_NS, MS_DATA, phaseR, phaseM, NIGHT_GLOW, CD_PER_UNIT } from './atmosphere.js';
import { STARS, CONST_LINES } from './skydata.js';
import { CLOUD_TYPES, NOISE_SIZE, noiseFrag, cloudFrag } from './clouds.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { GEO, geoColor, fbm, plgCoast } from './geoenv.js';
import { buildGeoProps } from './geoprops.js';
import { ULTRA_ENVS, ULTRA_GLSL, ULTRA_COLOR, ULTRA_NORMAL, ultraReady, ultraData, ultraTree, treeGeo, treeMaterials } from './ultra.js';
import { HEIGHT, ENV_SEA, shapeOf, groundColor, beachCoast, provCoast, parcel, tdcSeaAt, tdcDist, tdcScene, tdcReal, tdcGeo, tdcLand, tdcCity, TOWNS, MONACO, TDC_K, TDC_H, tdcRoads } from './envs.js';

export const R = 200; // rayon du dôme céleste / du terrain
const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;

// ---------- Utilitaires ----------
export function dirFromAltAz(altDeg, azDeg, out = new THREE.Vector3()) {
  const h = altDeg * D2R, a = azDeg * D2R;
  return out.set(Math.sin(a) * Math.cos(h), Math.sin(h), -Math.cos(a) * Math.cos(h));
}

function hash(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function noise1(x) {
  const i = Math.floor(x), f = x - i;
  const u = f * f * (3 - 2 * f);
  return hash(i) * (1 - u) + hash(i + 1) * u;
}
function noise2(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const h = (a, b) => hash(a * 57.0 + b * 113.0);
  const a = h(ix, iy), b = h(ix + 1, iy), c = h(ix, iy + 1), d = h(ix + 1, iy + 1);
  return (a * (1 - ux) + b * ux) * (1 - uy) + (c * (1 - ux) + d * ux) * uy;
}
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// Rendu final « œil humain » : vision crépusculaire (effet Purkinje) puis ACES et sRGB.
// Identique au shader de la passe finale (utilisé pour colorer le curseur).
export function displayColor(rgb, exposure, La) {
  let c = rgb.map((v) => v * exposure);
  const Y = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  const Lpix = (Y / exposure) * CD_PER_UNIT;
  const s = mesopic(Lpix, La);
  if (s > 0) {
    const X = 0.4124 * c[0] + 0.3576 * c[1] + 0.1805 * c[2];
    const Z = 0.0193 * c[0] + 0.1192 * c[1] + 0.9505 * c[2];
    const V = Math.max(0, (Y * (1.33 * (1 + (Y + Z) / Math.max(X, 1e-12)) - 1.68)) / 2.58);
    c = c.map((v, k) => v * (1 - s) + V * ROD[k] * s);
  }
  return acesSRGB(c, 1);
}
const ROD = [0.74, 0.92, 1.38];
function mesopic(Lpix, La) {
  const L = Math.sqrt(Math.max(Lpix, 1e-7) * Math.max(La, 1e-7));
  const t = (Math.log10(L) - 0.7) / (-2.3 - 0.7);
  return Math.min(0.85, Math.max(0, t));
}

// Tone mapping ACES identique à celui de three.js, puis encodage sRGB
export function acesSRGB(rgb, exposure) {
  let r = (rgb[0] * exposure) / 0.6, g = (rgb[1] * exposure) / 0.6, b = (rgb[2] * exposure) / 0.6;
  let x = 0.59719 * r + 0.35458 * g + 0.04823 * b;
  let y = 0.076 * r + 0.90834 * g + 0.01566 * b;
  let z = 0.0284 * r + 0.13383 * g + 0.83777 * b;
  const fit = (v) => (v * (v + 0.0245786) - 0.000090537) / (v * (0.983729 * v + 0.432951) + 0.238081);
  x = fit(x); y = fit(y); z = fit(z);
  const o = [
    1.60475 * x - 0.53108 * y - 0.07367 * z,
    -0.10208 * x + 1.10813 * y - 0.00605 * z,
    -0.00327 * x - 0.07276 * y + 1.07602 * z,
  ];
  return o.map((v) => {
    v = Math.min(1, Math.max(0, v));
    return v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
  });
}

const postFrag = /* glsl */ `
varying vec2 vUv;
uniform sampler2D tex;
uniform vec2 uvS;
uniform float La;
uniform float invExposure;
uniform vec3 bgTop;
uniform vec3 bgBottom;
uniform float noShift;
uniform float arOut;
const float CD = ${CD_PER_UNIT.toFixed(1)};
const vec3 ROD = vec3(${ROD.join(',')});
vec3 RRTAndODTFit(vec3 v) {
  vec3 a = v * (v + 0.0245786) - 0.000090537;
  vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
  return a / b;
}
vec3 aces(vec3 color) {
  const mat3 IN = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
  const mat3 OUT = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
  color = IN * (color / 0.6);
  color = RRTAndODTFit(color);
  return clamp(OUT * color, 0.0, 1.0);
}
vec3 toSRGB(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
void main() {
  vec4 t = texture2D(tex, vUv * uvS);
  vec3 c = max(t.rgb, 0.0);
  float Y = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float L = sqrt(max(Y * invExposure * CD, 1e-7) * max(La, 1e-7));
  float s = clamp((log(L) / log(10.0) - 0.7) / (-2.3 - 0.7), 0.0, 0.85);
  s *= 1.0 - clamp((t.a - 1.5) / 2.0, 0.0, 1.0);
  s *= 1.0 - noShift;
  if (s > 0.0) {
    float X = dot(c, vec3(0.4124, 0.3576, 0.1805));
    float Z = dot(c, vec3(0.0193, 0.1192, 0.9505));
    float V = max(0.0, Y * (1.33 * (1.0 + (Y + Z) / max(X, 1e-12)) - 1.68)) / 2.58;
    c = mix(c, V * ROD, s);
  }
  vec3 m = toSRGB(aces(c));
  if (arOut > 0.5) {
    // caméra AR : fond transparent, la vidéo apparaît derrière les astres
    gl_FragColor = vec4(m, clamp(max(t.a, max(m.r, max(m.g, m.b))), 0.0, 1.0));
    return;
  }
  vec3 bg = mix(bgBottom, bgTop, vUv.y);
  m = m + bg * (1.0 - clamp(t.a, 0.0, 1.0));
  m += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(m, 1.0);
}
`;

// ---------- Shaders ----------
const LUT_W = 128, LUT_H = 72;

const lutFrag = /* glsl */ `
${GLSL_ATMOSPHERE}
varying vec2 vUv;
uniform float sunElev;
uniform float lutScale;
uniform int mode;
void main() {
  float phi = vUv.x * PI;
  float v = vUv.y;
  float e = -0.12 + (PI * 0.5 + 0.12) * v * v;
  vec3 d = vec3(cos(e) * cos(phi), sin(e), cos(e) * sin(phi));
  vec3 s = vec3(cos(sunElev), sin(sunElev), 0.0);
  vec3 r, m, ms;
  inscatter(d, s, r, m, ms);
  vec3 o = mode == 0 ? r : (mode == 1 ? m : ms);
  gl_FragColor = vec4(o * lutScale, 1.0);
}
`;

const skyVert = /* glsl */ `
varying vec3 vDir;
varying vec3 vView;
void main() {
  vDir = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vView = cameraPosition - wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const skyFrag = /* glsl */ `
#define PI 3.14159265359
varying vec3 vDir;
varying vec3 vView;
uniform float domeMode;
uniform sampler2D lutR;
uniform sampler2D lutM;
uniform sampler2D lutMS;
uniform float lutScale;
uniform vec3 sunDir;
uniform float sunAz;
uniform vec3 sunDisk;
uniform float sunRad;
uniform vec3 nightGlow;
uniform float opacity;
uniform float g;
uniform sampler2D lutRm;
uniform sampler2D lutMm;
uniform sampler2D lutMSm;
uniform vec3 moonDir;
uniform float moonAz;
uniform vec3 moonSky;
uniform vec3 gBounce;
uniform sampler2D shaftTex;
uniform float shaftK;
uniform sampler2D cloudTex;
uniform vec2 cloudInv;
uniform vec2 cloudTexel;
uniform float cloudOn;
uniform float cloudHz;
uniform float skyDip;
uniform float nightDark;
uniform vec4 eclSun;
uniform float eclTot;
float phaseR(float mu) { return 3.0 / (16.0 * PI) * (1.0 + mu * mu); }
float phaseM(float mu) {
  float g2 = g * g;
  return 3.0 / (8.0 * PI) * (1.0 - g2) * (1.0 + mu * mu) / ((2.0 + g2) * pow(1.0 + g2 - 2.0 * g * mu, 1.5));
}
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
void main() {
  vec3 d = normalize(vDir);
  if (domeMode > 0.5 && d.y < -0.004) discard;
  // en altitude, l'horizon s'abaisse : le ciel descend plus bas que l'horizontale
  float e = asin(clamp(d.y, -1.0, 1.0)) + skyDip;
  float az = atan(d.x, -d.z);
  float phi = abs(mod(az - sunAz + PI, 2.0 * PI) - PI);
  float ec = max(e, -0.12);
  vec2 uv = vec2(phi / PI, sqrt((ec + 0.12) / (PI * 0.5 + 0.12)));
  float mu = dot(d, sunDir);
  vec3 L = (texture2D(lutR, uv).rgb * phaseR(mu) + texture2D(lutM, uv).rgb * phaseM(mu) + texture2D(lutMS, uv).rgb) / lutScale;
  // clair de Lune : même diffusion atmosphérique, lumière renvoyée par la Lune
  L += nightGlow;
  // lumière renvoyée par un sol clair, diffusée par l'air (surtout près de l'horizon)
  L += gBounce * 0.3 * (vec3(1.0) - exp(-vec3(0.2, 0.12, 0.08) / max(sin(e) + 0.03, 0.05)));
  // nuit noire : le fond du ciel s'assombrit (l'éclairage du paysage ne change pas)
  L *= mix(1.0, mix(0.3, 0.62, exp(-max(e, 0.0) * 14.0)), nightDark);
  if (moonSky.g > 0.0) {
    float phm = abs(mod(az - moonAz + PI, 2.0 * PI) - PI);
    vec2 uvm = vec2(phm / PI, uv.y);
    float mum = dot(d, moonDir);
    vec3 Lm = moonSky * (texture2D(lutRm, uvm).rgb * phaseR(mum) + texture2D(lutMm, uvm).rgb * phaseM(mum) + texture2D(lutMSm, uvm).rgb) / lutScale;
    // autour de la Lune : léger halo bleuté, le reste du ciel plus sombre
    float hal = exp(-acos(clamp(mum, -1.0, 1.0)) * 3.2);
    Lm *= mix(vec3(1.0), mix(vec3(0.3), vec3(0.85, 1.0, 1.3), hal), nightDark);
    L += Lm;
  }
  // sous l'horizon : brume sombre
  L *= mix(1.0, 0.35, smoothstep(0.0, -0.1, e));
  // disque solaire et halo
  float ang = acos(clamp(mu, -1.0, 1.0));
  float r = ang / sunRad;
  float limb = 1.0 - 0.45 * (1.0 - sqrt(max(0.0, 1.0 - r * r)));
  float disk = (1.0 - smoothstep(0.9, 1.0, r)) * limb;
  float halo = exp(-ang * 60.0) * 0.05 + exp(-ang * 14.0) * 0.012;
  // éclipse de Soleil : la Lune masque le disque (même agrandissement que les disques)
  if (eclSun.w > 0.0) {
    float dm = length((d - sunDir) - eclSun.xyz);
    disk *= smoothstep(eclSun.w * 0.985, eclSun.w * 1.015, dm);
    halo *= 1.0 - 0.97 * eclTot;
    // couronne pendant la totalité
    L += vec3(0.9, 0.93, 1.0) * eclTot * step(eclSun.w, dm) * (exp(-(dm - eclSun.w) / (eclSun.w * 0.35)) * 0.5 + exp(-(dm - eclSun.w) / (eclSun.w * 1.6)) * 0.12) * length(sunDisk) * 0.2;
  }
  L += sunDisk * (disk + halo) * step(-0.02, e);
  // nuages (calculés à part, en plus basse résolution) : lumière diffusée + ce qui passe au travers
  if (cloudOn > 0.5) {
    // léger flou : efface le grain du calcul en basse résolution
    vec2 cuv = gl_FragCoord.xy * cloudInv;
    // près de l'horizon, les nuages lointains deviennent plus petits qu'un point : flou plus large (évite le scintillement)
    vec2 tx = cloudTexel * (1.0 + cloudHz * (1.0 - smoothstep(0.0, 0.14, d.y)));
    vec4 cl = texture2D(cloudTex, cuv) * 0.4
      + (texture2D(cloudTex, cuv + vec2(0.8, 0.5) * tx) + texture2D(cloudTex, cuv + vec2(-0.5, 0.8) * tx)
      + texture2D(cloudTex, cuv + vec2(-0.8, -0.5) * tx) + texture2D(cloudTex, cuv + vec2(0.5, -0.8) * tx)) * 0.15;
    // rayons crépusculaires : l'air à l'ombre des nuages diffuse moins de lumière
    if (shaftK > 0.0) {
      float v = texture2D(shaftTex, cuv).r;
      L *= mix(1.0, v, shaftK * (0.45 + 0.55 * smoothstep(-0.2, 0.97, mu)));
    }
    L = L * cl.a + cl.rgb;
  }
  float a = opacity;
  if (domeMode > 0.5) {
    float f = 1.0 - abs(dot(d, normalize(vView)));
    a = opacity * (0.25 + 0.75 * f * f);
  }
  gl_FragColor = vec4(L * a, a);
}
`;

const starVert = /* glsl */ `
attribute vec4 star;
uniform float lst;
uniform float lat;
uniform float limMag;
uniform float pxScale;
uniform float time;
uniform float radius;
varying vec3 vCol;
varying float vA;
vec3 bvColor(float bv) {
  bv = clamp(bv, -0.4, 2.0);
  vec3 blue = vec3(0.62, 0.72, 1.0);
  vec3 white = vec3(1.0, 0.97, 0.92);
  vec3 orange = vec3(1.0, 0.72, 0.45);
  return bv < 0.4 ? mix(blue, white, smoothstep(-0.4, 0.4, bv)) : mix(white, orange, smoothstep(0.4, 1.6, bv));
}
void main() {
  float H = radians(lst - star.x);
  float dec = radians(star.y);
  float p = radians(lat);
  float east = -cos(dec) * sin(H);
  float north = cos(p) * sin(dec) - sin(p) * cos(dec) * cos(H);
  float up = sin(p) * sin(dec) + cos(p) * cos(dec) * cos(H);
  vec3 pos = vec3(east, up, -north) * radius;
  float m = star.z;
  float vis = clamp((limMag - m) / 1.4, 0.0, 1.0);
  float flux = pow(10.0, -0.4 * (m - 1.0));
  float h = fract(sin(star.x * 12.9898 + star.y * 78.233) * 43758.5453);
  float tw = 1.0 + 0.28 * sin(time * (2.0 + 5.0 * h) + h * 40.0) * (1.0 - 0.7 * clamp(up, 0.0, 1.0));
  vA = vis * clamp(0.28 + 0.72 * sqrt(flux), 0.0, 1.0) * tw * smoothstep(-0.005, 0.1, up);
  vCol = bvColor(star.w);
  gl_PointSize = clamp(2.2 + 2.8 * pow(flux, 0.35), 2.0, 9.0) * pxScale;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(pos, 1.0);
}
`;
const starFrag = /* glsl */ `
varying vec3 vCol;
varying float vA;
uniform sampler2D cloudTex;
uniform vec2 cloudInv;
uniform float cloudOn;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c) * 2.0;
  if (d > 1.0) discard; // points ronds, même très brillants
  float a = (exp(-d * d * 5.0) + 0.25 * exp(-d * d * 1.2) * (1.0 - d * d)) * vA;
  if (cloudOn > 0.5) a *= texture2D(cloudTex, gl_FragCoord.xy * cloudInv).a;
  if (a < 0.004) discard;
  gl_FragColor = vec4(vCol * a * 1.7, a);
}
`;

const lineVert = /* glsl */ `
attribute vec2 radec;
uniform float lst;
uniform float lat;
uniform float radius;
varying float vUp;
void main() {
  float H = radians(lst - radec.x);
  float dec = radians(radec.y);
  float p = radians(lat);
  float east = -cos(dec) * sin(H);
  float north = cos(p) * sin(dec) - sin(p) * cos(dec) * cos(H);
  float up = sin(p) * sin(dec) + cos(p) * cos(dec) * cos(H);
  vUp = up;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(vec3(east, up, -north) * radius, 1.0);
}
`;
const lineFrag = /* glsl */ `
uniform float alpha;
uniform vec3 color;
varying float vUp;
void main() {
  float a = alpha * smoothstep(-0.01, 0.08, vUp);
  gl_FragColor = vec4(color * a, a);
}
`;

const moonVert = /* glsl */ `
uniform vec3 center;
uniform vec3 axR;
uniform vec3 axU;
uniform float size;
varying vec2 vUv;
void main() {
  vUv = position.xy;
  vec3 wp = center + (axR * position.x + axU * position.y) * size;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`;
const moonFrag = /* glsl */ `
#define PI 3.14159265359
uniform sampler2D map;
uniform vec3 lightV;
uniform float rotN;
uniform vec3 radScale;
uniform float surge;
uniform float esScale;
uniform float vmax;
uniform float glare;
uniform float fade;
uniform vec4 eclSh;
uniform sampler2D cloudTex;
uniform vec2 cloudInv;
uniform float cloudOn;
varying vec2 vUv;
const float VT = 1.15;
void main() {
  vec2 q = vUv * 4.0; // le quad déborde du disque pour le halo
  float r = length(q);
  float aa = max(fwidth(r) * 1.3, 1e-4);
  float edge = 1.0 - smoothstep(1.0 - aa, 1.0, r);
  // halo : diffusion de la lumière dans l'œil et dans l'air autour d'une Lune brillante
  float hr = max(r - 1.0, 0.0);
  vec3 halo = glare * (0.10 * exp(-hr * 6.0) + 0.025 * exp(-hr * 1.3)) * vec3(0.98, 0.97, 1.0) * (1.0 - edge);
  if (edge <= 0.0) {
    if (glare <= 0.0 || r > 4.0) discard;
    gl_FragColor = vec4(halo * smoothstep(4.0, 3.0, r), 0.0);
    return;
  }
  float r2 = min(dot(q, q), 0.9999);
  vec3 n = vec3(q, sqrt(1.0 - r2));
  // repère de la Lune : nord lunaire en haut, face visible au centre
  float c = cos(rotN), s = sin(rotN);
  vec2 b = vec2(c * n.x + s * n.y, -s * n.x + c * n.y);
  float lat = asin(clamp(b.y, -1.0, 1.0));
  float lon = atan(b.x, n.z);
  float alb = texture2D(map, vec2(0.5 + lon / (2.0 * PI), 0.5 + lat / PI)).r / 0.59;
  // loi de Lommel-Seeliger (pas d'assombrissement au bord, pleine Lune « plate »)
  float mu0 = dot(n, lightV), mu = n.z;
  float ls = mu0 > 0.0 ? 2.0 * mu0 / (mu0 + mu) : 0.0;
  // radScale est normalisé par vmax : les calculs restent proches de 1 (précision des GPU mobiles)
  vec3 L = radScale * alb * (ls * surge + esScale);
  // éclipse de Lune : ombre de la Terre (centre et rayon de l'ombre, en rayons lunaires)
  if (eclSh.w > 0.0) {
    float ds = length(b.xy - eclSh.xy);
    float um = 1.0 - smoothstep(eclSh.z - 0.06, eclSh.z + 0.06, ds);
    float pen = clamp((eclSh.w - ds) / max(eclSh.w - eclSh.z, 0.01), 0.0, 1.0);
    L *= 1.0 - 0.55 * pen * pen;
    vec3 red = vec3(0.2, 0.065, 0.03) * (0.55 + 0.45 * smoothstep(0.0, eclSh.z, ds));
    L = mix(L, L * red, um);
  }
  if (vmax > VT) {
    // adaptation locale de l'œil au disque lunaire (le relief reste lisible)
    float y = max(dot(L, vec3(0.2126, 0.7152, 0.0722)), 1e-7);
    float p = 1.0 - 0.5 * clamp(log(vmax / VT) / log(10.0) / 2.0, 0.0, 1.0);
    L *= VT * pow(y, p) / y;
  } else L *= vmax;
  // alpha > 1 : signale à la passe finale une source vue en vision diurne
  if (cloudOn > 0.5) { float ct = texture2D(cloudTex, gl_FragCoord.xy * cloudInv).a; L *= ct; halo *= ct; }
  // fade < 1 : Lune estompée (sous l'horizon), le fond reste visible au travers
  gl_FragColor = fade < 1.0 ? vec4(L * edge * pow(fade, 2.2), edge * fade) : vec4(L * edge + halo, 4.0 * edge);
}
`;

// grain du sol : variations fines de teinte (sable, herbe, roche), qui s'effacent au loin
const DETAIL_GLSL = `
float dHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float dNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(dHash(i), dHash(i + vec2(1.0, 0.0)), f.x), mix(dHash(i + vec2(0.0, 1.0)), dHash(i + vec2(1.0, 1.0)), f.x), f.y); }
float groundDetail(vec3 w, float k, float q) {
  vec2 p = w.xz;
  float dist = length(w - cameraPosition);
  float m = (dNoise(p * 0.21) - 0.5) * 0.5 + (dNoise(p * 0.9 + 7.0) - 0.5) * 0.4 / (1.0 + dist * 0.02);
  if (q > 1.5) m += (dNoise(p * 3.7 - 3.0) - 0.5) * 0.35 / (1.0 + dist * 0.08);
  return 1.0 + k * m;
}`;

// ---------- Classe principale ----------
export class SkyScene {
  static CLOUD_LEVELS = [0.34, 0.42, 0.5, 0.56, 0.6];
  constructor(canvas) {
    this.canvas = canvas;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' }); // le lissage se fait dans l'image intermédiaire
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.setClearColor(0x000000, 0);
    this.renderer = renderer;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(70, 1, 0.1, 4000);
    this.view = 'field';
    this.time = 0;
    this.lat = 48.85;
    this.lst = 0;
    this.sun = { alt: 30, az: 180 };
    this.exposure = 10;
    this.lutScale = 10;
    this.lastLutElev = null;

    this.look = { yaw: 180, pitch: 8, fov: 70 };
    this.moon = null;
    this.moonZoom = 1;
    this.lastLutMoon = null;
    this.orbit = { az: 200, el: 24, zoom: 1 };

    // nuages : texture partagée par le ciel, les étoiles et la Lune
    const blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
    blank.needsUpdate = true;
    this.cloudBlank = blank;
    this.cloudU = { cloudTex: { value: blank }, cloudInv: { value: new THREE.Vector2(1, 1) }, cloudTexel: { value: new THREE.Vector2(1, 1) }, cloudOn: { value: 0 }, cloudHz: { value: 0 } };

    this.cshU = { cshTex: { value: null }, cshOn: { value: 0 }, cshSpan: { value: 0.25 }, domeClip: { value: 0 } };
    // qualité du rendu (économie / normale / haute) et grain fin du sol
    this.Q = 'normal';
    this.qd = 1;
    this.detailU = { detailK: { value: 0 }, detailQ: { value: 1 } };
    // qualité Ultra : textures du sol (remplacées par les vraies une fois téléchargées)
    {
      const blank = new THREE.DataTexture(new Uint8Array([128, 128, 255, 255]), 1, 1); blank.needsUpdate = true;
      this.ultraU = { ultraOn: { value: 0 } };
      for (let i = 0; i < 4; i++) { this.ultraU['uG' + i + 'd'] = { value: blank }; this.ultraU['uG' + i + 'n'] = { value: blank }; this.ultraU['uM' + i] = { value: new THREE.Vector3(0.5, 0.5, 0.5) }; }
    }
    this._buildLut();
    this._buildClouds();
    this._buildSky();
    this._buildStars();
    this._buildTerrain();
    this._buildVegetation();
    this._buildDomeExtras();
    this._buildMoon();
    this._buildLights();
    this._buildPost();
    this.cshU.cshTex.value = this.cshRT.texture;
    this._patchCloudShadow(this.terrain.material);
    this._patchCloudShadow(this.grass.material);
    this._patchAllShadows(this.trees);
    this.labels = [];
  }

  // ---- Tables du ciel (rendues sur le GPU) ----
  _buildLut() {
    const opts = { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping };
    this.lutTargets = [0, 1, 2].map(() => new THREE.WebGLRenderTarget(LUT_W, LUT_H, opts));
    this.lutTargetsMoon = [0, 1, 2].map(() => new THREE.WebGLRenderTarget(LUT_W, LUT_H, opts));
    const data = new Float32Array(MS_NH * MS_NS * 4);
    for (let i = 0; i < MS_NH * MS_NS; i++) {
      data[i * 4] = MS_DATA[i * 3];
      data[i * 4 + 1] = MS_DATA[i * 3 + 1];
      data[i * 4 + 2] = MS_DATA[i * 3 + 2];
      data[i * 4 + 3] = 1;
    }
    const msTex = new THREE.DataTexture(data, MS_NH, MS_NS, THREE.RGBAFormat, THREE.FloatType);
    msTex.minFilter = msTex.magFilter = THREE.NearestFilter;
    msTex.needsUpdate = true;
    this.msTex = msTex;
    this.lutMat = new THREE.ShaderMaterial({
      uniforms: { sunElev: { value: 0 }, mode: { value: 0 }, msTex: { value: msTex }, lutScale: { value: 1 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: lutFrag,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    this.lutScene = new THREE.Scene();
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.lutMat);
    quad.frustumCulled = false;
    this.lutScene.add(quad);
    this.lutCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  }

  _renderLut(targets = this.lutTargets, elev = this.sun.alt, scale = this.lutScale) {
    const r = this.renderer;
    const prev = r.getRenderTarget();
    const prevTM = r.toneMapping;
    r.toneMapping = THREE.NoToneMapping;
    this.lutMat.uniforms.sunElev.value = elev * D2R;
    this.lutMat.uniforms.lutScale.value = scale;
    for (let i = 0; i < 3; i++) {
      this.lutMat.uniforms.mode.value = i;
      r.setRenderTarget(targets[i]);
      r.render(this.lutScene, this.lutCam);
    }
    r.setRenderTarget(prev);
    r.toneMapping = prevTM;
  }

  _buildSky() {
    const geo = new THREE.SphereGeometry(R, 96, 64);
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: {
        lutR: { value: this.lutTargets[0].texture },
        lutM: { value: this.lutTargets[1].texture },
        lutMS: { value: this.lutTargets[2].texture },
        lutScale: { value: 1 },
        sunDir: { value: new THREE.Vector3(0, 1, 0) },
        sunAz: { value: 0 },
        sunDisk: { value: new THREE.Vector3() },
        sunRad: { value: 0.75 * D2R },
        nightGlow: { value: new THREE.Vector3(...NIGHT_GLOW) },
        opacity: { value: 1 },
        domeMode: { value: 0 },
        g: { value: 0.8 },
        lutRm: { value: this.lutTargetsMoon[0].texture },
        lutMm: { value: this.lutTargetsMoon[1].texture },
        lutMSm: { value: this.lutTargetsMoon[2].texture },
        moonDir: { value: new THREE.Vector3(0, 1, 0) },
        moonAz: { value: 0 },
        moonSky: { value: new THREE.Vector3() },
        gBounce: { value: new THREE.Vector3() },
        shaftTex: { value: null }, shaftK: { value: 0 },
        skyDip: { value: 0 }, nightDark: { value: 0 }, eclSun: { value: new THREE.Vector4() }, eclTot: { value: 0 },
        ...this.cloudU,
      },
      vertexShader: skyVert,
      fragmentShader: skyFrag,
      side: THREE.BackSide,
      depthWrite: false,
      transparent: false,
    });
    this.sky = new THREE.Mesh(geo, this.skyMat);
    this.sky.renderOrder = -10;
    this.sky.frustumCulled = false;
    this.scene.add(this.sky);
  }

  _buildStars() {
    const n = STARS.length / 4;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('star', new THREE.Float32BufferAttribute(STARS, 4));
    geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
    this.starUniforms = {
      lst: { value: 0 }, lat: { value: 0 }, limMag: { value: -5 }, pxScale: { value: 1 }, time: { value: 0 }, radius: { value: R * 0.985 },
      ...this.cloudU,
    };
    this.stars = new THREE.Points(geo, new THREE.ShaderMaterial({
      uniforms: this.starUniforms,
      vertexShader: starVert,
      fragmentShader: starFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      toneMapped: false,
    }));
    this.stars.frustumCulled = false;
    this.stars.renderOrder = -5;
    this.scene.add(this.stars);

    // planètes visibles à l'œil nu : dessinées comme les étoiles (éclat et couleur réels), positions mises à jour
    this.planetLim = { value: -5 };
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('star', new THREE.Float32BufferAttribute(new Float32Array(5 * 4), 4));
    this.planetBuf = pg.attributes.star.array;
    pg.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(5 * 3), 3));
    this.planets = new THREE.Points(pg, new THREE.ShaderMaterial({
      uniforms: { ...this.starUniforms, limMag: this.planetLim },
      vertexShader: starVert,
      fragmentShader: starFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      toneMapped: false,
    }));
    this.planets.frustumCulled = false;
    this.planets.renderOrder = -4;
    this.scene.add(this.planets);

    const lg = new THREE.BufferGeometry();
    lg.setAttribute('radec', new THREE.Float32BufferAttribute(CONST_LINES, 2));
    lg.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array((CONST_LINES.length / 2) * 3), 3));
    this.lineUniforms = { lst: this.starUniforms.lst, lat: this.starUniforms.lat, radius: { value: R * 0.98 }, alpha: { value: 0 }, color: { value: new THREE.Color(0.55, 0.7, 1.0) } };
    this.constLines = new THREE.LineSegments(lg, new THREE.ShaderMaterial({
      uniforms: this.lineUniforms,
      vertexShader: lineVert,
      fragmentShader: lineFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      toneMapped: false,
    }));
    this.constLines.frustumCulled = false;
    this.constLines.renderOrder = -6;
    this.scene.add(this.constLines);
    this._initGuides();
  }

  // repères du ciel : grille (hauteur / direction), écliptique, équateur céleste, méridien
  _initGuides() {
    this.guides = new THREE.Group();
    this.guides.renderOrder = -6;
    this.scene.add(this.guides);
    this.guideOn = { grid: false, ecl: false, equ: false, mer: false };
    const radecLine = (pairs, color, alpha) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('radec', new THREE.Float32BufferAttribute(pairs, 2));
      g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array((pairs.length / 2) * 3), 3));
      const m = new THREE.LineSegments(g, new THREE.ShaderMaterial({
        uniforms: { lst: this.starUniforms.lst, lat: this.starUniforms.lat, radius: { value: R * 0.975 }, alpha: { value: alpha }, color: { value: new THREE.Color(...color) } },
        vertexShader: lineVert, fragmentShader: lineFrag, transparent: true, depthWrite: false,
        blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, toneMapped: false,
      }));
      m.frustumCulled = false; m.visible = false;
      this.guides.add(m);
      return m;
    };
    // équateur céleste
    const eq = [];
    for (let r = 0; r < 360; r += 2) eq.push(r, 0, r + 2, 0);
    this.gEqu = radecLine(eq, [0.05, 0.6, 1.0], 0.8);
    // écliptique (obliquité 23,44°)
    const ec = [], eps = 23.44 * D2R;
    const ecl = (l) => { const L = l * D2R; return [((Math.atan2(Math.sin(L) * Math.cos(eps), Math.cos(L)) / D2R) + 360) % 360, Math.asin(Math.sin(L) * Math.sin(eps)) / D2R]; };
    for (let l = 0; l < 360; l += 2) { const a = ecl(l), b = ecl(l + 2); ec.push(a[0], a[1], b[0], b[1]); }
    this.gEcl = radecLine(ec, [1.0, 0.55, 0.05], 0.85);
    // repères liés à l'horizon : grille et méridien (fixes autour de l'observateur)
    const hzLine = (pts, color, opacity) => {
      const m = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: new THREE.Color(...color), transparent: true, opacity, depthWrite: false, toneMapped: false }));
      m.frustumCulled = false; m.visible = false; m.renderOrder = -6;
      this.guides.add(m);
      return m;
    };
    const v = new THREE.Vector3(), w = new THREE.Vector3(), Rg = R * 0.972;
    const gp = [];
    for (let alt = 10; alt < 90; alt += 10) for (let a = 0; a < 360; a += 3) gp.push(dirFromAltAz(alt, a, v).clone().multiplyScalar(Rg), dirFromAltAz(alt, a + 3, w).clone().multiplyScalar(Rg));
    for (let az = 0; az < 360; az += 15) for (let h = 0; h < (az % 90 ? 80 : 90); h += 2) gp.push(dirFromAltAz(h, az, v).clone().multiplyScalar(Rg), dirFromAltAz(h + 2, az, w).clone().multiplyScalar(Rg));
    this.gGrid = hzLine(gp, [0.85, 0.9, 1.0], 0.2);
    const mp = [];
    for (let h = 0; h < 180; h += 1.5) { const a = h <= 90 ? [h, 180] : [180 - h, 0], b = h + 1.5 <= 90 ? [h + 1.5, 180] : [180 - h - 1.5, 0]; mp.push(dirFromAltAz(a[0], a[1], v).clone().multiplyScalar(Rg), dirFromAltAz(b[0], b[1], w).clone().multiplyScalar(Rg)); }
    this.gMer = hzLine(mp, [1.0, 0.15, 0.3], 0.75);
  }
  setGuides(on) {
    Object.assign(this.guideOn, on);
    this.gGrid.visible = !!this.guideOn.grid; this.gEcl.visible = !!this.guideOn.ecl;
    this.gEqu.visible = !!this.guideOn.equ; this.gMer.visible = !!this.guideOn.mer;
  }

  // list : [{ ra, dec, mag, bv }] ×5
  setPlanets(list) {
    const b = this.planetBuf;
    list.forEach((p, i) => { b[i * 4] = p.ra; b[i * 4 + 1] = p.dec; b[i * 4 + 2] = p.mag; b[i * 4 + 3] = p.bv; });
    this.planets.geometry.attributes.star.needsUpdate = true;
  }

  // Hauteur du terrain (selon le décor choisi)
  heightAt(x, z) {
    return HEIGHT[this.shape || 'plain'](x, z);
  }

  // maillage du sol : anneaux autour de l'observateur (plus serrés près de lui)
  _terrainGeo(NR, NT) {
    const radii = [];
    for (let i = 0; i <= NR; i++) radii.push(R * Math.pow(i / NR, 1.6));
    const pos = [], col = [], idx = [], vparam = [], xz = [];
    const c1 = new THREE.Color('#5f7f36'), c2 = new THREE.Color('#46692b'), c3 = new THREE.Color('#878a42'), cHill = new THREE.Color('#3b5e2d');
    const tmp = new THREE.Color();
    for (let i = 0; i <= NR; i++) {
      for (let j = 0; j < NT; j++) {
        const th = (j / NT) * Math.PI * 2 + (i % 2) * (Math.PI / NT);
        const r = radii[i];
        const x = Math.cos(th) * r, z = Math.sin(th) * r;
        const y = this.heightAt(x, z);
        pos.push(x, y, z);
        xz.push(x, z);
        const n = noise2(x * 0.06, z * 0.06);
        const n2 = noise2(x * 0.21 + 9, z * 0.21 - 4);
        tmp.copy(c1).lerp(c2, n).lerp(c3, Math.max(0, n2 - 0.55) * 1.4);
        tmp.lerp(cHill, smooth(100, 170, r) * 0.6);
        col.push(tmp.r, tmp.g, tmp.b);
        vparam.push(n, n2, r);
        if (i === 0) break;
      }
    }
    // indices : centre + anneaux
    const ringStart = (i) => (i === 0 ? 0 : 1 + (i - 1) * NT);
    for (let j = 0; j < NT; j++) idx.push(0, ringStart(1) + ((j + 1) % NT), ringStart(1) + j);
    for (let i = 1; i < NR; i++) {
      const a = ringStart(i), b = ringStart(i + 1);
      for (let j = 0; j < NT; j++) {
        const j1 = (j + 1) % NT;
        idx.push(a + j, a + j1, b + j);
        idx.push(a + j1, b + j1, b + j);
      }
    }
    // bord (vue dôme) : jupe de terre
    const outer = ringStart(NR);
    const base = pos.length / 3;
    const earth = new THREE.Color('#6b4a32');
    for (let j = 0; j < NT; j++) {
      const x = pos[(outer + j) * 3], z = pos[(outer + j) * 3 + 2];
      pos.push(x, -R * 0.09, z);
      col.push(earth.r * 0.75, earth.g * 0.75, earth.b * 0.75);
    }
    const skirtTop = pos.length / 3;
    for (let j = 0; j < NT; j++) {
      pos.push(pos[(outer + j) * 3], pos[(outer + j) * 3 + 1], pos[(outer + j) * 3 + 2]);
      col.push(earth.r, earth.g, earth.b);
    }
    for (let j = 0; j < NT; j++) {
      const j1 = (j + 1) % NT;
      idx.push(skirtTop + j, skirtTop + j1, base + j);
      idx.push(skirtTop + j1, base + j1, base + j);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return { geo, xz, vparam, NT, outer, skirt: base };
  }

  _applyTerrain(T) {
    this._terrainParam = T.vparam; this._terrainXZ = T.xz; this._terrainNT = T.NT; this._terrainOuter = T.outer; this._terrainSkirt = T.skirt;
    if (this.terrain) this.terrain.geometry = T.geo;
  }

  // Tête de Chien : un maillage bien plus fin (falaise, Monaco, Cap-d'Ail), préparé la première fois
  _gridFor(shape) {
    const q = this.Q;
    if (shape === 'plain') return [56, 180];
    if (shape === 'tdc') return q === 'eco' ? [100, 320] : q === 'high' ? [200, 640] : [150, 480];
    return q === 'eco' ? [48, 160] : q === 'high' ? [150, 480] : [100, 330];
  }
  _useTerrain(shape) {
    const [a, b] = this._gridFor(shape), key = a + 'x' + b;
    this._terrs ||= { '56x180': this._terrLo };
    // un seul maillage fin gardé en mémoire à la fois
    for (const k of Object.keys(this._terrs)) if (k !== key && k !== '56x180' && this._terrs[k].xz !== this._terrainXZ) { this._terrs[k].geo.dispose(); delete this._terrs[k]; }
    const T = (this._terrs[key] ||= this._terrainGeo(a, b));
    if (this._terrainXZ !== T.xz) { const old = this._terrainXZ; this._applyTerrain(T); for (const k of Object.keys(this._terrs)) if (k !== key && k !== '56x180' && this._terrs[k].xz === old) { this._terrs[k].geo.dispose(); delete this._terrs[k]; } }
  }

  _buildTerrain() {
    const T = this._terrainGeo(56, 180);
    this._terrLo = T;
    this._applyTerrain(T);
    const geo = T.geo;
    const ground = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide }));
    ground.material.defines = { GROUND_DETAIL: 1 };
    ground.receiveShadow = true;
    this.ground = ground;
    this.scene.add(ground);
    this.terrain = ground;
    this.eyeHeight = this.heightAt(0, 0) + 1.7;
    this.skirtY = -R * 0.09;
    this._buildSea();
  }

  // plancher de l'observateur (le sol, ou un balcon)
  floorY() { const g = GEO[this.shape]; return g && g.Hobs != null ? 0 : this.heightAt(0, 0); }

  // relief recalculé pour un autre décor (même maillage)
  _reshapeTerrain() {
    const geo = this.terrain.geometry, pos = geo.attributes.position, xz = this._terrainXZ;
    const nG = xz.length / 2, NT = this._terrainNT, outer = this._terrainOuter, base = this._terrainSkirt;
    let minY = 0;
    for (let i = 0; i < nG; i++) { const y = this.heightAt(xz[2 * i], xz[2 * i + 1]); pos.setY(i, y); if (y < minY) minY = y; }
    const sea = this.seaLevel;
    this.skirtY = Math.min(-R * 0.09, minY - 6);
    for (let j = 0; j < NT; j++) {
      const top = pos.getY(outer + j);
      pos.setY(base + j, this.skirtY);
      pos.setY(base + NT + j, sea != null ? Math.max(top, sea) : top);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    // paysages en vrais mètres : normales tirées du relief lui-même (pas de stries dues au maillage polaire)
    if (GEO[this.shape] || this.shape === 'tdc') {
      const nor = geo.attributes.normal, v = new THREE.Vector3();
      for (let i = 0; i < nG; i++) {
        const x = xz[2 * i], z = xz[2 * i + 1], e = Math.max(0.03, Math.hypot(x, z) * 0.006);
        v.set(-(this.heightAt(x + e, z) - this.heightAt(x - e, z)) / (2 * e), 1, -(this.heightAt(x, z + e) - this.heightAt(x, z - e)) / (2 * e)).normalize();
        nor.setXYZ(i, v.x, v.y, v.z);
      }
      nor.needsUpdate = true;
    }
    geo.computeBoundingSphere();
    // l'œil à hauteur d'homme, quelle que soit l'échelle du décor
    const gq = GEO[this.shape];
    this.eyeHeight = this.floorY() + (gq ? Math.max(0.2, 1.7 / gq.K) : 1.7);
    this._domePts = null;
    const h0 = this.floorY();
    if (this.person) this.person.position.y = h0;
    if (this.domeHorizon) this.domeHorizon.position.y = h0 - this._domeH0;
    // herbe posée sur le nouveau sol
    for (const g of this._grassParam) g.p.y = this.heightAt(g.p.x, g.p.z);
  }

  // ---- Mer : reflets du ciel, du Soleil et de la Lune ----
  _buildSea() {
    // grille polaire (anneaux) : la surface peut suivre la perspective d'un point de vue élevé
    const NRs = 70, NTs = 180, sp = [0, 0, 0], si = [];
    this._seaR = [0];
    for (let i = 1; i <= NRs; i++) {
      const r = 2500 * Math.pow(i / NRs, 1.8);
      for (let j = 0; j < NTs; j++) { const a = (j / NTs) * Math.PI * 2; sp.push(Math.cos(a) * r, 0, Math.sin(a) * r); this._seaR.push(r); }
    }
    for (let j = 0; j < NTs; j++) si.push(0, 1 + ((j + 1) % NTs), 1 + j);
    for (let i = 1; i < NRs; i++) {
      const a = 1 + (i - 1) * NTs, b = 1 + i * NTs;
      for (let j = 0; j < NTs; j++) { const j1 = (j + 1) % NTs; si.push(a + j, a + j1, b + j, a + j1, b + j1, b + j); }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
    geo.setIndex(si);
    const U = this.seaU = {
      fogD: { value: 0 },
      hzCol: { value: new THREE.Color() }, zenCol: { value: new THREE.Color() }, deepCol: { value: new THREE.Color() },
      sunDir: { value: new THREE.Vector3(0, 1, 0) }, sunCol: { value: new THREE.Color(0, 0, 0) },
      moonDir: { value: new THREE.Vector3(0, 1, 0) }, moonCol: { value: new THREE.Color(0, 0, 0) },
      time: { value: 0 },
      seaQ: { value: 1 },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: U,
      vertexShader: `varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `
        uniform vec3 hzCol, zenCol, deepCol, sunDir, sunCol, moonDir, moonCol; uniform float time, fogD, seaQ;
        varying vec3 vW;
        float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), f.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), f.x), f.y); }
        float waves(vec2 p) {
          float w = vn(p + vec2(time * 0.22, time * 0.1));
          if (seaQ > 0.5) w += 0.5 * vn(p * 2.3 - vec2(time * 0.15, -time * 0.27)) + 0.25 * vn(p * 5.1 + vec2(-time * 0.3, time * 0.2));
          if (seaQ > 1.5) w += 0.12 * vn(p * 11.3 + vec2(time * 0.5, -time * 0.4));
          return w; }
        void main() {
          vec3 V = normalize(vW - cameraPosition);
          float dist = length(vW.xz - cameraPosition.xz);
          // vaguelettes : plus fines au loin (pas de scintillement parasite)
          vec2 p = vW.xz * 0.45;
          float e = 0.35, n0 = waves(p);
          float nx = waves(p + vec2(e, 0.0)) - n0, nz = waves(p + vec2(0.0, e)) - n0;
          float amp = 0.4 / (1.0 + dist * 0.01);
          vec3 N = normalize(vec3(-nx * amp, 1.0, -nz * amp));
          vec3 Rf = reflect(V, N); Rf.y = abs(Rf.y);
          float cosI = clamp(dot(-V, N), 0.0, 1.0);
          // mer agitée : le reflet ne devient jamais un miroir parfait
          float F = min(0.62, 0.02 + 0.98 * pow(1.0 - cosI, 5.0));
          vec3 sky = mix(hzCol, zenCol, smoothstep(0.0, 0.35, Rf.y + 0.06));
          vec3 col = mix(deepCol, sky, F);
          float s = max(0.0, dot(Rf, sunDir)), m = max(0.0, dot(Rf, moonDir));
          col += sunCol * (pow(s, 1500.0) * 40.0 + pow(s, 90.0) * 0.2);
          col += moonCol * (pow(m, 1500.0) * 40.0 + pow(m, 90.0) * 0.35);
          float fd = fogD * length(vW - cameraPosition);
          col = mix(col, hzCol, 1.0 - exp(-fd * fd));
          gl_FragColor = vec4(col, 1.0);
        }`,
    });
    this.sea = new THREE.Mesh(geo, mat);
    this.sea.visible = false;
    this.sea.frustumCulled = false;
    this.sea.receiveShadow = false;
    this.scene.add(this.sea);
    this.seaLevel = null;
  }
  _syncSea() {
    const on = this.seaLevel != null;
    this.seaOn = on;
    this.sea.visible = on && this.view !== 'moon';
    if (!on) return;
    this.sea.position.y = this.seaLevel;
    // vue dôme : la mer s'arrête au bord de la maquette (et reste plate)
    const dome = this.view === 'dome';
    const k = dome ? (R * 0.998) / 2500 : 1;
    this.sea.scale.set(k, dome ? 0 : 1, k);
    this.seaU.fogD.value = dome ? 0 : this.fog.density;
  }
  // relief de la mer (vue élevée : la mer « monte » vers l'horizon comme dans la réalité)
  _warpSea(fn) {
    const pos = this.sea.geometry.attributes.position, R0 = this._seaR;
    for (let i = 0; i < pos.count; i++) pos.setY(i, fn ? fn(R0[i]) : 0);
    pos.needsUpdate = true;
    this.sea.geometry.computeBoundingSphere();
  }
  get animating() { return this.view !== 'moon' && (this.seaOn || (this._spin && this._spin.length > 0)); }

  _buildVegetation() {
    const rand = rng(20261215);
    this.trees = new THREE.Group();
    const trunkGeo = new THREE.CylinderGeometry(0.16, 0.24, 2.2, 6);
    trunkGeo.translate(0, 1.1, 0);
    const crownGeo = new THREE.IcosahedronGeometry(1.5, 0);
    const poplarGeo = new THREE.ConeGeometry(0.9, 4.6, 7);
    const trunkMat = new THREE.MeshLambertMaterial({ color: '#6e5136', flatShading: true });
    const crownMats = ['#2f5427', '#3b602c', '#466528', '#2a4c24'].map((c) => new THREE.MeshLambertMaterial({ color: c, flatShading: true }));
    const place = (dist, angDeg, scale, kind) => {
      const th = angDeg * D2R;
      const x = Math.sin(th) * dist, z = -Math.cos(th) * dist;
      const g = new THREE.Group();
      const trunk = new THREE.Mesh(trunkGeo, trunkMat);
      g.add(trunk);
      let crown;
      if (kind === 'poplar') {
        crown = new THREE.Mesh(poplarGeo, crownMats[Math.floor(rand() * 4)]);
        crown.position.y = 3.6;
      } else {
        crown = new THREE.Mesh(crownGeo, crownMats[Math.floor(rand() * 4)]);
        crown.position.y = 2.9;
        crown.scale.set(1, 0.85 + rand() * 0.3, 1);
        crown.rotation.y = rand() * 6;
      }
      g.add(crown);
      g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      g.position.set(x, this.heightAt(x, z) - 0.1, z);
      g.scale.setScalar(scale);
      g.userData.base = scale;
      g.userData.kind = kind;
      g.userData.seed = Math.floor(rand() * 3);
      this.trees.add(g);
    };
    // un grand arbre isolé, quelques bosquets et une rangée de peupliers
    place(24, 352, 1.7, 'round');
    place(58, 196, 1.2, 'round');
    place(63, 203, 1.0, 'round');
    place(55, 189, 0.85, 'round');
    for (let k = 0; k < 6; k++) place(96 + k * 1.5, 14 + k * 5, 1.2 + rand() * 0.2, 'poplar');
    for (let k = 0; k < 7; k++) place(125 + rand() * 40, 150 + rand() * 60, 1.3 + rand() * 0.6, rand() > 0.5 ? 'round' : 'poplar');
    for (let k = 0; k < 6; k++) place(130 + rand() * 40, 325 + rand() * 45, 1.4 + rand() * 0.6, 'round');
    this.scene.add(this.trees);
    this.vegSets = { M: [...this.trees.children] };
    this.biome = 'M';
    this.groundAlb = 0.2;

    // herbes hautes autour de l'observateur
    const blade = new THREE.BufferGeometry();
    blade.setAttribute('position', new THREE.Float32BufferAttribute([-0.025, 0, 0, 0.025, 0, 0, 0.0, 1, 0.01], 3));
    blade.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0.4, 1, 0, 0.4, 1, 0, 0.6, 1], 3));
    const N = 16000; // Ultra : jusqu'à 16 000 brins ; sinon 5 200 comme avant
    this._grassParam = [];
    const grass = new THREE.InstancedMesh(blade, new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), N);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), e = new THREE.Euler();
    const gc = [new THREE.Color('#4f7a2c'), new THREE.Color('#62853a'), new THREE.Color('#3f6527'), new THREE.Color('#857f3e')];
    const c = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const r = 2.6 + Math.pow(rand(), 1.6) * 26;
      const th = rand() * Math.PI * 2;
      p.set(Math.cos(th) * r, 0, Math.sin(th) * r);
      p.y = this.heightAt(p.x, p.z);
      e.set((rand() - 0.5) * 0.5, rand() * Math.PI, (rand() - 0.5) * 0.5);
      q.setFromEuler(e);
      const h = 0.2 + rand() * 0.45;
      s.set(1 + rand(), h, 1);
      m.compose(p, q, s);
      grass.setMatrixAt(i, m);
      const ci = Math.floor(rand() * 4), br = 0.85 + rand() * 0.3;
      c.copy(gc[ci]).multiplyScalar(br);
      grass.setColorAt(i, c);
      this._grassParam.push({ p: p.clone(), q: q.clone(), sx: s.x, h, ci, br });
    }
    this._grassN = N;
    grass.count = 5200; // densité de départ (Normale), la même qu'après un changement de qualité
    grass.frustumCulled = false;
    this.grass = grass;
    this.scene.add(grass);
  }

  // --- Décors selon le climat du lieu ---
  _vegSet(b) {
    const vk = b === 'M' ? b : b + '@' + this.Q + (this._ultraHere(b) ? 'U' : '');
    if (this.vegSets[vk]) return this.vegSets[vk];
    if (GEO[shapeOf(b)]) { const set = buildGeoProps(this, b); this.vegSets[vk] = set; return set; }
    const rand = rng(777 + b.charCodeAt(0));
    const L = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: true });
    const out = [];
    const put = (obj, dist, angDeg, scale, sink = 0.1) => {
      const th = angDeg * D2R;
      const x = Math.sin(th) * dist, z = -Math.cos(th) * dist;
      obj.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      obj.position.set(x, this.heightAt(x, z) - sink, z);
      obj.rotation.y = rand() * 6.28;
      obj.scale.setScalar(scale);
      obj.userData.base = scale;
      out.push(obj);
    };
    const G = this._vegGeo || (this._vegGeo = {
      trunk: new THREE.CylinderGeometry(0.16, 0.24, 2.2, 6).translate(0, 1.1, 0),
      thin: new THREE.CylinderGeometry(0.1, 0.16, 2.6, 6).translate(0, 1.3, 0),
      ico: new THREE.IcosahedronGeometry(1.5, 0),
      cone: new THREE.ConeGeometry(1, 1, 7),
      rock: new THREE.DodecahedronGeometry(1, 0),
      frond: new THREE.ConeGeometry(0.35, 2.6, 4).rotateX(Math.PI / 2).translate(0, 0, 1.3).scale(1, 0.25, 1),
      seg: new THREE.CylinderGeometry(0.13, 0.17, 1.1, 6).translate(0, 0.55, 0),
    });
    const mesh = (g, m) => new THREE.Mesh(g, m);
    const rock = (mat, w = 1) => {
      const r = mesh(G.rock, mat);
      r.scale.set(w * (0.8 + rand() * 0.6), 0.45 + rand() * 0.4, w * (0.7 + rand() * 0.6));
      r.rotation.set(rand(), rand() * 6, rand() * 0.4);
      const g = new THREE.Group(); g.add(r); return g;
    };
    const conifer = (mats, trunkMat) => {
      const g = new THREE.Group();
      const t = mesh(G.trunk, trunkMat); t.scale.set(0.8, 0.6, 0.8); g.add(t);
      const m = mats[Math.floor(rand() * mats.length)];
      [[1.3, 2.2, 1.5], [1.0, 1.9, 2.6], [0.65, 1.6, 3.6]].forEach(([r, h, y]) => { const c = mesh(G.cone, m); c.scale.set(r, h, r); c.position.y = y; g.add(c); });
      return g;
    };
    const bush = (mats, w = 1) => {
      const g = new THREE.Group();
      const c = mesh(G.ico, mats[Math.floor(rand() * mats.length)]);
      c.scale.set(0.55 * w, 0.35 * w, 0.55 * w); c.position.y = 0.3 * w; c.rotation.y = rand() * 6;
      g.add(c); return g;
    };
    if (b === 'D') {
      const rk = [L('#9a6d48'), L('#b5845a'), L('#7f5a3c')];
      put(rock(rk[0], 2.2), 26, 350, 1.2);
      put(rock(rk[1], 1.4), 30, 358, 0.9);
      for (let k = 0; k < 5; k++) put(rock(rk[k % 3], 1 + rand()), 55 + rand() * 20, 185 + rand() * 30, 1 + rand());
      for (let k = 0; k < 4; k++) put(bush([L('#7c7a4a'), L('#8a7d52')], 0.9), 18 + rand() * 40, rand() * 360, 1);
      for (let k = 0; k < 8; k++) put(rock(rk[k % 3], 2 + rand() * 2), 120 + rand() * 50, rand() * 360, 1.5 + rand());
    } else if (b === 'S') {
      const crown = [L('#5d6a2c'), L('#6d7434'), L('#4f5c28')], tr = L('#5e4630');
      const acacia = () => {
        const g = new THREE.Group();
        g.add(mesh(G.thin, tr));
        const c = mesh(G.ico, crown[Math.floor(rand() * 3)]); c.scale.set(1.9, 0.38, 1.7); c.position.y = 2.8; g.add(c);
        return g;
      };
      put(acacia(), 26, 352, 1.6);
      put(acacia(), 60, 196, 1.2); put(acacia(), 66, 205, 1.0);
      for (let k = 0; k < 7; k++) put(bush([L('#7a7a3c'), L('#8a8044'), L('#6a6c34')], 1.2), 25 + rand() * 60, rand() * 360, 1 + rand() * 0.6);
      for (let k = 0; k < 6; k++) put(acacia(), 120 + rand() * 50, 140 + rand() * 80, 1.3 + rand() * 0.5);
      for (let k = 0; k < 4; k++) put(acacia(), 130 + rand() * 40, 320 + rand() * 50, 1.3 + rand() * 0.5);
    } else if (b === 'T') {
      const fr = [L('#3f7d2a'), L('#4d8c2f'), L('#35702a')], tr = L('#7a6247'), crown = [L('#2c6324'), L('#367028'), L('#2a5a22')];
      const palm = () => {
        const g = new THREE.Group();
        const lean = (rand() - 0.5) * 0.35;
        let y = 0, x = 0;
        for (let i = 0; i < 4; i++) { const s = mesh(G.seg, tr); s.position.set(x, y, 0); s.rotation.z = lean * (i + 1) * 0.5; g.add(s); y += 1.05; x -= Math.sin(lean * (i + 1) * 0.5) * 1.05; }
        const m = fr[Math.floor(rand() * 3)];
        for (let i = 0; i < 8; i++) { const f = mesh(G.frond, m); f.position.set(x, y, 0); f.rotation.set(0.35 + rand() * 0.25, (i / 8) * 6.28 + rand() * 0.3, 0, 'YXZ'); g.add(f); }
        return g;
      };
      const broad = () => { const g = new THREE.Group(); g.add(mesh(G.trunk, tr)); const c = mesh(G.ico, crown[Math.floor(rand() * 3)]); c.position.y = 3; c.scale.set(1.3, 1, 1.3); g.add(c); return g; };
      put(palm(), 22, 352, 1.5);
      put(palm(), 26, 6, 1.2);
      put(broad(), 58, 196, 1.3); put(palm(), 62, 204, 1.1); put(broad(), 55, 189, 1.0);
      for (let k = 0; k < 8; k++) put(rand() > 0.5 ? palm() : broad(), 100 + rand() * 60, 10 + rand() * 60, 1.3 + rand() * 0.4);
      for (let k = 0; k < 10; k++) put(broad(), 120 + rand() * 50, 140 + rand() * 90, 1.6 + rand() * 0.6);
      for (let k = 0; k < 8; k++) put(rand() > 0.4 ? broad() : palm(), 125 + rand() * 45, 300 + rand() * 60, 1.5 + rand() * 0.5);
    } else if (b === 'B') {
      const mats = [L('#1f3a24'), L('#24402a'), L('#2b4a2c'), L('#1b3320')], tr = L('#4e3a29');
      put(conifer(mats, tr), 24, 352, 1.6);
      for (let k = 0; k < 5; k++) put(conifer(mats, tr), 52 + rand() * 14, 185 + rand() * 25, 1 + rand() * 0.4);
      for (let k = 0; k < 4; k++) put(bush([L('#4a5a30'), L('#55603a')], 0.9), 15 + rand() * 30, rand() * 360, 1);
      // lisière de forêt tout autour de l'horizon
      for (let k = 0; k < 70; k++) put(conifer(mats, tr), 95 + rand() * 75, rand() * 360, 1.4 + rand() * 0.9);
    } else if (b === 'N') {
      const rk = [L('#6e6c66'), L('#85827a'), L('#5c5a55')];
      const mats = [L('#2b3f2a'), L('#33472e')], tr = L('#4e3a29');
      put(rock(rk[0], 1.8), 24, 352, 1.1);
      for (let k = 0; k < 9; k++) put(rock(rk[k % 3], 1 + rand()), 20 + rand() * 60, rand() * 360, 0.8 + rand());
      for (let k = 0; k < 6; k++) put(bush([L('#6b6a42'), L('#7a6a44'), L('#5d6a3e')], 0.7), 10 + rand() * 40, rand() * 360, 1);
      for (let k = 0; k < 6; k++) put(conifer(mats, tr), 110 + rand() * 60, 150 + rand() * 70, 0.7 + rand() * 0.4);
    } else if (b === 'P') {
      const ice = [L('#e9f2fb'), L('#d4e6f6'), L('#bfd8ef')];
      const block = (w) => {
        const g = new THREE.Group();
        const r = mesh(G.rock, ice[Math.floor(rand() * 3)]);
        r.scale.set(w * (0.8 + rand() * 0.7), w * (0.5 + rand() * 0.6), w * (0.7 + rand() * 0.6));
        r.rotation.set(rand() * 0.5, rand() * 6, rand() * 0.5);
        g.add(r); return g;
      };
      put(block(1.6), 24, 350, 1.2, 0.3);
      put(block(1.0), 28, 2, 1, 0.3);
      for (let k = 0; k < 6; k++) put(block(1.2), 45 + rand() * 30, 170 + rand() * 60, 1 + rand(), 0.3);
      for (let k = 0; k < 14; k++) put(block(2 + rand() * 2), 100 + rand() * 70, rand() * 360, 1.5 + rand(), 0.5);
    } else if (b === 'ALP' || b === 'PLG' || b === 'PRV' || b === 'NRD' || b === 'TDC') {
      this._envProps(b, { rand, L, put, mesh, rock, conifer, bush, G, out });
    }
    this.vegSets[vk] = out;
    return out;
  }

  // ---- Décors des environnements « lieux » (Alpes, plage, Provence, Nord) ----
  _envProps(b, K) {
    const { rand, L, put, mesh, rock, conifer, G, out } = K;
    const win = this.winMat || (this.winMat = new THREE.MeshLambertMaterial({ color: '#39414d', emissive: new THREE.Color(0, 0, 0) }));
    // fusionne des pièces (géométrie + placement) en un seul objet léger
    const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E3 = new THREE.Euler(), V3 = new THREE.Vector3(), S3 = new THREE.Vector3();
    const part = (geo, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) => {
      const g = geo.index ? geo.toNonIndexed() : geo.clone();
      for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'color') g.deleteAttribute(k);
      M4.compose(V3.set(x, y, z), Q.setFromEuler(E3.set(rx, ry, rz)), S3.set(sx, sy, sz));
      return g.applyMatrix4(M4);
    };
    const merged = (parts, mat) => { const m = new THREE.Mesh(mergeGeometries(parts), mat); m.castShadow = m.receiveShadow = true; return m; };
    // objet placé précisément (x : est, z : sud), orienté
    const putAt = (obj, x, z, ry, scale = 1, domeK = 2.2, sink = 0.05) => {
      obj.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      obj.position.set(x, this.heightAt(x, z) - sink, z);
      obj.rotation.y = ry;
      obj.scale.setScalar(scale);
      obj.userData.base = scale;
      obj.userData.domeK = domeK;
      out.push(obj);
      return obj;
    };
    const polar = (dist, az) => [Math.sin(az * D2R) * dist, -Math.cos(az * D2R) * dist];
    const box = new THREE.BoxGeometry(1, 1, 1);
    // toit à deux pans (faîtage selon x), base en y = 0
    const gable = (w, d, h) => {
      const x = w / 2, z = d / 2;
      const v = [-x, 0, z, x, 0, z, x, h, 0, -x, 0, z, x, h, 0, -x, h, 0, x, 0, -z, -x, 0, -z, -x, h, 0, x, 0, -z, -x, h, 0, x, h, 0,
        x, 0, z, x, 0, -z, x, h, 0, -x, 0, -z, -x, 0, z, -x, h, 0];
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
      g.computeVertexNormals();
      return g;
    };
    const house = (w, d, hWall, hRoof, wallC, roofC, windows, shutterC) => {
      const g = new THREE.Group();
      const wall = mesh(box, L(wallC)); wall.scale.set(w, hWall, d); wall.position.y = hWall / 2; g.add(wall);
      const roof = mesh(gable(w + 0.6, d + 0.7, hRoof), L(roofC)); roof.position.y = hWall; g.add(roof);
      // fenêtres sur la façade sud (+z) et nord
      for (const [wx, wy, side] of windows) {
        const f = mesh(box, win); f.scale.set(0.7, 0.9, 0.08); f.position.set(wx, wy, side * (d / 2 + 0.02)); g.add(f);
        if (shutterC) for (const sx of [-0.55, 0.55]) { const sh = mesh(box, L(shutterC)); sh.scale.set(0.38, 0.95, 0.06); sh.position.set(wx + sx, wy, side * (d / 2 + 0.04)); g.add(sh); }
      }
      return g;
    };
    const sailboat = (hullC) => {
      const g = new THREE.Group();
      const hull = mesh(box, L(hullC)); hull.scale.set(1.1, 0.5, 3.6); hull.position.y = 0.2; g.add(hull);
      const sail = new THREE.BufferGeometry();
      sail.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.5, 1.2, 0, 5.2, 0.2, 0, 0.5, -1.0, 0, 0.5, -1.0, 0, 5.2, 0.2, 0, 0.5, 1.2], 3));
      sail.computeVertexNormals();
      const sm = new THREE.Mesh(sail, new THREE.MeshLambertMaterial({ color: '#f4f2ec', side: THREE.DoubleSide })); g.add(sm);
      return g;
    };
    // pin parasol : tronc nu qui se divise en grosses branches, couronne en parapluie faite de plateaux
    const pinParasol = (crownMats, trunkMat) => {
      const g = new THREE.Group();
      const lean = (rand() - 0.5) * 0.25;
      const t = mesh(G.thin, trunkMat); t.scale.set(1.15, 1.45, 1.15); t.rotation.z = lean; g.add(t);
      const top = 3.6, cx = -Math.sin(lean) * top;
      const m = crownMats[Math.floor(rand() * crownMats.length)];
      const nb = 3 + Math.floor(rand() * 2);
      for (let k = 0; k < nb; k++) {
        const a = (k / nb) * 6.28 + rand() * 0.6, sp = 1.3 + rand() * 0.8;
        const br = mesh(G.thin, trunkMat); br.scale.set(0.6, 0.62, 0.6);
        br.position.set(cx, top - 0.2, 0); br.rotation.set(Math.sin(a) * 0.75, 0, -Math.cos(a) * 0.75); g.add(br);
        const c = mesh(G.ico, m);
        c.scale.set(1.25 + rand() * 0.4, 0.3, 1.2 + rand() * 0.4);
        c.position.set(cx + Math.cos(a) * sp, top + 1.15 + rand() * 0.35, Math.sin(a) * sp);
        c.rotation.y = rand() * 6; g.add(c);
      }
      const c0 = mesh(G.ico, m); c0.scale.set(1.5, 0.34, 1.5); c0.position.set(cx, top + 1.6, 0); g.add(c0);
      return g;
    };
    // pin d'Alep : tronc tordu et penché, touffes claires irrégulières
    const pinAlep = (mats, trunkMat) => {
      const g = new THREE.Group();
      let x = 0, y = 0, ang = (rand() - 0.5) * 0.5;
      for (let i = 0; i < 3; i++) {
        const sgm = mesh(G.seg, trunkMat); sgm.scale.set(0.9 - i * 0.15, 1.5, 0.9 - i * 0.15); sgm.position.set(x, y, 0); sgm.rotation.z = ang; g.add(sgm);
        x -= Math.sin(ang) * 1.6; y += Math.cos(ang) * 1.6; ang += (rand() - 0.5) * 0.6;
      }
      const m = mats[Math.floor(rand() * mats.length)];
      for (let k = 0; k < 6; k++) {
        const c = mesh(G.ico, m); const w = 0.55 + rand() * 0.45;
        c.scale.set(w, w * 0.55, w);
        c.position.set(x + (rand() - 0.5) * 2.4, y - 1.2 + rand() * 1.8, (rand() - 0.5) * 2.4); c.rotation.y = rand() * 6; g.add(c);
      }
      return g;
    };
    // olivier : tronc court et noueux, feuillage gris-vert argenté
    const olive = (mats, trunkMat) => {
      const g = new THREE.Group();
      for (const [rz, rx] of [[0.25, 0.1], [-0.3, -0.15]]) { const t = mesh(G.seg, trunkMat); t.scale.set(1.5, 1.3, 1.5); t.rotation.set(rx, 0, rz); g.add(t); }
      const m = mats[Math.floor(rand() * mats.length)];
      for (let k = 0; k < 4; k++) { const c = mesh(G.ico, m); const w = 0.75 + rand() * 0.35; c.scale.set(w, w * 0.65, w); c.position.set((rand() - 0.5) * 1.6, 1.7 + rand() * 0.5, (rand() - 0.5) * 1.6); c.rotation.y = rand() * 6; g.add(c); }
      return g;
    };
    // chêne vert : arbre rond et dense, vert sombre
    const holmOak = (mats, trunkMat) => {
      const g = new THREE.Group();
      const t = mesh(G.trunk, trunkMat); t.scale.set(1, 0.8, 1); g.add(t);
      const m = mats[Math.floor(rand() * mats.length)];
      const c = mesh(G.ico, m); c.scale.set(1.15, 0.95, 1.1); c.position.y = 2.5; c.rotation.y = rand() * 6; g.add(c);
      const c2 = mesh(G.ico, m); c2.scale.set(0.8, 0.7, 0.8); c2.position.set(0.7, 2.1, 0.4); g.add(c2);
      return g;
    };
    // Ultra : l'arbre simple est remplacé par un arbre détaillé de même hauteur
    const UL = this._ultraHere(b);
    const swap = (g, kind) => {
      if (!UL) return g;
      const bb = new THREE.Box3().setFromObject(g);
      const m = ultraTree(kind, Math.max(1, bb.max.y) * (kind === 'par' ? 1.05 : 1), Math.floor(rand() * 3));
      if (!m) return g;
      m.rotation.y = rand() * 6.28;
      const o = new THREE.Group(); o.add(m); return o;
    };
    const southTree = (kind) => {
      const k = kind || ['par', 'par', 'alep', 'alep', 'oak', 'olive'][Math.floor(rand() * 6)];
      if (k === 'par') return swap(pinParasol([L('#3f6330'), L('#4a6d36'), L('#365a2b')], L('#7a5a40')), 'par');
      if (k === 'alep') return swap(pinAlep([L('#6a8a45'), L('#5f7f3e'), L('#74924c')], L('#6e5a48')), 'alep');
      if (k === 'olive') return swap(olive([L('#8a9a6c'), L('#97a67a'), L('#7f8f64')], L('#6c6152')), 'olive');
      return swap(holmOak([L('#3a5230'), L('#42592f')], L('#5c4a38')), 'oak');
    };
    const cypress = (mat, trunkMat) => swap(cypress0(mat, trunkMat), 'cypress');
    const cypress0 = (mat, trunkMat) => {
      const g = new THREE.Group();
      const t = mesh(G.trunk, trunkMat); t.scale.set(0.6, 0.3, 0.6); g.add(t);
      const c = mesh(G.cone, mat); c.scale.set(0.62, 6.2, 0.62); c.position.y = 3.6; g.add(c);
      return g;
    };
    const poplar = (mat, trunkMat) => swap(poplar0(mat, trunkMat), 'poplar');
    const poplar0 = (mat, trunkMat) => {
      const g = new THREE.Group();
      g.add(mesh(G.trunk, trunkMat));
      const c = mesh(G.cone, mat); c.scale.set(0.95, 5.4, 0.95); c.position.y = 4.4; g.add(c);
      return g;
    };
    const roundTree = (mats, trunkMat) => swap(roundTree0(mats, trunkMat), 'broad');
    const roundTree0 = (mats, trunkMat) => {
      const g = new THREE.Group();
      g.add(mesh(G.trunk, trunkMat));
      const c = mesh(G.ico, mats[Math.floor(rand() * mats.length)]); c.position.y = 2.9; c.scale.set(1, 0.9, 1); c.rotation.y = rand() * 6; g.add(c);
      return g;
    };

    if (b === 'ALP') {
      const rk = [L('#77736d'), L('#8c877f'), L('#6a6762')];
      // croix du sommet
      const cross = new THREE.Group(), wood = L('#5b4230');
      const post = mesh(box, wood); post.scale.set(0.16, 3.4, 0.16); post.position.y = 1.7; cross.add(post);
      const bar = mesh(box, wood); bar.scale.set(1.5, 0.15, 0.15); bar.position.y = 2.6; cross.add(bar);
      const [cx, cz] = polar(4.2, 222);
      putAt(cross, cx, cz, 0.6, 1, 2.2, 0.2);
      // rochers du sommet
      for (let k = 0; k < 9; k++) put(rock(rk[k % 3], 0.7 + rand() * 0.8), 3 + rand() * 6, rand() * 360, 1, 0.3);
      // forêts de sapins dans la vallée
      const mats = [L('#1f3a24'), L('#24402a'), L('#2b4a2c')], tr = L('#4e3a29');
      for (let k = 0, n = 0; k < 400 && n < 70; k++) {
        const d = 40 + rand() * 110, az = rand() * 360, [x, z] = polar(d, az);
        if (this.heightAt(x, z) < -38) { put(conifer(mats, tr), d, az, 1.6 + rand() * 0.8); n++; }
      }
    } else if (b === 'PLG') {
      // parasol rayé et serviette
      const par = new THREE.Group();
      const pole = mesh(box, L('#d9d4c8')); pole.scale.set(0.06, 2.3, 0.06); pole.position.y = 1.15; par.add(pole);
      const cone = new THREE.ConeGeometry(1.5, 0.55, 10, 1, true).toNonIndexed();
      const cc = [], red = new THREE.Color('#d2453c'), wht = new THREE.Color('#f2efe8');
      for (let i = 0; i < cone.attributes.position.count; i++) { const c = Math.floor(i / 6) % 2 ? wht : red; cc.push(c.r, c.g, c.b); }
      cone.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3));
      const can = new THREE.Mesh(cone, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, flatShading: true }));
      can.position.y = 2.35; par.add(can);
      const [px, pz] = polar(7, 132);
      putAt(par, px, pz, 0.3, 1, 1.8, 0.3);
      const towel = mesh(box, L('#2f8fb0')); towel.scale.set(0.9, 0.03, 1.8);
      const tg = new THREE.Group(); tg.add(towel); putAt(tg, px - 1.4, pz + 0.6, 0.4, 1, 1.8, 0);
      // ganivelles (barrières de bois) au pied des dunes
      const slats = [];
      for (let x = -46; x <= 46; x += 0.45) {
        if (Math.abs(x - 4) < 2.5) continue; // passage vers la plage
        const z = beachCoast(x) - 19.5, y = this.heightAt(x, z);
        slats.push(part(box, x, y + 0.5, z, 0.09, 1.1 + (rand() - 0.5) * 0.15, 0.04, 0, 0, (rand() - 0.5) * 0.12));
      }
      out.push(Object.assign(merged(slats, L('#a2896a')), { userData: { base: 1, domeK: 1 } }));
      // rochers au bord de l'eau
      const rk = [L('#7d7468'), L('#8f8577')];
      for (const [dd, az, w] of [[16, 214, 1.4], [19, 222, 0.9], [30, 150, 1.1]]) put(rock(rk[Math.floor(rand() * 2)], w), dd, az, 1, 0.4);
      // pins maritimes sur les dunes et les collines
      const pm = [L('#406434'), L('#4a6d38')], ptr = L('#7a5a40');
      for (let k = 0, n = 0; k < 300 && n < 34; k++) {
        const x = (rand() - 0.5) * 360, z = -30 - rand() * 160;
        if (Math.hypot(x, z) > 190 || beachCoast(x) - z < 48) continue;
        putAt(pinParasol(pm, ptr), x, z, rand() * 6, 1.3 + rand() * 0.5); n++;
      }
      // écume des vagues
      const foam = [];
      for (const [off, w] of [[0.45, 0.7], [-3.5, 0.35], [-8, 0.25]]) {
        for (let x = -150; x < 150; x += 3) {
          const za = beachCoast(x) - off, zb = beachCoast(x + 3) - off;
          foam.push(part(box, x + 1.5, ENV_SEA.PLG + 0.03, (za + zb) / 2, 3.05, 0.02, w, 0, Math.atan2(za - zb, 3), 0));
        }
      }
      const fm = merged(foam, new THREE.MeshLambertMaterial({ color: '#f2f6f7', transparent: true, opacity: 0.8 }));
      fm.castShadow = false; fm.position.y = 0;
      const fg = new THREE.Group(); fg.add(fm); fg.userData = { base: 1, domeK: 1 }; out.push(fg);
      // un voilier au large
      const sb = sailboat('#f0f0ec'); putAt(sb, -40, 150, 0.4, 1.2, 1.2, 0); sb.position.y = ENV_SEA.PLG;
    } else if (b === 'PRV') {
      const pm = [L('#456a34'), L('#4f7339'), L('#3f6230')], ptr = L('#7a5a40'), cy = L('#2c4626');
      // pins parasols autour de la colline
      for (const [dd, az, sc, kind] of [[11, 112, 1.25, 'par'], [14, 246, 1.35, 'par'], [9, 302, 1.1, 'alep'], [19, 62, 1.3, 'par'], [23, 158, 1.2, 'alep'], [26, 212, 1.15, 'par'], [13, 20, 1.1, 'oak']]) {
        const [x, z] = polar(dd, az); putAt(southTree(kind), x, z, rand() * 6, sc);
      }
      for (let k = 0, n = 0, nMax = Math.round(48 * Math.max(0.3, this.qd)); k < 900 && n < nMax; k++) {
        const d = 28 + rand() * 150, az = rand() * 360, [x, z] = polar(d, az);
        if (d > 190 || provCoast(x) - z < 10) continue;
        putAt(southTree(), x, z, rand() * 6, 1.15 + rand() * 0.45); n++;
      }
      // le mas : murs clairs, tuiles orange, volets bleu lavande
      const [mx, mz] = polar(31, 78);
      const mas = house(9, 5.6, 3.8, 1.5, '#e8d2a4', '#c4683c', [[-2.6, 2.3, 1], [0, 2.3, 1], [2.6, 2.3, 1], [-1.4, 1.1, 1], [1.8, 1.1, -1], [-2, 2.3, -1]], '#7f9fb2');
      putAt(mas, mx, mz, -0.15, 1, 1.3, 0.3);
      const annex = house(4.5, 4.6, 2.8, 1.1, '#dcc394', '#bb6136', [[0.8, 1.4, 1]], '#7f9fb2');
      putAt(annex, mx + Math.cos(0.15) * 6.6, mz + Math.sin(0.15) * 6.6 - 0.4, -0.15, 1, 1.3, 0.3);
      // oliviers devant le mas
      for (let k = 0; k < 9; k++) putAt(southTree('olive'), mx - 4 + (k % 3) * 4.2 + (rand() - 0.5), mz + 9 + Math.floor(k / 3) * 4.2, rand() * 6, 0.95 + rand() * 0.2);
      // cyprès près du mas
      for (const [dx, dz] of [[-6.5, -3], [-7.6, 0.5], [9.5, -3.4]]) putAt(cypress(cy, ptr), mx + dx, mz + dz, 0, 1.1, 1.6);
      for (let k = 0; k < 5; k++) { const [x, z] = polar(60 + rand() * 80, 290 + rand() * 120); if (provCoast(x) - z > 10) putAt(cypress(cy, ptr), x, z, 0, 1 + rand() * 0.3, 1.6); }
      // champ de lavande en rangées
      const lav = [], [lx, lz] = polar(27, 28), ang = 0.5, ca = Math.cos(ang), sa = Math.sin(ang);
      for (let row = 0; row < 7; row++) for (let i = 0; i < 16; i++) {
        const u = (i - 8) * 1.15, v = (row - 3) * 1.6, x = lx + u * ca - v * sa, z = lz + u * sa + v * ca;
        lav.push(part(G.ico, x, this.heightAt(x, z) + 0.28, z, 0.36, 0.3, 0.36, 0, rand() * 6, 0));
      }
      out.push(Object.assign(merged(lav, L('#7d6cb8')), { userData: { base: 1, domeK: 1 } }));
      // garrigue : buissons et rochers calcaires
      const gb = [];
      for (let k = 0, kMax = Math.round(70 * Math.max(0.3, this.qd)); k < kMax; k++) {
        const d = 3.5 + Math.pow(rand(), 1.4) * 70, az = rand() * 360, [x, z] = polar(d, az);
        if (provCoast(x) - z < 8) continue;
        const w = 0.5 + rand() * 0.8;
        gb.push(part(G.ico, x, this.heightAt(x, z) + 0.2 * w, z, 0.55 * w, 0.38 * w, 0.55 * w, 0, rand() * 6, 0));
      }
      if (UL) {
        // Ultra : buissons de garrigue en feuillage détaillé (mêmes places)
        const mats = treeMaterials('shrub'), im = new THREE.InstancedMesh(treeGeo('shrub', 0, 1), mats, gb.length);
        const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color();
        gb.forEach((g, i) => {
          g.computeBoundingBox(); const bb = g.boundingBox, cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2, w = bb.max.x - bb.min.x;
          m4.compose(new THREE.Vector3(cx, this.heightAt(cx, cz) - 0.05, cz), q.setFromEuler(e.set(0, rand() * 6.28, 0)), new THREE.Vector3(w * 1.1, w * 0.8, w * 1.1));
          im.setMatrixAt(i, m4); im.setColorAt(i, c.setRGB(0.8 + rand() * 0.3, 0.85 + rand() * 0.25, 0.75 + rand() * 0.3));
          g.dispose();
        });
        im.castShadow = true; im.receiveShadow = true; im.userData.ultra = true;
        const gg = new THREE.Group(); gg.add(im); gg.userData = { base: 1, domeK: 1 }; out.push(gg);
      } else out.push(Object.assign(merged(gb, L('#56632f')), { userData: { base: 1, domeK: 1 } }));
      const lime = [L('#d6cfbd'), L('#c7bfab')];
      for (let k = 0; k < 7; k++) put(rock(lime[k % 2], 0.6 + rand() * 0.7), 4 + rand() * 12, rand() * 360, 1, 0.25);
      // vignes : rangs réguliers sur les pentes, ceps verts sur terre claire
      {
        const vines = [];
        for (const [d0, az0, rot, rows, len] of [[62, 292, 0.35, 12, 34], [96, 250, -0.2, 14, 40], [120, 318, 0.6, 10, 30]]) {
          const [cx, cz] = polar(d0, az0), ca = Math.cos(rot), sa = Math.sin(rot);
          for (let r = 0; r < rows; r++) {
            const v = (r - rows / 2) * 2.4;
            for (let u = -len / 2; u <= len / 2; u += this.Q === 'high' ? 1.1 : this.Q === 'eco' ? 2.6 : 1.6) {
              const x = cx + u * ca - v * sa, z = cz + u * sa + v * ca;
              if (provCoast(x) - z < 10) continue;
              vines.push(part(G.ico, x, this.heightAt(x, z) + 0.45, z, 0.42, 0.4, 0.42, 0, rand() * 6, 0));
            }
          }
        }
        out.push(Object.assign(merged(vines, L('#5f7a32')), { userData: { base: 1, domeK: 1 } }));
      }
      // le village perché : maisons serrées autour du clocher, sur la colline au nord
      {
        const [vx, vz] = polar(176, 342);
        const roofs = ['#c4683c', '#b85f36', '#cf7446', '#a95634'], walls = ['#e8d2a4', '#dfc79a', '#ecdcb8', '#d9bf92'];
        const n = Math.round(14 * Math.max(0.5, this.qd));
        for (let k = 0; k < n; k++) {
          const a = rand() * 6.28, r = Math.sqrt(rand()) * 14, x = vx + Math.cos(a) * r, z = vz + Math.sin(a) * r;
          if (provCoast(x) - z < 10) continue;
          putAt(house(5 + rand() * 4, 4 + rand() * 3, 4 + rand() * 4, 1.4, walls[k % 4], roofs[(k * 3) % 4], [], null), x, z, Math.round(rand() * 4) * 1.57 + 0.3, 1, 1.2, 0.5);
        }
        const bell = new THREE.Group(), stone = L('#d9c7a0');
        const t1 = mesh(box, stone); t1.scale.set(3.2, 13, 3.2); t1.position.y = 6.5; bell.add(t1);
        const t2 = mesh(new THREE.ConeGeometry(2.4, 3, 4), L('#b85f36')); t2.rotation.y = Math.PI / 4; t2.position.y = 14.5; bell.add(t2);
        putAt(bell, vx + 2, vz - 3, 0.3, 1, 1.2, 0.5);
      }
      // voilier sur la Méditerranée
      const sb = sailboat('#f2f2ee'); putAt(sb, 35, 118, -0.6, 1.4, 1.2, 0); sb.position.y = ENV_SEA.PRV;
      const sb2 = sailboat('#e8e4da'); putAt(sb2, -110, 170, 0.9, 1.2, 1.2, 0); sb2.position.y = ENV_SEA.PRV;
    } else if (b === 'TDC') {
      const toScene = (xr, yr) => { const D = Math.hypot(xr, yr), sc = tdcScene(D), k = D > 1e-6 ? sc / D : 1 / TDC_K; return [xr * k, -yr * k, k]; };
      const realH = (xr, yr) => tdcReal(xr, yr).h;
      const k0 = 1 / TDC_K; // toute la zone détaillée est à moins de 2 km : échelle fixe
      // ---- immeubles : corps + toits (instanciés : peu coûteux) ----
      const bodies = [], roofs = [];
      // pente locale : les immeubles suivent les courbes de niveau, comme les rues de Monaco
      const along = (xr, yr) => { const e = 20, gx = realH(xr + e, yr) - realH(xr - e, yr), gy = realH(xr, yr + e) - realH(xr, yr - e); return Math.atan2(gx, gy); };
      const seaNear = (xr, yr, r) => { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; if (!tdcLand(xr + Math.cos(a) * r, yr + Math.sin(a) * r)) return true; } return false; };
      const addB = (xr, yr, w, d, h, rot, col, roof) => {
        // posé sur le point le plus bas de son emprise (rien ne flotte sur la pente)
        let base = 1e9;
        for (const [u, v] of [[0, 0], [0.5, 0.5], [-0.5, 0.5], [0.5, -0.5], [-0.5, -0.5]]) {
          const cx = Math.cos(rot), sx = Math.sin(rot);
          base = Math.min(base, realH(xr + (u * w * cx + v * d * sx), yr + (-u * w * sx + v * d * cx)));
        }
        bodies.push({ xr, yr, base: base - 2, w, d, h: h + 2, rot, col });
        if (roof) roofs.push({ xr, yr, base: base + h, w: w * 1.08, d: d * 1.08, h: roof, rot, col: roof > 0 ? null : null });
      };
      const PAL = ['#e2d3b8', '#d6bf9c', '#e8dcc8', '#cfa883', '#dcc2a2', '#c9b08e', '#e4c9ad', '#d8bb99', '#c99f78', '#ebe4d8', '#d9b48c', '#e6d8c0'];
      const TOWER = ['#ecebe5', '#dcdbd5', '#d2d4d2', '#e6ddcc', '#cfd5d9'];
      const pick = (a) => a[Math.floor(rand() * a.length)];
      // Monaco : une trame d'immeubles serrés, plus hauts à Monte-Carlo, des tours vers le Larvotto
      const [mx0, my0] = tdcGeo(MONACO.lat0, MONACO.lon0), [mx1, my1] = tdcGeo(MONACO.lat1, MONACO.lon1);
      const STEP = 46, ROCH = tdcGeo(43.7313, 7.4228), CAPA = tdcGeo(43.7222, 7.4015);
      for (let yr = my0; yr < my1; yr += STEP) for (let xr = mx0; xr < mx1; xr += STEP) {
        const x = xr + (rand() - 0.5) * STEP * 0.7, y = yr + (rand() - 0.5) * STEP * 0.7;
        const h0 = realH(x, y), city = tdcCity(x, y, h0);
        if (!city || seaNear(x, y, 20)) continue;
        if (Math.hypot(x - ROCH[0], y - ROCH[1]) < 150) continue; // le Rocher : à part
        if (rand() < (city === 1 ? 0.3 : 0.5)) continue; // jardins, places
        const mc = city === 1 && y > tdcGeo(43.7372, 7.42)[1]; // Monte-Carlo et le Larvotto
        const tower = mc && rand() < 0.2;
        const h = tower ? 55 + rand() * 60 : city === 1 ? 16 + rand() * 22 : 12 + rand() * 18;
        const w = tower ? 20 + rand() * 10 : 18 + rand() * 18, d = tower ? 18 + rand() * 8 : 14 + rand() * 14;
        addB(x, y, w, d, h, along(x, y) + (rand() - 0.5) * 0.15, tower ? pick(TOWER) : pick(PAL), !tower && h < 32 && rand() < 0.6 ? 3 + rand() * 2 : 0);
      }
      // les grandes tours : Odéon (170 m) et Testimonio
      for (const [la, lo, h, w] of [[43.7466, 7.4346, 170, 26], [43.7469, 7.4364, 118, 24], [43.7441, 7.4319, 80, 22]]) {
        const [x, y] = tdcGeo(la, lo); addB(x, y, w, w * 0.8, h, along(x, y), '#eef0f0', 0);
      }
      // le Rocher : la vieille ville et le palais, entourés de jardins
      for (let i = 0; i < 46; i++) {
        const [x, y] = tdcGeo(43.7302 + rand() * 0.0024, 7.4205 + rand() * 0.0045), h0 = realH(x, y);
        if (h0 < 38 || seaNear(x, y, 25)) continue;
        addB(x, y, 12 + rand() * 14, 10 + rand() * 10, 8 + rand() * 9, along(x, y), pick(['#e9dcc4', '#e4cfa9', '#efe4cf', '#dcc29a']), rand() < 0.7 ? 3 : 0);
      }
      // Cap-d'Ail : villas et petits immeubles dans les pins
      const [cx0, cy0] = tdcGeo(43.7175, 7.3925);
      for (let i = 0, n = 0; i < 900 && n < 110; i++) {
        const x = cx0 + rand() * 1700, y = cy0 + rand() * 1250, h0 = realH(x, y);
        if (!tdcLand(x, y) || h0 > 150 || h0 < 3 || tdcCity(x, y, h0) || seaNear(x, y, 14)) continue;
        if (Math.hypot(x, y) < 700) continue;
        addB(x, y, 10 + rand() * 12, 9 + rand() * 9, 7 + rand() * (h0 < 40 ? 16 : 8), along(x, y), pick(PAL), rand() < 0.8 ? 2.5 + rand() * 1.5 : 0);
        n++;
      }
      // La Turbie, derrière le rocher
      for (let i = 0; i < 40; i++) {
        const [x, y] = tdcGeo(43.7445 + (rand() - 0.5) * 0.006, 7.4005 + (rand() - 0.5) * 0.008);
        addB(x, y, 9 + rand() * 8, 8 + rand() * 6, 6 + rand() * 5, along(x, y), pick(PAL), 2.5);
      }
      {
        const inst = (list, geo, mat) => {
          const im = new THREE.InstancedMesh(geo, mat, list.length), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), vp = new THREE.Vector3(), vs = new THREE.Vector3(), c = new THREE.Color();
          list.forEach((o, i) => {
            const [x, z] = toScene(o.xr, o.yr);
            vp.set(x, (o.base - TDC_H) * k0, z);
            m4.compose(vp, q.setFromEuler(e.set(0, o.rot, 0)), vs.set(o.w * k0, o.h * k0, o.d * k0));
            im.setMatrixAt(i, m4);
            im.setColorAt(i, o.col ? c.set(o.col) : c.set(pick(['#b8643c', '#a95a36', '#c0704a', '#9e5534'])));
          });
          im.castShadow = im.receiveShadow = true;
          const g = new THREE.Group(); g.add(im); g.userData = { base: 1, domeK: 1 }; out.push(g);
        };
        inst(bodies, new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), new THREE.MeshLambertMaterial());
        // toits à quatre pans, en tuiles
        inst(roofs, new THREE.ConeGeometry(Math.SQRT1_2, 1, 4, 1).rotateY(Math.PI / 4).translate(0, 0.5, 0), new THREE.MeshLambertMaterial({ flatShading: true }));
        // la nuit : fenêtres éclairées sur les façades
        const P = [];
        for (const o of bodies) {
          const n = Math.max(1, Math.round(o.h * (o.w + o.d) / 260));
          const [x, z] = toScene(o.xr, o.yr), c = Math.cos(o.rot), sn = Math.sin(o.rot);
          for (let i = 0; i < n; i++) {
            const side = rand() < 0.5, u = (rand() - 0.5) * (side ? o.w : 1.02 * o.w), v = side ? (rand() < 0.5 ? -0.51 : 0.51) * o.d : (rand() - 0.5) * o.d;
            const uu = side ? u : (rand() < 0.5 ? -0.51 : 0.51) * o.w;
            P.push(x + (uu * c + v * sn) * k0, (o.base + 3 + rand() * (o.h - 4) - TDC_H) * k0, z + (-uu * sn + v * c) * k0);
          }
        }
        const pl = this._lightPoints(P, rand);
        pl.userData = { base: 1, domeK: 1 }; out.push(pl);
      }
      // ---- port Hercule : digues, pontons et yachts ----
      const port = [], boats = [], seaY = ENV_SEA.TDC;
      const seg = (la0, lo0, la1, lo1, wid, hi, arr) => {
        const [x0, z0] = toScene(...tdcGeo(la0, lo0)), [x1, z1] = toScene(...tdcGeo(la1, lo1));
        arr.push(part(box, (x0 + x1) / 2, seaY + hi / 2 - 0.2, (z0 + z1) / 2, Math.hypot(x1 - x0, z1 - z0), hi, wid, 0, -Math.atan2(z1 - z0, x1 - x0), 0));
      };
      seg(43.7336, 7.4258, 43.7362, 7.4300, 2.6, 1.0, port); // la digue (semi-flottante)
      seg(43.7381, 7.4268, 43.7369, 7.4293, 1.6, 0.9, port); // la contre-jetée
      for (let i = 0; i < 6; i++) { const t = i / 5; seg(43.7344 + t * 0.0021, 7.4236 + t * 0.0004, 43.7340 + t * 0.0021, 7.4266 + t * 0.0004, 0.3, 0.3, port); } // pontons
      for (let i = 0; i < 160 && boats.length < 85; i++) {
        const la = 43.7337 + rand() * 0.0034, lo = 7.4232 + rand() * 0.0058, [xr, yr] = tdcGeo(la, lo);
        if (tdcLand(xr, yr) || !seaNear(xr, yr, 60) && rand() < 0.6) continue;
        const [x, z] = toScene(xr, yr), big = rand() < 0.15, L0 = (big ? 35 + rand() * 40 : 10 + rand() * 18) * k0;
        boats.push(part(box, x, seaY + L0 * 0.08, z, L0, L0 * 0.22, L0 * 0.28, 0, 0.98 + (rand() - 0.5) * 0.1, 0));
        if (big) boats.push(part(box, x, seaY + L0 * 0.25, z, L0 * 0.55, L0 * 0.14, L0 * 0.22, 0, 0.98, 0));
      }
      for (let k = 0; k < 18; k++) { // bateaux au large (quelques gros yachts et cargos)
        const [xr, yr] = tdcGeo(43.705 + rand() * 0.028, 7.395 + rand() * 0.07);
        if (tdcLand(xr, yr)) continue;
        const [x, z, kk] = toScene(xr, yr), L0 = (25 + rand() * 60) * kk;
        boats.push(part(box, x, -TDC_H * kk + L0 * 0.1, z, L0, L0 * 0.2, L0 * 0.22, 0, rand() * 3, 0));
      }
      out.push(Object.assign(merged(port, L('#d9d3c6')), { userData: { base: 1, domeK: 1 } }));
      if (boats.length) out.push(Object.assign(merged(boats, L('#f6f5f1')), { userData: { base: 1, domeK: 1 } }));
      // ---- le Trophée d'Auguste, au-dessus de La Turbie ----
      { const [x, z, k] = toScene(...tdcGeo(43.7427, 7.4003)); const tg = new THREE.Group(), st = L('#d8d0bd');
        const base = mesh(box, st); base.scale.set(32, 12, 32); base.position.y = 6; tg.add(base);
        const drum = mesh(new THREE.CylinderGeometry(13, 13, 14, 20), st); drum.position.y = 19; tg.add(drum);
        for (let i = 0; i < 16; i++) { const c = mesh(new THREE.CylinderGeometry(0.9, 0.9, 12, 6), L('#e6dfcf')); const a = (i / 16) * 6.28; c.position.set(Math.cos(a) * 14.5, 19, Math.sin(a) * 14.5); tg.add(c); }
        const top = mesh(new THREE.ConeGeometry(11, 9, 16), st); top.position.y = 30.5; tg.add(top);
        putAt(tg, x, z, 0, k, 1, 0.5); }
      // ---- le bord de la falaise : gros blocs de calcaire blanc devant soi ----
      const lime = [L('#ddd6c4'), L('#cbc3af'), L('#bdb5a1')];
      for (const [d, az, w] of [[3.2, 95, 2.4], [2.6, 128, 1.8], [3.6, 158, 2.2], [4.4, 72, 1.6], [2.2, 182, 1.3], [5.2, 115, 1.5]]) put(rock(lime[Math.floor(rand() * 3)], w * 0.42), d, az, 1, 0.12);
      for (let k = 0; k < 26; k++) { const d = 1.6 + rand() * 9, az = rand() * 360; if (az > 60 && az < 200 && d > 5.5) continue; put(rock(lime[k % 3], 0.15 + rand() * 0.35), d, az, 1, 0.1); }
      // garrigue sur le rocher (romarin, chêne kermès)
      const gb = [];
      for (let k = 0; k < 90; k++) {
        const d = 2 + rand() * 16, az = rand() * 360; if (az > 65 && az < 195 && d < 4.5) continue;
        const [x, z] = polar(d, az), w = 0.25 + rand() * 0.45;
        gb.push(part(G.ico, x, this.heightAt(x, z) + 0.16 * w, z, 0.55 * w, 0.34 * w, 0.55 * w, 0, rand() * 6, 0));
      }
      out.push(Object.assign(merged(gb, L('#4b5a2e')), { userData: { base: 1, domeK: 1 } }));
      for (let k = 0; k < 6; k++) { const [x, z] = polar(7 + rand() * 9, 330 + rand() * 60); putAt(southTree(['alep', 'oak', 'alep'][k % 3]), x, z, rand() * 6, 0.5 + rand() * 0.2); }
      // ---- pinède : des milliers de pins d'Alep sur les pentes, sous la falaise ----
      {
        const crown = new THREE.IcosahedronGeometry(1, 0).scale(1.15, 0.55, 1.15).translate(0, 1.55, 0);
        const trunk = new THREE.CylinderGeometry(0.09, 0.13, 1.3, 5).translate(0, 0.65, 0);
        const paint = (g, c) => { const col = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([col.r, col.g, col.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g.toNonIndexed(); };
        const tg = mergeGeometries([paint(crown, '#2f4424'), paint(trunk, '#4d3a28')]);
        const pts = [];
        for (let k = 0; k < 26000 && pts.length < 3200; k++) {
          const s0 = 5 + Math.pow(rand(), 0.8) * 195, az = rand() * 360, [x, z] = polar(s0, az);
          const D = tdcDist(s0), xr = x * D / s0, yr = -z * D / s0, r = tdcReal(xr, yr);
          if (!r.land || r.h < 8 || r.h > 540 || tdcCity(xr, yr, r.h)) continue;
          if (Math.hypot(xr - CAPA[0], yr - CAPA[1]) < 650 && r.h < 150 && rand() < 0.5) continue;
          // forêt par taches, plus dense en bas ; pas sur les falaises
          const dens = noise2(xr * 0.004 + 3, yr * 0.004) * 1.2 - smooth(380, 540, r.h) * 0.6;
          if (rand() > dens) continue;
          const e = 14, sl = Math.hypot(realH(xr + e, yr) - realH(xr - e, yr), realH(xr, yr + e) - realH(xr, yr - e)) / (2 * e);
          if (sl > 1.1) continue;
          pts.push([x, z, D / s0]);
        }
        // Ultra : les pins proches (moins de 60 m dans la scène) deviennent des pins d'Alep détaillés
        if (UL) {
          const nearP = pts.filter(([x, z]) => Math.hypot(x, z) < 60);
          for (let i = pts.length - 1; i >= 0; i--) if (Math.hypot(pts[i][0], pts[i][1]) < 60) pts.splice(i, 1);
          const mats = treeMaterials('alep');
          const by = [[], [], []];
          nearP.forEach((p) => by[Math.floor(rand() * 3)].push(p));
          by.forEach((list, v) => {
            if (!list.length) return;
            const im = new THREE.InstancedMesh(treeGeo('alep', v, Math.hypot(list[0][0], list[0][1]) < 25 ? 1 : 0.6), mats, list.length);
            const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), vp = new THREE.Vector3(), vs = new THREE.Vector3(), c = new THREE.Color();
            list.forEach(([x, z, kr], i) => {
              const sz = (7 + rand() * 7) / kr;
              vp.set(x, this.heightAt(x, z) - 0.03 * sz, z);
              m4.compose(vp, q.setFromEuler(e.set((rand() - 0.5) * 0.1, rand() * 6.3, 0)), vs.set(sz, sz, sz));
              im.setMatrixAt(i, m4);
              im.setColorAt(i, c.setRGB(0.85 + rand() * 0.25, 0.88 + rand() * 0.22, 0.85 + rand() * 0.2));
            });
            im.castShadow = true; im.receiveShadow = true; im.userData.ultra = true;
            const g = new THREE.Group(); g.add(im); g.userData = { base: 1, domeK: 1 }; out.push(g);
          });
        }
        const im = new THREE.InstancedMesh(tg, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), pts.length);
        const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), vp = new THREE.Vector3(), vs = new THREE.Vector3(), c = new THREE.Color();
        pts.forEach(([x, z, kr], i) => {
          const sz = (7 + rand() * 7) / kr; // 7 à 14 m de haut
          vp.set(x, this.heightAt(x, z) - 0.05 * sz, z);
          const wd = sz * (0.26 + rand() * 0.12);
          m4.compose(vp, q.setFromEuler(e.set((rand() - 0.5) * 0.12, rand() * 6.3, 0)), vs.set(wd, sz / 2.1, wd));
          im.setMatrixAt(i, m4);
          im.setColorAt(i, c.setRGB(0.8 + rand() * 0.35, 0.85 + rand() * 0.3, 0.75 + rand() * 0.3));
        });
        im.castShadow = true; im.receiveShadow = true;
        const g = new THREE.Group(); g.add(im); g.userData = { base: 1, domeK: 1 }; out.push(g);
      }
      // ---- les routes : corniches et lacets (rubans d'asphalte qui épousent le relief) ----
      {
        const roads = tdcRoads(), pos = [], idx = [], col = [], lamps = [];
        const asph = new THREE.Color('#5b5c5e'), edge = new THREE.Color('#8a877f');
        this._tdcRoadsDbg = roads.map((r) => [r.kind, r.pts.length]);
        for (const { pts, w } of roads) {
          const n = pts.length;
          for (let i = 0; i < n; i++) {
            const a = pts[Math.max(0, i - 1)], c = pts[Math.min(n - 1, i + 1)];
            let tx = c[0] - a[0], ty = c[1] - a[1]; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
            const [xr, yr] = pts[i];
            for (const sd of [-1, -0.42, 0.42, 1]) {
              const ex = xr - ty * sd * w / 2, ey = yr + tx * sd * w / 2;
              const [x, z, k] = toScene(ex, ey);
              const lift = (1.2 + Math.hypot(ex, ey) * 0.0015) * k;
              pos.push(x, this.heightAt(x, z) + lift, z);
              const cc = Math.abs(sd) > 0.9 ? edge : asph;
              col.push(cc.r, cc.g, cc.b);
            }
            if (i % 3 === 0) { const [x, z, k] = toScene(xr - ty * w * 0.6, yr + tx * w * 0.6); lamps.push(x, this.heightAt(x, z) + 7 * k, z); }
          }
          const b0 = pos.length / 3 - n * 4;
          for (let i = 0; i < n - 1; i++) for (let j = 0; j < 3; j++) {
            const a = b0 + i * 4 + j, c = a + 4;
            idx.push(a, a + 1, c, a + 1, c + 1, c);
          }
        }
        if (idx.length) {
          const geo = new THREE.BufferGeometry();
          geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
          geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
          geo.setIndex(idx);
          geo.computeVertexNormals();
          const rm = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
          const road = new THREE.Mesh(geo, rm); road.receiveShadow = true; road.frustumCulled = false;
          const g = new THREE.Group(); g.add(road); g.userData = { base: 1, domeK: 1 }; out.push(g);
          const pl = this._lightPoints(lamps, rand);
          pl.userData = { base: 1, domeK: 1 }; out.push(pl);
        }
      }
    } else if (b === 'NRD') {
      const tr = L('#5a4330');
      // clocher du village (briques, flèche d'ardoise)
      const church = new THREE.Group(), brick = L('#8f4b37'), slate = L('#454a54');
      const nave = mesh(box, brick); nave.scale.set(16, 6, 7); nave.position.y = 3; church.add(nave);
      const nr = mesh(gable(16.4, 7.6, 3.4), slate); nr.position.y = 6; church.add(nr);
      const tower = mesh(box, brick); tower.scale.set(4.6, 13, 4.6); tower.position.set(-9.5, 6.5, 0); church.add(tower);
      const spire = mesh(new THREE.ConeGeometry(3.3, 11, 4), slate); spire.rotation.y = Math.PI / 4; spire.position.set(-9.5, 18.5, 0); church.add(spire);
      const [chx, chz] = polar(150, 34); putAt(church, chx, chz, 0.2, 0.75, 1.1, 0.3);
      // quelques maisons du village autour de l'église
      for (let k = 0; k < 6; k++) {
        const [hx, hz] = polar(140 + rand() * 25, 26 + rand() * 18);
        putAt(house(6 + rand() * 3, 5, 3.5, 2, rand() > 0.5 ? '#94503a' : '#a85d43', '#4a4f58', [], null), hx, hz, rand() * 3, 0.75, 1.1, 0.3);
      }
      // ferme en briques rouges et sa grange
      const [fx, fz] = polar(56, 284);
      const farm = house(10, 6, 4.6, 3, '#9a4b35', '#40444d', [[-3, 3.2, 1], [0, 3.2, 1], [3, 3.2, 1], [-3, 1.3, 1], [3, 1.3, 1], [-2, 3.2, -1], [2, 3.2, -1]], null);
      putAt(farm, fx, fz, 0.2, 1, 1.2, 0.3);
      const barn = house(14, 9, 5.5, 3.6, '#7d6a58', '#5e6066', [], null);
      putAt(barn, fx - 4, fz - 12, 0.2 + Math.PI / 2, 1, 1.2, 0.3);
      // alignement de peupliers le long d'une route
      const pmat = L('#33522a');
      for (let k = 0; k < 18; k++) {
        const t = k / 17, d = 92 + t * 78, az = 98 + t * 38, [x, z] = polar(d, az);
        putAt(poplar(pmat, tr), x, z, 0, 1.25 + rand() * 0.15, 1.6);
      }
      // un grand arbre isolé et des bosquets
      const rmats = [L('#2f5427'), L('#3b602c'), L('#466528')];
      { const [x, z] = polar(26, 330); putAt(roundTree(rmats, tr), x, z, rand() * 6, 1.7); }
      for (let k = 0; k < 7; k++) { const [x, z] = polar(120 + rand() * 60, 300 + rand() * 60); putAt(roundTree(rmats, tr), x, z, rand() * 6, 1.4 + rand() * 0.6); }
      // bosquets et lisières de bois au loin
      for (const [d0, az0, n0] of [[150, 200, 9], [170, 250, 12], [130, 70, 7], [185, 170, 10]]) {
        const n = Math.round(n0 * Math.max(0.35, this.qd));
        for (let k = 0; k < n; k++) { const [x, z] = polar(d0 + (rand() - 0.5) * 22, az0 + (rand() - 0.5) * 12); putAt(roundTree(rmats, tr), x, z, rand() * 6, 1.3 + rand() * 0.6); }
      }
      // un hameau de l'autre côté
      for (let k = 0; k < Math.round(5 * Math.max(0.6, this.qd)); k++) {
        const [hx, hz] = polar(165 + rand() * 18, 228 + rand() * 14);
        putAt(house(6 + rand() * 3, 5, 3.4, 2.2, ['#94503a', '#a85d43', '#e6e0d2'][k % 3], '#4a4f58', [], null), hx, hz, rand() * 3, 0.8, 1.1, 0.3);
      }
      // haies entre les champs
      const hedge = [];
      for (const [d0, az0, len] of [[45, 150, 36], [62, 250, 44], [80, 20, 40], [70, 330, 30]]) {
        const [x0, z0] = polar(d0, az0), a = 0.38;
        for (let i = 0; i < len; i += 2) {
          const x = x0 + Math.cos(a) * (i - len / 2), z = z0 + Math.sin(a) * (i - len / 2);
          hedge.push(part(G.ico, x, this.heightAt(x, z) + 0.8, z, 1.2, 0.85, 1.0, 0, rand() * 6, 0));
        }
      }
      out.push(Object.assign(merged(hedge, L('#3b5a2c')), { userData: { base: 1, domeK: 1 } }));
      // bottes de paille sur un champ moissonné
      const bale = new THREE.CylinderGeometry(0.75, 0.75, 1.3, 12);
      const bales = [];
      for (let k = 0; k < 8; k++) {
        const [x, z] = polar(16 + rand() * 22, 196 + rand() * 50);
        bales.push(part(bale, x, this.heightAt(x, z) + 0.72, z, 1, 1, 1, 0, rand() * 6, Math.PI / 2));
      }
      out.push(Object.assign(merged(bales, L('#d3b964')), { userData: { base: 1, domeK: 1.6 } }));
      // éoliennes au loin, pales qui tournent
      const white = L('#e9ecee');
      for (const [d, az] of [[186, 196], [178, 209], [190, 222], [182, 150], [192, 163], [176, 236]]) {
        const tg = new THREE.Group();
        const mast = mesh(new THREE.CylinderGeometry(0.22, 0.42, 16, 8), white); mast.position.y = 8; tg.add(mast);
        const nac = mesh(box, white); nac.scale.set(0.7, 0.7, 1.9); nac.position.set(0, 16.2, 0); tg.add(nac);
        const hub = new THREE.Group(); hub.position.set(0, 16.2, 1.1);
        for (let k = 0; k < 3; k++) { const bl = mesh(box, white); bl.scale.set(0.42, 7.4, 0.09); bl.position.y = 3.7; const arm = new THREE.Group(); arm.rotation.z = (k * 2 * Math.PI) / 3; arm.add(bl); hub.add(arm); }
        hub.userData.ph = rand() * 6;
        tg.add(hub);
        const [x, z] = polar(d, az);
        // face au vent d'ouest
        putAt(tg, x, z, -Math.PI / 2 + 0.3, 1, 1, 0.2).userData.spin = [hub];
      }
    }
  }

  // ---- Tête de Chien : la côte au loin (au-delà du décor) et les lumières des villes ----
  _buildFarLand(shape = 'tdc') {
    const q = this.Q, key = shape + '@' + q;
    if (this.farLand && this.farLand.userData.key === key) return;
    if (this.farLand) { this.scene.remove(this.farLand); this.farLand.geometry.dispose(); this.farLand = null; }
    // le canyon et les falaises demandent un maillage plus fin au loin
    const fk = { canyon: 1.35 }[shape] || 1;
    const NR = Math.round((q === 'eco' ? 90 : q === 'high' ? 210 : 150) * fk), NT = Math.round((q === 'eco' ? 400 : q === 'high' ? 900 : 640) * fk), S1 = 2450;
    const geoE = GEO[shape];
    const pos = [], col = [], idx = [];
    for (let i = 0; i <= NR; i++) {
      const s = 199 + (S1 - 199) * Math.pow(i / NR, 1.45);
      for (let j = 0; j < NT; j++) {
        const a = (j / NT) * Math.PI * 2, x = Math.cos(a) * s, z = Math.sin(a) * s;
        pos.push(x, this.heightAt(x, z), z);
      }
    }
    for (let i = 0; i < NR; i++) {
      const a = i * NT, b = (i + 1) * NT;
      for (let j = 0; j < NT; j++) { const j1 = (j + 1) % NT; idx.push(a + j, a + j1, b + j, a + j1, b + j1, b + j); }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const nor = geo.attributes.normal;
    for (let v = 0; v < pos.length / 3; v++) {
      const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2];
      const c = geoE ? geoColor(shape, x, z) : groundColor('tdc', x, z, y, Math.hypot(x, z), noise2(x * 0.06, z * 0.06), noise2(x * 0.21 + 9, z * 0.21 - 4), nor.getY(v));
      col.push(c[0], c[1], c[2]);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    mat.defines = { GROUND_DETAIL: 1 };
    this._patchCloudShadow(mat);
    this.farLand = new THREE.Mesh(geo, mat);
    this.farLand.userData = { key, shape };
    this.farLand.frustumCulled = false;
    this.farLand.receiveShadow = true;
    this.scene.add(this.farLand);
    if (shape === 'tdc') this._buildCityLights();
  }
  _buildCityLights() {
    if (this.cityLights) return;
    // lumières des villes (visibles la nuit) ; Monaco a les siennes, sur ses immeubles
    const P = [], rand = rng(4242);
    const toScene = (xr, yr, lift = 0) => {
      const D = Math.hypot(xr, yr), sc = tdcScene(D), k = D > 1e-6 ? sc / D : 1 / TDC_K;
      const x = xr * k, z = -yr * k;
      return [x, this.heightAt(x, z) + lift * k, z];
    };
    for (const [tx, ty, tr, w] of TOWNS) {
      const n = Math.round(260 * w);
      for (let k = 0, got = 0; k < n * 4 && got < n; k++) {
        const a = rand() * Math.PI * 2, q = Math.sqrt(rand()) * tr, xr = tx + Math.cos(a) * q, yr = ty + Math.sin(a) * q;
        const r = tdcReal(xr, yr);
        if (!r.land || r.h > 420 || tdcCity(xr, yr, r.h)) continue;
        P.push(...toScene(xr, yr, 6)); got++;
      }
    }
    this.cityLights = this._lightPoints(P, rand);
    this.scene.add(this.cityLights);
  }

  // rouleaux de l'Atlantique : une bande d'écume animée le long du rivage (plage landaise)
  _buildSurf(G, key = 'PLG', coast = plgCoast, zone = [-140, -95, -5, -0.5]) {
    this.surfs ||= {};
    if (this.surfs[key]) { this._surfVis(); return; }
    const ds = [], ys = [];
    for (let d = zone[0] - 10; d <= 9; d += d < -20 ? 5 : 1.5) ds.push(d);
    for (let y = -14000; y <= 14000;) { ys.push(y); y += Math.max(2, Math.abs(y) * 0.035); }
    const pos = [], dd = [], yy = [], idx = [];
    const seaY = ENV_SEA[key];
    for (const y of ys) {
      // la normale au rivage (vers la terre)
      const c0 = coast(y), dc = (coast(y + 1) - coast(y - 1)) / 2, nl = Math.hypot(1, dc), nx = 1 / nl, ny = -dc / nl;
      for (const d of ds) {
        const xr = c0 + d * nx, yr = y + d * ny, D = Math.hypot(xr, yr), s = G.scene(D), k = D / s, x = xr / k, z = -yr / k;
        const sy = seaY + G.seaAt(s) + 0.02 / Math.max(1, G.K), ty = this.heightAt(x, z) + 0.03;
        pos.push(x, d > -2 ? Math.max(sy, ty) : sy, z); dd.push(d); yy.push(y);
      }
    }
    const nd = ds.length;
    for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < nd - 1; i++) { const a = j * nd + i, b = a + nd; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('dd', new THREE.Float32BufferAttribute(dd, 1));
    geo.setAttribute('yy', new THREE.Float32BufferAttribute(yy, 1));
    geo.setIndex(idx);
    this.surfU ||= { time: this.seaU.time, fogD: this.seaU.fogD, hzCol: this.seaU.hzCol, foamCol: { value: new THREE.Color(1, 1, 1) }, domeClip: this.cshU.domeClip, sQ: { value: 1 } };
    const mat = new THREE.ShaderMaterial({
      uniforms: { ...this.surfU, zone: { value: new THREE.Vector4(...zone) }, swK: { value: key === 'PLG' ? 1 : 0.35 } },
      vertexShader: `attribute float dd, yy; varying float vD, vY; varying vec3 vW;
        void main() { vD = dd; vY = yy; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform float time, fogD, domeClip, sQ; uniform vec3 hzCol, foamCol; uniform vec4 zone; uniform float swK; varying float vD, vY; varying vec3 vW;
        float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), f.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), f.x), f.y); }
        void main() {
          if (domeClip > 0.0 && dot(vW.xz, vW.xz) > domeClip * domeClip) discard;
          float t = time, d = vD, y = vY;
          // les rouleaux : des lignes d'écume qui avancent vers la plage et se brisent par endroits
          float ph = (d + t * 3.4) / 27.0, k = floor(ph), f = fract(ph);
          float crest = smoothstep(0.0, 0.02, f) * (1.0 - smoothstep(0.02, 0.3, f));
          float brk = smoothstep(0.3, 0.6, vn(vec2(y * 0.016, k * 3.1)) + 0.3 * vn(vec2(y * 0.08, d * 0.04)));
          float zn = smoothstep(zone.x, zone.y, d) * (1.0 - smoothstep(zone.z, zone.w, d));
          // texture de l'écume : des filaments et des trous
          float tx = vn(vec2(y * 0.35, d * 0.5 - t * 0.6)) * 0.6 + vn(vec2(y * 1.3, d * 1.7 + t)) * 0.4;
          float foam = crest * brk * zn * smoothstep(0.15, 0.55, tx + crest * 0.25) * 1.3;
          // écume qui traîne entre les vagues
          foam += zn * 0.5 * smoothstep(0.62, 0.9, vn(vec2(y * 0.07 + t * 0.04, d * 0.13 - t * 0.33)) * 0.7 + tx * 0.35) * smoothstep(mix(zone.x, zone.y, 1.0) + 5.0, zone.z - 20.0, d);
          if (sQ > 1.5) foam += zn * crest * 0.3 * vn(vec2(y * 2.6, d * 2.6 + t));
          // le jet de rive : la nappe qui monte sur le sable puis redescend
          float sw = 1.0 + 5.0 * (0.5 + 0.5 * sin(t * 0.45 + vn(vec2(y * 0.012, 1.0)) * 6.0));
          float swash = (1.0 - smoothstep(sw - 1.2, sw, d)) * smoothstep(-8.0, -1.0, d);
          foam = max(foam * (0.4 + 0.6 * swK), swash * swK * smoothstep(0.25, 0.7, tx));
          float a = clamp(foam, 0.0, 0.92);
          if (a < 0.01) discard;
          vec3 col = foamCol;
          float fd = fogD * length(vW - cameraPosition);
          col = mix(col, hzCol, 1.0 - exp(-fd * fd));
          gl_FragColor = vec4(col, a);
        }`,
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
    });
    const m = this.surfs[key] = new THREE.Mesh(geo, mat);
    m.frustumCulled = false;
    m.renderOrder = 2;
    this.scene.add(m);
    this._surfVis();
    this._tintFx();
  }
  _surfVis() {
    for (const [k, m] of Object.entries(this.surfs || {})) m.visible = this.biome === k && this.view === 'field';
  }
  // brume dans les vallées (jungle) : une nappe translucide qui suit la perspective
  _buildMist(G, hm) {
    if (this.mist) { this.mist.visible = this.biome === 'T' && this.view === 'field'; return; }
    const NRs = 60, NTs = 160, pos = [], idx = [];
    for (let i = 0; i <= NRs; i++) {
      const s = 30 + 2400 * Math.pow(i / NRs, 1.7), D = G.dist(s), y = ((hm - G.H - (D * D) / (2 * 6371000 * 1.15)) * s) / D;
      for (let j = 0; j < NTs; j++) { const a = (j / NTs) * Math.PI * 2; pos.push(Math.cos(a) * s, y, Math.sin(a) * s); }
    }
    for (let i = 0; i < NRs; i++) for (let j = 0; j < NTs; j++) { const a = i * NTs + j, b = a + NTs, j1 = i * NTs + ((j + 1) % NTs); idx.push(a, b, j1, j1, b, b + ((j + 1) % NTs) - j); }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    this.mistU = { time: this.seaU.time, hzCol: this.seaU.hzCol, mistCol: { value: new THREE.Color(1, 1, 1) }, domeClip: this.cshU.domeClip };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.mistU,
      vertexShader: `varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform float time, domeClip; uniform vec3 mistCol; varying vec3 vW;
        float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), f.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), f.x), f.y); }
        void main() {
          if (domeClip > 0.0) discard;
          vec2 p = vW.xz * 0.012 + vec2(time * 0.004, time * 0.002);
          float n = vn(p) * 0.6 + vn(p * 2.7 + 3.0) * 0.3 + vn(p * 7.0 - 1.0) * 0.1;
          float r = length(vW.xz);
          float a = smoothstep(0.42, 0.75, n) * 0.55 * smoothstep(40.0, 160.0, r);
          if (a < 0.01) discard;
          gl_FragColor = vec4(mistCol, a);
        }`,
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
    });
    this.mist = new THREE.Mesh(geo, mat);
    this.mist.frustumCulled = false;
    this.mist.renderOrder = 3;
    this.scene.add(this.mist);
    this._tintFx();
  }

  // écume et brume : du blanc éclairé par le Soleil et le ciel
  _tintFx() {
    const irr = this._irr;
    if (!irr) return;
    if (this.surfU) { const m = (irr[0] + irr[1] + irr[2]) / 3; this.surfU.foamCol.value.setRGB((irr[0] * 0.5 + m * 0.5) * 0.3, (irr[1] * 0.5 + m * 0.5) * 0.3, (irr[2] * 0.5 + m * 0.5) * 0.31); }
    if (this.mistU) this.mistU.mistCol.value.setRGB(irr[0] * 0.16, irr[1] * 0.17, irr[2] * 0.17);
  }

  // qualité du rendu : netteté, ombres, nuages, densité des décors, relief
  setQuality(q) {
    if (!['eco', 'normal', 'high', 'ultra'].includes(q)) q = 'normal';
    // Ultra = Haute + sol photographique, arbres détaillés et plus de végétation
    const ultra = q === 'ultra' && ultraReady();
    if (q === 'ultra') q = 'high';
    const changed = q !== this.Q || ultra !== !!this.ultra;
    this.Q = q;
    this.ultra = ultra;
    this.qd = q === 'eco' ? 0.3 : q === 'high' ? (ultra ? 2.2 : 1.6) : 1;
    if (ultra) {
      const D = ultraData();
      D.ground.forEach((g, i) => { this.ultraU['uG' + i + 'd'].value = g.d; this.ultraU['uG' + i + 'n'].value = g.n; this.ultraU['uM' + i].value.copy(g.mean); });
    }
    this.setCloudQuality(q);
    const dpr = window.devicePixelRatio || 1;
    this.renderer.setPixelRatio(q === 'eco' ? Math.min(dpr, 1) : Math.min(dpr, ultra ? 2.6 : 2));
    const samples = q === 'eco' ? 0 : q === 'high' ? 4 : 2;
    if (this.rt.samples !== samples) { this.rt.samples = samples; this.rt.dispose(); }
    this._sizeKey = null;
    if (this.canvas.clientWidth) this.resize(this.canvas.clientWidth, this.canvas.clientHeight);
    const L = this.sunLight;
    L.castShadow = q !== 'eco';
    const ms = q === 'high' ? Math.min(4096, this.renderer.capabilities.maxTextureSize || 4096) : 2048;
    if (L.shadow.mapSize.x !== ms) { L.shadow.mapSize.set(ms, ms); if (L.shadow.map) { L.shadow.map.dispose(); L.shadow.map = null; } }
    this.seaU.seaQ.value = q === 'eco' ? 0 : q === 'high' ? 2 : 1;
    if (this.surfU) this.surfU.sQ.value = q === 'high' ? 2 : 1;
    this.shadowDirty = true;
    if (changed && this.biome) {
      // les décors sont refaits à la nouvelle densité
      for (const k of Object.keys(this.vegSets)) if (k !== 'M') { if (k.endsWith('U')) this._disposeSet(this.vegSets[k]); delete this.vegSets[k]; }
      this.setBiome(this.biome, true);
    }
  }

  // libère un décor Ultra (géométries propres ; les arbres partagés restent en cache)
  _ultraTemperate(on) {
    for (const g of this.vegSets.M || []) {
      const kind = g.userData.kind;
      if (!kind) continue;
      if (on && !g.userData.ult) {
        const m = ultraTree(kind === 'poplar' ? 'poplar' : g.userData.seed === 1 ? 'oak' : 'broad', kind === 'poplar' ? 7.2 : 5.6, g.userData.seed);
        if (m) { m.rotation.y = g.userData.seed * 2.1; g.add(m); g.userData.ult = m; }
      }
      if (!on && g.userData.ult) { g.remove(g.userData.ult); g.userData.ult = null; }
      for (const c of g.children) c.visible = on ? c === g.userData.ult : true;
    }
  }
  _disposeSet(set) {
    for (const o of set || []) o.traverse((m) => { if (m.isMesh && !m.userData.ultra && m.geometry && !m.isInstancedMesh) m.geometry.dispose?.(); });
  }
  // décor concerné par Ultra ?
  _ultraHere(b) { return !!this.ultra && ultraReady() && ULTRA_ENVS.includes(b || this.biome); }

  // des points lumineux qui ne s'allument que la nuit (fenêtres, rues)
  _lightPoints(P, rand) {
    if (!this.lightMat) {
      this.lightU = { night: { value: 0 }, px: this.satPx, fogD: { value: 0.0006 }, domeClip: this.cshU.domeClip };
      this.lightMat = new THREE.ShaderMaterial({
        uniforms: this.lightU,
        vertexShader: `attribute float seed; uniform float px, fogD, domeClip; varying float vA; varying vec3 vC;
          void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); float d = -mv.z;
            vec3 wp = (modelMatrix * vec4(position, 1.0)).xyz;
            vA = exp(-pow(d * fogD * 0.55, 2.0)) * (0.55 + 0.45 * seed) * (domeClip > 0.0 && length(wp.xz) > domeClip ? 0.0 : 1.0);
            vC = mix(vec3(1.0, 0.72, 0.38), vec3(0.95, 0.93, 0.85), step(0.72, seed));
            gl_Position = projectionMatrix * mv; gl_PointSize = px * (d < 300.0 ? 2.4 : 1.9); }`,
        fragmentShader: `uniform float night; varying float vA; varying vec3 vC;
          void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float a = smoothstep(1.0, 0.1, dot(q, q)) * vA * night; if (a < 0.01) discard; gl_FragColor = vec4(vC * a * 1.4, a); }`,
        transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending,
      });
    }
    const lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    const seed = new Float32Array(P.length / 3);
    for (let i = 0; i < seed.length; i++) seed[i] = rand();
    lg.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
    const pts = new THREE.Points(lg, this.lightMat);
    pts.frustumCulled = false;
    pts.renderOrder = 4;
    return pts;
  }

  setBiome(b, force = false) {
    if (!b || (b === this.biome && !force)) return;
    this.biome = b;
    const shape = shapeOf(b), sea = ENV_SEA[b] ?? null, geo = GEO[shape];
    // abaissement de l'horizon dû à l'altitude de l'observateur (réfraction comprise)
    const Hobs = geo ? geo.H : shape === 'tdc' ? TDC_H : 0;
    this.skyMat.uniforms.skyDip.value = Math.sqrt((2 * Math.max(0, Hobs)) / (6371000 * 1.15)) * 0.92;
    // air plus limpide en montagne et au bord de la mer ; les lointains des grands paysages
    this.fog.density = { ALP: 0.00048, PLG: 0.00075, PRV: 0.0022, TDC: 0.00058, PAR: 0.0007, BZH: 0.0009, CNY: 0.00042, D: 0.0006, S: 0.0007, T: 0.0011, B: 0.0008, N: 0.0006, P: 0.0005 }[b] ?? 0.0032;
    const grid = this._gridFor(shape).join('x');
    if (force || shape !== (this.shape || 'plain') || sea !== this.seaLevel || grid !== this._grid) {
      this.shape = shape;
      this.seaLevel = sea;
      this._grid = grid;
      this._useTerrain(shape);
      this._reshapeTerrain();
      this._warpSea(shape === 'tdc' ? tdcSeaAt : geo && geo.seaAt ? geo.seaAt : null);
      this._syncSea();
      if (shape === 'tdc' || geo) this._buildFarLand(shape);
      if (this.cityLights) this.cityLights.visible = shape === 'tdc' && this.view !== 'moon';
    }
    if (this.farLand) this.farLand.visible = this.farLand.userData.shape === shape && this.view === 'field';
    // relief lisse et grain fin du sol pour les paysages détaillés (le tempéré garde son style)
    const flat = shape === 'plain';
    if (this.terrain.material.flatShading !== flat) { this.terrain.material.flatShading = flat; this.terrain.material.needsUpdate = true; }
    this.detailU.detailK.value = shape === 'plain' || this.Q === 'eco' ? 0 : { beach: 0.55, desert: 0.5, polar: 0.25, paris: 0.3, canyon: 0.5 }[shape] ?? 0.42;
    this.detailU.detailQ.value = this.Q === 'high' ? 2 : 1;
    // teinte de l'eau : l'Atlantique plus vert, les lacs du Nord plus sombres
    this.seaTint = { CNY: [0.55, 1.0, 0.72], BZH: [0.85, 1.15, 1.05], PAR: [0.72, 0.85, 0.72], PLG: [1.5, 1.25, 0.8], B: [0.7, 0.95, 0.85], N: [0.8, 1, 1], P: [0.6, 0.9, 1.1] }[b] || [1, 1, 1];
    this._surfVis();
    if (this.mist) this.mist.visible = b === 'T' && this.view === 'field';
    const P = {
      M: ['#5f7f36', '#46692b', '#878a42', '#3b5e2d', '#6b4a32', 0.2],
      D: ['#d6ad74', '#c79a60', '#e3c38f', '#bb8a5c', '#a8764a', 0.35],
      S: ['#a9995a', '#96884c', '#c2ac6a', '#7d7547', '#8a6a45', 0.25],
      T: ['#4c8a2d', '#3b7726', '#689a36', '#2f6829', '#7a4a2e', 0.17],
      B: ['#4a5a34', '#3a4a2b', '#66664a', '#24392a', '#5a4532', 0.15],
      N: ['#86826a', '#6e6b56', '#e6ecf2', '#8e9496', '#5e5445', 0.3],
      P: ['#dfe7f0', '#cbd8e6', '#b4c9de', '#e6edf5', '#9fb6cc', 0.75],
      ALP: ['#7f7b76', '#7f7b76', '#7f7b76', '#7f7b76', '#5e5850', 0.28],
      PLG: ['#e6d3a3', '#e6d3a3', '#e6d3a3', '#e6d3a3', '#a08560', 0.3],
      PRV: ['#6e7a42', '#6e7a42', '#6e7a42', '#6e7a42', '#b9ae98', 0.22],
      NRD: ['#6c8c39', '#6c8c39', '#6c8c39', '#6c8c39', '#6b4a32', 0.2],
      TDC: ['#55683b', '#55683b', '#55683b', '#55683b', '#b9ae98', 0.2],
      PAR: ['#56575a', '#56575a', '#56575a', '#56575a', '#6b6458', 0.18],
      BZH: ['#6b8a3d', '#6b8a3d', '#6b8a3d', '#6b8a3d', '#8a8478', 0.25],
      CNY: ['#b39572', '#b39572', '#b39572', '#b39572', '#9c6a4a', 0.3],
    }[b];
    const c1 = new THREE.Color(P[0]), c2 = new THREE.Color(P[1]), c3 = new THREE.Color(P[2]), cH = new THREE.Color(P[3]), earth = new THREE.Color(P[4]);
    this.groundAlb = P[5];
    // couleurs du sol
    const col = this.terrain.geometry.attributes.color, vp = this._terrainParam, tmp = new THREE.Color();
    const nv = vp.length / 3;
    const tpos = this.terrain.geometry.attributes.position, tnor = this.terrain.geometry.attributes.normal, xz = this._terrainXZ;
    for (let i = 0; i < nv; i++) {
      const n = vp[i * 3], n2 = vp[i * 3 + 1], r = vp[i * 3 + 2];
      const gc = shape === 'plain' ? null : geo ? geoColor(shape, xz[2 * i], xz[2 * i + 1]) : groundColor(shape, xz[2 * i], xz[2 * i + 1], tpos.getY(i), r, n, n2, tnor.getY(i));
      if (gc) { col.setXYZ(i, gc[0], gc[1], gc[2]); continue; }
      tmp.copy(c1).lerp(c2, n).lerp(c3, Math.max(0, n2 - 0.55) * (b === 'N' ? 2.2 : 1.4));
      tmp.lerp(cH, smooth(100, 170, r) * 0.6);
      col.setXYZ(i, tmp.r, tmp.g, tmp.b);
    }
    const NT = this._terrainNT, sk = this._terrainSkirt, seaC = new THREE.Color('#2c5f7c');
    for (let i = sk; i < col.count; i++) {
      const top = i >= sk + NT, j = (i - sk) % NT;
      const wet = sea != null && tpos.getY(this._terrainOuter + j) < sea;
      const c = wet ? seaC : earth, k = top ? 1 : 0.75;
      col.setXYZ(i, c.r * k, c.g * k, c.b * k);
    }
    col.needsUpdate = true;
    // herbe
    const GR = {
      M: [1, 1, ['#4f7a2c', '#62853a', '#3f6527', '#857f3e']],
      D: [0, 0.45, ['#b8a26e', '#c3ad78', '#a8945e', '#b09a68']],
      S: [0.6, 0.6, ['#c9ad62', '#d6bd74', '#b39550', '#bfa060']],
      T: [1, 1.2, ['#3f8a2a', '#52a034', '#2f7524', '#6aa83a']],
      B: [0.7, 0.7, ['#566a38', '#47592e', '#6e7448', '#3c4d2a']],
      N: [0.5, 0.35, ['#8a8458', '#7a7650', '#9c9468', '#8a5a3a']],
      P: [0, 1, ['#fff', '#fff', '#fff', '#fff']],
      ALP: [0, 1, ['#fff', '#fff', '#fff', '#fff']],
      PLG: [1, 1.9, ['#b3ae74', '#c5bb80', '#9c9a60', '#d2c690']],
      PRV: [0.45, 0.6, ['#6f7a40', '#86884e', '#5d6a38', '#8f8a5a']],
      NRD: [1, 1.1, ['#b8a455', '#a6994c', '#7a9640', '#c9b462']],
      TDC: [0, 0.55, ['#6f7a40', '#86884e', '#5d6a38', '#8f8a5a']],
      PAR: [0, 1, ['#fff', '#fff', '#fff', '#fff']],
      BZH: [1, 0.75, ['#6b8a3d', '#7d9547', '#5f7a36', '#8a9a50']],
      CNY: [0.35, 0.7, ['#9a9466', '#a89a6a', '#8a8a5a', '#b8a476']],
    }[b];
    // herbes seulement là où elles poussent (pas dans l'eau ni sur le sable mouillé)
    const grassOk = (x, z) => {
      if (geo) { const k = geo.kAt(Math.hypot(x, z)), r = geo.real(x * k, -z * k); return shape === 'beach' ? r.d > 57 && fbm(x / 14, -z / 14, 3) > 0.38 : shape === 'boreal' ? r.h > 1 && Math.hypot(x, z) > 9 : shape === 'tundra' || shape === 'polar' ? r.h > 0.3 : shape === 'bretagne' ? r.d > 15 && r.stack < 0.05 : shape === 'canyon' ? r.plat && r.u > 1.004 : shape !== 'paris'; }
      return shape === 'prov' ? provCoast(x) - z > 8 : shape === 'tdc' ? this.heightAt(x, z) > -3 : true;
    };
    const gc = GR[2].map((c) => new THREE.Color(c));
    const m = new THREE.Matrix4(), sc = new THREE.Vector3(), c = new THREE.Color(), gk = geo ? 1 / geo.K : 1;
    // Ultra : brins plus fins et plus nombreux
    const uw = this._ultraHere(b) ? 0.45 : 1, uh = this._ultraHere(b) ? 0.8 : 1;
    this._grassParam.forEach((g, i) => {
      const ok = grassOk(g.p.x, g.p.z);
      sc.set(ok ? g.sx * gk * uw : 0, ok ? g.h * GR[1] * gk * uh : 0, ok ? gk : 0);
      m.compose(g.p, g.q, sc);
      this.grass.setMatrixAt(i, m);
      this.grass.setColorAt(i, c.copy(gc[g.ci]).multiplyScalar(g.br));
    });
    // la densité d'herbe suit la qualité (le tempéré garde la sienne)
    const gq = this._ultraHere(b) ? (b === 'M' ? 1 : 2) : (b === 'M' ? 1 : this.Q === 'eco' ? 0.15 : this.Q === 'high' ? 1 : 0.5) * 5200 / 16000;
    this.grass.count = Math.min(this._grassN, Math.round(this._grassN * GR[0] * gq));
    this.grass.instanceMatrix.needsUpdate = true;
    this.grass.instanceColor.needsUpdate = true;
    this.ultraU.ultraOn.value = this._ultraHere(b) ? 1 : 0;
    // tempéré : les arbres deviennent détaillés en Ultra
    if (b === 'M') this._ultraTemperate(this._ultraHere('M'));
    // arbres, rochers, glace
    const set = this._vegSet(b);
    while (this.trees.children.length) this.trees.remove(this.trees.children[0]);
    const dome = this.view === 'dome';
    set.forEach((o) => { o.scale.setScalar(o.userData.base * (dome ? o.userData.domeK || 2.2 : 1)); this.trees.add(o); });
    this._spin = set.flatMap((o) => o.userData.spin || []);
    this._beams = set.flatMap((o) => o.userData.beam || []);
    this._patchAllShadows(this.trees);
    this.shadowDirty = true;
    this.resky = true;
    if (this._lastArgs) this.setSky(this._lastArgs);
  }

  _buildDomeExtras() {
    this.domeGroup = new THREE.Group();
    this.domeGroup.visible = false;
    this.scene.add(this.domeGroup);
    // grille du dôme
    const gridMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.16, depthWrite: false, toneMapped: false });
    const pts = [];
    const v = new THREE.Vector3(), w = new THREE.Vector3();
    for (const alt of [30, 60]) {
      for (let a = 0; a < 360; a += 3) {
        pts.push(dirFromAltAz(alt, a, v).clone().multiplyScalar(R), dirFromAltAz(alt, a + 3, w).clone().multiplyScalar(R));
      }
    }
    for (let az = 0; az < 360; az += 45) {
      for (let h = 0; h < 90; h += 3) {
        pts.push(dirFromAltAz(h, az, v).clone().multiplyScalar(R), dirFromAltAz(h + 3, az, w).clone().multiplyScalar(R));
      }
    }
    this.domeGrid = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), gridMat);
    this.domeGrid.renderOrder = 5;
    this.domeGroup.add(this.domeGrid);
    // horizon
    const hp = [];
    for (let a = 0; a <= 360; a += 2) hp.push(dirFromAltAz(0, a, v).clone().multiplyScalar(R * 1.002).setY(this.floorY() + 0.5));
    const horizon = new THREE.Line(new THREE.BufferGeometry().setFromPoints(hp), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, toneMapped: false }));
    this.domeGroup.add(horizon);
    this.domeHorizon = horizon;
    this._domeH0 = this.floorY();

    // Soleil « objet » pour la vue dôme
    const sunGeo = new THREE.SphereGeometry(R * 0.04, 32, 16);
    this.sunMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    this.sunBall = new THREE.Mesh(sunGeo, this.sunMat);
    this.sunBall.renderOrder = 8;
    this.domeGroup.add(this.sunBall);
    const glowTex = makeGlowTexture();
    this.sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffcc66, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    this.sunGlow.scale.setScalar(R * 0.26);
    this.sunGlow.renderOrder = 9;
    this.domeGroup.add(this.sunGlow);
    // rayon observateur -> Soleil
    this.sunRay = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 1, 0)]),
      new THREE.LineDashedMaterial({ color: 0xffe08a, dashSize: 6, gapSize: 4, transparent: true, opacity: 0.85, toneMapped: false }));
    this.sunRay.renderOrder = 7;
    this.domeGroup.add(this.sunRay);

    // observateur
    const person = new THREE.Group();
    const bodyMat = new THREE.MeshLambertMaterial({ color: '#e8664a', flatShading: true });
    const skin = new THREE.MeshLambertMaterial({ color: '#f2c9a0', flatShading: true });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 1.1, 8), bodyMat);
    body.position.y = 0.85;
    const legs = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.18, 0.5, 8), new THREE.MeshLambertMaterial({ color: '#3b4a6b' }));
    legs.position.y = 0.25;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), skin);
    head.position.y = 1.58;
    person.add(body, legs, head);
    person.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    person.scale.setScalar(7);
    person.position.y = this.floorY();
    this.person = person;
    this.domeGroup.add(person);

    // trajectoire du Soleil (commune aux deux vues)
    this.pathGeo = new THREE.BufferGeometry();
    this.path = new THREE.LineSegments(this.pathGeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false, toneMapped: false }));
    this.path.renderOrder = 6;
    this.path.frustumCulled = false;
    this.scene.add(this.path);
    this.hourDots = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: 0xffe9b0, size: 7, sizeAttenuation: false, transparent: true, depthWrite: false, toneMapped: false }));
    this.hourDots.renderOrder = 6;
    this.hourDots.frustumCulled = false;
    this.scene.add(this.hourDots);
    // trajectoire sous l'horizon (pointillés, visibles à travers le sol)
    this.nightPathGeo = new THREE.BufferGeometry();
    this.nightPath = new THREE.LineSegments(this.nightPathGeo, new THREE.LineBasicMaterial({ color: new THREE.Color(1.25, 0.98, 0.5), transparent: true, opacity: 0.55, depthTest: false, depthWrite: false, toneMapped: false }));
    this.nightPath.renderOrder = 7;
    this.nightPath.frustumCulled = false;
    this.scene.add(this.nightPath);
    // satellites : points lumineux (taille et éclat selon leur magnitude) et trace du passage de l'ISS
    const MAXS = 256;
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(MAXS * 3), 3));
    sg.setAttribute('aSize', new THREE.BufferAttribute(new Float32Array(MAXS), 1));
    sg.setAttribute('aCol', new THREE.BufferAttribute(new Float32Array(MAXS * 4), 4));
    sg.setDrawRange(0, 0);
    this.satPx = { value: 1 };
    this.sats = new THREE.Points(sg, new THREE.ShaderMaterial({
      uniforms: { px: this.satPx },
      vertexShader: `attribute float aSize; attribute vec4 aCol; uniform float px; varying vec4 vCol;
        void main() { vCol = aCol; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * px; }`,
      fragmentShader: `varying vec4 vCol;
        void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float d = dot(q, q); if (d > 1.0) discard;
          float core = smoothstep(1.0, 0.35, d); float ring = vCol.a < 0.0 ? smoothstep(1.0, 0.75, d) * smoothstep(0.35, 0.6, d) : core;
          gl_FragColor = vec4(vCol.rgb * ring, ring * abs(vCol.a)); }`,
      transparent: true, depthTest: false, depthWrite: false, toneMapped: false,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    }));
    this.sats.renderOrder = 8;
    this.sats.frustumCulled = false;
    this.scene.add(this.sats);
    this.satPathGeo = new THREE.BufferGeometry();
    this.satPath = new THREE.LineSegments(this.satPathGeo, new THREE.LineBasicMaterial({ color: new THREE.Color(0.85, 0.92, 1.1), transparent: true, opacity: 0.6, depthTest: false, depthWrite: false, toneMapped: false }));
    this.satPath.renderOrder = 7;
    this.satPath.frustumCulled = false;
    this.satPath.visible = false;
    this.scene.add(this.satPath);
    this._buildGhost();
  }

  // satellites : [{ alt, az, mag, show (true : visible, 'ghost' : position seulement) }]
  setSats(list) {
    const g = this.sats.geometry, P = g.attributes.position.array, S = g.attributes.aSize.array, C = g.attributes.aCol.array;
    const v = new THREE.Vector3();
    let n = 0;
    for (const q of list || []) {
      if (n >= S.length) break;
      dirFromAltAz(q.alt, q.az, v).multiplyScalar(R * 0.98);
      P[n * 3] = v.x; P[n * 3 + 1] = v.y; P[n * 3 + 2] = v.z;
      if (q.show === 'ghost') {
        S[n] = 9; C.set([0.75, 0.82, 0.95, -0.7], n * 4);
      } else {
        S[n] = Math.max(2.2, Math.min(8.5, 5.6 - 0.85 * q.mag));
        const a = Math.max(0.35, Math.min(1, 1.15 - 0.13 * q.mag));
        C.set([1.0 * a, 0.97 * a, 0.92 * a, a], n * 4);
      }
      n++;
    }
    g.setDrawRange(0, n);
    g.attributes.position.needsUpdate = g.attributes.aSize.needsUpdate = g.attributes.aCol.needsUpdate = true;
  }
  // trace du passage (pointillés) : [{ alt, az }]
  setSatPath(pts) {
    if (!pts || pts.length < 2) { this.satPath.visible = false; this._satPathOn = false; return; }
    const arr = [], v = new THREE.Vector3(), w = new THREE.Vector3();
    for (let i = 1; i < pts.length; i++) {
      if (i % 2 === 0) continue;
      const a = pts[i - 1], b = pts[i];
      if (a.alt < 0 && b.alt < 0) continue;
      dirFromAltAz(Math.max(0, a.alt), a.az, v).multiplyScalar(R * 0.985);
      dirFromAltAz(Math.max(0, b.alt), b.az, w).multiplyScalar(R * 0.985);
      arr.push(v.x, v.y, v.z, w.x, w.y, w.z);
    }
    this.satPathGeo.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
    this._satPathOn = arr.length > 0;
    this.satPath.visible = this._satPathOn && this.view !== 'moon';
  }

  // Soleil fantôme : la position du Soleil sous l'horizon, visible à travers le sol
  _buildGhost() {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, 'rgba(255,214,120,0.55)');
    grd.addColorStop(0.55, 'rgba(255,190,90,0.28)');
    grd.addColorStop(0.62, 'rgba(255,190,90,0.0)');
    grd.addColorStop(0.75, 'rgba(255,190,90,0.10)');
    grd.addColorStop(1, 'rgba(255,190,90,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    g.setLineDash([9, 7]);
    g.lineWidth = 4;
    g.strokeStyle = 'rgba(255,226,160,0.95)';
    g.beginPath();
    g.arc(64, 64, 38, 0, Math.PI * 2);
    g.stroke();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this.ghost = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }));
    this.ghost.renderOrder = 20;
    this.ghost.visible = false;
    this.scene.add(this.ghost);
    this.ghostLineGeo = new THREE.BufferGeometry();
    this.ghostLine = new THREE.LineSegments(this.ghostLineGeo, new THREE.LineBasicMaterial({ color: new THREE.Color(1.3, 1.05, 0.6), transparent: true, opacity: 0.8, depthTest: false, depthWrite: false, toneMapped: false }));
    this.ghostLine.renderOrder = 19;
    this.ghostLine.frustumCulled = false;
    this.ghostLine.visible = false;
    this.scene.add(this.ghostLine);
    this.ghostOn = true;
    this.nightPathOn = true;
    this._ghostKey = '';
  }

  _updateGhost() {
    const show = this.ghostOn && this.view !== 'moon' && this.sun.alt < -0.833;
    this.ghost.visible = this.ghostLine.visible = show;
    if (!show) return;
    const field = this.view !== 'dome';
    const rad = field ? R * 0.97 : R;
    const base = field ? this.sky.position : new THREE.Vector3();
    const alt = this.sun.alt, az = this.sun.az;
    this.ghost.position.copy(dirFromAltAz(alt, az).multiplyScalar(rad)).add(base);
    this.ghost.scale.setScalar(field ? rad * 0.075 : R * 0.2);
    const key = alt.toFixed(2) + ':' + az.toFixed(2) + ':' + this.view;
    if (key !== this._ghostKey) {
      this._ghostKey = key;
      // pointillés de l'horizon jusqu'au Soleil
      const pts = [];
      const v = new THREE.Vector3(), w = new THREE.Vector3();
      const stop = alt + (field ? 2.4 : 6);
      for (let a = 0; a > stop; a -= 2.4) {
        const b = Math.max(stop, a - 1.2);
        dirFromAltAz(a, az, v).multiplyScalar(rad);
        dirFromAltAz(b, az, w).multiplyScalar(rad);
        pts.push(v.x, v.y, v.z, w.x, w.y, w.z);
      }
      this.ghostLineGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      this.ghostLineGeo.computeBoundingSphere();
    }
    this.ghostLine.position.copy(base);
  }

  // position du Soleil fantôme à l'écran (0..1), pour son étiquette
  ghostScreen() {
    if (!this.ghost.visible) return null;
    const p = this.ghost.position;
    const v = p.clone().project(this.camera);
    const fwd = new THREE.Vector3();
    this.camera.getWorldDirection(fwd);
    const front = p.clone().sub(this.camera.position).dot(fwd) > 0;
    return { x: v.x * 0.5 + 0.5, y: -v.y * 0.5 + 0.5, front };
  }

  _buildMoon() {
    const tex = new THREE.TextureLoader().load('assets/moon.jpg', () => { this.onTexture && this.onTexture(); });
    tex.colorSpace = THREE.NoColorSpace;
    tex.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    tex.wrapS = THREE.RepeatWrapping;
    this.moonUniforms = {
      map: { value: tex }, center: { value: new THREE.Vector3() }, axR: { value: new THREE.Vector3(1, 0, 0) }, axU: { value: new THREE.Vector3(0, 1, 0) },
      size: { value: 1 }, lightV: { value: new THREE.Vector3(0, 0, 1) }, rotN: { value: 0 }, radScale: { value: new THREE.Vector3() },
      surge: { value: 1 }, esScale: { value: 0 }, vmax: { value: 1 }, glare: { value: 0 }, fade: { value: 1 }, eclSh: { value: new THREE.Vector4() },
      ...this.cloudU,
    };
    this.moonMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      uniforms: this.moonUniforms,
      vertexShader: moonVert,
      fragmentShader: moonFrag,
      transparent: true,
      depthWrite: true,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneFactor,
      toneMapped: false,
    }));
    this.moonMesh.frustumCulled = false;
    this.moonMesh.renderOrder = -8;
    this.moonMesh.visible = false;
    this.scene.add(this.moonMesh);
    // trajectoire de la Lune (pointillés argentés)
    this.moonPathGeo = new THREE.BufferGeometry();
    this.moonPath = new THREE.LineSegments(this.moonPathGeo, new THREE.LineBasicMaterial({ color: new THREE.Color(1.15, 1.22, 1.45), transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false }));
    this.moonPath.renderOrder = 6;
    this.moonPath.frustumCulled = false;
    this.scene.add(this.moonPath);
  }

  setMoonPath(alts, azs) {
    const pts = [];
    const v = new THREE.Vector3(), w = new THREE.Vector3();
    for (let i = 1; i < alts.length; i++) {
      const a0 = alts[i - 1], a1 = (alts[i - 1] + alts[i]) / 2;
      if (a0 < 0 && a1 < 0) continue;
      let z0 = azs[i - 1], z1 = azs[i];
      if (z1 - z0 > 180) z1 -= 360; else if (z0 - z1 > 180) z1 += 360;
      dirFromAltAz(Math.max(a0, 0), z0, v).multiplyScalar(R * 0.993);
      dirFromAltAz(Math.max(a1, 0), (z0 + z1) / 2, w).multiplyScalar(R * 0.993);
      pts.push(v.x, v.y, v.z, w.x, w.y, w.z);
    }
    this.moonPathGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    this.moonPathGeo.computeBoundingSphere();
  }

  // Lune : position, phase, lumière (appelé avec l'état astronomique)
  setMoon(m) {
    this.moon = m;
  }

  _updateMoonMesh() {
    const m = this.moon;
    const u = this.moonUniforms;
    if (!m) { this.moonMesh.visible = false; return; }
    const view = this.view;
    const md = dirFromAltAz(m.alt, m.az);
    const dist = R * 0.97;
    const center = view === 'dome' ? md.clone().multiplyScalar(dist) : md.clone().multiplyScalar(dist).add(this.sky.position);
    // taille : même échelle que le disque solaire (agrandi), taille réelle relative en vue Lune
    const ang = view === 'dome' ? Math.atan(0.06) : 0.75 * D2R * (m.semi / 0.259);
    u.size.value = dist * Math.tan(ang) * 4;
    u.center.value.copy(center);
    // repère vu depuis la caméra
    const v = center.clone().sub(this.camera.position).normalize();
    let up = new THREE.Vector3(0, 1, 0);
    if (Math.abs(v.y) > 0.995) up = new THREE.Vector3(0, 0, -1);
    const right = new THREE.Vector3().crossVectors(v, up).normalize();
    const upv = new THREE.Vector3().crossVectors(right, v);
    u.axR.value.copy(right);
    u.axU.value.copy(upv);
    const sd = dirFromAltAz(this.sun.alt, this.sun.az);
    const k = m.dist / 149597870.7;
    const L = sd.clone().sub(md.clone().multiplyScalar(k)).normalize();
    u.lightV.value.set(L.dot(right), L.dot(upv), -L.dot(v));
    const pole = dirFromAltAz(m.poleAlt, m.poleAz);
    const rotN = Math.atan2(-pole.dot(right), pole.dot(upv));
    if (view === 'moon') {
      // portrait : nord lunaire toujours en haut, seule la phase change
      const c = Math.cos(rotN), s = Math.sin(rotN);
      const lx = u.lightV.value.x, ly = u.lightV.value.y;
      u.lightV.value.x = c * lx + s * ly;
      u.lightV.value.y = -s * lx + c * ly;
      u.rotN.value = 0;
    } else u.rotN.value = rotN;
    let vis = true;
    if (view === 'dome') vis = m.geoAlt > -1;
    else if (view === 'field') vis = m.alt > -1.5;
    this.moonMesh.visible = vis;
    const ls = m.lunar;
    if (ls) u.eclSh.value.set(ls.x, ls.y, ls.ru, ls.rp); else u.eclSh.value.set(0, 0, 0, 0);
  }

  _buildLights() {
    this.sunLight = new THREE.DirectionalLight(0xffffff, 1);
    this.sunLight.castShadow = true;
    const sc = this.sunLight.shadow.camera;
    sc.left = -110; sc.right = 110; sc.top = 110; sc.bottom = -110; sc.near = 1; sc.far = 700;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.bias = -0.0008;
    this.sunLight.shadow.normalBias = 0.4;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);
    this.hemi = new THREE.HemisphereLight(0x88aaff, 0x334422, 1);
    this.scene.add(this.hemi);
    // vue dôme : un peu de lumière pour garder la maquette lisible la nuit
    this.domeAmbient = new THREE.AmbientLight(0x8fa6ff, 0);
    this.scene.add(this.domeAmbient);
    this.fog = new THREE.FogExp2(0xaabbcc, 0.0032);
    this.scene.fog = this.fog;
  }

  // ---- Passe finale (exposition déjà appliquée dans la scène) ----
  _buildPost() {
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
    this.postMat = new THREE.ShaderMaterial({
      uniforms: {
        tex: { value: this.rt.texture },
        uvS: { value: new THREE.Vector2(1, 1) },
        La: { value: 1000 },
        invExposure: { value: 0.1 },
        bgTop: { value: new THREE.Vector3(0.16, 0.19, 0.36) },
        bgBottom: { value: new THREE.Vector3(0.03, 0.04, 0.08) },
        noShift: { value: 0 },
        arOut: { value: 0 },
      },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: postFrag,
      depthTest: false,
      depthWrite: false,
    });
    this.postScene = new THREE.Scene();
    const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.postMat);
    q.frustumCulled = false;
    this.postScene.add(q);
  }

  // ---- Nuages ----
  _buildClouds() {
    this.cloudsActive = false;
    this.cloudScale = 0.5; // résolution du calcul des nuages (fraction des points de l'écran)
    this.cloudExpo = 1;
    this.cloudVer = 0;
    this.cloudSig = null;
    this.probe = { T: 1, avgT: 1, avgC: [0, 0, 0], t: 0 };
    this.cloudRT = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
    this.probeRT = new THREE.WebGLRenderTarget(9, 1, { type: THREE.UnsignedByteType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false });
    this.probeBuf = new Uint8Array(9 * 4);
    const v4 = () => [0, 1, 2, 3, 4].map(() => new THREE.Vector4());
    this.cloudMat = new THREE.ShaderMaterial({
      uniforms: {
        noiseTex: { value: null }, msTex: { value: this.msTex },
        projInv: { value: new THREE.Matrix4() }, camWorld: { value: new THREE.Matrix4() }, probe: { value: 0 },
        lGeo: { value: v4() }, lShape: { value: v4() }, lWind: { value: v4() },
        keyDir: { value: new THREE.Vector3(0, 1, 0) }, keyCol: { value: new THREE.Vector3() },
        skyAmb: { value: new THREE.Vector3() }, gndAmb: { value: new THREE.Vector3() },
        flat1: { value: new THREE.Vector4() }, flat2: { value: new THREE.Vector4() },
        uQ: { value: 1 }, passJit: { value: 0 }, uvJit: { value: new THREE.Vector2() }, phaseN: { value: 0 }, phase: { value: 0 },
        phaseOff: { value: new THREE.Vector2() }, accSize: { value: new THREE.Vector2(1, 1) },
        shMode: { value: 0 }, shSpan: { value: 0.25 },
      },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: cloudFrag,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    this.cloudScene = new THREE.Scene();
    const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.cloudMat);
    q.frustumCulled = false;
    this.cloudScene.add(q);
    // qualité : affinage progressif quand l'image est immobile, rayons crépusculaires, ombres au sol
    this.cloudQ = 'normal';
    this.refining = false;
    this.acc = { P: 0, on: false };
    this.accRT = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
    // petite image d'une case du motif, puis recopie dans l'image affinée
    this.phaseRT = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false });
    this.scatterMat = new THREE.ShaderMaterial({
      uniforms: { tex: { value: null }, n: { value: 3 }, off: { value: new THREE.Vector2() }, psize: { value: new THREE.Vector2(1, 1) } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `uniform sampler2D tex; uniform float n; uniform vec2 off; uniform vec2 psize;
        void main() {
          vec2 f = floor(gl_FragCoord.xy);
          vec2 m = mod(f, n);
          if (abs(m.x - off.x) + abs(m.y - off.y) > 0.5) discard;
          gl_FragColor = texture2D(tex, (floor(f / n) + 0.5) / psize);
        }`,
      depthTest: false, depthWrite: false, blending: THREE.CustomBlending,
      blendSrc: THREE.ConstantAlphaFactor, blendDst: THREE.OneMinusConstantAlphaFactor,
      blendSrcAlpha: THREE.ConstantAlphaFactor, blendDstAlpha: THREE.OneMinusConstantAlphaFactor,
    });
    this.scatterScene = new THREE.Scene();
    const q3 = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.scatterMat);
    q3.frustumCulled = false;
    this.scatterScene.add(q3);
    this.shaftRT = new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
    this.shaftMat = new THREE.ShaderMaterial({
      uniforms: { cTex: { value: null }, sunUV: { value: new THREE.Vector2() } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `varying vec2 vUv; uniform sampler2D cTex; uniform vec2 sunUV;
        void main() {
          vec2 dv = sunUV - vUv;
          float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          float acc = 0.0;
          for (int i = 0; i < 40; i++) {
            vec2 u = vUv + dv * ((float(i) + j) / 40.0);
            acc += (u.x < 0.0 || u.x > 1.0 || u.y < 0.0 || u.y > 1.0) ? 1.0 : texture2D(cTex, u).a;
          }
          gl_FragColor = vec4(acc / 40.0, 0.0, 0.0, 1.0);
        }`,
      depthTest: false, depthWrite: false,
    });
    this.shaftScene = new THREE.Scene();
    const q2 = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.shaftMat);
    q2.frustumCulled = false;
    this.shaftScene.add(q2);
    this.cshRT = new THREE.WebGLRenderTarget(64, 64, { type: THREE.UnsignedByteType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
    this.cshVer = -1;
    this.cshT = 0;
  }

  // compile à l'avance tous les shaders (et leurs variantes) : sinon l'iPhone les compile au premier usage
  // (dôme, trajectoire, Lune, nuages, Soleil qui se lève…) et l'écran se fige pendant ce temps.
  // Une étape par image, seulement quand l'utilisateur ne touche pas l'écran.
  warmStep() {
    if (this._warmDone) return false;
    if (performance.now() - (this.lastInput || 0) < 400) return false;
    const r = this.renderer;
    if (!this._warmQ) {
      const mk = (o) => new THREE.WebGLRenderTarget(4, 4, Object.assign({ depthBuffer: false }, o));
      const half = { type: THREE.HalfFloatType, format: THREE.RGBAFormat };
      const T = this._warmRT = {
        main: new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }),
        half: mk(half), byte: mk({ type: THREE.UnsignedByteType, format: THREE.RGBAFormat }),
      };
      // état de la scène pour une variante (Champ / Dôme, avec ou sans ombres), puis retour à l'état réel
      const withState = (dome, cast, fn) => {
        const sv = { fog: this.scene.fog, side: this.skyMat.side, tr: this.skyMat.transparent, cast: this.sunLight.castShadow, vis: [] };
        this.scene.traverse((o) => { if (!o.visible) { sv.vis.push(o); o.visible = true; } });
        this.scene.fog = dome ? null : this.fog;
        this.skyMat.side = dome ? THREE.FrontSide : THREE.BackSide;
        this.skyMat.transparent = dome;
        this.sunLight.castShadow = cast;
        if (cast) r.shadowMap.needsUpdate = true;
        r.setRenderTarget(T.main);
        fn();
        sv.vis.forEach((o) => (o.visible = false));
        this.scene.fog = sv.fog; this.skyMat.side = sv.side; this.skyMat.transparent = sv.tr; this.sunLight.castShadow = sv.cast;
        this.skyMat.needsUpdate = true;
        this.shadowDirty = true;
      };
      // 1) compilation en parallèle (sans bloquer l'écran quand le navigateur le permet), 2) premier rendu
      const scenePass = (dome, cast) => [
        () => withState(dome, cast, () => {
          if (r.compileAsync) this._warmWait = r.compileAsync(this.scene, this.camera).catch(() => {}).then(() => { this._warmWait = null; });
          else r.compile(this.scene, this.camera);
        }),
        () => withState(dome, cast, () => r.render(this.scene, this.camera)),
      ];
      const quad = (sc, rt, before, after) => () => { before && before(); r.setRenderTarget(rt); const ac = r.autoClear; r.autoClear = !after; r.render(sc, this.lutCam); r.autoClear = ac; after && after(); };
      const cm = this.cloudMat;
      this._warmQ = [
        ...scenePass(false, true), ...scenePass(false, false), ...scenePass(true, true), ...scenePass(true, false),
        quad(this.cloudScene, T.half, () => (cm.blending = THREE.NoBlending)),
        quad(this.cloudScene, T.byte, () => { cm.uniforms.shMode.value = 1; }, null),
        () => { cm.uniforms.shMode.value = 0; },
        quad(this.scatterScene, T.half, () => { this.scatterMat.uniforms.tex.value = T.byte.texture; }, () => {}),
        quad(this.shaftScene, T.byte, () => { this.shaftMat.uniforms.cTex.value = T.half.texture; }),
        // le bruit 3D des nuages : prêt avant le premier appui sur un type de nuage
        () => this._makeNoise(),
      ];
      this._warmQ = this._warmQ.map((f) => () => { const prev = r.getRenderTarget(); f(); r.setRenderTarget(prev); });
    }
    if (this._warmWait) return false; // compilation en cours en arrière-plan
    const f = this._warmQ.shift();
    if (f) f();
    if (!this._warmQ.length) {
      this._warmDone = true;
      Object.values(this._warmRT).forEach((t) => t.dispose());
      this._warmRT = null;
      this.cloudSig = null;
    }
    return true;
  }

  refineReady() {
    const n = performance.now();
    return this.refining && n - (this.lastInput || 0) > 600 && n - (this._cloudLast || 0) > 350;
  }

  setCloudQuality(q) {
    this.cloudQ = q;
    this.cloudMat.uniforms.uQ.value = q === 'high' ? 2 : q === 'normal' ? 1 : 0;
    this.cloudSig = null;
    this.cshVer = -1;
    this.resky = true;
  }

  // ombres des nuages sur le paysage (qualité haute) : injectées dans les matériaux du sol, de l'herbe et des arbres
  _patchCloudShadow(mat) {
    if (!mat || mat.userData.csh) return;
    mat.userData.csh = true;
    const U = this.cshU;
    const DU = this.detailU;
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U, DU, this.ultraU);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCshW;')
        .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
  vec4 cshW = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
  cshW = instanceMatrix * cshW;
  #endif
  vCshW = (modelMatrix * cshW).xyz;`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vCshW;\nuniform sampler2D cshTex;\nuniform float cshOn;\nuniform float cshSpan;\nuniform float domeClip;\nuniform float detailK;\nuniform float detailQ;\n' + DETAIL_GLSL + '\n#ifdef GROUND_DETAIL\n' + ULTRA_GLSL + '\n#endif\n')
        .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n  if (domeClip > 0.0 && dot(vCshW.xz, vCshW.xz) > domeClip * domeClip) discard;')
        .replace('#include <color_fragment>', `#include <color_fragment>
  #ifdef GROUND_DETAIL
  if (detailK > 0.0) diffuseColor.rgb *= groundDetail(vCshW, detailK, detailQ);
  ${ULTRA_COLOR}
  #endif`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
  #ifdef GROUND_DETAIL
  ${ULTRA_NORMAL}
  #endif`)
        .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
  if (cshOn > 0.5) {
    float tc = texture2D(cshTex, vec2(0.5)).r;
    float tx = texture2D(cshTex, vCshW.xz / (cshSpan * 2000.0) + 0.5).r;
    reflectedLight.directDiffuse *= min((tx + 0.03) / (tc + 0.03), 1.0 / max(tc, 0.05));
  }`);
    };
    mat.needsUpdate = true;
  }
  _patchAllShadows(root) {
    root.traverse((o) => { if (o.isMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => this._patchCloudShadow(m)); });
  }

  // bruit 3D périodique, calculé une fois sur le GPU (histogramme égalisé : la couverture choisie est respectée)
  _makeNoise() {
    if (this.noiseRT) return;
    const r = this.renderer, N = NOISE_SIZE;
    const z33 = () => new Array(33).fill(0);
    const mat = new THREE.ShaderMaterial({
      uniforms: { zSlice: { value: 0 }, useCdf: { value: 0 }, cdfR: { value: z33() }, cdfG: { value: z33() }, cdfB: { value: z33() }, cdfA: { value: z33() } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: noiseFrag,
      depthTest: false,
      depthWrite: false,
    });
    const sc = new THREE.Scene();
    const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
    q.frustumCulled = false;
    sc.add(q);
    const prev = r.getRenderTarget();
    // 1) histogramme sur quelques tranches (mémorisé : la lecture depuis la carte graphique bloque l'écran)
    let cdfs = null;
    try { const c = JSON.parse(localStorage.getItem('sunvisualizer:cdf1') || 'null'); if (Array.isArray(c) && c.length === 4 && c.every((a) => a.length === 33)) cdfs = c; } catch (e) {}
    if (!cdfs) {
    const S = 64;
    const test = new THREE.WebGLRenderTarget(S, S, { type: THREE.UnsignedByteType, depthBuffer: false });
    const hist = [0, 1, 2, 3].map(() => new Float64Array(256));
    const buf = new Uint8Array(S * S * 4);
    for (const z of [0.07, 0.31, 0.58, 0.86]) {
      mat.uniforms.zSlice.value = z;
      r.setRenderTarget(test);
      r.render(sc, this.lutCam);
      r.readRenderTargetPixels(test, 0, 0, S, S, buf);
      for (let i = 0; i < S * S; i++) for (let c = 0; c < 4; c++) hist[c][buf[i * 4 + c]]++;
    }
    test.dispose();
    cdfs = hist.map((h) => {
      const tot = h.reduce((a, b) => a + b, 0);
      const cum = new Float64Array(256);
      let acc = 0;
      for (let i = 0; i < 256; i++) { acc += h[i]; cum[i] = acc / tot; }
      const out = [];
      for (let k = 0; k <= 32; k++) out.push(cum[Math.min(255, Math.round((k / 32) * 255))]);
      out[0] = 0;
      return out;
    });
    try { localStorage.setItem('sunvisualizer:cdf1', JSON.stringify(cdfs.map((a) => a.map((v) => Math.round(v * 1e5) / 1e5)))); } catch (e) {}
    }
    ['cdfR', 'cdfG', 'cdfB', 'cdfA'].forEach((n, i) => { mat.uniforms[n].value = cdfs[i]; });
    mat.uniforms.useCdf.value = 1;
    // 2) les tranches de la texture 3D
    const rt = new THREE.WebGL3DRenderTarget(N, N, N, { type: THREE.UnsignedByteType, format: THREE.RGBAFormat, depthBuffer: false });
    const t = rt.texture;
    t.minFilter = t.magFilter = THREE.LinearFilter;
    t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping;
    t.generateMipmaps = false;
    for (let z = 0; z < N; z++) {
      mat.uniforms.zSlice.value = (z + 0.5) / N;
      r.setRenderTarget(rt, z);
      r.render(sc, this.lutCam);
    }
    r.setRenderTarget(prev);
    mat.dispose();
    this.noiseRT = rt;
    this.cloudMat.uniforms.noiseTex.value = t;
  }

  // sel : { st: true, cu: true, ... } ; amt : 0 à 1 ; tMin : minutes écoulées depuis le début de l'année
  // amts (facultatif) : quantité propre à chaque type (météo réaliste)
  setClouds(sel, amt, tMin, amts) {
    const any = !!sel && Object.keys(sel).some((k) => sel[k]);
    if (any) this._makeNoise();
    const key = JSON.stringify(sel) + amt + (amts ? JSON.stringify(amts, (k, v) => (typeof v === 'number' ? Math.round(v * 50) / 50 : v)) : '');
    const changed = any !== this.cloudsActive || key !== this._cloudKey;
    this.cloudsActive = any;
    this._cloudKey = key;
    if (!any) return;
    const u = this.cloudMat.uniforms;
    const kOf = (id) => 0.35 + 1.3 * (amts && amts[id] != null ? amts[id] : amt);
    CLOUD_TYPES.forEach((c, i) => {
      const on = !!sel[c.id];
      const k = kOf(c.id);
      const per = c.sc * 8; // période du motif (km) : le vent ne crée pas de saut
      const off = (c.wind * tMin) % per;
      u.lGeo.value[i].set(c.base, c.top, c.sc, on ? Math.min(1, c.cov * k) : 0);
      u.lShape.value[i].set(c.shape[0], c.shape[1], c.shape[2], c.shape[3]);
      u.lWind.value[i].set(off * 0.94, off * 0.34, (c.evolve * tMin) % 1, c.vs);
    });
    const p1 = 30 * 8, p2 = 60 * 8;
    const aOf = (id) => (amts && amts[id] != null ? amts[id] : amt);
    u.flat1.value.set(sel.ci ? 0.45 + 1.1 * aOf('ci') : 0, (0.7 * tMin) % p1, (0.12 * tMin) % p1, 0);
    u.flat2.value.set(sel.cs ? 0.35 + 1.2 * aOf('cs') : 0, (0.5 * tMin) % p2, (0.1 * tMin) % p2, 0);
    if (changed) this.probe.t = 0;
  }

  // sonde : lumière directe qui traverse les nuages et lumière moyenne du ciel nuageux
  // lecture asynchrone : une lecture directe obligerait le processeur à attendre la fin du travail du GPU
  // (60 à 80 ms bloqués à chaque changement sur iPhone). Le résultat arrive une ou deux images plus tard.
  _cloudProbe() {
    const r = this.renderer;
    const prev = r.getRenderTarget();
    const u = this.cloudMat.uniforms;
    u.probe.value = 1;
    r.setRenderTarget(this.probeRT);
    r.render(this.cloudScene, this.lutCam);
    const sync = !this._probedOnce || !r.readRenderTargetPixelsAsync;
    this.probe.t = performance.now();
    if (sync) {
      r.readRenderTargetPixels(this.probeRT, 0, 0, 9, 1, this.probeBuf);
      this._probedOnce = true;
      this._probeDecode(this.probeBuf);
    } else if (!this._probeBusy) {
      this._probeBusy = true;
      const buf = new Uint8Array(9 * 4);
      r.readRenderTargetPixelsAsync(this.probeRT, 0, 0, 9, 1, buf).then(() => {
        this._probeBusy = false;
        if (!this.cloudsActive) return;
        const old = this.probe;
        this._probeDecode(buf);
        const P = this.probe;
        const d = Math.max(Math.abs(P.T - old.T), Math.abs(P.avgT - old.avgT), ...P.avgC.map((c, k) => Math.abs(c - old.avgC[k]) / Math.max(1e-4, old.avgC[k] + c)));
        if (d > 0.003) this.resky = true; // le ciel est recalculé avec la nouvelle mesure
      }, () => { this._probeBusy = false; });
    } else this.probePending = true;
    r.setRenderTarget(prev);
    u.probe.value = 0;
  }
  _probeDecode(b) {
    const dec = (v) => { const x = Math.min(v / 255, 0.995); return x / (1 - x); };
    const w = [0, 1, 0.75, 0.75, 0.75, 0.45, 0.45, 0.45, 0.45];
    let ws = 0, T = 0;
    const C = [0, 0, 0];
    for (let i = 1; i < 9; i++) {
      ws += w[i];
      T += (b[i * 4 + 3] / 255) * w[i];
      for (let k = 0; k < 3; k++) C[k] += dec(b[i * 4 + k]) * w[i];
    }
    this.probe = { T: b[3] / 255, avgT: T / ws, avgC: C.map((c) => c / ws), t: performance.now() };
  }

  // ---- Mise à jour à partir de l'état astronomique ----
  setSky(args) {
    this._lastArgs = args;
    let { sunAlt, sunAz, lst, lat, exposure, La, light, limMag, starsOn, linesOn, moon } = args;
    // ciel nuageux (vue champ) : l'œil s'adapte à une lumière plus faible
    const cloudField = this.cloudsActive && this.view === 'field';
    if (cloudField) exposure *= this.cloudExpo;
    this.moon = moon || null;
    this.sun.alt = sunAlt;
    this.sun.az = sunAz;
    this.exposure = exposure;
    // tables de diffusion : recalculées seulement si la hauteur change nettement
    // ou si l'exposition sort d'une large plage (sinon simple remise à l'échelle)
    const want = exposure * 0.2;
    const rS = this.lastLutScale ? this.lastLutScale / want : 0;
    if (this.lastLutElev === null || Math.abs(this.lastLutElev - sunAlt) > 0.05 || rS < 0.25 || rS > 4) {
      this.lutScale = want;
      this._renderLut(this.lutTargets, sunAlt, want);
      this.lastLutElev = sunAlt;
      this.lastLutScale = want;
    }
    const s0 = this.lastLutScale;
    const sd = dirFromAltAz(sunAlt, sunAz);
    const u = this.skyMat.uniforms;
    // clair de Lune : tables de diffusion pour la hauteur de la Lune (inutiles en plein jour)
    const mo = this.moon;
    const moonUp = mo && mo.geoAlt > -14 && mo.irr > 0 && sunAlt < 2 && !this.moonView;
    if (moonUp) {
      // table à l'échelle du clair de Lune (évite de dépasser la plage des flottants 16 bits)
      const ms = s0 * mo.irr;
      const rM = this.lastLutMoonScale ? this.lastLutMoonScale / ms : 0;
      if (this.lastLutMoon === null || Math.abs(this.lastLutMoon - mo.alt) > 0.1 || rM < 0.25 || rM > 4) {
        this._renderLut(this.lutTargetsMoon, mo.alt, ms);
        this.lastLutMoon = mo.alt;
        this.lastLutMoonScale = ms;
      }
      const k = mo.irr * s0 / this.lastLutMoonScale;
      u.moonDir.value.copy(dirFromAltAz(mo.alt, mo.az));
      u.moonAz.value = mo.az * D2R;
      u.moonSky.value.set(mo.tint[0] * k, mo.tint[1] * k, mo.tint[2] * k);
    } else u.moonSky.value.set(0, 0, 0);
    u.sunDir.value.copy(sd);
    u.sunAz.value = sunAz * D2R;
    u.lutScale.value = s0 / exposure;
    u.nightGlow.value.set(NIGHT_GLOW[0] * exposure, NIGHT_GLOW[1] * exposure, NIGHT_GLOW[2] * exposure);
    // éclipse de Soleil : position de la Lune par rapport au Soleil, à l'échelle des disques affichés
    if (mo && mo.solarObs > 0) {
      const K = 0.75 / 0.2666, md = dirFromAltAz(mo.alt, mo.az);
      const off = md.clone().sub(sd).multiplyScalar(K);
      u.eclSun.value.set(off.x, off.y, off.z, 0.75 * D2R * (mo.semi / 0.2666));
      u.eclTot.value = mo.solarObs >= 0.999 ? 1 : 0;
    } else { u.eclSun.value.set(0, 0, 0, 0); u.eclTot.value = 0; }
    // fond du ciel plus noir une fois le Soleil bien couché (crépuscule progressif)
    { const x = Math.min(1, Math.max(0, (-6 - sunAlt) / 10)); u.nightDark.value = this.view === 'field' || this.view === 'dome' ? x * x * (3 - 2 * x) : 0; }
    this.postMat.uniforms.La.value = La;
    this.postMat.uniforms.invExposure.value = 1 / exposure;
    // couleur du disque solaire : teinte de la transmittance, intensité perçue
    const T = light.sun;
    const mx = Math.max(T[0], T[1], T[2], 1e-9);
    const vis = sunAlt > -1.2 ? 1 : 0;
    const bright = (2.5 + 14 * Math.sqrt(Math.max(0, T[1]))) * vis;
    u.sunDisk.value.set((T[0] / mx) * bright, (T[1] / mx) * bright, (T[2] / mx) * bright);

    // lumières : le Soleil, ou la Lune quand le Soleil est couché
    const ml = moonUp && mo.light ? mo.light : null;
    const mk = ml ? [0, 1, 2].map((k) => mo.irr * mo.tint[k]) : [0, 0, 0];
    const Tm = ml ? ml.sun : [0, 0, 0];
    if (sunAlt > -1 || !ml || mo.alt < -1) {
      this.sunLight.color.setRGB(T[0] * exposure, T[1] * exposure, T[2] * exposure);
      this.sunLight.intensity = sunAlt > -1 ? 1 : 0;
      this.sunLight.position.copy(sd).multiplyScalar(300);
      this.sunLight.castShadow = sunAlt > 0.2 && this.Q !== 'eco';
    } else {
      this.sunLight.color.setRGB(Tm[0] * mk[0] * exposure, Tm[1] * mk[1] * exposure, Tm[2] * mk[2] * exposure);
      this.sunLight.intensity = 1;
      this.sunLight.position.copy(dirFromAltAz(mo.alt, mo.az)).multiplyScalar(300);
      this.sunLight.castShadow = mo.alt > 0.5 && this.Q !== 'eco';
    }
    const sky = [0, 1, 2].map((k) => light.sky[k] + (ml ? ml.sky[k] * mk[k] : 0));
    const direct = [0, 1, 2].map((k) => T[k] * light.sinE + (ml ? Tm[k] * ml.sinE * mk[k] : 0));
    const hz = [0, 1, 2].map((k) => (light.horizonSun[k] + light.horizonAnti[k] * 2) / 3 + (ml ? (ml.horizonSun[k] + ml.horizonAnti[k] * 2) / 3 * mk[k] : 0));
    let kT = 1, skyE = sky, hzE = hz;
    this.cloudU.cloudOn.value = cloudField ? 1 : 0;
    if (cloudField) {
      // lumière qui éclaire les nuages : le Soleil (jusqu'au crépuscule), puis la Lune
      const cu = this.cloudMat.uniforms;
      if (sunAlt > -7 || !mo || mo.alt < -2) {
        cu.keyDir.value.copy(sd);
        cu.keyCol.value.setScalar(sunAlt > -7 ? exposure : 0);
      } else {
        cu.keyDir.value.copy(dirFromAltAz(mo.alt, mo.az));
        cu.keyCol.value.set(mo.irr * mo.tint[0] * exposure, mo.irr * mo.tint[1] * exposure, mo.irr * mo.tint[2] * exposure);
      }
      cu.skyAmb.value.set(sky[0] * exposure, sky[1] * exposure, sky[2] * exposure);
      // lumière renvoyée par le sol : seulement ce qui traverse les nuages (sonde précédente)
      const P0 = this.probe;
      const g = [0, 1, 2].map((k) => this.groundAlb * exposure * (direct[k] * P0.T + Math.PI * (sky[k] * P0.avgT + P0.avgC[k] / exposure)) / Math.PI);
      cu.gndAmb.value.set(g[0], g[1], g[2]);
      const now = performance.now();
      if (now - this.probe.t > 90) { this.probePending = false; this._cloudProbe(); } else this.probePending = true;
      const P = this.probe;
      kT = P.T;
      skyE = sky.map((v, k) => v * P.avgT + P.avgC[k] / exposure);
      hzE = hz.map((v, k) => v * P.avgT + P.avgC[k] / exposure);
      // adaptation de l'œil : on récupère une partie de la lumière perdue sous les nuages
      const lum = (c) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
      const clear = lum(direct) + Math.PI * lum(sky);
      const cloudy = lum(direct) * kT + Math.PI * lum(skyE);
      const target = Math.max(1, Math.min(1.3, Math.pow(clear / Math.max(cloudy, 1e-12), 0.25)));
      if (Math.abs(target / this.cloudExpo - 1) > 0.02) { this.cloudExpo = target; this.resky = true; }
    } else if (this.cloudExpo !== 1 && !this.cloudsActive) this.cloudExpo = 1;
    this.sunLight.intensity *= kT;
    const E = exposure * Math.PI;
    this.hemi.color.setRGB(skyE[0] * E, skyE[1] * E, skyE[2] * E);
    const groundIrr = [0, 1, 2].map((k) => 1.1 * this.groundAlb * exposure * (direct[k] * kT + skyE[k] * Math.PI));
    this.hemi.groundColor.setRGB(groundIrr[0], groundIrr[1], groundIrr[2]);
    // sol plus clair que la prairie (sable, neige, glace) : la lumière qu'il renvoie éclaire le bas du ciel
    const dA = Math.max(0, this.groundAlb - 0.2);
    this.skyMat.uniforms.gBounce.value.set(...[0, 1, 2].map((k) => dA * exposure * (direct[k] * kT + skyE[k] * Math.PI) / Math.PI));

    // brume (perspective aérienne)
    this.fog.color.setRGB(hzE[0] * exposure, hzE[1] * exposure, hzE[2] * exposure);

    // mer : reflet du ciel, du Soleil et de la Lune
    if (this.seaOn) {
      const su = this.seaU;
      su.hzCol.value.copy(this.fog.color);
      su.zenCol.value.setRGB(skyE[0] * exposure, skyE[1] * exposure, skyE[2] * exposure);
      const irr = [0, 1, 2].map((k) => exposure * (direct[k] * kT + skyE[k] * Math.PI));
      const tn = this.seaTint || [1, 1, 1];
      su.deepCol.value.setRGB(irr[0] * 0.004 * tn[0], irr[1] * 0.017 * tn[1], irr[2] * 0.03 * tn[2]);
      // écume et brume : du blanc éclairé par le Soleil et le ciel
      this._irr = irr;
      this._tintFx();
      su.sunDir.value.copy(sd);
      const sv = sunAlt > -1 ? kT * exposure * Math.min(1, (sunAlt + 1) / 1.5) : 0;
      su.sunCol.value.setRGB(T[0] * sv, T[1] * sv, T[2] * sv);
      if (ml && mo.alt > -1) {
        su.moonDir.value.copy(dirFromAltAz(mo.alt, mo.az));
        su.moonCol.value.setRGB(Tm[0] * mk[0] * exposure * kT, Tm[1] * mk[1] * exposure * kT, Tm[2] * mk[2] * exposure * kT);
      } else su.moonCol.value.setRGB(0, 0, 0);
    }
    // fenêtres éclairées à la tombée de la nuit
    if (this.lightU) this.lightU.night.value = smooth(-1, -7, sunAlt);
    if (this.nightMats) {
      const f = smooth(-2, -8, sunAlt);
      for (const [m, c] of this.nightMats) (m.isMeshBasicMaterial ? m.color : m.emissive).setRGB(c[0] * f, c[1] * f, c[2] * f);
    }
    if (this.winMat) {
      const f = smooth(-2, -8, sunAlt);
      this.winMat.emissive.setRGB(1.0 * f * 0.85, 0.62 * f * 0.85, 0.28 * f * 0.85);
    }

    // éclat du disque lunaire
    if (mo) {
      const portrait = this.moonView;
      let Tr = mo.trans;
      if (portrait) {
        // portrait : éclat constant ; seule la couleur suit l'atmosphère (bouton « Couleurs du ciel »)
        if (this.moonTint && mo.tintT) {
          const t = mo.tintT;
          const y = Math.max(1e-12, 0.2126 * t[0] + 0.7152 * t[1] + 0.0722 * t[2]);
          // même éclat ; plafonné pour garder le relief lisible à l'horizon
          const n = Math.max(y, Math.max(t[0], t[1], t[2]) / 1.7);
          Tr = [t[0] / n, t[1] / n, t[2] / n];
          // en plein jour, le bleu du ciel se mêle à la lumière de la Lune
          const w = 0.55 * Math.min(1, Math.max(0, (sunAlt + 2) / 12)) * Math.min(1, Math.max(0, mo.alt / 8));
          const B = [0.86, 0.98, 1.22];
          Tr = Tr.map((v, i) => v * (1 - w) + B[i] * w);
        } else Tr = [1, 1, 1];
      }
      const base = portrait ? 1 : (0.12 / Math.PI) * exposure;
      const mu = this.moonUniforms;
      mu.radScale.value.set(base * Tr[0] * mo.tint[0], base * Tr[1] * mo.tint[1], base * Tr[2] * mo.tint[2]);
      mu.surge.value = mo.surge;
      const a = mo.phaseAngle * D2R;
      // lumière cendrée : en vue Lune, seulement avec « Couleurs réalistes » (sinon la face sombre reste noire, sans voile)
      mu.esScale.value = portrait && !this.moonTint ? 0 : 1.0e-4 * Math.pow((1 - Math.cos(a)) / 2, 1.5);
      mu.fade.value = portrait && this.moonTint && mo.alt < -0.3 ? 0.3 : 1;
      const lumS = 0.2126 * mu.radScale.value.x + 0.7152 * mu.radScale.value.y + 0.0722 * mu.radScale.value.z;
      mu.vmax.value = Math.max(1e-9, lumS * 1.3 * mo.surge * (1 + 0.5 * Math.sin(a)) + lumS * mu.esScale.value);
      mu.radScale.value.multiplyScalar(1 / mu.vmax.value);
      // halo visible quand la Lune est bien plus lumineuse que le ciel (la nuit)
      const disp = Math.min(mu.vmax.value, 1.15) * Math.sqrt(Math.max(0, 1 - Math.cos(Math.PI - a)) / 2);
      mu.glare.value = mu.vmax.value > 2 ? disp * Math.min(1, Math.log10(mu.vmax.value / 2) / 2) : 0;
      if (portrait) { mu.vmax.value = 100; mu.glare.value = 0; }
    }

    // étoiles
    this.lst = lst;
    this.lat = lat;
    this.starUniforms.lst.value = lst;
    this.starUniforms.lat.value = lat;
    this._limBase = starsOn ? limMag : -5;
    this.starUniforms.limMag.value = this._limBase + this._zoomBoost();
    this.planetLim.value = args.planetsOn ? limMag : -5;
    this.lineUniforms.alpha.value = linesOn ? Math.max(0, Math.min(1, (limMag - 1.5) / 3)) * 0.35 : 0;

    // soleil-objet (vue dôme)
    const sunCol = new THREE.Color().setRGB(2.2 * (T[0] / mx), 2.2 * (T[1] / mx) * 0.97, 2.2 * (T[2] / mx) * 0.85);
    this.sunMat.color.copy(sunCol);
    this.sunGlow.material.color.copy(sunCol);
    this.sunBall.position.copy(sd).multiplyScalar(R);
    this.sunGlow.position.copy(this.sunBall.position);
    this.sunBall.visible = this.sunGlow.visible = sunAlt > -2;
    const rp = this.sunRay.geometry.attributes.position;
    rp.setXYZ(0, 0, this.floorY() + 8, 0);
    rp.setXYZ(1, this.sunBall.position.x, this.sunBall.position.y, this.sunBall.position.z);
    rp.needsUpdate = true;
    this.sunRay.computeLineDistances();
    this.sunRay.visible = sunAlt > 0;
  }

  setPath(alts, azs, step) {
    // segments au-dessus de l'horizon uniquement
    const pts = [], cols = [];
    const v = new THREE.Vector3(), w = new THREE.Vector3();
    // point exact où la trajectoire coupe l'horizon (le jour et la nuit s'y raccordent sans coude)
    const cross = (i, out) => {
      const a0 = alts[i - 1], a1 = alts[i];
      const t = a0 / (a0 - a1);
      let dz = azs[i] - azs[i - 1];
      if (dz > 180) dz -= 360; else if (dz < -180) dz += 360;
      return dirFromAltAz(0, azs[i - 1] + dz * t, out).multiplyScalar(R * 0.995);
    };
    for (let i = 1; i < alts.length; i++) {
      const a0 = alts[i - 1], a1 = alts[i];
      if (a0 < 0 && a1 < 0) continue;
      if (a0 < 0) cross(i, v); else dirFromAltAz(a0, azs[i - 1], v).multiplyScalar(R * 0.995);
      if (a1 < 0) cross(i, w); else dirFromAltAz(a1, azs[i], w).multiplyScalar(R * 0.995);
      pts.push(v.x, v.y, v.z, w.x, w.y, w.z);
      cols.push(1.6, 1.25, 0.5, 1.6, 1.25, 0.5);
    }
    this.pathGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    this.pathGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    this.pathGeo.computeBoundingSphere();
    // la nuit : pointillés sous l'horizon
    const np = [];
    let run = 0;
    for (let i = 1; i < alts.length; i++) {
      const a0 = alts[i - 1], a1 = alts[i];
      if (a0 >= 0 && a1 >= 0) { run = 0; continue; }
      if (a0 >= 0) run = 0; // la nuit commence : le pointillé part exactement de l'horizon
      run++;
      if (run % 4 > 1) continue;
      if (a0 >= 0) cross(i, v); else dirFromAltAz(a0, azs[i - 1], v).multiplyScalar(R * 0.995);
      if (a1 >= 0) cross(i, w); else dirFromAltAz(a1, azs[i], w).multiplyScalar(R * 0.995);
      np.push(v.x, v.y, v.z, w.x, w.y, w.z);
    }
    this.nightPathGeo.setAttribute('position', new THREE.Float32BufferAttribute(np, 3));
    this.nightPathGeo.computeBoundingSphere();
    // points aux heures pleines
    const hp = [];
    this.hourPoints = [];
    const per = Math.round(60 / step);
    for (let i = 0; i < alts.length; i += per) {
      if (alts[i] > 0.3) {
        dirFromAltAz(alts[i], azs[i], v).multiplyScalar(R * 0.995);
        hp.push(v.x, v.y, v.z);
        this.hourPoints.push({ pos: v.clone(), hour: Math.round((i * step) / 60) });
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(hp, 3));
    this.hourDots.geometry.dispose();
    this.hourDots.geometry = g;
  }

  setView(view) {
    this.view = view;
    const dome = view === 'dome';
    this.moonView = view === 'moon';
    const pu = this.postMat.uniforms;
    if (!this._bgDef) this._bgDef = [pu.bgTop.value.clone(), pu.bgBottom.value.clone()];
    if (this.moonView) { pu.bgTop.value.set(0.035, 0.04, 0.055); pu.bgBottom.value.set(0.01, 0.012, 0.018); }
    else { pu.bgTop.value.copy(this._bgDef[0]); pu.bgBottom.value.copy(this._bgDef[1]); }
    pu.noShift.value = this.moonView ? 1 : 0;
    this.shadowDirty = true;
    this.domeGroup.visible = dome;
    this.domeAmbient.intensity = dome ? 0.35 : 0;
    this.grass.visible = !dome;
    this.scene.fog = dome ? null : this.fog;
    this.skyMat.side = dome ? THREE.FrontSide : THREE.BackSide;
    this.skyMat.transparent = dome;
    this.skyMat.premultipliedAlpha = true;
    this.skyMat.uniforms.opacity.value = dome ? 0.62 : 1;
    this.skyMat.uniforms.domeMode.value = dome ? 1 : 0;
    this.skyMat.needsUpdate = true;
    this.trees.children.forEach((t) => t.scale.setScalar(t.userData.base * (dome ? t.userData.domeK || 2.2 : 1)));
    this.cshU.domeClip.value = dome ? R * 1.002 : 0; // en vue Dôme, rien ne dépasse du disque
    this._syncSea();
    this._pxSync();
  }

  resize(w, h) {
    // redimensionner la toile efface et réalloue l'image (coûteux sur iPhone) : seulement si la taille change vraiment
    const key = w + 'x' + h + '@' + this.renderer.getPixelRatio();
    if (key === this._sizeKey) return;
    this._sizeKey = key;
    this.renderer.setSize(w, h, false);
    const pr = this.renderer.getPixelRatio();
    this.rt.setSize(Math.max(1, Math.round(w * pr)), Math.max(1, Math.round(h * pr)));
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this._pxSync();
  }

  _zoomBoost() {
    if (this.view !== 'field' || this._limBase == null || this._limBase < 1) return 0;
    return 2.6 * Math.log10(Math.max(1, 30 / this.look.fov));
  }
  updateCamera() {
    const cam = this.camera;
    const W = this.canvas.clientWidth, H = this.canvas.clientHeight;
    // espace libre entre les menus du haut et le panneau du bas
    const top = this.topInset || 0, bot = this.bottomInset || 0;
    const freeTop = top, freeBot = Math.max(top + 50, H - bot);
    const freeCenter = (freeTop + freeBot) / 2;
    cam.clearViewOffset();
    cam.aspect = W / H;
    let shift = 0; // décalage vertical (px) du centre de l'image
    // décalage horizontal : sur iPad en paysage, la barre latérale occupe la gauche
    const left = Math.min(W * 0.5, this.leftInset || 0);
    let shiftX = this.view === 'field' && this.sensorMode ? 0 : left / 2;
    if (this.view === 'moon') {
      // la Lune en grand, au centre de l'espace libre
      const m = this.moon || { alt: 30, az: 180, semi: 0.259 };
      cam.position.set(0, this.eyeHeight, 0);
      const d = dirFromAltAz(m.alt, m.az);
      cam.up.set(0, 1, 0);
      cam.lookAt(cam.position.clone().add(d));
      const rho = 0.75 * D2R * (m.semi / 0.259);
      const right = Math.min(W * 0.6, this.rightInset || 0);
      const Dpx = 0.74 * Math.min(W - left - right, freeBot - freeTop) * this.moonZoom;
      shiftX = (left - right) / 2;
      cam.fov = (2 * Math.atan((Math.tan(rho) * H) / Dpx)) / D2R;
      cam.updateProjectionMatrix();
      shift = freeCenter - H / 2;
    } else if (this.view === 'field') {
      cam.fov = this.look.fov;
      // en zoomant, on voit des étoiles plus faibles (comme avec des jumelles)
      if (this._limBase != null) this.starUniforms.limMag.value = this._limBase + this._zoomBoost();
      cam.position.set(0, this.eyeHeight, 0);
      cam.up.set(0, 1, 0);
      if (this.sensorMode && this.sensorQ) {
        // suivi réaliste : la caméra prend directement l'orientation du téléphone (aucun blocage, même au zénith)
        cam.quaternion.copy(this.sensorQ);
      } else {
        const d = dirFromAltAz(this.look.pitch, this.look.yaw);
        cam.lookAt(cam.position.clone().add(d));
      }
      cam.updateProjectionMatrix();
      shift = this.sensorMode ? 0 : freeCenter - H / 2;
    } else {
      cam.fov = 40;
      cam.up.set(0, 1, 0);
      const target = new THREE.Vector3(0, R * 0.3, 0);
      const dir = dirFromAltAz(this.orbit.el, this.orbit.az);
      let dist = this._domeDist || 3 * R;
      const pad = 12;
      let box = null;
      // ajuste la distance pour que tout le dôme tienne dans l'espace libre
      for (let i = 0; i < 4; i++) {
        cam.position.copy(dir).multiplyScalar(dist).add(target);
        cam.lookAt(target);
        cam.updateProjectionMatrix();
        cam.updateMatrixWorld();
        box = this._domeBox(W, H);
        const k = Math.max((box.maxX - box.minX) / (W - left - 2 * 26), (box.maxY - box.minY) / (freeBot - freeTop - 2 * pad));
        dist *= 1 + (k - 1) * 0.95;
      }
      this._domeDist = dist;
      cam.position.copy(dir).multiplyScalar(dist * this.orbit.zoom).add(target);
      cam.lookAt(target);
      cam.updateProjectionMatrix();
      shift = freeCenter - (box.minY + box.maxY) / 2;
      shiftX = left / 2 + W / 2 - (box.minX + box.maxX) / 2;
    }
    // déplace le centre de l'image sans changer l'échelle
    const a = Math.abs(shift), ax = Math.abs(shiftX);
    if ((a > 0.5 || ax > 0.5) && H > 0) {
      const F = H + 2 * a, FW = W + 2 * ax;
      const fovH = cam.fov;
      cam.fov = (2 * Math.atan(Math.tan((fovH * D2R) / 2) * (F / H))) / D2R;
      cam.setViewOffset(FW, F, ax - shiftX, a - shift, W, H);
    }
    cam.updateProjectionMatrix();
    // le dôme et les étoiles suivent l'observateur en vue champ
    const fieldLike = this.view !== 'dome';
    const center = fieldLike ? cam.position : new THREE.Vector3();
    this.sky.position.set(center.x, fieldLike ? center.y : 0, center.z);
    this.stars.position.copy(this.sky.position);
    this.constLines.position.copy(this.sky.position);
    this.guides.position.copy(this.sky.position);
    this.path.position.copy(this.sky.position);
    this.hourDots.position.copy(this.sky.position);
    this.moonPath.position.copy(this.sky.position);
    cam.updateMatrixWorld();
    this._updateMoonMesh();
    // vue Lune : le paysage disparaît quand la Lune est sous l'horizon
    // vue Lune : portrait sur fond neutre (ni ciel, ni étoiles, ni paysage)
    const mv = this.view === 'moon';
    this.terrain && (this.terrain.visible = !mv);
    this.grass.visible = this.view === 'field';
    this.trees.visible = !mv;
    this.sea.visible = !!this.seaOn && !mv;
    if (this.farLand) this.farLand.visible = this.farLand.userData.shape === this.shape && this.view === 'field';
    if (this.cityLights) this.cityLights.visible = this.shape === 'tdc' && !mv;
    this._surfVis();
    if (this.mist) this.mist.visible = this.biome === 'T' && this.view === 'field';
    this.sky.visible = !mv;
    this.stars.visible = !mv;
    this.constLines.visible = !mv;
    this.guides.visible = this.view === 'field';
    this.path.visible = this.pathOn !== false && !mv;
    this.hourDots.visible = this.pathOn !== false && !mv;
    this.moonPath.visible = this.pathOn !== false && !mv;
    this.nightPath.visible = this.pathOn !== false && this.nightPathOn && !mv;
    this.nightPath.position.copy(this.sky.position);
    this.sats.visible = !mv;
    this.sats.position.copy(this.sky.position);
    this.satPath.visible = !!this._satPathOn && !mv;
    this.satPath.position.copy(this.sky.position);
    this._updateGhost();
    // caméra AR : seuls les astres et les repères restent, la vidéo de la caméra remplace le ciel et le paysage
    this.postMat.uniforms.arOut.value = this.arMode ? 1 : 0;
    if (this.arMode) {
      if (!this._arKeep) this._arKeep = new Set([this.stars, this.planets, this.constLines, this.guides, this.path, this.hourDots, this.nightPath, this.sats, this.satPath, this.ghost, this.ghostLine, this.moonMesh, this.moonPath, this.sunLight, this.sunLight.target, this.hemi, this.domeAmbient]);
      this._arHid = this._arHid || new Set();
      for (const c of this.scene.children) if (!this._arKeep.has(c) && c.visible) { c.visible = false; this._arHid.add(c); }
    } else if (this._arHid && this._arHid.size) {
      for (const c of this._arHid) c.visible = true;
      this._arHid.clear();
      this._surfVis();
      if (this.farLand) this.farLand.visible = this.farLand.userData.shape === this.shape && this.view === 'field';
    }
  }

  // boîte (px) occupée à l'écran par le dôme et sa maquette
  _domeBox(W, H) {
    if (!this._domePts) {
      this._domePts = [];
      for (let az = 0; az < 360; az += 20) {
        for (const alt of [0, 20, 45, 70]) this._domePts.push(dirFromAltAz(alt, az).multiplyScalar(R));
        this._domePts.push(dirFromAltAz(0, az).multiplyScalar(R).setY(this.skirtY));
      }
      this._domePts.push(new THREE.Vector3(0, R, 0));
    }
    const v = new THREE.Vector3();
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    for (const p of this._domePts) {
      v.copy(p).project(this.camera);
      const x = (v.x * 0.5 + 0.5) * W, y = (-v.y * 0.5 + 0.5) * H;
      minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    }
    return { minX, maxX, minY, maxY };
  }

  project(worldPos, out) {
    const v = worldPos.clone().project(this.camera);
    out.x = (v.x * 0.5 + 0.5);
    out.y = (-v.y * 0.5 + 0.5);
    out.visible = v.z > -1 && v.z < 1;
    return out;
  }

  // Direction d'un point céleste dans le repère de la caméra (x droite, y haut, z vers l'arrière)
  skyDirCamera(altDeg, azDeg) {
    const v = dirFromAltAz(altDeg, azDeg).applyQuaternion(this.camera.quaternion.clone().invert());
    return { x: v.x, y: v.y, z: v.z };
  }

  // Position écran (0..1) d'un point céleste
  // vue Lune : position à l'écran (0..1) d'un point de la surface (latitude, longitude sélénographiques)
  // nord lunaire en haut, face visible au centre ; z > 0 : point tourné vers nous
  moonDisc() {
    const u = this.moonUniforms;
    if (!u || !this.moonMesh.visible) return null;
    const c = u.center.value, r = u.size.value / 4;
    const p0 = c.clone().project(this.camera), p1 = c.clone().addScaledVector(u.axR.value, r).project(this.camera);
    const W = this.canvas.clientWidth, H = this.canvas.clientHeight;
    return { cx: (p0.x * 0.5 + 0.5) * W, cy: (-p0.y * 0.5 + 0.5) * H, r: Math.abs(p1.x - p0.x) * 0.5 * W };
  }

  // suivi réaliste : rapproche en douceur l'orientation affichée de celle du téléphone.
  // Lissage adaptatif : fort quand le téléphone est presque immobile (aucun tremblement),
  // quasi nul quand il bouge (aucun retard). Renvoie true si l'image doit être redessinée.
  stepSensor(b, dt) {
    if (!b) return false;
    const m = this._sm || (this._sm = new THREE.Matrix4());
    const tq = this._sTarget || (this._sTarget = new THREE.Quaternion());
    m.makeBasis(new THREE.Vector3(...b.x), new THREE.Vector3(...b.y), new THREE.Vector3(...b.z));
    tq.setFromRotationMatrix(m).normalize();
    if (!this.sensorQ) { this.sensorQ = tq.clone(); this._syncLook(); return true; }
    const q = this.sensorQ;
    if (q.dot(tq) < 0) tq.set(-tq.x, -tq.y, -tq.z, -tq.w); // même hémisphère : interpolation par le plus court chemin
    const ang = q.angleTo(tq) * R2D;
    if (ang < 0.004) return false;
    // vitesse apparente → constante de lissage (1/s)
    const rate = 7 + 70 * Math.min(1, ang / 2.5);
    const k = 1 - Math.exp(-rate * Math.max(0.001, dt));
    q.slerp(tq, k);
    this._syncLook();
    return true;
  }
  resetSensor() { this.sensorQ = null; }
  // garde look (direction / hauteur / rotation) cohérent pour les étiquettes, les flèches et le retour au mode normal
  _syncLook() {
    const f = new THREE.Vector3(0, 0, -1).applyQuaternion(this.sensorQ);
    const alt = Math.asin(Math.max(-1, Math.min(1, f.y))) * R2D;
    const L = this.look;
    if (Math.abs(f.y) < 0.9995) L.yaw = ((Math.atan2(f.x, -f.z) * R2D) % 360 + 360) % 360;
    L.pitch = alt;
    const u = new THREE.Vector3(0, 1, 0).applyQuaternion(this.sensorQ);
    const r = new THREE.Vector3(1, 0, 0).applyQuaternion(this.sensorQ);
    // rotation de l'écran par rapport à la verticale
    const up0 = new THREE.Vector3(0, 1, 0).sub(f.clone().multiplyScalar(f.y));
    L.roll = up0.lengthSq() > 1e-6 ? Math.atan2(-up0.dot(r), up0.dot(u)) * R2D : (L.roll || 0);
  }

  skyPointScreen(altDeg, azDeg, radiusFactor = 0.97) {
    const p = dirFromAltAz(altDeg, azDeg).multiplyScalar(R * radiusFactor).add(this.sky.position);
    const v = p.clone().project(this.camera);
    // derrière la caméra ?
    const toP = p.clone().sub(this.camera.position);
    const fwd = new THREE.Vector3();
    this.camera.getWorldDirection(fwd);
    const front = toP.dot(fwd) > 0;
    return { x: v.x * 0.5 + 0.5, y: -v.y * 0.5 + 0.5, visible: front && Math.abs(v.x) < 1.2 && Math.abs(v.y) < 1.2 };
  }

  // nuages : recalculés seulement si la vue, l'heure ou le réglage changent
  // empreinte de tout ce qui change l'image des nuages : on ne recalcule que si elle change
  _cloudStateSig() {
    const u = this.cloudMat.uniforms;
    let a = [u.uQ.value];
    for (const k of ['lGeo', 'lWind']) for (const v of u[k].value) a.push(v.x, v.y, v.z, v.w);
    for (const k of ['flat1', 'flat2']) { const v = u[k].value; a.push(v.x, v.y, v.z); }
    for (const k of ['keyDir', 'keyCol', 'skyAmb', 'gndAmb']) { const v = u[k].value; a.push(v.x, v.y, v.z); }
    return a.map((x) => Math.round(x * 2e4)).join(',');
  }

  _renderClouds() {
    const on = this.cloudsActive && this.view === 'field' && this.noiseRT;
    this.cloudU.cloudOn.value = on ? 1 : 0;
    this.skyMat.uniforms.shaftK.value = 0;
    this.cshU.cshOn.value = 0;
    if (!on) { this.cloudU.cloudTex.value = this.cloudBlank; this.refining = false; return; }
    const r = this.renderer;
    if ((this.resky || (this.probePending && performance.now() - this.probe.t > 90)) && this._lastArgs) {
      this.resky = false;
      this.setSky(this._lastArgs);
    }
    const W = this.canvas.clientWidth, H = this.canvas.clientHeight;
    const q = this.cloudQ, high = q === 'high';
    const cw = Math.max(16, Math.round(W * this.cloudScale)), ch = Math.max(16, Math.round(H * this.cloudScale));
    if (this.cloudRT.width !== cw || this.cloudRT.height !== ch) { this.cloudRT.setSize(cw, ch); this.cloudSig = null; }
    const cam = this.camera;
    const cs = this._cloudStateSig();
    if (cs !== this._cloudState) { this._cloudState = cs; this.cloudVer++; }
    const sig = cam.matrixWorld.elements.join(',') + cam.projectionMatrix.elements.join(',') + this.cloudVer;
    const u = this.cloudMat.uniforms;
    const prev = r.getRenderTarget();
    if (sig !== this.cloudSig) {
      // image qui bouge : calcul rapide en basse résolution
      this.cloudSig = sig;
      u.projInv.value.copy(cam.projectionMatrixInverse);
      u.camWorld.value.copy(cam.matrixWorld);
      u.phaseN.value = 0; u.passJit.value = 0; u.uvJit.value.set(0, 0);
      this.cloudMat.blending = THREE.NoBlending;
      r.setRenderTarget(this.cloudRT);
      r.render(this.cloudScene, this.lutCam);
      this.acc.P = 0; this.acc.on = false;
      this.refining = q !== 'eco';
      this._passT = 0;
      // qualité adaptée à la vitesse de l'appareil
      const now = performance.now();
      // paliers fixes, changés au plus toutes les 1,5 s : la réallocation des images bloque le GPU
      if (this._cloudLast && now - this._cloudLast < 200) {
        const dt = now - this._cloudLast;
        this._cloudDt = this._cloudDt ? this._cloudDt * 0.85 + dt * 0.15 : dt;
        const L = SkyScene.CLOUD_LEVELS;
        let li = L.indexOf(this.cloudScale);
        if (li < 0) li = 2;
        if (now - (this._scaleT || 0) > 1500) {
          if (this._cloudDt > 40 && li > 0) { li--; this._scaleT = now; this._cloudDt = 25; }
          else if (this._cloudDt < 14 && li < L.length - 1) { li++; this._scaleT = now; }
          this.cloudScale = L[li];
        }
      }
      this._cloudLast = now;
      // ombres des nuages sur le sol (qualité haute)
      if (high && this.cshVer !== this.cloudVer && now - this.cshT > 80) {
        this.cshVer = this.cloudVer; this.cshT = now;
        u.shMode.value = 1;
        r.setRenderTarget(this.cshRT);
        r.render(this.cloudScene, this.lutCam);
        u.shMode.value = 0;
      }
    } else if (this.refining && this.refineReady()) {
      // image immobile : on affine, une case du motif n×n à la fois, à pleine définition
      // petites passes (1/9 ou 1/16 des points) : chaque image reste légère, un appui n'attend jamais longtemps
      const n = high ? 4 : 3, n2 = n * n;
      // appareil lent (passe trop longue) : un seul tour d'affinage
      const rounds = this.refineSlow ? 2 : 3;
      const tp = performance.now();
      if (this._passT && tp - this._passT < 200) {
        const dt = tp - this._passT;
        this._passDt = this._passDt ? this._passDt * 0.7 + dt * 0.3 : dt;
        if (this._passDt > 55) this.refineSlow = true;
      }
      this._passT = tp;
      const sc = high ? 1.5 : 1.0;
      const aw = Math.round(W * sc), ah = Math.round(H * sc);
      if (this.accRT.width !== aw || this.accRT.height !== ah) { this.accRT.setSize(aw, ah); this.acc.P = 0; }
      const P = this.acc.P;
      const ORDER = n === 3 ? [0, 4, 8, 2, 6, 1, 5, 7, 3] : [0, 10, 2, 8, 5, 15, 7, 13, 1, 11, 3, 9, 4, 14, 6, 12];
      const round = Math.floor(P / n2);
      const ph = ORDER[P % n2], ox = ph % n, oy = Math.floor(ph / n);
      const pw = Math.ceil(aw / n), phh = Math.ceil(ah / n);
      if (this.phaseRT.width !== pw || this.phaseRT.height !== phh) this.phaseRT.setSize(pw, phh);
      u.phaseN.value = n;
      u.phaseOff.value.set(ox, oy);
      u.accSize.value.set(aw, ah);
      u.passJit.value = (round * 0.618034) % 1;
      // décalage sous le pixel (suite R2), seulement après le premier tour
      const jx = round ? ((round * 0.7548777) % 1) - 0.5 : 0, jy = round ? ((round * 0.5698403) % 1) - 0.5 : 0;
      u.uvJit.value.set(jx / aw, jy / ah);
      this.cloudMat.blending = THREE.NoBlending;
      r.setRenderTarget(this.phaseRT);
      r.render(this.cloudScene, this.lutCam);
      u.phaseN.value = 0;
      // recopie dans l'image affinée (moyenne des tours)
      const sm = this.scatterMat;
      sm.uniforms.tex.value = this.phaseRT.texture;
      sm.uniforms.n.value = n;
      sm.uniforms.off.value.set(ox, oy);
      sm.uniforms.psize.value.set(pw, phh);
      sm.blendAlpha = 1 / (round + 1);
      r.setRenderTarget(this.accRT);
      const ac = r.autoClear;
      r.autoClear = false; // les autres cases du motif doivent rester intactes
      r.render(this.scatterScene, this.lutCam);
      r.autoClear = ac;
      this.acc.P = P + 1;
      if (this.acc.P >= n2) this.acc.on = true;
      if (this.acc.P >= n2 * rounds) this.refining = false;
    }
    r.setRenderTarget(prev);
    const tex = this.acc.on ? this.accRT : this.cloudRT;
    this.cloudU.cloudTex.value = tex.texture;
    this.cloudU.cloudInv.value.set(1 / this.rt.width, 1 / this.rt.height);
    this.cloudU.cloudTexel.value.set((this.acc.on ? 0.5 : 1) / tex.width, (this.acc.on ? 0.5 : 1) / tex.height);
    this.cloudU.cloudHz.value = this.acc.on ? (high ? 5 : 3.5) : 0;
    if (high) {
      // rayons crépusculaires : moyenne de la transparence des nuages entre chaque point et le Soleil
      const sd = this._sunDirV || (this._sunDirV = new THREE.Vector3());
      sd.copy(this.cloudMat.uniforms.keyDir.value);
      const alt = Math.asin(Math.max(-1, Math.min(1, sd.y))) / D2R;
      const p = sd.clone().multiplyScalar(1000).add(cam.position).project(cam);
      const front = sd.dot(cam.getWorldDirection(new THREE.Vector3())) > 0.05;
      const k = this._lastArgs && this._lastArgs.sunAlt > -3 && front ? 0.85 * (0.6 + 0.4 * (1 - Math.min(1, Math.max(0, (alt - 5) / 35)))) * Math.min(1, (this._lastArgs.sunAlt + 3) / 4) : 0;
      if (k > 0) {
        const sw = Math.max(8, Math.round(cw * 0.5)), shh = Math.max(8, Math.round(ch * 0.5));
        if (this.shaftRT.width !== sw || this.shaftRT.height !== shh) this.shaftRT.setSize(sw, shh);
        const ssig = sig + '|' + this.acc.on;
        if (ssig !== this._shaftSig) {
          this._shaftSig = ssig;
          this.shaftMat.uniforms.cTex.value = this.cloudRT.texture;
          this.shaftMat.uniforms.sunUV.value.set(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5);
          r.setRenderTarget(this.shaftRT);
          r.render(this.shaftScene, this.lutCam);
          r.setRenderTarget(prev);
        }
        this.skyMat.uniforms.shaftTex.value = this.shaftRT.texture;
        this.skyMat.uniforms.shaftK.value = k;
      }
      this.cshU.cshOn.value = this.cshVer >= 0 ? 1 : 0;
    }
  }

  // tailles en pixels (étoiles, satellites, points des heures) selon la résolution réellement rendue
  _pxSync() {
    const pr = this.renderer.getPixelRatio() * (this._rs || 1), dome = this.view === 'dome';
    this.starUniforms.pxScale.value = pr * (dome ? 0.8 : 1);
    if (this.hourDots) this.hourDots.material.size = 7 * pr / 2 + 3;
    if (this.satPx) this.satPx.value = pr * (dome ? 0.8 : 1);
  }
  // résolution adaptative : un peu moins de points pendant un mouvement, pleine netteté à l'arrêt
  setMotion(on) {
    const pr = this.renderer.getPixelRatio();
    const s = on && pr >= 1.5 ? (this.ultra ? 0.62 : 0.7) : 1;
    if (s === this.resScale) return false;
    this.resScale = s;
    return true;
  }
  render(t) {
    this.starUniforms.time.value = t;
    const rs = this.resScale || 1;
    if (rs !== this._rs) { this._rs = rs; this._pxSync(); }
    this.seaU.time.value = t % 1000;
    if (this._spin) for (const s of this._spin) s.rotation.z = -t * 1.1 + s.userData.ph;
    if (this._beams) for (const b of this._beams) b.rotation.y = t * (b.userData.w || 0.8);
    this.updateCamera();
    this._renderClouds();
    const r = this.renderer;
    // ombres : recalculées seulement quand la lumière bouge nettement (économise le GPU)
    const L = this.sunLight;
    const dir = L.position.clone().normalize();
    const now = performance.now();
    const cs = L.castShadow && L.intensity > 0;
    if (this.shadowDirty || !this._shDir || cs !== this._shCast || (cs && (dir.dot(this._shDir) < Math.cos(0.25 * D2R) || (now - this._shT > 150 && dir.dot(this._shDir) < 0.9999999)))) {
      r.shadowMap.needsUpdate = true;
      this._shDir = dir;
      this._shCast = cs;
      this._shT = now;
      this.shadowDirty = false;
    }
    // seule une partie de l'image intermédiaire est dessinée pendant un mouvement (moins de pixels à calculer)
    const vw = Math.max(1, Math.round(this.rt.width * rs)), vh = Math.max(1, Math.round(this.rt.height * rs));
    this.rt.viewport.set(0, 0, vw, vh);
    this.rt.scissor.set(0, 0, vw, vh);
    this.rt.scissorTest = rs < 1;
    this.postMat.uniforms.uvS.value.set(vw / this.rt.width, vh / this.rt.height);
    this.cloudU.cloudInv.value.set(1 / vw, 1 / vh);
    r.setRenderTarget(this.rt);
    r.render(this.scene, this.camera);
    r.setRenderTarget(null);
    r.render(this.postScene, this.lutCam);
  }
}

function makeGlowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.18, 'rgba(255,240,200,0.55)');
  grd.addColorStop(0.45, 'rgba(255,200,120,0.15)');
  grd.addColorStop(1, 'rgba(255,180,80,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export { phaseR, phaseM };
