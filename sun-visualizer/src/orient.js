// Suivi réaliste : la vue suit l'orientation du téléphone (gyroscope + boussole).
// Repère terrestre : X vers l'est, Y vers le nord, Z vers le haut.
// Le dos du téléphone (la direction visée) donne hauteur et azimut ; le haut de l'écran donne la rotation.

const D2R = Math.PI / 180, R2D = 180 / Math.PI;
const wrap = (a) => ((a % 360) + 540) % 360 - 180;

export function initOrientation() {
  const O = {
    on: false, ok: false, absolute: false,
    north: null, // décalage entre le repère des capteurs et le nord vrai (iPhone : donné par la boussole)
    user: 0, // correction manuelle (« Caler sur… »)
    d: null, u: null, // directions visée / haut de l'écran, lissées
    last: 0,
  };

  function screenAngle() {
    const a = (screen.orientation && typeof screen.orientation.angle === 'number') ? screen.orientation.angle : (window.orientation || 0);
    return a * D2R;
  }

  function onEvent(e) {
    if (e.alpha == null || e.beta == null || e.gamma == null) return;
    const a = e.alpha * D2R, b = e.beta * D2R, g = e.gamma * D2R;
    const cA = Math.cos(a), sA = Math.sin(a), cB = Math.cos(b), sB = Math.sin(b), cG = Math.cos(g), sG = Math.sin(g);
    // colonnes de la matrice de rotation (axes du téléphone dans le repère terrestre)
    const X = [cA * cG - sA * sB * sG, sA * cG + cA * sB * sG, -cB * sG];
    const Y = [-sA * cB, cA * cB, sB];
    const Z = [cA * sG + sA * sB * cG, sA * sG - cA * sB * cG, cB * cG];
    const d = [-Z[0], -Z[1], -Z[2]];
    const th = screenAngle();
    const u = [0, 1, 2].map((k) => Math.sin(th) * X[k] + Math.cos(th) * Y[k]);
    // nord : iPhone → boussole (webkitCompassHeading) ; Android → événement « absolute »
    if (typeof e.webkitCompassHeading === 'number' && e.webkitCompassHeading >= 0 && !(e.webkitCompassAccuracy < 0)) {
      // la boussole de l'iPhone donne le cap du dos du téléphone (tenu debout) ou de son bord haut (posé à plat)
      const v = Math.abs(d[2]) < 0.8 ? d : Y;
      const n = e.webkitCompassHeading - Math.atan2(v[0], v[1]) * R2D;
      // la boussole tremble : on la lisse fortement, le gyroscope donne la fluidité
      O.north = O.north == null ? n : O.north + wrap(n - O.north) * 0.04;
      O.ok = true;
    } else if (e.absolute || e.type === 'deviceorientationabsolute') {
      O.north = 0; O.absolute = true; O.ok = true;
    } else if (O.north == null) {
      O.north = 0; // pas de boussole : il faudra caler sur un astre
    }
    const k = O.d ? 0.35 : 1;
    const mix = (p, q) => { const r = p ? p.map((v, i) => v + (q[i] - v) * k) : q.slice(); const l = Math.hypot(...r) || 1; return r.map((v) => v / l); };
    O.d = mix(O.d, d);
    O.u = mix(O.u, u);
    O.last = performance.now();
  }

  return {
    get on() { return O.on; },
    get hasCompass() { return O.ok; },
    get fresh() { return O.d && performance.now() - O.last < 1500; },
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
      O.on = false; O.d = null; O.u = null;
    },
    // direction visée : { alt, az, roll } en degrés
    read() {
      if (!O.d) return null;
      const d = O.d, u = O.u;
      const alt = Math.asin(Math.max(-1, Math.min(1, d[2]))) * R2D;
      const az = (((Math.atan2(d[0], d[1]) * R2D + (O.north || 0) + O.user) % 360) + 360) % 360;
      // rotation de l'écran autour de la direction visée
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
