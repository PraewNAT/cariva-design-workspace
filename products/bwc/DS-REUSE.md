# BWC UI role inventory — 2026-11-30

Scope: Physician.tsx, standalone/Workspace shell, Product CSS. All 12 applicable roles reviewed against actual Core source and stories. No Core changes or contrast checks.

| UI role | Actual implementation / candidate | Decision |
|---|---|---|
| Work selection | shared PrototypeShell → Core Sidebar | Reuse; filtered to BWC |
| Physician sidebar | Core SidebarProvider/Sidebar/Header/Content/Footer/Menu/MenuButton | Replaced hand-built aside/menu; Core isActive recipe |
| Page navigation | Core Button + aria-current | Product page navigation, not tab-panel primitive |
| Actions/date paging | Core Button | Reuse; Product owns callbacks/day fixture |
| Search | Core Input | Reuse; Product local filter |
| Status/demo labels | Core Chip sm without onClick/delete | Replaced hand-built spans; informational, no clinical tone inferred |
| Identity | Core Avatar lg + AvatarFallback | Replaced hand-built identifier discs |
| Panels | Core Card/Header/Title/Content | Reuse |
| Lab table | Core Table primitives | Reuse |
| Trend | Core TrendChart → ChartContainer/Recharts | Replaced arbitrary-height bars; source values/unit + text summary retained |
| Summary strip | Product dl/dt/dd, Core tokens | Legitimate summary layout, not reimplementation of CardMetric API |
| Patient rows/header/footer | Product semantic article/section/header/footer | Domain composition of Core controls/Avatar/Chip, not a generic replacement |

Inapplicable: forms/validation, dialogs/popovers/portals, media playback, pagination beyond fixture day selector. No other Product internals imported. The shared work-selection shell still owns its own behavior; this task does not refactor that tool's internals. Component selection is reviewed from source/contracts, while rendered/interaction evidence is recorded in AUDIT.md.
