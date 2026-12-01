// Link preview cards (Open Graph, 1200x630 JPG) for the demo pages JB features on LinkedIn (2026-12-01). LinkedIn
// would not load a preview from the generated PNG, while the static JPG on /intro works, so each demo gets a static JPG.
// Black and white brand: Anton, Host Grotesk, IBM Plex Mono. Run: node scripts/og-demos/make-og.mjs
import { createRequire } from "node:module";
import { readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const require = createRequire(import.meta.url);
const puppeteer = require("C:/EtsyShop/build/node_modules/puppeteer-core");
const root = "C:/resume-site";
const b64 = (p) => "data:image/webp;base64," + readFileSync(join(root, p)).toString("base64");

const cards = [
  { out: "speed-to-lead", tag: "Live demo · Trades", title: "Every quote enquiry<br>gets a reply in seconds.", sub: "GoHighLevel follow-up for a made-up roofing business. Try it with your own email.", shot: "public/work/demos/speed-form-1440.webp" },
  { out: "kestrel", tag: "Live demo · Clinics", title: "A clinic booking site<br>on GoHighLevel.", sub: "Five live calendars, reminders and follow-ups for a made-up physio clinic.", shot: "public/work/demos/kestrel-home-1440.webp" },
  { out: "followup-teardown", tag: "Sample teardown · Fixes", title: "A follow-up that emailed<br>people who booked.", sub: "The cause from the logs, the change list with undo, and five tests with times.", shot: "public/work/demos/teardown-800.webp" },
];

const html = (c) => `<!doctype html><link href="https://fonts.googleapis.com/css2?family=Anton&family=Host+Grotesk:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}
body{width:1200px;height:630px;background:#0a0a0a;color:#f7f7f5;font-family:"Host Grotesk",sans-serif;position:relative;overflow:hidden}
.l{position:absolute;left:64px;top:64px;width:560px;bottom:64px;display:flex;flex-direction:column;justify-content:space-between}
.tag{font:500 20px "IBM Plex Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:#bdbdb9}
h1{font-family:Anton,Impact,sans-serif;text-transform:uppercase;font-size:60px;line-height:1;letter-spacing:.005em;font-weight:400}
p{font-size:24px;line-height:32px;color:#d6d6d2}
.who{font:500 18px "IBM Plex Mono",monospace;letter-spacing:.12em;text-transform:uppercase;color:#8b8b87}
.r{position:absolute;right:-40px;top:64px;width:560px;height:520px;border:2px solid #2a2a2a;background:#161616 url(${b64(c.shot)}) top left/cover no-repeat}
</style><body><div class="l"><span class="tag">${c.tag}</span><h1>${c.title}</h1><p>${c.sub}</p><span class="who">John Boy Roxas · johnboydesign.com</span></div><div class="r"></div></body>`;

mkdirSync(join(root, "public/og"), { recursive: true });
const browser = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: "new" });
const pg = await browser.newPage();
await pg.setViewport({ width: 1200, height: 630 });
for (const c of cards) {
  const h = html(c);
  if (/[\u2013\u2014]/.test(h.replace(/data:[^)]*/g, ""))) throw new Error("dash in " + c.out);
  await pg.setContent(h, { waitUntil: "load", timeout: 120000 });
  await pg.evaluate(() => document.fonts.ready);
  const over = await pg.evaluate(() => { const l = document.querySelector(".l"); return l.scrollHeight > l.clientHeight + 1; });
  if (over) throw new Error("text does not fit: " + c.out);
  await pg.screenshot({ path: join(root, "public/og", c.out + ".jpg"), type: "jpeg", quality: 85 });
  console.log("ok", c.out);
}
await browser.close();
