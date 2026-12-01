// Read-only Figma Plugin API script for the Figma ↔ code sync status (npm run sync:status).
// Claude runs it in the "Cariva Core Design System" file through use_figma (official Figma MCP) or figma_execute
// (Desktop Bridge), then saves the returned JSON to design-system/design-references/figma/components.snapshot.json.
// It never changes the file.
//
// Two modes, set MODE and the input before running:
//   MODE = "page":  PAGE_ID = "<page id>"        → every component set and standalone component on that page
//                                                    (id, name, type only; run one call per page, in parallel)
//   MODE = "props": IDS = ["<node id>", ...]       → property definitions of those sets/components
//                                                    (keep each call to about 60 ids so the reply stays small)
// Output rows are compact: props are { "<name>": [type, default, [options]] }. TEXT and BOOLEAN property names keep
// Figma's "#id" suffix; the sync script strips it.
const MODE = "props";
const PAGE_ID = "";
const IDS = [];

if (MODE === "page") {
  const page = await figma.getNodeByIdAsync(PAGE_ID);
  if (page?.type !== "PAGE") return { pageNotFound: PAGE_ID };
  await figma.setCurrentPageAsync(page);
  const rows = page.findAllWithCriteria({ types: ["COMPONENT_SET", "COMPONENT"] })
    .filter(n => n.type === "COMPONENT_SET" || n.parent?.type !== "COMPONENT_SET")
    .map(n => [n.id, n.type === "COMPONENT_SET" ? "SET" : "COMPONENT", n.name]);
  return { page: page.name, pageId: page.id, rows };
}

const out = {};
const missing = [];
for (const id of IDS) {
  const node = await figma.getNodeByIdAsync(id);
  if (!node || (node.type !== "COMPONENT_SET" && node.type !== "COMPONENT")) { missing.push(id); continue; }
  // Property definitions live on the set; a variant inside a set is promoted to its set.
  const owner = node.type === "COMPONENT" && node.parent?.type === "COMPONENT_SET" ? node.parent : node;
  let page = owner.parent;
  while (page && page.type !== "PAGE") page = page.parent;
  const props = {};
  for (const [name, def] of Object.entries(owner.componentPropertyDefinitions)) {
    props[name] = def.type === "VARIANT" ? [def.type, def.defaultValue, def.variantOptions ?? []] : [def.type, def.defaultValue];
  }
  out[id] = { name: owner.name, type: owner.type, ownerId: owner.id, page: page?.name ?? null, props };
}
return { nodes: out, missing };
