/* The control room behind the portrait: a curved wall of live screens. GSAP moves the wall, always. */
(function () {
  "use strict";
  const wall = document.getElementById("roomWall");
  if (!wall) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches, COLS = 7, ROWS = 3, W = 300, H = 180, G = 14, ctx = [];
  for (let i = 0; i < COLS; i++) {
    const c = document.createElement("canvas"); c.width = W; c.height = ROWS * (H + G);
    c.style.transform = `translate(-50%,-50%) rotateY(${(i - (COLS - 1) / 2) * -19}deg) translateZ(-900px)`; wall.append(c); ctx.push(c.getContext("2d"));
  }
  const css = getComputedStyle(document.documentElement), noise = (x) => Math.sin(x * 1.7) * 0.5 + Math.sin(x * 0.63 + 2) * 0.32 + Math.sin(x * 3.9 + 1) * 0.18;
  let amber = "#ffc62e"; const blue = "#5fa8ff";
  const kinds = [
    (g, t, s) => { g.strokeStyle = s % 2 ? blue : amber; g.lineWidth = 2.5; g.beginPath(); for (let x = 0; x <= W; x += 6) g.lineTo(x, H * 0.55 - noise(x * 0.03 + t * 1.4 + s) * 46); g.stroke(); g.lineTo(W, H); g.lineTo(0, H); g.globalAlpha = 0.16; g.fillStyle = g.strokeStyle; g.fill(); },
    (g, t, s) => { g.fillStyle = blue; for (let i = 0; i < 16; i++) { const h = 22 + Math.abs(noise(i * 0.8 + t * 0.9 + s)) * 105; g.globalAlpha = i === (Math.floor(t * 3) + s) % 16 ? 1 : 0.5; g.fillRect(14 + i * 17.4, H - 14 - h, 11, h); } },
    (g, t, s) => { const x = W / 2, y = H / 2; g.strokeStyle = blue; g.lineWidth = 1.5; for (let r = 22; r < 84; r += 20) { g.globalAlpha = 0.45; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); } const a = t * 1.2 + s; g.globalAlpha = 0.35; g.fillStyle = blue; g.beginPath(); g.moveTo(x, y); g.arc(x, y, 80, a - 0.7, a); g.fill(); g.fillStyle = amber; for (let i = 0; i < 5; i++) { const b = i * 2.3 + s; g.globalAlpha = 0.25 + 0.75 * Math.max(0, 1 - (((a - b) % 6.283) + 6.283) % 6.283 / 4); g.beginPath(); g.arc(x + Math.cos(b) * (24 + i * 12), y + Math.sin(b) * (24 + i * 12), 3.6, 0, 7); g.fill(); } },
    (g, t, s) => { const o = t * 14; for (let i = -1; i < 11; i++) { const n = i + Math.floor(o / 17), w = 60 + Math.abs(noise(n * 1.3 + s)) * 180; g.globalAlpha = 0.75; g.fillStyle = n % 6 === 0 ? amber : "#8fb4e8"; g.fillRect(16, i * 17 + 20 - (o % 17), w, 5); } },
    (g, t, s) => { const P = []; for (let i = 0; i < 9; i++) P.push([W / 2 + Math.cos(i * 2.4 + s) * (24 + i * 13) + noise(t * 0.5 + i) * 7, H / 2 + Math.sin(i * 2.4 + s) * (12 + i * 7) + noise(t * 0.4 + i * 3) * 6]); g.strokeStyle = blue; g.lineWidth = 1.3; g.globalAlpha = 0.6; for (let i = 1; i < 9; i++) { const a = P[i], b = P[(i * 5) % i]; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); const k = (t * 0.5 + i * 0.3) % 1; g.fillStyle = amber; g.fillRect(a[0] + (b[0] - a[0]) * k - 2, a[1] + (b[1] - a[1]) * k - 2, 4, 4); } g.globalAlpha = 1; g.fillStyle = "#cfe2ff"; P.forEach((p) => { g.beginPath(); g.arc(p[0], p[1], 4, 0, 7); g.fill(); }); }
  ];
  function draw(t) {
    ctx.forEach((g, c) => { for (let r = 0; r < ROWS; r++) { const s = c * 3 + r; g.save(); g.translate(0, r * (H + G)); g.beginPath(); g.rect(0, 0, W, H); g.clip(); g.globalAlpha = 1; g.fillStyle = "#07101f"; g.fillRect(0, 0, W, H); kinds[(s * 2 + c) % kinds.length](g, t, s); g.restore(); } });
  }
  let raf = 0, last = 0;
  const loop = (n) => { raf = requestAnimationFrame(loop); if (n - last < 48) return; last = n; draw(n / 1000); };
  draw(4);
  if (still) return;
  const sway = window.gsap ? gsap.fromTo(wall, { rotateY: -7, rotateX: 1.5 }, { rotateY: 7, rotateX: -1.5, duration: 11, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true }) : null;
  new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); amber = css.getPropertyValue("--accent").trim() || amber; if (e.isIntersecting) { raf = requestAnimationFrame(loop); sway && sway.play(); } else sway && sway.pause(); }).observe(wall.parentElement);
})();
