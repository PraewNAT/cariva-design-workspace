# Sidebar V.2 — Figma specification

Read from Figma on 29 December 2026: [Sidebar V.2](https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt?node-id=7434-4289) (Cariva Core Design System file). V.2 is separate from [V.1](SIDEBAR-FIGMA.md), which existing screens still use. No screen has been migrated yet.

## Figma name ↔ Code

| Figma | Node | Code |
|---|---|---|
| `sidebar-v2` | 7516:544 | `AppSidebarV2` (`app/app-sidebar-v2.tsx`: `logoMark`, `logoText`, `sections`, `preferences`, `card`, `action`, `account`) inside `SidebarV2Provider` |
| `collapsed` | — | the provider's `open` / `defaultOpen` |
| `variant` sidebar / floating | — | `variant` on `AppSidebarV2` |
| `showMore` | — | no prop: `SidebarV2Content` shows the button when the menu is too long; `moreLabel` changes its text |
| `nav-item` | 7436:4361 | `SidebarMenuItem` + `SidebarV2MenuButton` (`isActive`, `disabled`), with `SidebarV2MenuCount` for `count` |
| `nav-item` with `showSwitch` | 7436:4361 | `SidebarV2MenuSwitch` (`checked`, `defaultChecked`, `onCheckedChange`, `disabled`); in `AppSidebarV2` an item with `switch` |
| `language-toggle`, `theme-toggle` (`toggle-group-pill`) | 7441:380 | `ToggleGroup variant="pill" size="sm"` |
| `sidebar-sub-menu` | 7474:198 | `SidebarV2MenuSub` |
| `sidebar-sub-menu-item` | 7474:166 | `SidebarV2MenuSubItem` + `SidebarV2MenuSubButton` (`isActive`, `aria-disabled`) |
| `credit-card` | 7509:6086 | `SidebarV2CreditCard` (`app/sidebar-v2-credit-card.tsx`: `label`, `balance`, `total`, `setting`), passed to `AppSidebarV2` as `card` |
| `state` hover, pressed, focusVisible | — | CSS |

Open/collapse, the Cmd/Ctrl+B shortcut, the mobile sheet and tooltips come from V.1's `ui/sidebar.tsx`. Only the look is separate, so those fixes are made once.

## Spec

| Part | Value |
|---|---|
| Sidebar | width 280, collapsed 64; fill `background/white` (`--cds-bg-white`), border on the inner side only; padding 16 (16/12 collapsed); gap 12 |
| Floating | same panel, 12 from the top, bottom and outer edge; radius 24, 1px `border/default` all round, `shadow/md`; takes 292 / 76 of the page. Phones get the normal sheet |
| Row | height 36, radius 8, padding 8, gap 8, icon 20, label 14/20 Medium, `content/secondary` |
| Hover / pressed | `on-surface/action/hover` / `on-surface/action/pressed` |
| Active | `on-surface/action/selected`; label and leading icon `brand/primary/content/default`; count and trailing icon stay `content/secondary` |
| Focus | 2px ring inside the row, `border/system` |
| Disabled | `content/disabled`, no fill |
| Credit card | padding 12, gap 8, radius 12, 0.5px `border/default`, `shadow/md`, fill `on-surface/default`; title 14/20 Medium, amount and setting 12/16, coin 16, bar 4, switch `sm` |
| Sub-menu | indent 16, 2px rail per row in `border/default`, active row `brand/primary/on-surface/default`, no gap between rows |

## Differences from Figma

| Topic | Code | Reason |
|---|---|---|
| Expanding a collapsed sidebar | the logo mark is the button | Figma has no control for it |
| Collapse motion | 200ms linear with the panel, as in shadcn: icons keep their place, content without room fades and shrinks (`SidebarV2Collapsible`); a sub-menu opens and closes the same way (`SidebarV2MenuSub open`); off when the system asks for reduced motion | Figma does not define motion (user confirmed 29 December 2026) |
| Expandable row while collapsed | opens the sidebar and the sub-menu | Figma does not define it |
| Long menu while collapsed | the icons scroll, with no visible scrollbar | Figma does not define it; the shared shell stops scrolling, which hid the last icons |
| More menus below | `SidebarV2Content`: a small elevated button (`moreLabel`, "ดูเมนูเพิ่ม") shows while rows are hidden below, scrolls three quarters of a screen, and leaves on the first press or scroll until the page loads again; a 40px fade stays while anything is below. Collapsed, it is the icon only | user approved 31 December 2026; Figma shows it with `showMore`, code decides by itself from the menu height |
| Credit card amount | the bar is `balance / total` | Figma shows 1,200/10,000 with a 65% bar, so its numbers and bar do not match |
| Account detail text | 12px | Figma uses 10px; the DS minimum is 12px |
| Focus ring | inside the row | Figma draws it outside; the sidebar clips anything outside a row |
| Count font | UI font with tabular figures | Figma uses IBM Plex Mono, which the code does not load |
| Row with a switch | a label around the switch, never a link or button | a control inside a button is not valid, so the row cannot also navigate |
| Code Connect for `showSwitch` | Dev Mode shows `SidebarV2MenuButton` | a boolean property cannot select another component; use `SidebarV2MenuSwitch` |
| Row with a switch, collapsed | the icon toggles and turns brand while on | Figma does not define it and there is no room for the track |
| Logo | the Cariva logo by default (`app/assets/brand/`, exported from this Figma component) | a Product can pass its own through `logoMark` / `logoText`; the symbol stays in place while collapsing and only the name fades |

## Checks

Stories `Default`, `Collapsed`, `Floating`, `FloatingCollapsed`, `CollapseAndExpand`, `SmoothCollapse`, `ManyMenus`, `MoreMenus`, `MoreMenusFloating`, `MoreMenusMobile`, `CreditCard`, `MenuSwitch`, `MenuStates` and `Mobile` measure sizes, colours, disabled and focus. Pressed is set per Figma but not measured.
