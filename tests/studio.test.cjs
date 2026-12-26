const test = require("node:test"), a = require("node:assert");
const { plan, render, brief, onColor, KINDS } = require("../js/studio.js");
test("reads the business type in three spellings", () => {
  a.equal(plan("A dark coffee shop with booking").kind, "food");
  a.equal(plan("سایت کلینیک دندان با نوبت").kind, "clinic");
  a.equal(plan("ye foroshgah lebas mikham ba dargah pardakht").kind, "shop");
  a.equal(plan("بازارگاه سرمایه گذاری").kind, "finance");
});
test("short words do not match inside others", () => {
  a.ok(!plan("happy email page for my shop").mods.includes("chat"));
  a.equal(plan("happy flowers store").kind, "shop");
});
test("language, name, colour and features", () => {
  a.equal(plan("ye site baraye amlak mikham").lang, "fa");
  const d = plan('A blue clinic called Novin with a map');
  a.equal(d.name, "Novin"); a.equal(d.accent, "#2f7de1"); a.ok(d.mods.includes("map")); a.equal(d.lang, "en");
});
test("visitor text cannot inject markup", () => {
  const html = render(plan('shop "<img src=x onerror=1>"'));
  a.ok(!html.includes("<img")); a.ok(html.includes("&lt;img"));
});
test("every kind renders in both languages without gaps", () => {
  for (const k of Object.values(KINDS)) for (const w of [k.words[0], k.words.at(-1)]) {
    const d = plan(w), h = render(d) + brief(w, d, "fa") + brief(w, d, "en");
    a.ok(!/undefined|NaN/.test(h), w);
  }
});
test("another version changes the layout; button text stays readable", () => {
  a.notEqual(plan("cafe").layout, plan("cafe", { turn: 1 }).layout);
  a.equal(onColor("#e6ff4f"), "#101010"); a.equal(onColor("#5b4be0"), "#ffffff");
});
