// Figma ↔ code sync status (npm run sync:status).
//
// Compares the Code Connect maps (code-connect/*.figma.tsx) with a read-only snapshot of the Figma Core file
// (design-references/figma/components.snapshot.json, taken with scripts/figma/components-snapshot.figma.js) and with the
// code itself. For every Figma component it answers: is it mapped to code, do the Figma property names and options the
// map uses still exist, which Figma options does the map not cover, does the code file exist, and does it have a story.
//
// Writes docs/SYNC-STATUS.md (also shown in Storybook as "Design Systems/Core/Sync status") and docs/sync-status.json.
// Warn-only: it exits 0 unless --strict is passed and a "broken" finding exists. `--check` fails if the written files
// are out of date with the snapshot and maps (used by the GitHub checks).
//
// Idea adapted from christinevall/ds-base-ui (MIT): its Figma ↔ code sync report. Rewritten for Code Connect maps.

import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const SNAPSHOT = path.join(root, "design-references/figma/components.snapshot.json");
const MAPS = path.join(root, "code-connect");
const OUT_MD = path.join(root, "docs/SYNC-STATUS.md");
const OUT_JSON = path.join(root, "docs/sync-status.json");
const strict = process.argv.includes("--strict");
const check = process.argv.includes("--check");

const snapshot = JSON.parse(fs.readFileSync(process.env.SYNC_SNAPSHOT ?? SNAPSHOT, "utf8"));
const stripId = name => name.replace(/#[\d:]+$/, "");

// ---- Code Connect maps ------------------------------------------------------------------------------------------
function parseMaps() {
  const connects = [];
  for (const file of fs.readdirSync(MAPS).filter(f => f.endsWith(".figma.tsx")).sort()) {
    const source = fs.readFileSync(path.join(MAPS, file), "utf8");
    const imports = new Map();
    for (const m of source.matchAll(/import\s*\{([^}]*)\}\s*from\s*["']([^"']+)["']/g)) {
      for (const name of m[1].split(",").map(s => s.trim()).filter(Boolean)) imports.set(name, m[2]);
    }
    const blocks = source.split(/figma\.connect\(/).slice(1);
    for (const block of blocks) {
      const head = block.match(/^\s*(\w+)\s*,\s*["']([^"']+)["']/);
      if (!head) continue;
      const [, component, url] = head;
      const fileKey = url.match(/design\/([\w]+)\//)?.[1] ?? null;
      const nodeId = url.match(/node-id=([\d]+-[\d]+)/)?.[1]?.replace("-", ":") ?? null;
      const filterText = block.match(/^\s*variant:\s*(\{[^}]*\})/m)?.[1];
      const filter = filterText ? JSON.parse(filterText) : null;
      const props = [];
      for (const m of block.matchAll(/figma\.(enum|string|boolean)\(\s*["']([^"']+)["']\s*(?:,\s*\{([^}]*)\})?/g)) {
        const keys = m[1] === "enum" && m[3]
          ? [...m[3].matchAll(/(?:"([^"]+)"|'([^']+)'|\b(true|false)\b|(\w+))\s*:/g)].map(k => k[1] ?? k[2] ?? k[3] ?? k[4])
          : [];
        props.push({ kind: m[1], name: m[2], keys });
      }
      connects.push({ file, component, importPath: imports.get(component) ?? null, fileKey, nodeId, filter, props });
    }
  }
  return connects;
}

// ---- Code files and stories --------------------------------------------------------------------------------------
const storyFiles = [];
const storyNames = new Set();
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".stories.tsx")) {
      storyNames.add(entry.name.replace(".stories.tsx", ""));
      storyFiles.push(fs.readFileSync(full, "utf8"));
    }
  }
})(path.join(root, "src"));

function codeFile(importPath) {
  if (!importPath?.startsWith(".")) return null;
  const base = path.resolve(MAPS, importPath);
  for (const candidate of [`${base}.tsx`, `${base}.ts`, path.join(base, "index.tsx")]) {
    if (fs.existsSync(candidate)) return path.relative(root, candidate);
  }
  return null;
}
function hasStory(importPath) {
  const module = importPath?.split("/").pop();
  if (!module) return false;
  if (storyNames.has(module)) return true;
  const pattern = new RegExp(`from\\s*["'][^"']*/${module}["']`);
  return storyFiles.some(s => pattern.test(s));
}

// ---- Compare -----------------------------------------------------------------------------------------------------
const connects = parseMaps();
const figma = snapshot.components;
const byNode = new Map();
for (const c of connects) {
  if (!byNode.has(c.nodeId)) byNode.set(c.nodeId, []);
  byNode.get(c.nodeId).push(c);
}

const findings = []; // { level: "broken" | "check" | "info", node, figmaName, page, text }
const add = (level, node, text) => findings.push({ level, node, figmaName: figma[node]?.name ?? null, page: figma[node]?.page ?? null, text });

