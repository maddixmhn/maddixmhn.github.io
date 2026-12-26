const test = require("node:test"), assert = require("node:assert"), fs = require("node:fs"), path = require("node:path");
const root = path.join(__dirname, ".."), html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const sky = JSON.parse(fs.readFileSync(path.join(root, "data/skyline.json"), "utf8"));
test("skyline has one whole number per day, up to the update date", () => {
  for (const [y, days] of Object.entries(sky.years)) {
    const end = sky.updated.startsWith(y) ? Date.parse(sky.updated) : Date.UTC(+y, 11, 31);
    const want = (end - Date.UTC(+y, 0, 1)) / 864e5 + 1;
    assert.ok(Math.abs(days.length - want) <= 1, `${y}: ${days.length} of ${want}`);
    assert.ok(days.every((n) => Number.isInteger(n) && n >= 0));
  }
});
test("every short list has a CSS rule that shortens it", () => {
  const css = fs.readFileSync(path.join(root, "css/studio.css"), "utf8");
  for (const [, n] of html.matchAll(/data-short="(\d+)"/g)) assert.ok(css.includes(`data-short="${n}"] > :nth-child(n+${+n + 1})`), n);
});
test("menu links and local images exist", () => {
  for (const [, id] of html.matchAll(/href="#([\w-]+)"/g)) assert.ok(html.includes(`id="${id}"`), id);
  for (const [, src] of html.matchAll(/(?:src|data-img)="(images\/[^"]+)"/g)) assert.ok(fs.existsSync(path.join(root, src)), src);
});
