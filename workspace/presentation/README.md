# Product prototype navigation

`PrototypeShell` reuses Core Sidebar and Button. It resolves the current work item from `currentId`, filters the supplied registry to the same `productId`, and falls back to the exact Product display name for older entries. Unknown current IDs show no unrelated projects. There are no row icons. The collapsed rail uses numbered text with full accessible names and title tooltips; expand/collapse and Cmd/Ctrl+Backslash are retained.

Registry entries keep `url` for standalone development. Local prototypes also provide `previewStoryId`, obtained from the actual Storybook index. In Storybook's `iframe.html`, navigation uses the current origin and deployment subpath with `?path=/story/<id>&nav=0&panel=0`, target `_top`. This opens the manager at the correct workspace story, rather than nesting it in the preview iframe. Unmapped loopback links are unavailable on deployed hosts. External Artifact URLs are preserved. No production host or fixed local Storybook port is hardcoded.

## Validation — 04/12/2026

**Component Reuse Check — PrototypeShell**
ผลรวม: ใช้ Sidebar/Menu/Button เดิม แก้เฉพาะการเลือกข้อมูลและลิงก์
ขอบเขต: shared shell, HosXP and BWC consumers; no Core recipe changes

| ระดับ | ผล | รายการ | หลักฐาน | ถัดไป |
|---|---|---|---|---|
| — | ผ่าน | Navigation/surface/actions ใช้ Core | PrototypeShell imports Sidebar slots and Button | ไม่ต้องแก้ |
| — | ผ่าน | ไม่มี row icon และข้อมูลข้าม Product | Mock artifact play checks navigation text and anchor svg count | ไม่ต้องแก้ |

สรุป: applicable navigation/surface/action roles reused; avatar/chart/form/overlay unchanged or not applicable
ต่อไป: ไม่ต้องดำเนินการเพิ่ม

**Component Audit — PrototypeShell**
ผลรวม: focused checks passed; no deployed parity claim
ขอบเขต: HosXP workspace/artifact and both BWC prototypes; no contrast evaluation

| ระดับ | ผล | รายการ | หลักฐาน | ถัดไป |
|---|---|---|---|---|
| — | ผ่าน | Product isolation, icons, collapse and workspace behavior | four focused Storybook tests passed | ไม่ต้องแก้ |
| — | ผ่าน | Deployment-safe URLs | node --test workspace/presentation/prototype-link.test.ts, 5 passed | ไม่ต้องแก้ |
| — | ผ่าน | Browser navigation | clicked HosXP Homepage from artifact; same Storybook origin, expected workspace ID; screenshot /tmp/product-sidebar-fixed.jpg | ไม่ต้องแก้ |
| — | ผ่าน | Build | npm run build and build-storybook passed | ไม่ต้องแก้ |
| — | ตรวจไม่ได้ | Live deployed regression | not pushed/deployed; shared checkout includes unrelated work | verify PR preview after creation |

สรุป: ผ่าน 4, ตรวจไม่ได้ 1. a11y disabled for the four consumer tests to avoid out-of-scope contrast checks; no full accessibility claim. Existing ASR non-contrast accessibility checks passed earlier. BWC Canvas snapshots are stale in this shared working tree; canvas:check is not passing.
ต่อไป: isolate intended PR scope and verify the deployed preview

## Final PR validation — 04/12/2026

Combined on the latest main baseline. Nine focused story tests passed, covering ASR, HosXP artifact/workspace, both BWC workspace entries and main flows, BWC search/empty and existing Mock Dashboard workspace. Five URL tests passed. App/standalone builds, lint (existing warnings), tokens, migration, Core story coverage, workflows, sync status and Canvas checks passed. BWC eight-frame snapshots regenerated after Components used docs; this supersedes the earlier stale-snapshot note. Main's Mock Dashboard record is retained and has a verified previewStoryId. No Figma parity, clinical correctness or external Artifact/source equivalence is claimed.
