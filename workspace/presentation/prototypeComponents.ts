/*
 * "Components used" page for a Product prototype, generated from the prototype's own source.
 *
 * A real DS Button and a hand-made <button> can look the same in the browser, so a reviewer cannot tell from the
 * screen what a prototype is built from. The source can. Each prototype passes its files (Vite `?raw` imports) here
 * and gets back Markdown for its Storybook docs page: which Core / named-DS components it uses, which components were
 * made inside the prototype (candidate DS gaps), and which plain HTML elements it renders. Because it is read from
 * the code on every build, it cannot drift from what the page is really made of.
 *
 * Idea adapted from christinevall/ds-base-ui (MIT), src/patterns/prototypeDocs.ts. Rewritten for this workspace's
 * import paths (`@/lib/app/components/...`, `@/lib/design-systems/<ds>/...`) and multi-file prototypes.
 *
 * Limits (said on the page too): the parser reads import lines and JSX tags with regular expressions, not a real
 * TypeScript parser. A component's body runs from its definition to the next top-level definition in the same file.
 */

type Origin = { group: string; module: string };

const IMPORT_NAMED = /import\s+(?:type\s+)?(?:(\w+)\s*,\s*)?\{([^}]*)\}\s*from\s*["']([^"']+)["']/g;
const IMPORT_DEFAULT = /import\s+(?!type\b)(\w+)\s+from\s*["']([^"']+)["']/g;
/** A capitalised JSX tag: <Button>, <Dialog.Content>. The lookbehind skips generics such as useState<Screen>. */
const JSX_COMPONENT = /(?<![\w.$])<([A-Z]\w*)(?:\.\w+)?[\s/>]/g;
/** A lower-case JSX tag: <div>, <button>. */
const JSX_HTML = /(?<![\w.$])<([a-z][a-z0-9]*)[\s/>]/g;
/** A top-level component definition: `function Name(` or `const Name = (...) =>`. */
const DEFINITION = /^(?:export\s+)?(?:function\s+([A-Z]\w*)\s*\(|const\s+([A-Z]\w*)\s*=\s*(?:\([^)]*\)|\w+)\s*=>)/gm;
/** Plain elements that usually mean a DS component was rebuilt by hand. */
const WATCH_HTML = new Set(["button", "input", "textarea", "select", "dialog", "table"]);

const titleCase = (value: string) => value.split("-").map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
const fileName = (path: string) => path.split("/").pop() ?? path;

function originOf(path: string): Origin | null {
  const core = path.match(/^@\/lib\/app\/components\/(?:ui|app)\/([\w-]+)/);
  if (core) return { group: "Core", module: core[1] };
  const ds = path.match(/^@\/lib\/design-systems\/([\w-]+)\/(?:components\/)?([\w-]+)/);
  if (ds) return { group: `${titleCase(ds[1])} DS`, module: ds[2] };
  return null;
}

function countInto(map: Map<string, number>, key: string) {
  map.set(key, (map.get(key) ?? 0) + 1);
}

/**
 * @param files prototype source files keyed by path, contents as strings (stories and entry files left out)
 * @param screens the functions that are whole screens (for example `HosxpHome`): named, not listed as made here
 */
