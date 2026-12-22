// Shared drawing code. All copy, numbers, colours and picture paths come from data.json.
(() => {
  const get = (url, bin) => {
    const x = new XMLHttpRequest(); x.open('GET', url, false);
    if (bin) x.overrideMimeType('text/plain; charset=x-user-defined');
    x.send(); if (x.status !== 200) throw new Error('cannot load ' + url);
    return bin ? Uint8Array.from(x.responseText, c => c.charCodeAt(0) & 255) : JSON.parse(x.responseText);
  };
  const W = 1080, H = 1920;
  const F = (window.FILM = { data: get('/data.json') });
  const face = new FontFace('Anton', get('/filmkit/styles/vox_map/fonts/Anton.ttf', true).buffer);
  const ready = face.load().then(f => document.fonts.add(f));

  F.beat = 60 / F.data.music.bpm;
  F.pop = (t, at, d = 0.3) => (t < at ? 0 : FK.ease.outBack(FK.clamp((t - at) / d)));
  F.out = (t, at, d = 0.5) => FK.ease.out3(FK.clamp((t - at) / d));
  F.bg = (g, p) => { g.fillStyle = p.bg; g.fillRect(0, 0, W, H); };
  F.rr = (g, x, y, w, h, r, fill, stroke, lw = 6) => {
    g.beginPath(); g.roundRect(x, y, w, h, r);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); }
  };
  F.circle = (g, x, y, r, fill, stroke, lw = 6) => {
    g.beginPath(); g.arc(x, y, Math.max(0, r), 0, 7);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); }
  };
  // one line of type, shrunk to fit maxW so nothing clips
  F.text = (g, s, x, y, size, color, o = {}) => {
    const font = n => `${o.weight || ''} ${n}px ${o.sans ? 'Arial, sans-serif' : 'Anton'}`;
    g.font = font(size);
    const max = o.max || 940, w = g.measureText(s).width;
    if (w > max) g.font = font(size * max / w);
    g.fillStyle = color; g.textAlign = o.align || 'center'; g.textBaseline = 'middle';
    g.fillText(s, x, y);
  };
  // draw fn about (x, y) with a scale and rotation
  F.at = (g, x, y, k, rot, fn) => {
    if (k <= 0) return;
    g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); fn(g); g.restore();
  };
  F.pill = (g, s, x, y, bg, fg, size = 52) => {
    g.font = `${size}px Anton`; const w = Math.min(940, g.measureText(s).width + 90);
    F.rr(g, x - w / 2, y - size * 0.95, w, size * 1.9, size, bg);
    F.text(g, s, x, y + 3, size, fg, { max: w - 60 });
  };
  // cover-fit a user's picture into a box; returns false when the slot is empty
  F.photo = (g, path, x, y, w, h) => {
    if (!path) return false;
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
    g.translate(x, y);
    const im = F.img(path), s = Math.max(w / im.naturalWidth, h / im.naturalHeight);
    g.drawImage(im, (w - im.naturalWidth * s) / 2, (h - im.naturalHeight * s) / 2, im.naturalWidth * s, im.naturalHeight * s);
    g.restore(); return true;
  };
  const imgs = {};
  F.img = path => imgs[path];
  for (const s of F.data.slides) for (const p of [s.image, ...(s.images || [])]) {
    if (!p || imgs[p]) continue;
    const im = (imgs[p] = new Image()); im.src = '/' + p;
  }
  const all = Promise.all([ready, ...Object.values(imgs).map(i => i.decode())]);
  const load = FK.load;
  FK.load = async (a, b) => { await all; return load(a, b); };

  // twelve tiny code-drawn snapshots, used when no pictures are given
  F.snap = (g, kind, w, h, p) => {
    const sky = [p.pop, p.accent, p.accent2, p.cream];
    g.fillStyle = sky[kind % 4]; g.fillRect(0, 0, w, h);
    F.circle(g, w * (0.2 + (kind % 3) * 0.3), h * 0.28, w * 0.11, sky[(kind + 1) % 4]);
    g.fillStyle = sky[(kind + 2) % 4];
    g.beginPath(); g.moveTo(0, h);
    if (kind % 3 === 0) { g.lineTo(0, h * 0.7); g.lineTo(w * 0.35, h * 0.38); g.lineTo(w * 0.62, h * 0.7); g.lineTo(w * 0.8, h * 0.52); g.lineTo(w, h * 0.75); }
    else if (kind % 3 === 1) { for (let i = 0; i <= 10; i++) g.lineTo(w * i / 10, h * (0.68 + 0.05 * Math.sin(i * 1.9 + kind))); }
    else { for (let i = 0; i < 4; i++) { const y = h * (0.45 + ((i * 7 + kind) % 4) * 0.08); g.lineTo(w * i / 4, y); g.lineTo(w * (i + 1) / 4, y); } }
    g.lineTo(w, h); g.fill();
    g.fillStyle = '#1D1915'; F.circle(g, w * 0.7, h * 0.76, w * 0.045, '#1D1915'); g.fillRect(w * 0.665, h * 0.79, w * 0.07, h * 0.13);
  };
})();
