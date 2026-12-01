# Mock Dashboard · Hospital overview

Product: [Mock Dashboard](../../PRODUCT.md) · Design System: Core · Method: workspace Canvas (chosen 2026-12-01). Mock data only.

Run from the workspace root: `npm --prefix products/mock-dashboard/prototypes/mock-dashboard-overview run dev` → http://localhost:5178/ (`?case=<frame id>` opens a Canvas case)
Storybook: Products / Mock Dashboard / Prototypes / Overview, and Canvas / Overview / Board.

## Who and what

For a nurse in charge or a hospital administrator who needs to see, in one look, what to act on today. Reading order: four key numbers → patient flow over time and "act now" → waiting queue → bed occupancy and visit types.

## Cases

| Case | Status | Where |
|---|---|---|
| Loading | Proposed | story `loading`, Canvas 01 |
| Overview, today | Proposed (first design) | `ready`, Canvas 02 |
| Period 7 days / 30 days | Proposed | `week-view` (Canvas 03); 30 days by clicking |
| Queue filtered by department | Proposed | `er-queue`, Canvas 04 |
| Queue with nobody / no search result | Proposed | `empty-queue`, Canvas 05 |
| Mobile 320px | Responsive adaptation, no mobile design source | `mobile`, mobile frames |
| Load failure, stale data, permissions | Not done | — |

No requirement is confirmed yet: the request only asked for a good-looking dashboard.

## Mock rules (placeholders, not hospital policy)

Waiting over 45 minutes = red, over 30 = amber. Ward occupancy 95% and up = "เกือบเต็ม", 90% and up = "หนาแน่น". Loading lasts 1.2 s. The export button only shows a message.

## DS use and gaps

Core: SidebarIconRail, Avatar, Button, Card, SegmentedControl, Tabs, InputGroup, Table, Tag, Progress, Skeleton, Empty, Toaster, TrendChart, VisualizationChart. Product-local compositions: metric strip, alert list, ward list (see the Components used page).

- DS gap: no stat / metric strip component (`CardMetric` is a 90×56 vital-sign tile).
- DS gap: `VisualizationChart` donut repeats the slice names under the chart as well as in the legend; hidden here with scoped CSS.
- Not used: `TrendChart` has no legend of its own, so the panel adds one.

## References

Refero MCP was not signed in, so no real-product references were studied. Layout follows `design-system/rules/screen-design.md`.
