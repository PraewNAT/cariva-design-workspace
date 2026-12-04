# Prototype index — Cariva Design Workspace

**Ownership correction (2026-11-28):** HosXP is a Product; Mira is its Design System, extending Core. The current HosXP implementation remains **Mock HosXP** (`mock-hosxp`), not production work. Mira is no longer listed as a Product. [Registry](../workspace/catalog.json) records Product → DS relations.

Updated 27 November 2026. The runtime list for the sidebar lives in [workspace/prototypes.json](../workspace/prototypes.json); it lists registered Product work items, including explicitly labelled mocks, with no DS specimens masquerading as Products.

| Product | Prototype / path | Status | Run from workspace root | Local URL | Storybook | Figma | Last checked |
|---|---|---|---|---|---|---|---|
| Mock HosXP (mock) | [Mock HosXP homepage](mock-hosxp/prototypes/mock-hosxp-home/README.md) | local prototype; not connected to backend/microphone | `npm --prefix products/mock-hosxp/prototypes/mock-hosxp-home run dev` | http://localhost:5174/ | Products/Mock HosXP/Prototypes/Home, port 6006 | [Homepage 812:34676](https://www.figma.com/design/cc5bDyHoQauXzugSwTH4Wd/CarivaSpace-for-HosXP?node-id=812-34676) | 2026-11-27 |
| Mock Dashboard (mock) | [Hospital overview](mock-dashboard/prototypes/mock-dashboard-overview/README.md) | local prototype; mock data | `npm --prefix products/mock-dashboard/prototypes/mock-dashboard-overview run dev` | http://localhost:5178/ (dev server not opened yet) | Products/Mock Dashboard/Prototypes/Overview, port 6006 | none | 2026-12-01 |

Design Systems are catalogued separately: [Mira DS](../design-system/docs/design-systems/mira/DESIGN-SYSTEM.md). Mock HosXP uses Mira + Core.

Add new work following the [workspace rules](../rules/workspace-structure.md); do not create an app or fake data just to fill the index.

Mock HosXP Canvas has a separate [folder and entry](mock-hosxp/canvas/mock-hosxp-home/README.md): **Products / Mock HosXP / Canvas / Home / Board** in Storybook. It renders the existing Mock HosXP prototype cases.

## Mock BWC · Physician — 2026-11-30

Prototype, Core DS, workspace-canvas. Source: `products/bwc/prototypes/physician`; run `npm run dev --prefix products/bwc/prototypes/physician`, localhost http://localhost:5175/. Storybook `Products/Mock BWC/Prototypes/Physician`; Canvas `Products/Mock BWC/Canvas/Physician`. Requirements: supplied transfer documents (edition 11 November 2026); BWC Figma Design destination not supplied. See PRODUCT.md for demo boundaries and validation.

## Cariva Space Extension · Claude Artifact — added 2026-12-04

[Cariva Space Extension link record](asr/claude-artifacts/asr/README.md), path `products/asr/claude-artifacts/asr`. External prototype, existing MUI (user-reported), method `claude-artifact`.

- [Cariva Space Extension · added 2026-12-04](https://claude.ai/artifact/PvN3DtCTpJwzceH9nNbpyU)
- [GitHub source](https://github.com/kawinkw/crv-prototype-playground)
- Run command / local port / Canvas: not applicable; no local app imported.
- Storybook: `Products/Cariva Space Extension/Claude Artifacts/Cariva Space Extension`, story `Cariva Space Extension`; source `products/asr/claude-artifacts/asr/ASR.stories.tsx`.
- Figma: not supplied. External access, build and source-to-artifact correspondence: not verified.

The date records link registration, not artifact creation or successful access verification. GitHub and Claude Artifact updates remain separate.

### Mock BWC physician v2 — 04/12/2026

Workspace-canvas at `products/bwc/prototypes/physician-v2`; run `npm run dev --prefix products/bwc/prototypes/physician-v2`, localhost port 5176. Storybook `Products/Mock BWC/Prototypes/Physician v2`; shares the registered Physician Canvas and its original screen fixtures (no separate v2 Canvas parity claim). Core DS, synthetic data; no BWC Figma Design destination supplied.