for (const c of connects) {
  if (c.fileKey !== snapshot.fileKey) continue;
  const node = figma[c.nodeId];
  if (!node) { add("broken", c.nodeId, `\`${c.component}\` (${c.file}) points at a node that is not in Figma any more`); continue; }
  const props = node.props ?? {};
  const byName = new Map(Object.entries(props).map(([name, def]) => [stripId(name), def]));
  for (const p of c.props) {
    const def = byName.get(p.name);
    if (!def) { add("broken", c.nodeId, `\`${c.component}\`: Figma has no property "${p.name}" (map uses figma.${p.kind})`); continue; }
    const expected = { enum: "VARIANT", string: "TEXT", boolean: "BOOLEAN" }[p.kind];
    if (def[0] !== expected && !(p.kind === "enum" && def[0] === "BOOLEAN")) {
      add("broken", c.nodeId, `\`${c.component}\`: "${p.name}" is ${def[0]} in Figma but the map reads it with figma.${p.kind}`);
    }
    if (p.kind === "enum" && def[0] === "VARIANT") {
      const options = def[2] ?? [];
      const unknown = p.keys.filter(k => !options.includes(k));
      if (unknown.length) add("broken", c.nodeId, `\`${c.component}\`: "${p.name}" options ${unknown.map(k => `"${k}"`).join(", ")} are not in Figma (Figma has ${options.map(o => `"${o}"`).join(", ")})`);
    }
  }
  if (c.filter) {
    for (const [key, value] of Object.entries(c.filter)) {
      const def = byName.get(key);
      if (!def || def[0] !== "VARIANT") add("broken", c.nodeId, `\`${c.component}\`: variant filter "${key}" is not a Figma variant property`);
      else if (!(def[2] ?? []).includes(String(value))) add("broken", c.nodeId, `\`${c.component}\`: variant filter ${key}="${value}" is not a Figma option`);
    }
  }
  if (!codeFile(c.importPath)) add("broken", c.nodeId, `\`${c.component}\`: code file for "${c.importPath}" not found`);
  else if (!hasStory(c.importPath)) add("check", c.nodeId, `\`${c.component}\`: no story imports ${c.importPath.split("/").pop()}`);
}

// Per Figma node: variant options no map covers, and naming that does not match the code-style convention.
const STATE_ONLY = new Set(["state"]); // interaction states (hover/pressed/focused) are CSS, not props
for (const [id, node] of Object.entries(figma)) {
  const maps = byNode.get(id) ?? [];
  if (!maps.length) {
    add(node.type === "COMPONENT" && node.props === null ? "info" : "check", id, `No Code Connect map (${node.type === "COMPONENT_SET" ? "set" : "component"} "${node.name}")`);
    continue;
  }
  const props = node.props ?? {};
  for (const [rawName, def] of Object.entries(props)) {
    const name = stripId(rawName);
    if (!/^[a-z][a-zA-Z0-9]*$/.test(name) && !/^[a-z][a-z0-9-]*$/.test(name)) {
      add("check", id, `Property "${name}" is not camelCase like the code props`);
    }
    if (def[0] !== "VARIANT") continue;
    const options = def[2] ?? [];
    const lower = new Map();
    for (const o of options) {
      const key = o.toLowerCase().replace(/\s+/g, "");
      if (lower.has(key)) add("check", id, `"${name}" has near-duplicate options "${lower.get(key)}" and "${o}"`);
      else lower.set(key, o);
    }
    const mixedCase = options.some(o => /^[A-Z]/.test(o)) && options.some(o => /^[a-z]/.test(o));
    if (mixedCase) add("check", id, `"${name}" mixes upper- and lower-case options (${options.map(o => `"${o}"`).join(", ")})`);
    if (STATE_ONLY.has(name)) continue;
    const covered = new Set();
    for (const c of maps) {
      for (const p of c.props) if (p.kind === "enum" && p.name === name) p.keys.forEach(k => covered.add(k));
      if (c.filter && name in c.filter) covered.add(String(c.filter[name]));
    }
    const mentioned = maps.some(c => c.props.some(p => p.name === name) || (c.filter && name in c.filter));
    const missing = options.filter(o => !covered.has(o));
    if (mentioned && missing.length && options.length > 1) {
      add("info", id, `"${name}" options not in the map: ${missing.map(o => `"${o}"`).join(", ")}`);
    }
  }
}

// ---- Report ------------------------------------------------------------------------------------------------------
const otherFile = connects.filter(c => c.fileKey !== snapshot.fileKey);
const coreConnects = connects.filter(c => c.fileKey === snapshot.fileKey);
const figmaIds = Object.keys(figma);
const mappedIds = figmaIds.filter(id => byNode.has(id));
const count = level => findings.filter(f => f.level === level).length;
const summary = {
  snapshotTakenAt: snapshot.takenAt,
  figmaFile: `${snapshot.file} (${snapshot.fileKey})`,
  figmaComponents: figmaIds.length,
  mapped: mappedIds.length,
  connects: connects.length,
  connectsInOtherFiles: otherFile.length,
  broken: count("broken"),
  check: count("check"),
  info: count("info"),
};

