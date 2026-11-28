// Photographs every frame of a Canvas board so the board can show still images instead of live screens.
// Run (Storybook must be running): npm run canvas:snapshots -- frames.mock-hosxp [--storybook http://localhost:6006] [--scale 1]
// Writes workspace/canvas/snapshots/<board>/<frame id>.webp and manifest.json. A frame whose pixels did not
// change keeps its old file, so Git history only grows for screens that really changed.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { boardSourceHash, normalizeLabel } from "./canvas-shared.mjs";

const args = process.argv.slice(2);
const option = (name, fallback) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : fallback; };
const board = (args.filter((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"))[0] || "").replace(/\.json$/, "");
if (!board) { console.error("Usage: npm run canvas:snapshots -- <board name, e.g. frames.mock-hosxp>"); process.exit(1); }
const storybook = option("--storybook", "http://localhost:6006").replace(/\/$/, "");
const scale = Number(option("--scale", "1"));

const repo = path.resolve(import.meta.dirname, "../..");
const doc = JSON.parse(fs.readFileSync(path.join(repo, "workspace/canvas", `${board}.json`), "utf8"));
const outDir = path.join(repo, "workspace/canvas/snapshots", board);
fs.mkdirSync(outDir, { recursive: true });
const manifestFile = path.join(outDir, "manifest.json");
const old = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, "utf8")) : { frames: {} };

try { await fetch(`${storybook}/index.json`); } catch { console.error(`Storybook is not reachable at ${storybook}. Start it first (npm run storybook).`); process.exit(1); }

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: scale });
const frames = {};
let changed = 0;
for (const f of doc.frames) {
  const url = new URL(`${storybook}/iframe.html`);
  url.searchParams.set("screenOnly", "1"); url.searchParams.set("canvasStill", "1");
  url.searchParams.set("id", f.story); url.searchParams.set("viewMode", "story");
  await page.setViewportSize({ width: f.w, height: f.h });
  await page.goto(url.href, { waitUntil: "networkidle" });
  await page.waitForFunction(() => document.querySelector("#storybook-root")?.children.length, null, { timeout: 30000 });
  // Same still mode as the live board: no transitions, loops paused, entrance animations finished.
  await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;caret-color:transparent!important}" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(img => img.complete ? null : new Promise(r => { img.onload = img.onerror = r; })));
  });
  // Loops (spinners, progress bars, the AI button glow) stop at the same point every run, so unchanged screens give
  // identical pixels. Run twice: elements that mount late start their animations after the first pass.
  const freeze = () => page.evaluate(() => {
    for (const a of document.getAnimations()) {
      const timing = a.effect?.getComputedTiming();
      if (timing?.iterations === Infinity) { a.pause(); a.currentTime = (a.effect.getTiming().delay || 0) + (Number(timing.duration) || 0) * 0.4; }
      else { try { a.finish(); } catch {} }
    }
  });
  await freeze();
  await page.waitForTimeout(400);
  await freeze();
  // Where the buttons that start a connector line are, so lines still begin at the button on a still image.
  const labels = (doc.links || []).filter(l => l.from === f.id && l.sourceLabel).map(l => normalizeLabel(l.sourceLabel));
  const controls = await page.evaluate(wanted => {
    const norm = v => v.replace(/\s+/g, " ").trim(), out = {};
    for (const el of document.querySelectorAll('button, [role="button"]')) {
      const key = norm(el.getAttribute("aria-label") || el.textContent), r = el.getBoundingClientRect();
      if (wanted.includes(key) && r.width > 0 && !out[key]) out[key] = [r.left, r.top, r.width, r.height].map(n => Math.round(n));
    }
    return out;
  }, labels);
  const png = await page.screenshot({ type: "png" });
  const pixelHash = crypto.createHash("sha256").update(png).digest("hex").slice(0, 16);
  const file = `${f.id}.webp`;
  const before = old.frames?.[f.id];
  if (!(before?.pixelHash === pixelHash && fs.existsSync(path.join(outDir, file)))) {
    // Chromium encodes WebP itself, so no image package is needed.
    const webp = await page.evaluate(async b64 => {
      const img = new Image(); img.src = "data:image/png;base64," + b64; await img.decode();
      const c = document.createElement("canvas"); c.width = img.naturalWidth; c.height = img.naturalHeight;
      c.getContext("2d").drawImage(img, 0, 0);
      return c.toDataURL("image/webp", 0.82).split(",")[1];
    }, png.toString("base64"));
    fs.writeFileSync(path.join(outDir, file), Buffer.from(webp, "base64"));
    changed++;
  }
  frames[f.id] = { file, story: f.story, w: f.w, h: f.h, pixelHash, takenAt: before?.pixelHash === pixelHash ? before.takenAt : new Date().toISOString(), controls };
  const missing = labels.filter(l => !controls[l]);
  if (missing.length) console.warn(`warning: ${f.title}: button not found for line start: ${missing.join(", ")}`);
}
await browser.close();

for (const name of fs.readdirSync(outDir)) {
  if (name.endsWith(".webp") && !Object.values(frames).some(x => x.file === name)) fs.rmSync(path.join(outDir, name));
}
const manifest = { board, scale, sourceHash: boardSourceHash(repo, board), takenAt: new Date().toISOString(), frames };
fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 2) + "\n");
const kb = Object.values(frames).reduce((s, x) => s + fs.statSync(path.join(outDir, x.file)).size, 0) / 1024;
console.log(`Snapshots for ${board}: ${doc.frames.length} frame(s), ${changed} new or changed, ${kb.toFixed(0)} KB in total → workspace/canvas/snapshots/${board}/`);
