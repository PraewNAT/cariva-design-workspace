# Figma workflow — active workspace

Updated 29 November 2026. This entry point routes Figma work to the current workflow and specialist skills. It replaces the former MUI authoring instructions; the frozen implementation remains under `legacy/mui/` for reference only.

## Choose the direction and step

Read [workflow-map](../design-system/rules/workflow-map.md) and state the flow/current step before work. Use [skill routing](skill-routing.md) to select one owner per concern.

| Request | Workflow / owner |
|---|---|
| Implement an approved Figma component or screen | [Figma to Code](../design-system/rules/figma-component-to-code-flow.md), F1–F5; installed figma-design-to-code skill |
| Export selected code screens into Figma | [Code to Figma](../design-system/rules/code-to-design-flow.md), D1–D6; project code-to-figma skill |
| Audit Figma bindings, naming or screen structure | [audit skill](../.agents/skills/audit/SKILL.md); inspect/report by default |
| Build or edit reusable Figma library components | Installed figma-generate-library and figma-use skills, within explicitly authorized Figma scope |
| Update changed variables and consumers | [Variable change flow](../design-system/rules/figma-variable-change-flow.md), V1–V5 |
| Document components | [document skill](../.agents/skills/document/SKILL.md); use the existing Figma documentation template |

## Current implementation and authority

The active stack is React + shadcn/ui on Base UI + Tailwind v4 in `design-system/`; `shadcn/` is a compatibility link. Read [core rules](../design-system/rules/core-rules.md), [screen design](../design-system/rules/screen-design.md), [tokens.json](../design-system/tokens.json) and [agent rules](../design-system/rules/agent-rules.md). Discover actual component source and documentation rather than assuming a per-component rules file or mandatory barrel export exists.

- Implemented props, variants and behavior come from code. Agreed tokens/specifications define visual rules. A Figma-to-Code task selects Figma as its design input; surface conflicts with shared contracts before overwriting them.
- Use existing component APIs and actual names. Do not impose legacy prefixes, MUI props, `sx`, `.ai.md` files or MUI size values on the active stack. Follow [Figma naming and mapping](../design-system/docs/components/FIGMA-NAMING.md).
- Preserve existing Figma radius, component-property API and variable bindings. Inspect actual variables/modes and resolve aliases before reporting a defect. Do not infer a missing binding from a displayed value or round dimensions automatically to force a match.
- Use the target file's existing spacing tokens. Explain conflicts that cannot be expressed within the agreed constraints before changing the system. UI text must render at least 12px.
- Core and named DS components live under `Design Systems` in Storybook; Product screens/components remain under `Products`. Use the current catalog and preserve existing story IDs when regrouping.

## Tools, destinations and authorization

Verify the required tools and actual connection before claiming readiness. A Desktop Bridge connection alone does not prove the installed Figma design-to-code interface is available. Read the applicable plugin skill before calling its tools; tool names and capabilities must be discovered from the current session.

Resolve the selected Product and saved DS/Design destination pair from actual mappings. Ask only for missing or ambiguous destinations. A code implementation request does not authorize Figma writes. Default sync is selected Code to Figma; do not run bidirectional sync automatically or publish libraries as a side effect.

Reuse mapped nodes and verified DS instances; preserve editable layers and bindings. Component sets' native Figma decorations are not evidence of a hardcoded visual stroke. Audit-only work reports findings; an existing instruction to fix authorizes continuation within that scope.

## Verification and documentation

Compare matching state/viewport renders and inspect actual structure, API and bindings. Use project component-audit for code quality and the configured design-qa workflow for visual comparison. Passing a build does not establish parity. Record inaccessible checks and unresolved differences explicitly.

Update affected Storybook, Markdown and mapped Figma documentation within authorized scope, then audit the final affected consumers. Color/font changes also require the mapped [foundation documentation](../design-system/design-references/figma/FOUNDATION-DOCS.md). Code Connect maps usage and is not automatic visual synchronization; use its dedicated skill and publish only when authorized.