const LABEL = { broken: "🔴 ใช้ไม่ได้", check: "🟠 ควรเช็ก", info: "⚪ ข้อมูล" };
const table = rows => rows.length
  ? ["| ระดับ | หน้าใน Figma | Component ใน Figma | node | เรื่อง |", "| --- | --- | --- | --- | --- |",
     ...rows.map(f => `| ${LABEL[f.level]} | ${(f.page ?? "—").trim()} | ${f.figmaName ? `\`${f.figmaName}\`` : "—"} | \`${f.node}\` | ${f.text.replaceAll("|", "\\|")} |`)].join("\n")
  : "ไม่มี";
const order = { broken: 0, check: 1, info: 2 };
const sorted = [...findings].sort((a, b) => order[a.level] - order[b.level] || (a.page ?? "").localeCompare(b.page ?? "") || a.node.localeCompare(b.node));

const md = `# Figma ↔ code sync status

สร้างโดย \`npm run sync:status\` อย่าแก้ไฟล์นี้เอง

- **Figma:** ${summary.figmaFile} · snapshot เมื่อ **${summary.snapshotTakenAt}**
- **Component ใน Figma ที่อ่าน:** ${summary.figmaComponents} · ผูก Code Connect แล้ว **${summary.mapped}**
- **Code Connect:** ${summary.connects} รายการ (${coreConnects.length} ใน Core · ${otherFile.length} ในไฟล์อื่น ยังไม่ได้ snapshot)
- **ผล:** 🔴 ${summary.broken} ใช้ไม่ได้ · 🟠 ${summary.check} ควรเช็ก · ⚪ ${summary.info} ข้อมูล

## วิธีอ่าน

| ระดับ | ความหมาย | ทำอะไรต่อ |
| --- | --- | --- |
| 🔴 ใช้ไม่ได้ | Code Connect อ้างถึงสิ่งที่ไม่มีใน Figma หรือในโค้ด เช่น ชื่อ property หรือ option ผิด, node หายไป, ไฟล์โค้ดไม่เจอ | แก้ map หรือ Figma ให้ตรงกันก่อน publish Code Connect |
| 🟠 ควรเช็ก | ยังไม่ผูก Code Connect, ชื่อไม่ตรงแบบโค้ด, option ซ้ำหรือตัวพิมพ์ไม่เหมือนกัน, ไม่มี story | ถามทีม DS ว่าตั้งใจหรือไม่ |
| ⚪ ข้อมูล | option ใน Figma ที่ map ไม่ได้ใช้ หรือ component ช่วยที่ไม่ใช่ของใช้จริง | ไม่ต้องทำอะไรถ้าตั้งใจ |

ข้อมูล Figma เป็น snapshot ไม่ได้อ่านสด ถ้า Figma เปลี่ยน ให้ถ่าย snapshot ใหม่ด้วย \`scripts/figma/components-snapshot.figma.js\` แล้วรันคำสั่งนี้อีกครั้ง
property \`state\` (hover, pressed, focused) ไม่นับว่าขาด เพราะในโค้ดเป็น CSS ไม่ใช่ prop

## รายการ

${table(sorted)}

## Code Connect ในไฟล์อื่น (ยังไม่ได้เทียบ)

${otherFile.length ? otherFile.map(c => `- \`${c.component}\` (${c.file}) → ${c.fileKey} node ${c.nodeId}`).join("\n") : "ไม่มี"}

---

_เทียบจากชื่อ property และ option เท่านั้น ไม่ได้เทียบหน้าตา สี หรือขนาด ใช้ design-qa สำหรับการเทียบภาพ_
`;

const json = JSON.stringify({ summary, findings: sorted }, null, 2) + "\n";

if (check) {
  const stale = [[OUT_MD, md], [OUT_JSON, json]].filter(([file, text]) => !fs.existsSync(file) || fs.readFileSync(file, "utf8") !== text);
  if (stale.length) {
    console.error(`Sync status is out of date: ${stale.map(([f]) => path.relative(root, f)).join(", ")}. Run npm run sync:status.`);
    process.exit(1);
  }
  console.log(`Sync status is up to date (snapshot ${summary.snapshotTakenAt}).`);
  process.exit(0);
}

fs.writeFileSync(OUT_MD, md);
fs.writeFileSync(OUT_JSON, json);
console.log(`Figma ${summary.figmaComponents} components, ${summary.mapped} mapped · 🔴 ${summary.broken} broken · 🟠 ${summary.check} check · ⚪ ${summary.info} info`);
console.log(`Wrote ${path.relative(root, OUT_MD)} and ${path.relative(root, OUT_JSON)}`);
if (strict && summary.broken) process.exit(1);
