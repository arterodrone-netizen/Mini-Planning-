// Suivi réaliste : la vue suit l'orientation du téléphone (gyroscope + boussole).
// Repère terrestre : X vers l'est, Y vers le nord, Z vers le haut.
// L'orientation complète du téléphone (trois axes) est transmise telle quelle à la caméra :
// aucun angle intermédiaire, donc aucun blocage au zénith ni saut quand le téléphone se retourne.

const D2R = Math.PI / 180, R2D = 180 / Math.PI;
const wrap = (a) => ((a % 360) + 540) % 360 - 180;
const azOf = (v) => Math.atan2(v[0], v[1]) * R2D;

export function initOrientation() {
  const O = {
    on: false, ok: false, absolute: false,
    north: null, // décalage entre le repère des capteurs et le nord vrai (iPhone : donné par la boussole)
    user: 0, // correction manuelle (« Caler sur… »)
    X: null, Y: null, Z: null, // axes du téléphone dans le repère des capteurs (bruts)
    th: 0, // angle de l'écran (portrait, paysage)
    last: 0,
    boot: [], // premières mesures de la boussole (médiane)
    off: 0, offT: 0, // mesures de la boussole en désaccord persistant
  };

  function screenAngle() {
    const a = (screen.orientation && typeof screen.orientation.angle === 'number') ? screen.orientation.angle : (window.orientation || 0);
    return a * D2R;
  }

  // boussole : le décalage capteurs → nord est constant ; on l'estime de façon robuste
  function compass(e, d, Y) {
    const h = e.webkitCompassHeading, acc = e.webkitCompassAccuracy;
    if (acc > 35) return; // mesure peu fiable (perturbation magnétique)
    // la boussole donne le cap du dos du téléphone (tenu debout) ou de son bord haut (posé à plat) :
    // deux décalages possibles, chacun valable seulement si l'axe correspondant n'est pas vertical
    const cand = [];
    if (Math.abs(d[2]) < 0.88) cand.push(wrap(h - azOf(d)));
    if (Math.abs(Y[2]) < 0.88) cand.push(wrap(h - azOf(Y)));
    if (!cand.length) return; // téléphone vers le zénith : la boussole n'a pas de sens, on garde l'estimation
    const now = performance.now();
    if (O.north == null) {
      // démarrage : médiane de quelques mesures (on privilégie le dos du téléphone)
      O.boot.push(Math.abs(d[2]) < 0.88 ? cand[0] : cand[cand.length - 1]);
      if (O.boot.length >= 5) {
        const ref = O.boot[0];
        const v = O.boot.map((x) => ref + wrap(x - ref)).sort((a, b) => a - b);
        O.north = wrap(v[2]);
        O.ok = true;
      }
      return;
    }
    // la mesure la plus proche de l'estimation actuelle
    let n = cand[0];
    if (cand.length > 1 && Math.abs(wrap(cand[1] - O.north)) < Math.abs(wrap(cand[0] - O.north))) n = cand[1];
    const err = wrap(n - O.north);
    if (Math.abs(err) > 12) {
      // écart important : ignoré, sauf s'il persiste (dérive réelle ou mauvais départ)
      if (Math.sign(err) !== Math.sign(O.off) || !O.offT) { O.off = err; O.offT = now; }
      if (now - O.offT > 2500) { O.north = wrap(O.north + err * 0.5); O.offT = 0; }
      return;
    }
    O.offT = 0;
    // correction très lente : invisible à l'écran (≈ 4 s de constante de temps)
    O.north = wrap(O.north + err * 0.006);
  }

  function onEvent(e) {
    if (e.alpha == null || e.beta == null || e.gamma == null) return;
    const a = e.alpha * D2R, b = e.beta * D2R, g = e.gamma * D2R;
    const cA = Math.cos(a), sA = Math.sin(a), cB = Math.cos(b), sB = Math.sin(b), cG = Math.cos(g), sG = Math.sin(g);
    // colonnes de la matrice de rotation (axes du téléphone dans le repère terrestre)
    const X = [cA * cG - sA * sB * sG, sA * cG + cA * sB * sG, -cB * sG];
    const Y = [-sA * cB, cA * cB, sB];
    const Z = [cA * sG + sA * sB * cG, sA * sG - cA * sB * cG, cB * cG];
    if (typeof e.webkitCompassHeading === 'number' && e.webkitCompassHeading >= 0) {
      if (e.type !== 'deviceorientationabsolute') compass(e, [-Z[0], -Z[1], -Z[2]], Y);
    } else if (e.absolute || e.type === 'deviceorientationabsolute') {
      // Android : l'événement « absolu » est déjà rapporté au nord ; on ignore alors l'autre
      O.north = 0; O.absolute = true; O.ok = true;
    } else if (O.absolute) {
      return;
    } else if (O.north == null && O.last && performance.now() - O.first > 1200) {
      O.north = 0; // pas de boussole : il faudra caler sur un astre
    }
    if (!O.first) O.first = performance.now();
    O.X = X; O.Y = Y; O.Z = Z;
    O.th = screenAngle();
    O.last = performance.now();
  }

  // axes de l'écran (droite, haut, vers l'utilisateur) dans le repère terrestre corrigé du nord
  function frameENU() {
    if (!O.Z) return null;
    const th = O.th, c = Math.cos(th), s = Math.sin(th);
    const up = [0, 1, 2].map((k) => s * O.X[k] + c * O.Y[k]);
    const right = [0, 1, 2].map((k) => c * O.X[k] - s * O.Y[k]);
    const back = O.Z;
    const f = ((O.north || 0) + O.user) * D2R, cf = Math.cos(f), sf = Math.sin(f);
    const rot = (v) => [v[0] * cf + v[1] * sf, -v[0] * sf + v[1] * cf, v[2]];
    return { right: rot(right), up: rot(up), back: rot(back) };
  }

  return {
    get on() { return O.on; },
    get hasCompass() { return O.ok; },
    get fresh() { return !!O.Z && performance.now() - O.last < 1500; },
    // la boussole a donné un nord (ou il n'y en a pas) : la vue peut s'afficher
    get ready() { return !!O.Z && (O.north != null || performance.now() - (O.first || 0) > 1500); },
    // à appeler depuis un appui (l'iPhone demande l'autorisation des capteurs à ce moment-là)
    async start() {
      try {
        const DOE = window.DeviceOrientationEvent;
        if (!DOE) return 'unsupported';
        if (typeof DOE.requestPermission === 'function') {
          const r = await DOE.requestPermission();
          if (r !== 'granted') return 'denied';
        }
      } catch (err) { return 'denied'; }
      if (!O.on) {
        window.addEventListener('deviceorientation', onEvent);
        window.addEventListener('deviceorientationabsolute', onEvent);
      }
      O.on = true;
      return 'ok';
    },
    stop() {
      window.removeEventListener('deviceorientation', onEvent);
      window.removeEventListener('deviceorientationabsolute', onEvent);
      O.on = false; O.X = O.Y = O.Z = null; O.north = null; O.boot = []; O.first = 0; O.last = 0; O.absolute = false; O.offT = 0;
    },
    // axes de la caméra dans la scène (x est, y haut, z sud) : colonnes droite / haut / arrière
    basis() {
      const F = frameENU();
      if (!F) return null;
      const S = (v) => [v[0], v[2], -v[1]];
      return { x: S(F.right), y: S(F.up), z: S(F.back) };
    },
    // direction visée : { alt, az, roll } en degrés
    read() {
      const F = frameENU();
      if (!F) return null;
      const d = F.back.map((v) => -v), u = F.up;
      const alt = Math.asin(Math.max(-1, Math.min(1, d[2]))) * R2D;
      const az = ((azOf(d) % 360) + 360) % 360;
      let u0 = [-d[2] * d[0], -d[2] * d[1], 1 - d[2] * d[2]];
      const l = Math.hypot(...u0);
      let roll = 0;
      if (l > 1e-3) {
        u0 = u0.map((v) => v / l);
        const r0 = [d[1] * u0[2] - d[2] * u0[1], d[2] * u0[0] - d[0] * u0[2], d[0] * u0[1] - d[1] * u0[0]];
        roll = Math.atan2(-(u[0] * r0[0] + u[1] * r0[1] + u[2] * r0[2]), u[0] * u0[0] + u[1] * u0[1] + u[2] * u0[2]) * R2D;
      }
      return { alt, az, roll };
    },
    // l'utilisateur vise un astre connu : on corrige l'azimut de la boussole
    calibrate(targetAz) {
      const r = this.read();
      if (!r) return false;
      O.user = wrap(O.user + wrap(targetAz - r.az));
      return true;
    },
  };
}
