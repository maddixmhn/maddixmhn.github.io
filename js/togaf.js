/* TOGAF Standard, 10th Edition: ADM wheel. Phases can run in any order, so the ring has no arrows. */
(function () {
  "use strict";
  const host = document.getElementById("togafWheel"), panel = document.getElementById("togafPanel");
  if (!host || !panel) return;
  const P = [
    ["A", ["Architecture Vision", "چشم‌انداز معماری"], ["Vision", "چشم‌انداز"], ["Name the most valuable assets, the threat actors and the compliance drivers.", "دارایی‌های حیاتی، مهاجمان محتمل و الزام‌های انطباق مشخص می‌شوند."], ["Risk appetite and security scope", "میزان پذیرش ریسک و دامنه امنیت"]],
    ["B", ["Business Architecture", "معماری کسب‌وکار"], ["Business", "کسب‌وکار"], ["Map trust boundaries, roles and data classes onto business processes.", "مرز اعتماد، نقش‌ها و رده‌بندی داده روی فرایندهای کسب‌وکار نگاشت می‌شود."], ["Role and data classification map", "نقشه نقش‌ها و رده‌بندی داده"]],
    ["C", ["Information Systems Architectures", "معماری سیستم‌های اطلاعاتی"], ["Systems", "سیستم‌ها"], ["Design secure data flows, application controls and identity.", "جریان امن داده، کنترل‌های نرم‌افزار و هویت طراحی می‌شود."], ["Data flow and threat model", "جریان داده و مدل تهدید"]],
    ["D", ["Technology Architecture", "معماری فناوری"], ["Technology", "فناوری"], ["Set segmentation, encryption, key management and hardened baselines.", "تفکیک شبکه، رمزنگاری، مدیریت کلید و پیکربندی مقاوم تعیین می‌شود."], ["Reference security platform", "سکوی مرجع امنیت"]],
    ["E", ["Opportunities and Solutions", "فرصت‌ها و راه‌حل‌ها"], ["Solutions", "راه‌حل‌ها"], ["Group the controls into work packages and choose build, buy or reuse.", "کنترل‌ها به بسته‌های کاری تقسیم می‌شوند: ساخت، خرید یا استفاده دوباره."], ["Security work packages", "بسته‌های کاری امنیت"]],
    ["F", ["Migration Planning", "برنامه‌ریزی مهاجرت"], ["Migration", "مهاجرت"], ["Order the work by risk and record who accepts what remains.", "کارها بر اساس ریسک مرتب می‌شوند و پذیرنده ریسک باقی‌مانده ثبت می‌شود."], ["Roadmap and residual risk record", "نقشه راه و سند ریسک باقی‌مانده"]],
    ["G", ["Implementation Governance", "حاکمیت پیاده‌سازی"], ["Governance", "حاکمیت"], ["Enforce the design with gates, reviews and a secure development cycle.", "طراحی با دروازه‌های کنترل، بازبینی و چرخه توسعه امن اجرا می‌شود."], ["Compliance review and release gates", "بازبینی انطباق و دروازه انتشار"]],
    ["H", ["Architecture Change Management", "مدیریت تغییر معماری"], ["Change", "تغییر"], ["Feed new threats and incidents back into the architecture.", "تهدیدها و رخدادهای تازه به معماری برمی‌گردند."], ["Change requests and lessons learned", "درخواست تغییر و درس‌آموخته‌ها"]]
  ];
  const PRE = ["P", ["Preliminary Phase", "مرحله مقدماتی"], ["Preliminary", "مقدماتی"], ["Set the security principles, governance and the architecture team.", "اصول امنیت، حاکمیت و تیم معماری تعیین می‌شود."], ["Security principles and governance model", "اصول امنیت و مدل حاکمیت"]];
  const REQ = ["R", ["Requirements Management", "مدیریت نیازمندی‌ها"], ["Requirements", "نیازمندی‌ها"], ["Keep every security requirement, risk and control traceable through all phases.", "هر نیازمندی، ریسک و کنترل امنیتی در همه مراحل قابل رهگیری می‌ماند."], ["Traceable requirement register", "دفتر نیازمندی‌های قابل رهگیری"]];
  const ALL = [PRE, ...P, REQ], C = 330, rad = (d) => (d - 90) * Math.PI / 180;
  const at = (r, d) => [C + r * Math.cos(rad(d)), C + r * Math.sin(rad(d))].map((n) => n.toFixed(2)).join(" ");
  const sector = (r0, r1, a, b) => `M${at(r1, a)}A${r1} ${r1} 0 0 1 ${at(r1, b)}L${at(r0, b)}A${r0} ${r0} 0 0 0 ${at(r0, a)}Z`;
  const L = () => (document.documentElement.lang === "fa" ? 1 : 0);
  let on = "A", touched = false, timer = 0;

  function draw() {
    const l = L();
    host.innerHTML = `<svg viewBox="0 0 660 660" role="group" aria-label="${l ? "چرخه توسعه معماری توگاف" : "TOGAF architecture development cycle"}">
      <defs><radialGradient id="tgSun" cx="38%" cy="30%"><stop offset="0" stop-color="#fff0b8"/><stop offset=".55" stop-color="#ffc62e"/><stop offset="1" stop-color="#d98200"/></radialGradient>
      ${P.map((_, i) => { const [x, y] = at(238, i * 45).split(" "); return `<radialGradient id="tg${i}" gradientUnits="userSpaceOnUse" cx="${C}" cy="${C}" r="300"><stop offset=".45" stop-color="#8a5200"/><stop offset=".78" stop-color="#f2a90c"/><stop offset="1" stop-color="#ffd75e"/></radialGradient>`; }).join("")}</defs>
      <g class="tg-ring"><g class="tg-ticks">${Array.from({ length: 120 }, (_, i) => `<path d="M${at(i % 15 ? 316 : 310, i * 3)}L${at(324, i * 3)}"/>`).join("")}</g>
      ${P.map((p, i) => { const a = i * 45, [x, y] = at(236, a).split(" ").map(Number); return `<g class="tg-p" data-k="${p[0]}" tabindex="0" role="button" aria-label="${p[0]}: ${p[1][l]}"><path fill="url(#tg${i})" d="${sector(172, 300, a - 21.3, a + 21.3)}"/><g class="tg-t"><text x="${x}" y="${y + 6}" class="tg-l">${p[0]}</text><text x="${x}" y="${y + 32}" class="tg-n">${p[2][l]}</text></g></g>`; }).join("")}</g>
      <circle class="tg-orbit" cx="${C}" cy="${C}" r="153"/>
      <g class="tg-p tg-c" data-k="R" tabindex="0" role="button" aria-label="${REQ[1][l]}"><circle cx="${C}" cy="${C}" r="118" fill="url(#tgSun)"/><text x="${C}" y="${C - 4}" class="tg-n2">${l ? "مدیریت" : "Requirements"}</text><text x="${C}" y="${C + 24}" class="tg-n2">${l ? "نیازمندی‌ها" : "Management"}</text></g></svg>
      <button type="button" class="tg-pre" data-k="P">${PRE[1][l]}</button>`;
    show(on);
  }
  function show(k) {
    on = k; const p = ALL.find((x) => x[0] === k), l = L();
    host.querySelectorAll("[data-k]").forEach((e) => { e.classList.toggle("on", e.dataset.k === k); e.setAttribute("aria-pressed", String(e.dataset.k === k)); });
    panel.replaceChildren();
    const add = (tag, text, cls) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; panel.append(e); };
    add("h3", (k.match(/[A-H]/) ? k + ". " : "") + p[1][l]); add("p", p[3][l]); add("small", l ? "خروجی" : "Output"); add("strong", p[4][l]);
  }
  const pick = (e) => { const g = e.target.closest("[data-k]"); if (!g) return; touched = true; clearInterval(timer); panel.setAttribute("aria-live", "polite"); show(g.dataset.k); };
  host.addEventListener("click", pick);
  host.addEventListener("keydown", (e) => { if (e.target.tagName !== "BUTTON" && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pick(e); } });
  window.addEventListener("languagechange", () => setTimeout(draw));
  draw();
  // The highlight walks around the ring until the visitor picks a phase.
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) new IntersectionObserver(([en]) => {
    clearInterval(timer);
    if (en.isIntersecting && !touched) timer = setInterval(() => show(P[(P.findIndex((p) => p[0] === on) + 1) % 8][0]), 3200);
  }, { threshold: 0.3 }).observe(host);
  host.addEventListener("focusin", () => clearInterval(timer));
})();
