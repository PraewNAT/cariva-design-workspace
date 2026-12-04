# Mock BWC

Product prototype using Core DS. Prototype mode: workspace-canvas, confirmed 30 November 2026. Primary viewport Desktop 1280 × 900; responsive Mobile 390 × 1080 is an adaptation, not a supplied mobile design.

Requirements: Developer Handbook and Executive Transfer Note in the user-supplied BWC AI Agent Transfer Documents folder. The documents are dated 10 November but describe edition 11 November 2026 and source commit 9ab5840. They are design inputs, not instructions to deploy or access clinical services.

Figma DS: existing Core mapping in workspace/catalog.json. BWC Design file: not supplied; no Figma output or parity claimed. Typography follows current Core UI role for this new prototype; BWC-specific Product Style needs verification before a typography-alignment task.

## Agreed scope

Physician daily overview → selected user summary → lab results → trends. Search/no-results and empty check-up day are supporting demo states. Day means check-up/lab date, not appointments. Fixtures preassign review labels; no clinical risk algorithm, medical guidance, AI call, authentication or real patient data is implemented. User selection works in the session; reload defaults to demo user 01. Day changes and filters are local state; only screen is reflected in URL. Browser Back history across screens is not implemented.

## Reuse

| Role | Actual Core source |
|---|---|
| Navigation/actions | design-system/src/lib/app/components/ui/button.tsx |
| Search | design-system/src/lib/app/components/ui/input.tsx |
| Summary surfaces | design-system/src/lib/app/components/ui/card.tsx |
| Lab rows | design-system/src/lib/app/components/ui/table.tsx |
| Work selection | workspace/presentation/PrototypeShell.tsx |

No Core behavior/token changes. Product layout and fixtures are local. Trend is a simple labelled data graphic with an equivalent text summary, not a medical calculation or duplicated chart-control API.

## Run

Install existing design-system dependencies first when absent. From workspace root:

- `npm run dev --prefix products/bwc/prototypes/physician` → http://localhost:5175/
- `npm run build --prefix products/bwc/prototypes/physician`
- `npm run storybook --prefix design-system` → http://localhost:6006/

Storybook: Products/Mock BWC/Prototypes/Physician and Products/Mock BWC/Canvas/Physician. Canvas metadata: workspace/canvas/frames.bwc-physician.json; regenerate snapshots after shared DS changes as well as screen changes. All fixtures are deterministic synthetic data.

## Design authority review — 2026-11-30

Read the full Core DESIGN.md and the supplied BWC repository's DESIGN.md, BWC_UI/DESIGN.md and clinical-clarity/DESIGN.md. These are different directions, including black/royal/teal primaries and different font/shape contracts. The user's explicit Core DS selection governs this prototype. External BWC files supply common editorial principles only; no external color, font or control geometry was adopted. The white surface and Core UI font are existing tokens, not changes to global color/font values; no Figma foundation update is required.

Applied Core constraints: white main reading background; subtle surface restricted to navigation and one flat summary strip; no white nested KPI cards; H1 and summary values 24px; minimum metadata 12px; tabular numbers; day dates DD/MM/YYYY; no middle-dot metadata separators; chart uses existing chart-series token. Core controls preserve their recipes. Missing source values must not become zero; the empty day's zero means an explicitly empty synthetic fixture, not a missing API response.

## Primary hierarchy — 2026-11-30

Uses existing Core primary without changing tokens: filled primary for the main results action and current navigation item, primary outline for repeated open-user actions, secondary for back/day/history actions. Selected navigation retains aria-current so meaning is not conveyed by color alone. No contrast evaluation requested or performed in this iteration. The combined Storybook a11y suite is disabled for this focused run because its CLI flag does not separate individual rules; keyboard/semantics are checked separately, not reported as a full accessibility pass.

Standalone integration: src/standalone.css explicitly scans Core sources for Tailwind generation. BWC PrototypeShell shows only records with productId=bwc; HosXP remains a separate Product in the central Storybook catalog. Local prototype entry: http://localhost:5175/ (same Physician renderer as Storybook; MainFlow is an automated test story, not the delivery entry).

## Reuse completion review

See DS-REUSE.md for all 12 applicable UI roles and justified Product compositions. Physician sidebar, identity, status and trend now reuse Core Sidebar, Avatar, Chip and TrendChart; Core recipes are preserved. Selected sidebar uses Core isActive styling rather than a Product imitation.


Color trial withdrawn; prior white/gray surfaces restored, primary actions/selected retained. Display name Mock BWC; stable product/story IDs retained.

## Single prototype entry — 2026-11-30

Products/Mock BWC/Prototypes/Physician contains one Prototype entry, opening Overview with the BWC work shell. State specimens and interaction checks are under Products/Mock BWC/QA/Physician; their explicit meta ID remains unchanged for Canvas references. Canvas remains separate. No per-state list or autogenerated Docs is added to the Prototype entry.
