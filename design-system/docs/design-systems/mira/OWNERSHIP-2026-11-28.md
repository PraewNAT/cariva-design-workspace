# DS / Product ownership audit — 2026-11-28

ผลรวม: จัด Mira เป็น Design System และ HosXP เป็น Product โดยคง Mock status และ runtime API/visual recipes เดิม
ขอบเขต: Core story grouping, Mira component/theme/docs paths, Code Connect imports, registry, HosXP consumers and Overview MDX. No Figma writes/publication. Existing unrelated working-tree edits were preserved.

| ผล | รายการ / หลักฐาน | วิธีจัดการ / ขอบเขต |
|---|---|---|
| ผ่าน | Registry Product `mock-hosxp` → DS `mira` → `core`; path/ID references validate | `workspace/catalog.json` is the relationship source; prototype records use `productId` |
| ผ่าน | Mira source/theme moved as one unit; Core APIs/tokens/styles unchanged | Actual files now under `src/lib/design-systems/mira`; no copied Core implementations/re-export wrappers |
| ผ่าน | All396 pre-migration Storybook entries retained,400 after adding4docs | Explicit meta IDs preserve old URLs including `products-mock-mira-*`; titles show the new ownership |
| ผ่าน | Four Overview/Foundations docs render; Mira Foundations displays25snapshot tokens | Browser evidence `output/ds-ownership-overviews.json`; minimum visible text13px at1440viewport; no pageerrors captured |
| ผ่าน | Focused Storybook interaction assertions34/34pass | Mira stories plus HosXP Interaction/Happy Path/Workspace and Core Button control; accessibility findings below remain |
| ผ่าน | Application and Storybook builds; workflow and canvas checks | Snapshot manifest refreshed because Product import paths changed; no all-states visual parity claim |
| ผ่าน | Code Connect parse with unreadable-file failure enabled | Updated local source imports/config; no publication performed |
| ข้อค้างเดิม | Story tests still report contrast and heading-order findings | Preserve approved design; not fixed by ownership migration and not reported as accessibility pass |
| ตรวจไม่ได้ | Published Figma Code Connect snippets/doc source descriptions after source moves | Local mapping/docs updated; published descriptions/mappings may still show old paths. Figma update/publication needs its own authorized task |

Existing audits retain historical source paths and dates; the active mapping points at new paths. No DS release or production approval was created. Core source remains at its existing app/components and core/design-system locations; only Mira's ownership folder moved.
