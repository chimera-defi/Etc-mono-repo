// One draw function per slide kind; registered for every slide in data.json.
(() => {
  const F = window.FILM, W = 1080, CX = 540, B = F.beat;
  const { text, circle, rr, pill, pop, out } = F;
  const num = (v, t, d = 1.0) => Math.round(v * out(t, 0, d)).toLocaleString('en-US');
  const dashed = (g, pts, color, lw, frac, phase = 0) => {
    g.save(); g.setLineDash([26, 22]); g.lineDashOffset = -phase; g.strokeStyle = color; g.lineWidth = lw; g.lineCap = 'round';
    g.beginPath();
    const n = Math.max(2, Math.round(80 * frac));
    let last;
    for (let i = 0; i < n; i++) { last = pts(frac * i / (n - 1)); i ? g.lineTo(...last) : g.moveTo(...last); }
    g.stroke(); g.restore(); return last;
  };
  const eyebrow = (g, s, p, t, bg, fg) => F.at(g, CX, 180, pop(t, 0, 0.25), -0.02, () => pill(g, s.eyebrow, 0, 0, bg, fg, 50));
  const stamp = (g, x, y, r, a, b, color, k, rot) => F.at(g, x, y, k, rot, () => {
    circle(g, 0, 0, r, null, color, 9); circle(g, 0, 0, r - 18, null, color, 4);
    text(g, a, 0, -16, r * 0.55, color, { max: r * 1.4 }); text(g, b, 0, 36, r * 0.27, color, { max: r * 1.4 });
  });

  const dark = hex => [1, 3, 5].reduce((n, i, k) => n + parseInt(hex.slice(i, i + 2), 16) * [0.3, 0.59, 0.11][k], 0) < 140;

  const kinds = {
    cover(g, s, p, t) {
      F.photo(g, s.image, 0, 0, W, 1920) && (g.fillStyle = 'rgba(242,232,213,.78)', g.fillRect(0, 0, W, 1920));
      const beat = 1 + 0.025 * Math.exp(-((t % B) / 0.12));
      pill(g, s.eyebrow, CX, 250, p.ink, p.cream, 46);
      F.at(g, CX, 520, beat, -0.04, () => text(g, s.title, 0, 0, 330, p.accent, { max: 960 }));
      F.at(g, CX, 810, beat, 0, () => text(g, s.year, 0, 0, 300, p.ink));
      s.tagline.forEach((l, i) => text(g, l, CX, 1045 + i * 105, 96, p.accent2));
      const path = u => [110 + 860 * u, 1350 - 130 * Math.sin(u * Math.PI * 1.6)];
      const end = dashed(g, path, p.ink, 9, 0.15 + 0.85 * out(t, 0, 2.6), t * 90);
      circle(g, ...end, 30, p.accent, p.ink, 8);
      const [a, b] = s.stampTop.split(' '), [c, d] = s.stampBottom.split(' ');
      stamp(g, 270, 1600, 130, a, b, p.accent2, pop(t, B), -0.2 + 0.03 * Math.sin(t * 5));
      stamp(g, 810, 1600, 130, c, d, p.accent, pop(t, 2 * B), 0.18 - 0.03 * Math.sin(t * 5));
      text(g, s.routeLabel, CX, 1765, 44, p.ink);
    },
    countries(g, s, p, t) {
      eyebrow(g, s, p, t, p.accent, p.bg);
      F.at(g, CX, 510, pop(t, 0, 0.35), 0, () => text(g, num(s.value, t), 0, 0, 430, p.ink));
      text(g, s.label, CX, 795, 150, p.accent);
      s.codes.forEach((c, i) => {
        const x = 195 + (i % 4) * 230, y = 1010 + Math.floor(i / 4) * 205;
        const col = [p.accent, p.accent2, p.pop][i % 3], rot = FK.hash(i, 3) * 0.5 - 0.25;
        F.at(g, x, y, pop(t, i * B / 4 + 0.2, 0.22), rot, () => {
          if (i % 2) rr(g, -92, -68, 184, 136, 18, null, col, 9); else circle(g, 0, 0, 88, null, col, 9);
          text(g, c, 0, 4, 80, col);
        });
      });
      text(g, s.sub, CX, 1640, 62, p.ink);
      F.at(g, CX, 1755, pop(t, 4 * B), 0, () => pill(g, s.pill, 0, 0, p.pop, p.bg, 46));
    },
    km(g, s, p, t) {
      eyebrow(g, s, p, t, p.ink, p.cream);
      text(g, num(s.value, t, 1.5), CX, 500, 340, p.ink, { max: 980 });
      text(g, s.label, CX, 762, 140, p.cream);
      const cy = 1150, r = 285;
      circle(g, CX, cy, r, p.accent2, p.ink, 10);
      g.save(); g.beginPath(); g.arc(CX, cy, r - 6, 0, 7); g.clip();
      g.strokeStyle = p.accent; g.lineWidth = 5; g.globalAlpha = 0.55;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6 * Math.PI + t * 0.5) % Math.PI;
        g.beginPath(); g.ellipse(CX, cy, Math.abs(Math.cos(a)) * r, r, 0, 0, 7); g.stroke();
      }
      for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(CX - r, cy + i * 120); g.lineTo(CX + r, cy + i * 120); g.stroke(); }
      g.restore();
      const orbit = u => [CX + 410 * Math.cos(Math.PI * (1 - u)), cy + 100 - 360 * Math.sin(Math.PI * u)];
      const pt = dashed(g, orbit, p.cream, 12, Math.max(0.02, out(t, 0.2, 2.2)), t * 80);
      circle(g, ...orbit(0), 24, p.cream, p.ink); circle(g, ...pt, 34, p.accent, p.ink, 9);
      text(g, s.startLabel, 130, 1330, 48, p.ink, { max: 200 });
      text(g, s.endLabel, 945, 1330, 48, p.ink, { max: 260 });
      s.sub.forEach((l, i) => text(g, l, CX, 1555 + i * 82, 74, p.ink));
      F.at(g, CX, 1755, pop(t, 3 * B), 0, () => pill(g, s.pill, 0, 0, p.ink, p.accent, 46));
    },
    objects(g, s, p, t) {
      eyebrow(g, s, p, t, p.pop, p.bg);
      text(g, num(s.value, t), CX, 475, 330, p.accent);
      text(g, s.label, CX, 700, 132, p.ink);
      for (let i = 0; i < 12; i++) {
        const x = 220 + (i % 3) * 320, y = 885 + Math.floor(i / 3) * 207;
        const rot = FK.hash(i, 9) * 0.16 - 0.08 + 0.012 * Math.sin(t * 3 + i);
        F.at(g, x, y, pop(t, i * B / 4 + 0.25, 0.22), rot, () => {
          rr(g, -135, -95, 270, 195, 10, p.cream);
          g.save(); g.translate(-122, -83);
          if (!F.photo(g, (s.images || [])[i], 0, 0, 244, 160)) {
            g.beginPath(); g.rect(0, 0, 244, 160); g.clip(); F.snap(g, i, 244, 160, p);
          }
          g.restore();
        });
      }
      text(g, s.sub, CX, 1665, 52, p.ink);
      F.at(g, CX, 1765, pop(t, 4 * B), 0, () => pill(g, s.pill, 0, 0, p.accent2, p.bg, 36));
    },
    topdrop(g, s, p, t) {
      g.save(); g.translate(CX, 850); g.globalAlpha = 0.35;
      for (let i = 0; i < 16; i++) { g.rotate(Math.PI / 8); g.fillStyle = p.cream; g.beginPath(); g.moveTo(0, 0); g.lineTo(1300, -100 + t * 6); g.lineTo(1300, 100); g.fill(); }
      g.restore();
      eyebrow(g, s, p, t, p.ink, p.bg);
      F.at(g, CX, 800, 0.9 + 0.08 * pop(t, 0, 0.4) + t * 0.008, -0.045 + 0.012 * Math.sin(t * 2), () => {
        rr(g, -400, -490, 800, 990, 14, p.cream, p.ink, 8);
        g.save(); g.translate(-360, -450);
        if (!F.photo(g, s.image, 0, 0, 720, 790)) {
          g.beginPath(); g.rect(0, 0, 720, 790); g.clip();
          g.fillStyle = p.accent2; g.fillRect(0, 0, 720, 790);
          circle(g, 560, 170, 105, p.bg);
          [[0, 330, 190], [180, 270, 170], [340, 360, 200], [530, 300, 200]].forEach(([x, y, w], i) => {
            g.fillStyle = [p.cream, p.accent, p.shade, p.pop][i]; g.fillRect(x, y, w, 300);
            g.fillStyle = p.accent; g.beginPath(); g.moveTo(x - 8, y); g.lineTo(x + w / 2, y - 80); g.lineTo(x + w + 8, y); g.fill();
            g.fillStyle = p.ink; for (let k = 0; k < 4; k++) g.fillRect(x + 35 + (k % 2) * 80, y + 45 + Math.floor(k / 2) * 90, 36, 55);
          });
          g.fillStyle = p.ink; g.fillRect(0, 570, 720, 220);
          rr(g, 240, 420, 240, 250, 30, p.cream, p.ink, 10);
          circle(g, 500, 535, 60, null, p.ink, 40); circle(g, 500, 535, 60, null, p.cream, 20);
          circle(g, 360, 540, 62, p.accent);
          g.strokeStyle = p.cream; g.lineWidth = 12; g.lineCap = 'round';
          for (let i = 0; i < 3; i++) {
            g.beginPath();
            for (let k = 0; k <= 12; k++) { const x = 290 + i * 70 + 20 * Math.sin(k * 0.8 + t * 5 + i), y = 390 - k * 13; k ? g.lineTo(x, y) : g.moveTo(x, y); }
            g.stroke();
          }
        }
        g.restore();
        text(g, s.caption, 0, 420, 58, p.ink, { max: 720 });
      });
      F.at(g, 880, 420, pop(t, 2 * B), 0, () => circle(g, 0, 0, 136, p.cream));
      stamp(g, 880, 420, 130, s.badge.split(' ').slice(0, 2).join(' '), s.badge.split(' ').slice(2).join(' '), p.accent, pop(t, 2 * B), 0.22);
      F.at(g, CX, 1500, pop(t, B), -0.02, () => s.title.forEach((l, i) => text(g, l, 0, i * 190, 240, p.ink)));
      F.at(g, CX, 1735, pop(t, 3 * B), 0, () => pill(g, s.sub, 0, 0, p.accent, p.cream, 52));
    },
    month(g, s, p, t) {
      eyebrow(g, s, p, t, p.ink, p.cream);
      text(g, s.title, CX, 455, 270, p.ink, { max: 960 });
      text(g, s.sub, CX, 675, 68, p.accent);
      rr(g, 60, 780, 960, 800, 40, p.cream, p.ink, 8);
      ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach((d, i) => text(g, d, 150 + i * 130, 850, 48, p.ink));
      let order = 0;
      for (let d = 1; d <= s.days; d++) {
        const c = d - 1 + s.firstWeekday, x = 150 + (c % 7) * 130, y = 970 + Math.floor(c / 7) * 130;
        const trip = s.tripDays.findIndex(([a, b]) => d >= a && d <= b);
        const k = trip < 0 ? 0 : pop(t, 0.35 + order++ * B / 4, 0.2);
        if (k > 0) circle(g, x, y, 56 * k, p[s.tripColors[trip % s.tripColors.length]]);
        text(g, String(d), x, y + 3, 52, k > 0.5 && dark(p[s.tripColors[trip % s.tripColors.length]]) ? p.cream : p.ink);
      }
      F.at(g, CX, 1715, pop(t, 4 * B), -0.025, () => pill(g, s.pill, 0, 0, p.ink, p.accent2, 66));
    },
    word(g, s, p, t) {
      eyebrow(g, s, p, t, p.accent2, p.bg);
      const line = s.ticker.join('   *   ') + '   *   ';
      g.font = '74px Anton'; const lw = g.measureText(line).width;
      [[470, 1, p.pop, p.bg], [1290, -1, p.accent, p.bg]].forEach(([y, dir, bg, fg]) => {
        g.save(); g.translate(CX, y); g.rotate(-0.05 * dir); g.fillStyle = bg; g.fillRect(-700, -65, 1400, 130);
        const off = ((t * 260 * dir) % lw + lw) % lw;
        for (let x = -700 - off; x < 700; x += lw) text(g, line, x, 5, 74, fg, { align: 'left', max: 1e5 });
        g.restore();
      });
      g.font = '330px Anton';
      const k = Math.min(1, 940 / g.measureText(s.word).width), total = g.measureText(s.word).width * k;
      let x = CX - total / 2;
      [...s.word].forEach((ch, i) => {
        g.font = '330px Anton'; const w = g.measureText(ch).width * k;
        const bounce = -36 * Math.exp(-(((t + i * 0.06) % B) / 0.13));
        F.at(g, x + w / 2, 870 + bounce, pop(t, i * 0.08, 0.3) * k, 0, () => text(g, ch, 0, 0, 330, i % 2 ? p.pop : p.ink));
        x += w;
      });
      F.at(g, CX, 1550, pop(t, 2 * B), 0, () => text(g, String(Math.round(s.count * out(t, 2 * B, 1.2))) + 'x', 0, 0, 220, p.accent));
      text(g, s.sub, CX, 1720, 52, p.ink);
      text(g, s.foot, CX, 1800, 36, p.accent2);
    },
    share(g, s, p, t) {
      for (let i = 0; i < 60; i++) {
        const x = FK.hash(i, 1) * W, y = (FK.hash(i, 2) * 1920 + t * (60 + 90 * FK.hash(i, 4))) % 1920;
        g.save(); g.translate(x, y); g.rotate(t * 2 + i); g.fillStyle = [p.accent, p.accent2, p.pop, p.blue][i % 4]; g.fillRect(-12, -7, 24, 14); g.restore();
      }
      F.at(g, CX, 960, 0.9 + 0.1 * pop(t, 0, 0.45), -0.012 * (1 - out(t, 0, 1.2)), () => {
        g.translate(-CX, -960);
        rr(g, 70, 190, 940, 1540, 44, p.cream);
        pill(g, s.brand + '  ' + s.year, CX, 285, p.ink, p.cream, 46);
        s.title.forEach((l, i) => text(g, l, CX, 440 + i * 155, 150, i ? p.accent : p.ink, { max: 850 }));
        s.stats.forEach((st, i) => {
          const x = 125 + (i % 2) * 425, y = 705 + Math.floor(i / 2) * 275;
          F.at(g, x + 202, y + 127, pop(t, 0.15 + i * B / 2, 0.25), 0, () => {
            rr(g, -202, -127, 405, 255, 26, p[st.color]);
            const fg = st.color === 'pop' ? p.ink : p.cream;
            text(g, st.value, 0, -28, 130, fg, { max: 360 }); text(g, st.label, 0, 77, 46, fg, { max: 360 });
          });
        });
        if (!F.photo(g, s.image, 125, 1295, 280, 280)) {
          rr(g, 125, 1295, 280, 280, 16, '#fff');
          g.fillStyle = p.ink;
          const n = 17, c = 14.5, ox = 142, oy = 1312;
          const finder = (i, j) => (i < 6 && j < 6) || (i > 10 && j < 6) || (i < 6 && j > 10);
          for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (!finder(i, j) && FK.hash(i * 31 + j, 7) > 0.52) g.fillRect(ox + i * c, oy + j * c, c, c);
          for (const [i, j] of [[0, 0], [12, 0], [0, 12]]) {
            const x = ox + i * c, y = oy + j * c;
            g.fillRect(x, y, 5 * c, 5 * c); g.fillStyle = '#fff'; g.fillRect(x + c, y + c, 3 * c, 3 * c);
            g.fillStyle = p.ink; g.fillRect(x + 1.6 * c, y + 1.6 * c, 1.8 * c, 1.8 * c);
          }
        }
        if (!s.image) text(g, s.qrLabel, 265, 1615, 36, p.ink);
        const pulse = 1 + 0.05 * Math.exp(-((t % B) / 0.12));
        F.at(g, 695, 1395, pulse, 0, () => pill(g, s.cta, 0, 0, p.accent, p.cream, 74));
        text(g, s.url, 695, 1535, 46, p.blue, { max: 520 });
        text(g, s.foot, CX, 1682, 34, p.ink, { max: 850 });
      });
    },
  };

  for (const s of F.data.slides) {
    const p = F.data.palettes[s.palette];
    FK.shot({ id: s.id, assets: [], draw(g, t) {
      F.bg(g, p);
      g.save(); g.textAlign = 'center';
      kinds[s.kind](g, s, p, t);
      g.restore();
    } });
  }
})();
