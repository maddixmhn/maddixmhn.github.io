/* Scroll-driven film sections: --p runs 0..1 while a .film section is pinned. */
(function () {
  "use strict";
  const films = [...document.querySelectorAll(".film")], live = new Set();
  let queued = false;
  function paint() {
    queued = false; let covered = false;
    live.forEach((f) => {
      const r = f.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      f.style.setProperty("--p", p.toFixed(4)); f.classList.toggle("second", p > 0.5); covered = covered || (r.top <= 0 && r.bottom >= innerHeight);
    });
    document.body.classList.toggle("film-on", covered);
  }
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
  const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? live.add(e.target) : live.delete(e.target))); ask(); }, { rootMargin: "20%" });
  films.forEach((f) => io.observe(f));
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);
  // The floating assistant stays out of the opening shots.
  const work = document.getElementById("studio");
  if (work) new IntersectionObserver(([e]) => document.body.classList.toggle("opening", !e.isIntersecting && e.boundingClientRect.top > 0)).observe(work);
})();