export function prototypeComponents(files: Record<string, string>, screens: string[] = []): string {
  const fromDs = new Map<string, Origin>();
  const icons = new Set<string>();
  const local = new Map<string, { file: string; body: string }>();

  for (const [path, source] of Object.entries(files)) {
    for (const m of source.matchAll(IMPORT_NAMED)) {
      const origin = originOf(m[3]);
      const names = m[2].split(",").map(n => n.replace(/^type\s+/, "").split(/\s+as\s+/).pop()!.trim()).filter(n => /^[A-Z]/.test(n));
      if (origin) names.forEach(n => fromDs.set(n, origin));
      if (m[3] === "lucide-react") names.forEach(n => icons.add(n));
    }
    for (const m of source.matchAll(IMPORT_DEFAULT)) {
      const origin = originOf(m[2]);
      if (origin && /^[A-Z]/.test(m[1])) fromDs.set(m[1], origin);
    }
    const starts = [...source.matchAll(DEFINITION)];
    starts.forEach((m, i) => {
      const end = starts[i + 1]?.index ?? source.length;
      local.set(m[1] ?? m[2], { file: fileName(path), body: source.slice(m.index, end) });
    });
  }

  const dsUse = new Map<string, number>();
  const html = new Map<string, number>();
  const unknown = new Set<string>();
  for (const source of Object.values(files)) {
    for (const m of source.matchAll(JSX_COMPONENT)) {
      if (fromDs.has(m[1])) countInto(dsUse, m[1]);
      else if (!local.has(m[1]) && !icons.has(m[1])) unknown.add(m[1]);
    }
    for (const m of source.matchAll(JSX_HTML)) countInto(html, m[1]);
  }

  const dsRows = [...dsUse.entries()]
    .sort(([a], [b]) => fromDs.get(a)!.group.localeCompare(fromDs.get(b)!.group) || a.localeCompare(b))
    .map(([name, count]) => `| \`${name}\` | ${fromDs.get(name)!.group} | \`${fromDs.get(name)!.module}\` | ${count} |`);

  const madeRows = [...local.entries()]
    .filter(([name]) => !screens.includes(name))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, { file, body }]) => {
      const inside = new Set<string>();
      const plain = new Set<string>();
      for (const m of body.matchAll(JSX_COMPONENT)) if (fromDs.has(m[1]) || (local.has(m[1]) && m[1] !== name)) inside.add(m[1]);
      for (const m of body.matchAll(JSX_HTML)) plain.add(m[1]);
      const builtFrom = [...[...inside].sort().map(n => `\`${n}\``), ...[...plain].sort().map(t => `\`<${t}>\``)].join(", ") || "—";
      return `| \`${name}\` | ${file} | ${builtFrom} |`;
    });

  // Notes the code already carries: `// DS gap: …` (the rule in CLAUDE.md) and `ds-gap` colour exceptions.
  const gapNotes: string[] = [];
  for (const [path, source] of Object.entries(files)) {
    source.split("\n").forEach((line, i) => {
      const note = line.match(/(?:\/\/|\/\*|\{\/\*)\s*ds[- ]gap\b[:\s-]*(.*?)(?:\*\/\}?)?\s*$/i);
      if (note) gapNotes.push(`- ${fileName(path)}:${i + 1} — ${note[1].trim() || "(no reason written)"}`);
    });
  }

  const htmlList = [...html.entries()].sort(([, a], [, b]) => b - a)
    .map(([tag, n]) => `${WATCH_HTML.has(tag) ? "⚠️ " : ""}\`<${tag}>\` ×${n}`).join(", ");
  const watched = [...html.keys()].filter(tag => WATCH_HTML.has(tag));

  return [
    "## Components ที่ใช้",
    "",
    "สร้างจากโค้ดของ prototype ทุกครั้งที่ build Storybook จึงตรงกับของจริงเสมอ ตัวเลขคือจำนวนแท็กในโค้ด (ของที่วนลูปนับครั้งเดียว)",
    "",
    "| Component | มาจาก | ไฟล์ใน DS | จำนวนที่ใช้ |",
    "| --- | --- | --- | --- |",
    ...(dsRows.length ? dsRows : ["| — | — | — | 0 |"]),
    "",
    icons.size ? `**Icon จาก lucide-react:** ${[...icons].sort().map(n => `\`${n}\``).join(", ")}` : "**Icon จาก lucide-react:** ไม่มี",
    "",
    "## ทำขึ้นเองใน prototype นี้ (ไม่ได้มาจาก DS)",
    "",
    madeRows.length
      ? "Component ที่เขียนไว้ในโฟลเดอร์ของ prototype เอง ใน Figma จะไม่มีตัวนี้ ถ้ามันถูกใช้ซ้ำหรือควรเป็นของกลาง ให้ถือเป็น DS gap แล้วรายงานทีม DS"
      : "ไม่มี",
    "",
    ...(madeRows.length ? ["| Component | ไฟล์ | ประกอบจาก |", "| --- | --- | --- |", ...madeRows, ""] : []),
    ...(gapNotes.length ? ["**DS gap ที่เขียนไว้ในโค้ด:**", "", ...gapNotes, ""] : []),
    screens.length ? `**จอหลัก (ไม่นับเป็น component):** ${screens.map(s => `\`${s}\``).join(", ")}` : "",
    "",
    "## HTML ธรรมดา",
    "",
    htmlList || "ไม่มี",
    "",
    watched.length
      ? `⚠️ คือแท็กที่ DS มี component ให้แล้ว (${watched.map(t => `\`<${t}>\``).join(", ")}) ควรเช็กว่าตั้งใจทำเองหรือควรใช้ของ DS`
      : "",
    unknown.size ? `\n**Component ที่ไม่รู้ที่มา (import มาจากที่อื่น):** ${[...unknown].sort().map(n => `\`${n}\``).join(", ")}` : "",
    "",
    "---",
    "",
    "_อ่านจากบรรทัด import และแท็ก JSX ด้วยการจับข้อความ ไม่ใช่ตัวแปลภาษาเต็มรูปแบบ ไม่ได้บอกว่าแต่ละ component ใช้ props ถูกต้องหรือไม่ และไม่ได้เทียบกับ Figma_",
  ].join("\n");
}
