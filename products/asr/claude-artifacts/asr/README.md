# Cariva Space Extension — Claude Artifact

External work item registered in `workspace/prototypes.json`; Product identity is in `workspace/catalog.json`. Source remains in the external repository.

- [Cariva Space Extension · added 2026-12-04](https://claude.ai/artifact/PvN3DtCTpJwzceH9nNbpyU) — link provided by user; access not verified. The date is when the link was added, not the artifact creation/update date.
- [GitHub source](https://github.com/kawinkw/crv-prototype-playground) — access, branch, build and correspondence with the artifact not verified.
- Stack: existing MUI, reported by the user; not migrated to Cariva Core/shadcn.
- Runtime: external artifact; no local app, dev command, port or Canvas.
- Storybook: implemented in `ASR.stories.tsx`, title: `Products/Cariva Space Extension/Claude Artifacts/Cariva Space Extension`.
- Figma: no destination supplied.

GitHub changes do not automatically update the Claude artifact. Update/publish it separately at the source. If the artifact URL changes, append a named, dated link to the central record and retain previous links. No code was imported and no external content was edited.

## Storybook link page

The ASR entry renders registry data as two resource cards and a compact details section. It uses Core Card (all slots), Badge and the exported Button variant recipe on native external anchors, preserving link semantics and new-tab behavior. Storybook supplies navigation; no duplicate sidebar, charts, avatars, forms or overlays are needed. Styling is scoped to `.asr-docs`; Core geometry, tokens and external MUI app remain unchanged. Dates display DD/MM/YYYY.

## Validation — 04/12/2026

**Component Reuse Check — ASR**
ผลรวม: ใช้ Card, Badge และ Button recipe เดิม ไม่พบของซ้ำในขอบเขตที่ตรวจ
ขอบเขต: หน้ารวมลิงก์ ASR; ไม่แก้ Core หรือแอป MUI ภายนอก

| ระดับ | ผล | รายการ | หลักฐาน | ถัดไป |
|---|---|---|---|---|
| — | ผ่าน | Surfaces / status / actions ใช้ Core | ASR.stories.tsx imports Card slots, Badge, buttonVariants | ไม่ต้องแก้ |
| — | ผ่าน | Navigation ใช้ Storybook; anchor คง semantics ลิงก์ | Products/Cariva Space Extension/Claude Artifacts/Cariva Space Extension; href/target/rel play checks | ไม่ต้องแก้ |

สรุป: 4 applicable roles covered; native anchor is deliberate; avatar/chart/form/overlay not applicable
ต่อไป: ไม่ต้องดำเนินการเพิ่ม

**Component Audit — ASR**
ผลรวม: จัดหน้าใหม่และตรวจ rendered page กับ interaction ผ่านในขอบเขตนี้
ขอบเขต: ASR link story ที่ preview width 980 และ 390px; ไม่มี portal; ไม่ตรวจ contrast หรือ source ของแอปภายนอก

| ระดับ | ผล | รายการ | หลักฐาน | ถัดไป |
|---|---|---|---|---|
| — | ผ่าน | ลิงก์และ keyboard focus | test-run products-asr-claude-artifacts-asr--links passed; no reported non-contrast a11y violations after accessible-name fix | ไม่ต้องแก้ |
| — | ผ่าน | Responsive / font minimum | Browser width equals scrollWidth at 980/390px; observed fonts 12–24px; screenshot desktop and mobile inspected | ไม่ต้องแก้ |
| — | ผ่าน | เอกสารและ tokens | README updated; tokens:check and migration:check passed | ไม่ต้องแก้ |
| — | ตรวจไม่ได้ | External artifact / repo correspondence | External source unavailable; no parity claim | ตรวจเมื่อเข้าถึงได้ |

สรุป: ผ่าน 3, ตรวจไม่ได้ 1; focused checks only, no full build or repository-wide regression claim
ต่อไป: เปิด review หน้า ASR เพื่อประเมินหน้าตา

## Sidebar naming — 04/12/2026

Single-story entries without a separate Docs page use the same display name as their final title segment. Storybook then hoists the sole story into a direct link. Applied to six eligible Product entries (ASR, HosXP mock artifact and Canvas, BWC Canvas and both Prototype entries). Export names, meta IDs, URLs, renders and interactions are unchanged. Multi-story components and components with separate Docs remain grouped.

## Product sidebar — 04/12/2026

Shared PrototypeShell now resolves the current entry by `currentId` and shows only entries with its `productId` (or exact Product name for older records). Unknown IDs show no unrelated projects. Row icons are removed; the collapsed rail uses numbered text with the full accessible name/title. The HosXP artifact mock is explicitly associated with `mock-hosxp` so the same Product's work remains visible. Core Sidebar and Button recipes are reused unchanged; no color, font, geometry or external destination changes.

## Preview navigation — 04/12/2026

Registry `previewStoryId` values identify the actual workspace stories. In Storybook, PrototypeShell opens these on the current origin and deployment subpath using `?path=/story/...&nav=0&panel=0` with target `_top`, rather than navigating to localhost inside the iframe. Standalone local apps keep their original dev links; a deployed preview never exposes an unmapped loopback URL as an actionable link. External Claude/GitHub links are unchanged. Five URL regression tests cover deployment subpaths, the actual local Storybook port, standalone dev, unmapped loopback and external artifacts. Canvas already resolves same-origin Storybook URLs outside sync-server mode; its localhost reference is confined to local sync-server configuration.

## Final integration — 04/12/2026

Display name: Cariva Space Extension; stable internal id/path remains asr. Card headings: Prototype and Source code. Focused story and URL tests passed on latest main. Shared sidebar final validation and the superseding passing Canvas result are in workspace/presentation/README.md. No external source imported or automatically synchronized.
