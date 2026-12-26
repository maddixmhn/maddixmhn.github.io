/* Studio: turns one sentence about a project into a live draft page.
   Runs fully in the browser. The draft is rendered in a sandboxed iframe with no scripts. */
(function (root) {
  "use strict";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; };
  const norm = (s) => s.toLowerCase().replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/\u200c/g, " ").replace(/\s+/g, " ").trim();

  // words: matched at a word start. bg / ink / accent. mods: default page blocks.
  const KINDS = {
    food: { words: ["restaurant", "cafe", "coffee", "food", "pizza", "bakery", "resto", "restoran", "ghahve", "ghaza", "رستوران", "کافه", "قهوه", "غذا", "شیرینی", "فست فود"], pal: ["#17110d", "#f7ece0", "#f0833a"], mods: ["menu", "booking"],
      en: ["Cafe & restaurant", "Food worth crossing town for", "Fresh menu, quick reservations and online orders in one place.", "Reserve a table"], fa: ["کافه و رستوران", "طعمی که برایش از آن سر شهر می‌آیند", "منوی تازه، رزرو سریع و سفارش آنلاین، همه یک‌جا.", "رزرو میز"] },
    clinic: { words: ["clinic", "doctor", "dentist", "dental", "medical", "health", "doktor", "pezeshk", "matab", "dandan", "کلینیک", "دکتر", "پزشک", "مطب", "دندان", "درمان", "زیبایی"], pal: ["#f3f8f8", "#0f2b33", "#0c8f8f"], mods: ["services", "booking"],
      en: ["Clinic", "Care that starts before you arrive", "Choose a service, pick a time and get your reminder.", "Book a visit"], fa: ["کلینیک", "مراقبتی که پیش از رسیدن شما شروع می‌شود", "خدمت را انتخاب کنید، وقت بگیرید و یادآوری دریافت کنید.", "گرفتن نوبت"] },
    estate: { words: ["real estate", "estate", "property", "rent", "apartment", "amlak", "melk", "املاک", "ملک", "آپارتمان", "اجاره", "مسکن"], pal: ["#f4f1ea", "#1d2a24", "#2f6b4f"], mods: ["listings", "map"],
      en: ["Real estate", "Find the place, not just the listing", "Search by area and budget, then visit the ones that fit.", "Search homes"], fa: ["املاک", "خانه را پیدا کنید، نه فقط آگهی را", "بر اساس محله و بودجه بگردید و فقط گزینه‌های مناسب را ببینید.", "جستجوی ملک"] },
    finance: { words: ["finance", "invest", "bank", "crypto", "trading", "token", "fintech", "rwa", "sarmaye", "mali", "bourse", "bazargah", "سرمایه", "مالی", "بانک", "بورس", "ارز", "رمزارز", "توکن", "بازارگاه"], pal: ["#0b1210", "#e9f3ee", "#4fd39a"], mods: ["dashboard", "steps"],
      en: ["Finance platform", "See where every unit of capital works", "Opportunities, contracts and settlement in one clear view.", "Open an account"], fa: ["پلتفرم مالی", "ببینید هر واحد سرمایه کجا کار می‌کند", "فرصت، قرارداد و تسویه در یک نمای روشن.", "افتتاح حساب"] },
    learn: { words: ["school", "course", "academy", "learn", "teacher", "education", "amoozesh", "amuzesh", "dars", "آموزش", "آکادمی", "دوره", "مدرسه", "کلاس", "درس"], pal: ["#fbf7ef", "#231f3a", "#5b4be0"], mods: ["courses", "steps"],
      en: ["Academy", "Learn it once, use it for years", "Short lessons, real exercises and a path you can follow.", "Start learning"], fa: ["آکادمی", "یک‌بار یاد بگیرید، سال‌ها استفاده کنید", "درس‌های کوتاه، تمرین واقعی و مسیری روشن.", "شروع یادگیری"] },
    travel: { words: ["travel", "tour", "hotel", "flight", "trip", "safar", "parvaz", "سفر", "تور", "هتل", "پرواز", "گردشگری"], pal: ["#0d2433", "#eef7fb", "#ffb84d"], mods: ["listings", "booking"],
      en: ["Travel", "Leave on Thursday, remember it for years", "Trips, stays and dates you can compare at a glance.", "Plan a trip"], fa: ["سفر", "پنج‌شنبه بروید، سال‌ها یادتان بماند", "سفر، اقامت و تاریخ را در یک نگاه مقایسه کنید.", "برنامه‌ریزی سفر"] },
    industry: { words: ["factory", "industrial", "construction", "repair", "manufactur", "karkhane", "sanat", "tamir", "sakhteman", "کارخانه", "صنعت", "تعمیر", "ساختمان", "تولید"], pal: ["#eceeef", "#16202a", "#d8451f"], mods: ["services", "steps"],
      en: ["Industrial services", "Built to spec. Delivered on the date.", "Send the drawing, get a quote and follow the work.", "Request a quote"], fa: ["خدمات صنعتی", "مطابق نقشه، سر موعد", "نقشه را بفرستید، قیمت بگیرید و پیشرفت کار را ببینید.", "درخواست قیمت"] },
    app: { words: ["app", "saas", "software", "dashboard", "crm", "platform", "startup", "panel", "narm afzar", "اپ", "اپلیکیشن", "نرم افزار", "پلتفرم", "داشبورد", "پنل", "استارتاپ"], pal: ["#0d0f1c", "#eceffb", "#8b9bff"], mods: ["dashboard", "steps"],
      en: ["Software", "The work, without the busywork", "Your team, your data and your tasks on one screen.", "Try it"], fa: ["نرم‌افزار", "خود کار، بدون کارهای اضافه", "تیم، داده و کارها روی یک صفحه.", "شروع کنید"] },
    shop: { words: ["shop", "store", "sell", "clothing", "fashion", "jewel", "ecommerce", "foroosh", "forosh", "lebas", "mahsool", "mahsol", "فروش", "لباس", "پوشاک", "محصول", "طلا", "مغازه"], pal: ["#f5f3f0", "#191717", "#c8324b"], mods: ["products", "pay"],
      en: ["Online store", "Made to be worn, used and kept", "Browse the collection and check out in a minute.", "Shop the collection"], fa: ["فروشگاه آنلاین", "برای استفاده ساخته شده، نه برای ویترین", "مجموعه را ببینید و در یک دقیقه خرید کنید.", "دیدن مجموعه"] },
    folio: { words: ["portfolio", "agency", "studio", "photograph", "artist", "design", "resume", "personal", "honar", "aks", "نمونه کار", "آژانس", "استودیو", "عکاس", "هنر", "طراح", "شخصی", "رزومه"], pal: ["#111111", "#f4f4f2", "#e6ff4f"], mods: ["gallery", "services"],
      en: ["Studio", "Work that explains itself", "Selected projects, the thinking behind them and a way to start.", "Start a project"], fa: ["استودیو", "کاری که خودش حرف می‌زند", "پروژه‌های منتخب، فکر پشت آن‌ها و راهی برای شروع.", "شروع پروژه"] }
  };
  const FEATURES = {
    booking: ["booking", "reserv", "appointment", "nobat", "rezerv", "رزرو", "نوبت"],
    pay: ["payment", "checkout", "pardakht", "dargah", "پرداخت", "درگاه"],
    chat: ["chat", "bot", "assistant", "ai", "hoosh", "poshtibani", "چت", "ربات", "هوش مصنوعی", "پشتیبانی"],
    map: ["map", "location", "naghshe", "نقشه", "موقعیت"],
    dashboard: ["dashboard", "report", "chart", "gozaresh", "داشبورد", "گزارش", "نمودار"],
    gallery: ["gallery", "photo", "galeri", "گالری", "عکس"]
  };
  const COLORS = [
    ["#d93a3a", ["red", "ghermez", "قرمز"]], ["#2f7de1", ["blue", "abi", "آبی"]], ["#2fa36b", ["green", "sabz", "سبز"]],
    ["#c79a3b", ["gold", "talayi", "طلایی"]], ["#e2589b", ["pink", "soorati", "sorati", "صورتی"]], ["#8a56e0", ["purple", "violet", "banafsh", "بنفش"]],
    ["#e97a2b", ["orange", "narenji", "نارنجی"]]
  ];
  const DARK = ["dark", "black", "meshki", "tarik", "مشکی", "تیره", "سیاه"], LIGHT = ["light", "white", "sefid", "roshan", "سفید", "روشن"];
  const FINGLISH = ["mikham", "mikhaym", "baraye", "vase", "yek", "ye", "ba", "bezan", "besaz", "dashte", "bashe"];
  const L = {
    en: { products: "New in", menu: "Today's menu", services: "Services", booking: "Pick a time", listings: "Selected for you", map: "Where we are", dashboard: "This month", steps: "How it works", courses: "Popular courses", gallery: "Selected work", pay: "Safe checkout", chat: "Hi, how can I help?",
      item: ["First item", "Second item", "Third item", "Fourth item"], step: ["Tell us what you need", "Review and confirm", "Follow it to the end"], pays: ["Card", "Bank transfer", "Wallet"], view: "View", nav: ["Home", "About", "Contact"], kpi: ["Active", "Completed", "Waiting"], days: ["Sat", "Sun", "Mon", "Tue", "Wed"], foot: "Draft made in Maddix Studio. Text and items are samples." },
    fa: { products: "تازه‌ها", menu: "منوی امروز", services: "خدمات", booking: "انتخاب زمان", listings: "پیشنهاد برای شما", map: "موقعیت ما", dashboard: "این ماه", steps: "روند کار", courses: "دوره‌های محبوب", gallery: "کارهای منتخب", pay: "پرداخت امن", chat: "سلام، چه کمکی از من ساخته است؟",
      item: ["مورد اول", "مورد دوم", "مورد سوم", "مورد چهارم"], step: ["نیازتان را بگویید", "بررسی و تأیید کنید", "تا پایان پیگیری کنید"], pays: ["کارت بانکی", "انتقال بانکی", "کیف پول"], view: "دیدن", nav: ["خانه", "درباره", "تماس"], kpi: ["فعال", "انجام‌شده", "در انتظار"], days: ["شنبه", "یک‌شنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه"], foot: "پیش‌نویس ساخته‌شده در استودیوی مدیکس. متن‌ها و موارد نمونه هستند." }
  };

  // Short words must match whole ("ai" is not in "email", "app" is not in "happy").
  function has(text, word) {
    const i = (" " + text).search(new RegExp("[^\\p{L}\\p{N}]" + word + (word.length <= 3 ? "(?![\\p{L}\\p{N}])" : ""), "u"));
    return i >= 0;
  }
  const any = (t, list) => list.some((w) => has(t, w));

  function nameFrom(raw) {
    const m = raw.match(/["“«']([^"”»']{2,28})["”»']/) || raw.match(/(?:called|named|be esme?|be name?|esmesh|به نام|به اسم|اسمش)\s+([\p{L}\p{N}]+)/iu);
    return m ? m[1].trim() : "";
  }

  function plan(raw, opts = {}) {
    const t = norm(raw), turn = opts.turn || 0;
    let kind = "folio", best = 0;
    for (const [k, v] of Object.entries(KINDS)) {
      const n = v.words.filter((w) => has(t, w)).length;
      if (n > best) { best = n; kind = k; }
    }
    const lang = /[\u0600-\u06ff]/.test(raw) || FINGLISH.filter((w) => has(t + " ", w)).length >= 2 ? "fa" : /[a-z]/i.test(raw) ? "en" : opts.lang || "en";
    const K = KINDS[kind];
    let [bg, ink, accent] = K.pal;
    const color = COLORS.find(([, w]) => any(t, w));
    if (color) accent = color[0];
    if (any(t, DARK)) { bg = "#0f1012"; ink = "#f2f2ef"; } else if (any(t, LIGHT)) { bg = "#fafaf8"; ink = "#17181a"; }
    else if (turn % 2) [bg, ink] = [ink, bg];
    const mods = [...K.mods];
    for (const [f, w] of Object.entries(FEATURES)) if (any(t, w) && !mods.includes(f)) mods.push(f);
    return { kind, lang, name: nameFrom(raw) || K[lang][0], label: K[lang][0], title: K[lang][1], text: K[lang][2], cta: K[lang][3], bg, ink, accent, mods, layout: (hash(t) + turn) % 3 };
  }

  function lum(hex) {
    const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  const onColor = (hex) => (lum(hex) > 0.19 ? "#101010" : "#ffffff");

  function block(mod, d) {
    const l = L[d.lang], h = `<h2>${esc(l[mod] || mod)}</h2>`;
    const cards = (cls) => `<div class="cards ${cls}">${l.item.map((x, i) => `<article><div class="pic p${i}"></div><b>${esc(x)}</b><span>${esc(l.view)}</span></article>`).join("")}</div>`;
    switch (mod) {
      case "products": case "listings": case "courses": return h + cards(mod);
      case "gallery": return h + `<div class="mosaic">${[0, 1, 2, 3, 4].map((i) => `<div class="pic p${i % 4}"></div>`).join("")}</div>`;
      case "menu": case "services": return h + `<ul class="rows">${l.item.map((x) => `<li><b>${esc(x)}</b><i></i><span>${esc(l.view)}</span></li>`).join("")}</ul>`;
      case "booking": return h + `<div class="days">${l.days.map((x, i) => `<div class="${i === 2 ? "on" : ""}"><b>${esc(x)}</b><span>10:00</span><span>12:30</span><span>17:00</span></div>`).join("")}</div>`;
      case "dashboard": return h + `<div class="dash"><div class="kpis">${l.kpi.map((x, i) => `<div><span>${esc(x)}</span><em style="width:${[82, 58, 34][i]}%"></em></div>`).join("")}</div><div class="bars">${[38, 52, 47, 66, 61, 78, 92].map((v) => `<i style="height:${v}%"></i>`).join("")}</div></div>`;
      case "steps": return h + `<ol class="steps">${l.step.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>`;
      case "pay": return h + `<div class="pays">${l.pays.map((x) => `<span>${esc(x)}</span>`).join("")}</div>`;
      case "map": return h + `<div class="map"><svg viewBox="0 0 600 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 60H600M0 140H600M90 0V200M230 0V200M390 0V200M520 0V200M0 190L600 20" /><circle cx="312" cy="100" r="13"/></svg></div>`;
      default: return "";
    }
  }

  function render(d) {
    const l = L[d.lang], rtl = d.lang === "fa";
    const body = d.mods.filter((m) => m !== "chat").map((m, i) => `<section class="b" style="--n:${i + 3}">${block(m, d)}</section>`).join("");
    return `<!doctype html><html lang="${d.lang}" dir="${rtl ? "rtl" : "ltr"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>
:root{--bg:${d.bg};--ink:${d.ink};--ac:${d.accent};--on:${onColor(d.accent)};--line:color-mix(in srgb,var(--ink) 16%,transparent);--soft:color-mix(in srgb,var(--ink) 7%,var(--bg))}
*{box-sizing:border-box;margin:0}body{background:var(--bg);color:var(--ink);font:16px/1.6 ${rtl ? "Vazirmatn,Tahoma," : ""}Inter,system-ui,sans-serif;overflow-x:hidden}
nav,.hero,.b,footer{padding-inline:clamp(20px,5vw,56px);animation:in .6s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--n)*.18s)}
@keyframes in{from{opacity:0;transform:translateY(26px)}}@keyframes grow{from{transform:scaleY(0)}}
nav{display:flex;align-items:center;gap:22px;padding-block:18px;--n:0}nav b{font-size:20px;margin-inline-end:auto}nav a{opacity:.75;font-size:14px}
.hero{--n:1;display:grid;gap:32px;align-items:center;padding-block:44px 56px}.l0 .hero{grid-template-columns:1.1fr 1fr}.l1 .hero{text-align:center;justify-items:center}.l2 .hero{grid-template-columns:1fr 1.3fr}.l2 .hero .art{order:-1}
h1{font-size:clamp(32px,6vw,62px);line-height:${rtl ? 1.3 : 1.04};letter-spacing:${rtl ? 0 : "-.03em"};max-width:14em;text-wrap:balance}.hero p{margin:16px 0 24px;opacity:.8;max-width:42ch}.l1 .hero p{margin-inline:auto}
.btn{display:inline-block;background:var(--ac);color:var(--on);padding:12px 22px;border-radius:8px;font-weight:700}
.art,.pic{background:radial-gradient(circle at 72% 28%,color-mix(in srgb,var(--ac) 88%,white) 0 13%,transparent 13.5%),linear-gradient(155deg,transparent 52%,color-mix(in srgb,var(--ink) 26%,var(--ac)) 52.4%),linear-gradient(200deg,transparent 60%,color-mix(in srgb,var(--ac) 65%,var(--bg)) 60.4%),color-mix(in srgb,var(--ac) 26%,var(--bg));border-radius:10px}
.art{width:100%;aspect-ratio:4/3}.l1 .art{aspect-ratio:21/9}
.p1{background:conic-gradient(from 210deg at 30% 100%,var(--ac) 0 40deg,color-mix(in srgb,var(--ac) 45%,var(--bg)) 40deg 90deg,color-mix(in srgb,var(--ac) 20%,var(--bg)) 90deg)}
.p2{background:repeating-linear-gradient(90deg,color-mix(in srgb,var(--ac) 70%,var(--bg)) 0 14%,color-mix(in srgb,var(--ac) 28%,var(--bg)) 14% 28%)}
.p3{background:radial-gradient(circle at 50% 115%,var(--ac) 0 42%,color-mix(in srgb,var(--ac) 45%,var(--bg)) 42.5% 62%,color-mix(in srgb,var(--ac) 20%,var(--bg)) 62.5%)}
.b{padding-block:36px;border-top:1px solid var(--line)}h2{font-size:26px;margin-bottom:18px}
.cards{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.cards .pic{aspect-ratio:4/5;margin-bottom:10px}.listings .pic,.courses .pic{aspect-ratio:3/2}.cards article{display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 8px}.cards .pic{width:100%}.cards span,.rows span{opacity:.7;font-size:14px}
.mosaic{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:130px;gap:12px}.mosaic div:first-child{grid-area:span 2/span 2}
.rows{list-style:none;padding:0}.rows li{display:flex;align-items:baseline;gap:12px;padding:13px 0}.rows i{flex:1;border-bottom:1px dotted color-mix(in srgb,var(--ink) 40%,transparent)}
.days{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}.days div{background:var(--soft);border-radius:8px;padding:12px;display:grid;gap:6px;font-size:14px}.days .on{background:var(--ac);color:var(--on)}
.dash{display:grid;grid-template-columns:1fr 2fr;gap:24px}.kpis{display:grid;gap:14px}.kpis em{display:block;height:8px;border-radius:4px;background:var(--ac);margin-top:4px}.bars{display:flex;align-items:end;gap:10px;height:190px}.bars i{flex:1;background:var(--ac);border-radius:5px 5px 0 0;transform-origin:bottom;animation:grow .8s 1s both}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;padding-inline-start:20px;font-size:18px}.steps li::marker{color:var(--ac);font-weight:800}
.pays{display:flex;flex-wrap:wrap;gap:10px}.pays span{border:1px solid var(--line);border-radius:8px;padding:10px 18px}
.map{height:200px;border-radius:10px;overflow:hidden;background:var(--soft)}.map svg{width:100%;height:100%}.map path{stroke:color-mix(in srgb,var(--ink) 25%,transparent);stroke-width:7;fill:none}.map circle{fill:var(--ac)}
footer{--n:6;border-top:1px solid var(--line);padding-block:20px 84px;font-size:13px;opacity:.8}
.chat{position:fixed;inset-block-end:18px;inset-inline-end:18px;background:var(--ac);color:var(--on);padding:11px 17px;border-radius:16px 16px 4px 16px;font-size:14px;font-weight:600;box-shadow:0 8px 24px #0003}
@media(max-width:640px){nav a{display:none}.l0 .hero,.l2 .hero,.dash,.steps{grid-template-columns:1fr}.cards,.mosaic{grid-template-columns:repeat(2,1fr)}.days{grid-template-columns:repeat(3,1fr)}.days div:nth-child(n+4){display:none}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style></head><body class="l${d.layout}"><nav><b>${esc(d.name)}</b>${l.nav.map((x) => `<a>${esc(x)}</a>`).join("")}</nav><header class="hero"><div><h1>${esc(d.title)}</h1><p>${esc(d.text)}</p><span class="btn">${esc(d.cta)}</span></div><div class="art"></div></header>${body}<footer>${esc(l.foot)}</footer>${d.mods.includes("chat") ? `<div class="chat">${esc(l.chat)}</div>` : ""}</body></html>`;
  }

  const UI = {
    en: { blocks: { products: "products", menu: "menu", services: "services", booking: "booking", listings: "listings", map: "map", dashboard: "dashboard", steps: "process", courses: "courses", gallery: "gallery", pay: "payment", chat: "chat assistant" }, made: "Draft ready", empty: "Write one sentence about your project first.", subject: "Project order", idea: "My idea", kind: "Type", parts: "Parts", color: "Main color", version: "Layout" },
    fa: { blocks: { products: "محصولات", menu: "منو", services: "خدمات", booking: "رزرو", listings: "فهرست‌ها", map: "نقشه", dashboard: "داشبورد", steps: "روند کار", courses: "دوره‌ها", gallery: "گالری", pay: "پرداخت", chat: "دستیار گفتگو" }, made: "پیش‌نویس آماده است", empty: "اول یک جمله درباره پروژه‌تان بنویسید.", subject: "سفارش پروژه", idea: "ایده من", kind: "نوع", parts: "بخش‌ها", color: "رنگ اصلی", version: "چیدمان" }
  };
  function brief(raw, d, lang) {
    const u = UI[lang];
    return `${u.idea}: ${raw.trim()}\n${u.kind}: ${KINDS[d.kind][lang][0]}\n${u.parts}: ${d.mods.map((m) => u.blocks[m]).join(lang === "fa" ? "، " : ", ")}\n${u.color}: ${d.accent}\n${u.version}: ${d.layout + 1}`;
  }

  if (typeof module !== "undefined" && module.exports) { module.exports = { plan, render, brief, onColor, KINDS }; return; }

  const $ = (id) => document.getElementById(id);
  const form = $("studioForm"), input = $("studioInput"), frame = $("studioFrame"), stage = $("studioStage"), note = $("studioNote"), result = $("studioResult");
  if (!form) return;
  let turn = 0, current = null, raw = "", touched = false;
  const lang = () => (document.documentElement.lang === "fa" ? "fa" : "en");
  const SAMPLE = { en: "A dark coffee shop site with table booking and a chat assistant", fa: "سایت کافه با تم تیره، رزرو میز و دستیار چت" };

  function build(text, byUser) {
    raw = text; current = plan(text, { turn, lang: lang() });
    frame.srcdoc = render(current);
    $("studioUrl").textContent = current.name;
    if (!byUser) return;
    const u = UI[lang()];
    note.textContent = `${u.made}: ${KINDS[current.kind][lang()][0]} · ${current.mods.map((m) => u.blocks[m]).join(" · ")}`;
    result.hidden = false;
    $("studioAgain").hidden = false;
    $("studioTelegram").href = "https://t.me/mohammad_mehrani?text=" + encodeURIComponent(brief(raw, current, lang()));
  }
  function submit() {
    const text = input.value.trim();
    if (text.length < 3) { note.textContent = UI[lang()].empty; input.focus(); return; }
    touched = true; build(text, true);
    if (window.innerWidth < 992) stage.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  form.addEventListener("submit", (e) => { e.preventDefault(); turn = 0; submit(); });
  input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
  document.querySelectorAll("[data-idea]").forEach((b) => b.addEventListener("click", () => { input.value = b.textContent.trim(); turn = 0; submit(); }));
  $("studioAgain").addEventListener("click", () => { turn += 1; submit(); });
  document.querySelectorAll("[data-size]").forEach((b) => b.addEventListener("click", () => {
    stage.dataset.view = b.dataset.size;
    document.querySelectorAll("[data-size]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  }));
  $("studioOrder").addEventListener("click", () => {
    const f = document.querySelector(".contact-form");
    if (!f || !current) return;
    f.elements.subject.value = `${UI[lang()].subject}: ${current.name}`;
    f.elements.message_body.value = brief(raw, current, lang());
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    f.elements.name.focus({ preventScroll: true });
  });
  // The page language is applied by modern.js right after its languagechange event.
  // Until the visitor writes something, the stage keeps drafting new sites by itself.
  let show = 0;
  const sample = () => { if (touched) return; const l = [SAMPLE[lang()], ...[...document.querySelectorAll("[data-idea]")].map((b) => b.textContent.trim())]; turn = show; input.placeholder = l[show % l.length]; build(l[show % l.length], false); turn = 0; };
  window.addEventListener("languagechange", () => setTimeout(() => (touched ? build(raw, true) : sample())));
  let demo = 0;
  new IntersectionObserver((en) => {
    clearInterval(demo); if (!en[0].isIntersecting || touched) return;
    if (!current) sample();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) demo = setInterval(() => { if (touched || document.activeElement === input) return; show += 1; sample(); }, 6500);
  }, { rootMargin: "100px" }).observe(stage);

  // Long lists open on request.
  document.querySelectorAll("[data-more]").forEach((btn) => {
    const box = document.getElementById(btn.getAttribute("aria-controls"));
    box.classList.add("is-short");
    btn.hidden = false;
    btn.addEventListener("click", () => { box.classList.remove("is-short"); btn.hidden = true; const t = box.querySelector(":scope > :nth-child(11), :scope > *"); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } });
  });
})(this);
