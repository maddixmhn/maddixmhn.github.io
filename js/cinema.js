/* Everything here moves by itself, all the time. Nothing depends on the mouse or on scrolling.
   Each piece only rests while it is off screen. */
(function () {
  "use strict";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const seen = (el, fn, margin) => new IntersectionObserver((es) => fn(es[es.length - 1].isIntersecting), { rootMargin: margin || "0px" }).observe(el);

  /* Endless rows: a card that leaves on one side joins again on the other. */
  function flow(cards, host, speed) {
    const row = document.createElement("div"), track = document.createElement("div");
    row.className = "flow"; track.className = "flow-track"; row.dir = "ltr"; track.append(...cards); row.append(track); host.append(row);
    if (still) return;
    let x = 0, last = 0, raf = 0, hold = false, step = 0;
    const width = (el) => el.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
    const back = speed < 0, v = Math.abs(speed);
    if (back) { track.prepend(track.lastElementChild); }
    function tick(now) {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000); last = now; if (hold) return;
      if (!step) { step = width(back ? track.firstElementChild : track.firstElementChild); if (back) x = -step; }
      x += (back ? 1 : -1) * v * dt;
      if (!back && x <= -step) { x += step; track.append(track.firstElementChild); step = width(track.firstElementChild); }
      if (back && x >= 0) { track.prepend(track.lastElementChild); step = width(track.firstElementChild); x -= step; }
      track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
    }
    // Keyboard users get a row that waits for them.
    row.addEventListener("focusin", (e) => { hold = e.target.matches(":focus-visible"); if (hold) row.scrollLeft = 0; });
    row.addEventListener("focusout", () => { hold = false; });
    addEventListener("resize", () => { step = 0; });
    // Fetch and decode the pictures one by one before the row arrives, so it never stutters or shows empty frames.
    const ahead = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return; ahead.disconnect();
      for (const img of track.querySelectorAll("img")) { img.loading = "eager"; try { await img.decode(); } catch (err) { /* a missing picture must not stop the rest */ } }
    }, { rootMargin: "3000px 0px" });
    ahead.observe(row);
    seen(row, (on) => { cancelAnimationFrame(raf); if (on) { last = performance.now(); raf = requestAnimationFrame(tick); } }, "80px");
  }
  const work = document.getElementById("moreWork");
  if (work) { const c = [...work.children], half = Math.ceil(c.length / 2); work.className = "flows"; flow(c.slice(0, half), work, 46); flow(c.slice(half), work, -38); }
  const certs = document.getElementById("certGrid");
  if (certs) { const c = [...certs.children]; certs.className = "flows"; flow(c, certs, 34); }

  /* Two Nebula designs, changing by themselves. */
  document.querySelectorAll(".film").forEach((f) => {
    let timer = 0;
    seen(f, (on) => { clearInterval(timer); if (on && !still) timer = setInterval(() => f.classList.toggle("second"), 6000); });
  });
  // The 3D scene behind the page rests while an opaque full-screen part covers it.
  const solid = [...document.querySelectorAll(".film, #about")];
  addEventListener("scroll", () => document.body.classList.toggle("film-on", solid.some((f) => { const r = f.getBoundingClientRect(); return r.top <= 1 && r.bottom >= innerHeight - 1; })), { passive: true });

  /* Project screenshots change by themselves while they are on screen. */
  document.querySelectorAll("[data-shots]").forEach((el, n) => {
    const list = el.dataset.shots.split(",").map((s) => s.trim()).filter(Boolean), img = el.querySelector("img");
    if (still || list.length < 2 || !img) return;
    let i = 0, timer = 0, busy = false;
    async function next() {
      if (busy) return; busy = true;
      const src = list[(i + 1) % list.length], pre = new Image(); pre.src = src;
      try { await pre.decode(); i += 1; await img.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: "forwards" }).finished; img.src = src; img.getAnimations().forEach((a) => a.cancel()); img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420 }); } catch (e) { i += 1; }
      busy = false;
    }
    seen(el, (on) => { clearInterval(timer); if (on) timer = setInterval(next, 3000 + (n % 5) * 350); });
  });

  /* GSAP: the name turns letter by letter in 3D, and each heading on screen moves in a wave. Both repeat for ever. */
  if (window.gsap && window.SplitText && !still) {
    gsap.registerPlugin(SplitText);
    const title = document.querySelector(".gate-title");
    if (title) {
      const sp = new SplitText(title, { type: "chars", aria: "auto" });
      gsap.set(title, { perspective: 1100 });
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 2.2 });
      tl.to(sp.chars, { rotateY: 360, duration: 2.6, ease: "power3.inOut", stagger: 0.16 }).to(sp.chars, { yPercent: -9, duration: 0.7, ease: "sine.inOut", stagger: { each: 0.09, yoyo: true, repeat: 1 } }, "+=0.8").set(sp.chars, { rotateY: 0 });
      seen(title, (on) => (on ? tl.play() : tl.pause()));
    }
    let waves = [];
    const setup = () => {
      waves.forEach((w) => { w.tw.kill(); if (w.h.contains(w.sp.words[0])) w.sp.revert(); /* a translated heading already has new text */ w.io.disconnect(); });
      waves = [...document.querySelectorAll("main .section-head h2, .tg h2, .contact-panel h2, .film-copy h3, .studio h2, .sky-text h2")].map((h) => {
        // A Latin title on the Persian page keeps its own word order.
        const latin = document.documentElement.dir === "rtl" && !/[\u0600-\u06FF]/.test(h.textContent);
        h.style.direction = latin ? "ltr" : ""; h.style.textAlign = latin ? "right" : "";
        const sp = new SplitText(h, { type: "words", aria: "auto" }), parts = sp.words;
        const tw = gsap.to(parts, { yPercent: -10, duration: 0.8, ease: "sine.inOut", stagger: { each: 0.14, repeat: 1, yoyo: true }, repeat: -1, repeatDelay: 2.4, paused: true });
        const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tw.play() : tw.pause())); io.observe(h);
        return { h, sp, tw, io };
      });
    };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(setup);
    window.addEventListener("languagechange", () => setTimeout(setup, 60));
    new MutationObserver(() => setTimeout(setup, 60)).observe(document.documentElement, { attributeFilter: ["data-variant"] });
  }

  // The floating assistant stays out of the opening shots.
  const first = document.getElementById("studio");
  if (first) new IntersectionObserver(([e]) => document.body.classList.toggle("opening", !e.isIntersecting && e.boundingClientRect.top > 0)).observe(first);
})();
