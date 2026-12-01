# Unified skill routing

One task uses one workflow per concern. The latest plan is `DESIGN-SYSTEM-PLAN.md`; folders share skills, not an assumed runtime or source tree.

| Workflow step | Skill | Boundary |
|---|---|---|
| New Product / prototype (S1–S5, flow 08) | create-project | React/shadcn + Storybook Canvas / Preview / full-page; no automatic deploy/push/versioning |
| Find what exists, plan cases (C1, U2) | component-reuse-check | includes case planning: state/journey coverage, DS and responsive/accessibility review; confirmed / proposed / unresolved tables; no invented business rules |
| Write a component (U3, C4, F3) | shadcn + unslop | use actual package and Core; unslop is automatic and our tokens, fonts and geometry win over its recipes |
| Motion and feel (U3) | emil-design-eng | only when the task involves animation or polish |
| Component docs (U4) | document | code contract + approved visuals; creates and updates |
| Code versus approved visual target (U5 when a target exists, F4–F5) | design-qa (external OpenAI skill) | Evidence-backed visual comparison; see [integration](design-qa-integration.md); no automatic sync or fix permission |
| Code quality, rendered consistency, accessibility (U5, F4) | component-audit | no duplicate discovery or Figma parity claims |
| Check or fix a Figma component or screen (F1–F2, D5, flows 07, 09, 11) | audit | token binding, naming, screen QA before handoff and map/fix; Figma only; verify actual bindings before findings; fix within existing authorization |
| Selected screen code → Figma (D1–D6, flow 05) | code-to-figma → figma:figma-generate-design | Part C; also used for one-frame-per-state prototype output; no mandatory Figma copy of all board cases |
| Figma → screen code (F1–F5, flow 06) | figma:figma-design-to-code | explicit direction; use installed plugin |
| Code Connect mapping (after a new/renamed Figma component, flows 01, 02, 09, 12, 13) | figma:figma-code-connect | plugin skill; load before mapping; `npm run code-connect:publish` only with user authorization |
| Before merge / PR (flow 15) | pr-checklist | includes the changelog entry; reuse results from reuse-check/component-audit; no release numbers without explicit request |
| Flow for a designer (who does what) | artifact-diagramming (+ artifact-design) | swimlane SVG artifact; fall back to plain Mermaid in Markdown if the agent has no such skill |
| Critique, audit or polish an existing interface (on request) | impeccable | reference only; our tokens and rules win |
| Style, palette, font and chart lookup (on request) | ui-ux-pro-max | reference only; never replaces Figma tokens |
| Rename screen/page frames (outside the main flows) | rename-frame | preserve existing custom workflow |
| Figma localization export (outside the main flows) | localization-export | preserve existing custom workflow |

## Skills reduced to 14 — 2026-11-27

The repo's skill set was cut from 24 to 14 so each workflow step has one owner. impeccable and ui-ux-pro-max were removed and then restored the same day because the team uses them.

- **Removed:** doc-coverage (covered by workflow U4, `npm run storybook:coverage` and pr-checklist), ux-writing (deferred; the `design:ux-copy` plugin covers it), add-version-tab and crv-component-code (legacy), prototype-to-figma (a link to a local Codex install, not part of the repo). 
- **Merged:** design-review and map-fix into audit; changelog into pr-checklist; case-planning into component-reuse-check (the full text is kept as a section; the trigger phrases still work). Earlier removed aliases: verify-ds-usage → component-reuse-check, document-update → document.
- Copies of everything removed or merged are in `.skill-backups/2026-11-27-minimal/` and `.skill-backups/2026-11-27-dedupe/` (untracked).
- UI polish: use unslop for any UI work, emil-design-eng for motion, impeccable for critique/audit/polish of an existing interface on request, ui-ux-pro-max for style/palette/font/chart lookups (reference only). impeccable lives in `.claude/skills/impeccable` (v3.5.0; the plugin version may differ) and ui-ux-pro-max in `.agents/skills` with a link from `.claude/skills`. Our Figma tokens and `design-system/rules/agent-rules.md` win over every skill.

Board Maintenance, Apply Playground Changes, Catalog Maintenance and automatic Design–Code Parity & Sync are planned, not implemented by this consolidation. Do not rename existing audits to imply these capabilities exist.

## Consolidation record — 2026-11-24

- Preserved the three user-authored skills from New Cariva DS with their agents metadata and report references.
- Moved the older custom skills intact into `.agents/skills`; retained old `skills/` links for scripts/documentation compatibility.
- Reused global impeccable/prototype-to-figma installations; removed the New folder's redundant figma-implement-design from the active set in favor of the installed Figma plugin.
- Original trees, policies and SHA-256 inventory are recoverable under `.skill-backups/2026-11-24-unify/`. Archives are not active skill directories.
- No app source, package dependencies, tokens, Figma nodes or release numbers changed.

## Stack switch record — 2026-11-26

- The user switched the design system from MUI to shadcn. `shadcn/` is the active DS (components, tokens, theme, Storybook, Canvas stories); the old MUI system, its tokens, rules, export bundle and generator scripts moved to `legacy/mui/` unchanged.
- Skills that read design rules, tokens or component specs now point at `shadcn/`. `crv-component-code` and the create-project export step stay legacy and point into `legacy/mui/`. There is no shadcn dev export yet.
- Root `package.json` now holds only the peer bridge and Code Connect tooling; the MUI dependencies and scripts live in `legacy/mui/package.json`.

## Prototype setup update — 2026-11-27

`create-project` now owns new React/shadcn prototype setup with Storybook Canvas / Preview switching and full-page preview for every Product. This supersedes the historical legacy create-project routing/export note above. The skill defines required delivery behavior; it does not imply a generator or completed mode switch exists in this checkout.

Workspace placement and prototype index follow [workspace-structure.md](workspace-structure.md) (2026-11-27). New prototypes can live in this repo under products/<product-id>/prototypes; design-system is canonical and shadcn is its compatibility link.

## Plugin prerequisites and evidence gates

Dependencies supplement the owner above, not a second audit pipeline. Verify installed skills and available tools.

| Concern | Routing |
|---|---|
| UI/stories | Load installed stories first; follow ui-workflow.md and actual Storybook version. |
| Figma → Code | Load figma:figma-design-to-code before design-context tools and implementation (F1–F3). |
| Binding audit/fix | Follow audit's Binding evidence gate: current node/property/variable IDs; conflicting evidence remains unverified. |
| Figma JavaScript inspection/mutation | Load figma:figma-use before use_figma; visible mutations also require figma:figma-generate-design per plugin instructions. |
| Reusable Figma component/library construction | Also load figma:figma-generate-library. Preserve existing APIs/variables for scoped fixes; a binding fix does not imply a library rebuild. |
| Code Connect | Load figma:figma-code-connect; prepare/validate mappings within scope, publish only with user authorization, report pending publication/Dev Mode verification. |
| Requested UI critique | Use installed Impeccable when applicable under AGENTS.md; it does not replace binding evidence. |

workflow-map.md owns order and gates; ui-workflow.md expands UI steps; this file owns skill selection. Route legacy names to their merged owners, not archived copies. Installation is not proof of access or successful execution.

## Selected case-review practices — 2026-11-28

Selected gstack review ideas are integrated into component-reuse-check at U2/F2 via its `references/case-coverage-review.md`. This remains the one owner for case discovery; gstack is not installed or auto-invoked. Keep one inventory, proposed responses and separate certainty/implementation/QA coverage. No generic design scoring or reopening approved Figma choices.
