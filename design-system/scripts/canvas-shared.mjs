// Helpers shared by canvas-snapshots.mjs and check-canvas.mjs.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export const normalizeLabel = value => value.replace(/\s+/g, " ").trim();

const filesUnder = dir => fs.existsSync(dir)
  ? fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? filesUnder(path.join(dir, e.name)) : [path.join(dir, e.name)])
  : [];

/** The prototype folder whose Canvas story opens this board (?frames=<board>), or undefined. */
export function prototypeForBoard(repo, board) {
  const catalog = JSON.parse(fs.readFileSync(path.join(repo, "workspace/prototypes.json"), "utf8")).prototypes;
  return catalog.find(p => p.canvasPath && filesUnder(path.join(repo, p.canvasPath))
    .some(file => file.endsWith(".stories.tsx") && fs.readFileSync(file, "utf8").includes(`frames=${board}`)));
}

/**
 * A fingerprint of what the board's screens are drawn from: the prototype's src folder and each frame's story and size.
 * Snapshots taken from a different fingerprint may be out of date. DS component changes are not included.
 */
export function boardSourceHash(repo, board) {
  const hash = crypto.createHash("sha256");
  const proto = prototypeForBoard(repo, board);
  if (proto) {
    for (const file of filesUnder(path.join(repo, proto.path, "src")).sort()) {
      hash.update(path.relative(repo, file)); hash.update(fs.readFileSync(file));
    }
  }
  const doc = JSON.parse(fs.readFileSync(path.join(repo, "workspace/canvas", `${board}.json`), "utf8"));
  for (const f of doc.frames) hash.update(`${f.id}|${f.story}|${f.w}x${f.h}`);
  for (const l of doc.links || []) if (l.sourceLabel) hash.update(`${l.from}>${l.sourceLabel}`);
  return hash.digest("hex").slice(0, 16);
}
