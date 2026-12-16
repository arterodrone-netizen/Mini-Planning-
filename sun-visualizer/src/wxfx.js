// Pluie, neige et éclairs dessinés par-dessus le ciel (vue Champ, météo réaliste).
// Un simple canevas 2D : quelques centaines de traits par image, très léger.

export function initWxFx(canvas) {
  const g = canvas.getContext('2d');
  let W = 0, H = 0, dpr = 1;
  let rain = 0, snow = 0, storm = false, wind = 0, dim = 1, look = 0;
  let drops = [], flakes = [];
  let flash = 0, nextFlash = 4;
  let active = false, cleared = true;

  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    cleared = true;
  }
  const rnd = (a, b) => a + Math.random() * (b - a);
  function newDrop(top) {
    return { x: rnd(-40, W + 40), y: top ? rnd(-H * 0.2, 0) : rnd(0, H), v: rnd(900, 1400), l: rnd(12, 24), a: rnd(0.18, 0.42) };
  }
  function newFlake(top) {
    return { x: rnd(-20, W + 20), y: top ? rnd(-30, 0) : rnd(0, H), v: rnd(35, 90), r: rnd(0.8, 2.6), ph: rnd(0, 6.28), a: rnd(0.45, 0.95) };
  }

  function set(fx) {
    rain = fx ? fx.rain : 0;
    snow = fx ? fx.snow : 0;
    storm = !!(fx && fx.storm);
    wind = fx && fx.wind ? Math.max(-1, Math.min(1, fx.wind / 40)) : 0;
    dim = fx && fx.dim != null ? fx.dim : 1;
    look = fx && fx.look != null ? fx.look : 0;
    active = rain > 0 || snow > 0 || storm;
    const nd = Math.round(420 * rain), nf = Math.round(260 * snow);
    while (drops.length < nd) drops.push(newDrop(false));
    drops.length = nd;
    while (flakes.length < nf) flakes.push(newFlake(false));
    flakes.length = nf;
  }

  function frame(dt) {
    if (!active) {
      if (!cleared) { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height); cleared = true; }
      return;
    }
    cleared = false;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    // regarder vers le haut : les gouttes arrivent de face, elles paraissent plus courtes
    const up = Math.max(0, Math.min(1, (look - 35) / 50));
    const slant = 0.12 + wind * 0.25;
    if (drops.length) {
      g.lineCap = 'round';
      g.strokeStyle = 'rgb(205,215,230)';
      g.lineWidth = 1.1;
      for (const d of drops) {
        d.y += d.v * dt; d.x += d.v * slant * dt;
        if (d.y > H + 30 || d.x > W + 60) Object.assign(d, newDrop(true));
        const l = d.l * (1 - 0.7 * up);
        g.globalAlpha = d.a * dim;
        g.beginPath();
        g.moveTo(d.x, d.y);
        g.lineTo(d.x - l * slant, d.y - l);
        g.stroke();
      }
    }
    if (flakes.length) {
      g.fillStyle = '#fff';
      for (const f of flakes) {
        f.ph += dt * 1.6;
        f.y += f.v * dt; f.x += (Math.sin(f.ph) * 18 + wind * 40) * dt;
        if (f.y > H + 10) Object.assign(f, newFlake(true));
        if (f.x > W + 20) f.x -= W + 40; else if (f.x < -20) f.x += W + 40;
        g.globalAlpha = f.a * dim;
        g.beginPath();
        g.arc(f.x, f.y, f.r, 0, 6.283);
        g.fill();
      }
    }
    // orage : un éclair de temps en temps
    if (storm) {
      nextFlash -= dt;
      if (nextFlash <= 0) { flash = 1; nextFlash = rnd(5, 14); }
      if (flash > 0) {
        g.globalAlpha = Math.min(0.55, flash * 0.55) * (Math.random() > 0.3 ? 1 : 0.5);
        g.fillStyle = '#e6ecff';
        g.fillRect(0, 0, W, H);
        flash -= dt * 5;
      }
    }
    g.globalAlpha = 1;
  }

  return { set, frame, resize, get active() { return active; } };
}
