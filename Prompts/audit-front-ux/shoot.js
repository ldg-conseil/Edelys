/* Capture d'écran de toutes les pages du site (desktop + mobile, light + dark).
   Prérequis (depuis la racine du repo) :
     cd Site_vitrine && npm i --no-save playwright && npm run build
     npx next start -p 3100 &
     SITE_URL=http://localhost:3100 NODE_PATH=Site_vitrine/node_modules node Prompts/audit-front-ux/shoot.js
   Sortie : Prompts/audit-front-ux/captures/*.png (les fichiers existants sont ignorés).
   Un navigateur neuf est lancé par page (stabilité en environnement conteneurisé). */

const fs = require("fs");
const { chromium } = require("playwright");

const BASE = process.env.SITE_URL || "http://localhost:3000";
const OUT = require("path").join(__dirname, "captures");
const LAUNCH_ARGS = ["--no-sandbox", "--disable-dev-shm-usage", "--single-process"];

const PLAN = [
  { slug: "home", path: "/", scrolls: [0, 0.45, 1] },
  { slug: "a-propos", path: "/a-propos", scrolls: [0, 1] },
  { slug: "prestations", path: "/prestations", scrolls: [0, 0.5, 1] },
  { slug: "equipe", path: "/equipe", scrolls: [0, 1] },
  { slug: "contact", path: "/contact", scrolls: [0, 1] },
  { slug: "mentions-legales", path: "/mentions-legales", full: true },
  { slug: "confidentialite", path: "/confidentialite", full: true },
  { slug: "404", path: "/page-qui-nexiste-pas", scrolls: [0] },
];

const MOBILE_PLAN = [
  { slug: "home", path: "/", scrolls: [0, 0.5, 1] },
  { slug: "prestations", path: "/prestations", scrolls: [0, 1] },
  { slug: "contact", path: "/contact", scrolls: [0, 1] },
];

async function shootOne(theme, p, prefix, contextOpts) {
  const targets = [];
  if (p.full) {
    targets.push({ file: `${OUT}/${prefix}-${theme}-${p.slug}-full.png`, full: true });
  } else {
    p.scrolls.forEach((_, i) => targets.push({ file: `${OUT}/${prefix}-${theme}-${p.slug}-s${i}.png`, scroll: p.scrolls[i], full: false }));
  }
  if (targets.every((t) => fs.existsSync(t.file))) return;

  for (let attempt = 1; attempt <= 2; attempt++) {
    let browser;
    try {
      browser = await chromium.launch({ args: LAUNCH_ARGS });
      const ctx = await browser.newContext({ ...contextOpts });
      await ctx.addInitScript((t) => {
        localStorage.setItem("theme", t);
      }, theme);
      const page = await ctx.newPage();
      await page.goto(BASE + p.path, { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.waitForTimeout(2800);
      const height = await page.evaluate(() => document.body.scrollHeight);
      const vh = contextOpts.viewport.height;
      for (const t of targets) {
        if (fs.existsSync(t.file)) continue;
        if (t.full) {
          await page.screenshot({ path: t.file, fullPage: true });
        } else {
          const y = Math.max(0, Math.min(Math.round(height * t.scroll) - (t.scroll === 1 ? vh : 0), height - vh));
          await page.evaluate((yy) => window.scrollTo(0, yy), y);
          await page.waitForTimeout(1300);
          await page.screenshot({ path: t.file });
        }
        console.log(prefix + "-" + theme + "-" + p.slug, "->", t.file.split("/").pop());
      }
      await browser.close();
      return;
    } catch (e) {
      console.log(`retry ${attempt} ${prefix}-${theme}-${p.slug}: ${e.message.split("\n")[0]}`);
      await browser?.close().catch(() => {});
      if (attempt === 2) throw e;
    }
  }
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const jobs = [];
  for (const theme of ["light", "dark"]) {
    for (const p of PLAN) jobs.push([theme, p, "desktop", { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }]);
    for (const p of MOBILE_PLAN) jobs.push([theme, p, "mobile", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }]);
  }
  for (const [theme, p, prefix, ctxOpts] of jobs) {
    await shootOne(theme, p, prefix, ctxOpts);
  }
  console.log("done");
})().catch((e) => {
  console.error("FATAL", e.message.split("\n")[0]);
  process.exit(1);
});
