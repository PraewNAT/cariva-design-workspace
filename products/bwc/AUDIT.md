# BWC DESIGN.md alignment audit — 2026-11-30

Result: aligned within the four-screen prototype scope. Authority: full Core DESIGN.md; external BWC design directions inspected but conflicting palettes/fonts/control geometry were not adopted because the user selected Core DS. No global tokens or Core recipes changed.

| Severity | Status | Item | Evidence | Next action |
|---|---|---|---|---|
| — | Pass | Surfaces and density | White main reading area; subtle navigation + one flat summary strip; no nested white KPI cards | Preserve for new screens |
| — | Pass | Typography/content | H1/summary 24px, dates DD/MM/YYYY, tabular numerals, no middle-dot metadata; chart uses existing series token | Product font mode still provisional |
| — | Pass | Computed responsive checks | Four screens × 1280/390/320px: minimum text12px, no document horizontal overflow | Longer production data not certified |
| — | Pass | Interaction and focused accessibility | Fresh Storybook runner: MainFlow and SearchAndEmptyReviewed pass, no reported accessibility violations; explicit secondary button DOM assertion passes | Not a full WCAG certification |
| — | Pass | Canvas | Eight refreshed Desktop/Mobile frames; all six action-source anchors captured; canvas:check passed | Rephotograph after DS changes |
| — | Pass | Builds/rules | Product build, Storybook build, workflows:check and diff whitespace passed | No commit/push requested |
| — | Pass | Reuse/skills | Core Button/Input/Card/Table retained; create-project and shadcn now require complete DESIGN.md read before every UI task | Scope gate includes Product conflicts |
| — | Pending | Figma parity / production scope | No selected BWC Design file or verified BWC font mode; no backend, clinical algorithm, auth or other role implementation | Obtain authority when extending scope |

The earlier primary-button contrast report came from the stale running test environment: before restart a DOM assertion read primary despite current secondary source; after restarting the target-package Storybook the assertion and a11y run pass. This supersedes the previous unresolved runner finding, without asserting the shared primary token itself is fixed.

Visual check: Desktop overview and Mobile overview snapshots inspected. Measurements and tests were run through browser/Storybook. Full keyboard journey across every control, portal consumers (none added), clinical correctness and Figma visual parity are not certified. Mobile is a responsive adaptation. Source inputs contain synthetic fixtures only.

## Primary action update — 2026-11-30 (latest scope)

| Severity | Status | Item | Evidence | Next action |
|---|---|---|---|---|
| — | Pass | Primary hierarchy | Core filled results CTA/current nav, primary-outline user actions, secondary back/day/history | Preserve selected meaning with aria-current |
| — | Pass | Interaction regression | Fresh runner MainFlow and SearchAndEmptyReviewed pass; asserts current item primary and main CTA default variant | No new Core API |
| — | Pass | Canvas and builds | Eight snapshots refreshed; action anchors retained; Product/Storybook builds and canvas:check passed | Reuse same screens across surfaces |
| — | Excluded | Contrast | Explicit user instruction; not evaluated in this iteration | Evaluate only on request |
| — | Limited | Accessibility | Combined automatic a11y run disabled via documented CLI flag; named buttons/aria-current retained and interaction assertions exercised | No full accessibility certification |

This section supersedes the earlier audit scope for the final primary styling. Earlier contrast discussion is historical evidence, not a new check or a reason to replace primary.

## Standalone integration correction — 2026-11-30

BWC standalone previously imported globals without explicitly scanning Core sources for Tailwind generation; Storybook styles therefore differed. Added a Product standalone CSS entry with Core, Product and shared-shell source scanning. BWC standalone and Workspace story now pass a BWC-only subset to PrototypeShell, preserving shared tooling without listing HosXP in this Product. Core/other Products unchanged. Verified build and computed navigation background/height/radius/font across standalone and Storybook; no contrast evaluation.

## Complete DS reuse review — 2026-11-30 (latest)

Result: all 12 applicable UI roles inspected; no unexplained hand-built DS equivalents remain in Physician within this scope. Full role-to-source decisions: DS-REUSE.md. Core Sidebar replaces custom aside/menu, Chip replaces status/demo pills, Avatar replaces identifier discs, TrendChart replaces manual bars. Button/Input/Card/Table retained. Summary dl and domain rows are justified Product compositions. No shared Core changes.

Validation: Product and Storybook builds passed (chunk-size warning remains), MainFlow/SearchAndEmptyReviewed interaction tests passed, 12 rendered combinations (four screens ×1280/390/320) minimum12px/no document overflow, refreshed eight Canvas snapshots and six action anchors, canvas:check/workflows:check passed. Desktop overview snapshot visually inspected. Work selection remains BWC-only. Contrast excluded by request; combined automatic a11y suite disabled, so no full accessibility claim. No Figma destination/parity or production clinical validation supplied. This is agent-run evidence, not CI/background enforcement.

## Sidebar height correction — 2026-11-30

Previous reuse validation missed a visible layout defect: Core Sidebar collapsible=none uses h-full but the Product parent had only min-height, so sidebar height resolved to content. Product shell now owns sticky top0/height100dvh/nonshrinking layout. Browser assertions on standalone and Storybook at1280×800 confirm sidebar height800, top within1px before/after500px scroll, footer inside; at390px the Product sidebar is hidden as designed. Screenshot visually rechecked and Canvas snapshots refreshed; canvas:check passed. No Core changes or contrast checks. Earlier claim that rendered sidebar layout had passed was incomplete and is superseded here.

## Core color trial — 2026-11-30

BWC-only CSS trial uses existing primary-subtle/strong/border tokens in heading, profile, summary and top accent. All12 UI roles retain prior Core composition decisions; no new control or global token introduced. Product build, both focused interaction stories and canvas:check passed. Eight snapshots refreshed; overview visually inspected;12 viewport/state measurements retain min12px/no document overflow. No contrast checks. This is a scoped visual trial, not adoption across Products.

## Reverted color trial / Mock name — 2026-11-30

User preferred earlier white/gray surfaces: removed only the scoped color-trial CSS; primary actions, selected controls and sidebar-height fix retained. Display name updated to Mock BWC in UI/registry/Storybook, with explicit meta IDs preserving existing URLs. Product ID/path remain bwc; this is a display-name change, not a migration. No contrast check.

## Combined PR validation — 04/12/2026

Both standalone Product builds passed. Focused Main Flow tests for physician and physician-v2 and physician search/empty test passed on the latest-main integration checkout. Core primitives remain unchanged. Added source-generated Components used docs for both prototypes under QA; refreshed eight Physician Canvas frames and canvas:check passed. physician-v2 references the shared original Canvas; no distinct v2 Canvas parity claimed. Shared navigation now filters Product, removes row icons and opens same-origin Storybook workspace stories after deployment; four Product workspace consumers passed focused tests. Contrast excluded by user direction, no clinical/Figma parity certification.
