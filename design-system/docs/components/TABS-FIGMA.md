# Tabs — Figma to code (Draft, 2026-11-26)

## Update 30 December 2026: Folder redrawn, three sizes

Current look. Where the older sections below differ, this section is right. Standard and Pills are unchanged.

| `size` | height | padding left / right | gap | icon | text | radius | count |
|---|---|---|---|---|---|---|---|
| `sm` | 32 | 12 / 8 | 4 | 16 | 12/16 | 8 | 20 |
| `default` | 40 (was 56) | 16 / 8 | 4 | 20 | 14/20 | 12 | 24 |
| `lg` | 48 | 16 / 8 | 8 | 24 | 16/24 | 16 | 24 |

- There is no tray fill. The count is a `badge` (Figma property `showBadge`, was `showTag`), selected `primary`, otherwise `default`, with the badge's own padding.
- Standard and Pills: tabs wider than their container scroll sideways. The selected tab scrolls into view and the side that hides more tabs fades over 32px; there is no scrollbar (code only; Figma does not define it).
- Folder never scrolls (31 December 2026, the user chose this over scrolling; the button is `tabs-folder-more` `7675:609` in Figma, turned on with `showMore`). By the width of its own container it first drops the icons (counts stay; a tab without a label keeps its icon), then moves the tabs that do not fit into a "เพิ่มเติม" menu that shows how many are in it. The selected tab always stays in the row, so one picked from the menu comes up in the last place and keeps it until another is picked from the menu. `moreLabel` on `TabsList` changes the menu's label. `stretch` and vertical lists have no menu.
- Content panel (31 December 2026; Figma `tabs-folder-panel` `7675:850`, with `Tabs` and `Content` slots; `tabs-folder` `4725:21088` is the version without it): in a horizontal folder, the `TabsContent` next to `TabsList` is a white panel that continues the selected tab, with no gap. Radius 8 / 12 / 16 and padding 16 / 16 / 24 by size; same shadow as the tab. Its top left corner is square while the first tab is selected. Set `panel={false}` on `TabsList` when the content brings its own cards or table. Set `--tabs-panel-pad` on `TabsContent` to change the padding. Place it on `on-surface/subtle` or `sunken`; on white only the soft shadow shows its edge. `TabsContent` must be a direct sibling of `TabsList`.
- The selected surface, both curves and the shadow are one shape that slides to the selected tab in 350ms, as Pills does. Keyboard selection and reduced motion skip it.
- The selected tab is `on-surface/default` with a curve on the right, and one on the left too when it is not the first tab (Figma `leftCurve`; automatic in code).
- Hover is a pill behind the label, centred: 28 high in `sm`, 32 in `default`, 36 in `lg`. Around a count it leaves the same space above, below and to the right (4 / 4 / 6). Changed in code and in the Figma `tabs-folder-trigger` hover variants on 31 December 2026. Without a count, code keeps 8 on the right; the Figma variant keeps 4 / 4 / 6.
- The selected shadow is a CSS filter with the values of Figma `glossy/tab-selected`, so it follows the curves.

Source: [Tabs page](https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt?node-id=3875-4437). Updated mapped [Figma documentation](https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt?node-id=4838-64978) in place using Document Template `4537:130394` / Blocks `4537:130684`. All 27 specimens remain linked instances; template block containers alone are detached. Main component property APIs and variant geometry are unchanged (five sets plus standalone Folder).

| Family / source | Code recipe | Geometry |
|---|---|---|
| Standard base `4724:141435` (8), group `6086:59` (2) | `variant="standard"`, `size="default" / "sm"` | 48/32px; icon 24/16px; label 14/20 or 12/16px; indicator 2px |
| Pills base `3875:4448` (8), group `3875:4462` (4) | `variant="pills"` (or default), `tabVariant="default" / "line"`, `stretch` | item 36/48px, group 44/64px; padding 4/8px |
| Folder base `4725:18223` (4), standalone `4725:21088` (1) | `variant="folder"`, optional trigger `badge` | 56px; padding 16/24px; original 30×45.5 curve asset; shadow/2xl |

Exports remain Tabs, TabsList, TabsTrigger, TabsContent and tabsListVariants. Tabs forwards Base UI root orientation and controlled/uncontrolled props. TabsList adds variant, tabVariant, size, stretch and color (`primary` / `secondary` selected text for Standard). Legacy `variant="line"` aliases Standard; it differs from Pills `tabVariant="line"`. TabsTrigger adds icon, badge and notification. Notifications use the existing error Badge dot (6px); counts reuse Badge standard with local 8px horizontal padding. Omit icon/children/badge to hide them; icon-only triggers require an accessible name.

```tsx
<Tabs defaultValue="summary">
  <TabsList variant="standard" color="secondary" aria-label="ข้อมูลผู้ป่วย">
    <TabsTrigger value="summary">ภาพรวม</TabsTrigger>
    <TabsTrigger value="history" notification>ประวัติ</TabsTrigger>
  </TabsList>
  <TabsContent value="summary">ข้อมูลสรุป</TabsContent>
  <TabsContent value="history">ประวัติผลตรวจ</TabsContent>
</Tabs>
```

Base UI defaults to manual activation: arrows move focus, Enter/Space activates. `activateOnFocus` on TabsList enables automatic activation. Disabled tabs can receive arrow focus but cannot activate. Horizontal and vertical layouts, controlled state, icon-only names, notification, counts, Thai truncation, local scrolling and Dialog usage are covered in the ten stories under Core/Components/Tabs.

Typography observed in all three Figma families: IBM Plex Sans Thai Medium; browser uses IBM Plex Sans Thai with 14/20px or Standard small 12/16px. Original vector paths are used as CSS masks with their original 24px icon-box offsets. No screenshot of a component is used for UI. Fixed 36px centered Pills items avoid source 6px vertical padding. Full-width content truncates within equal-width items; intrinsic-width groups scroll inside their wrapper. Source fixed group widths are specimens, not hardcoded limits in production.

Known differences: Figma has no disabled/vertical runtime behavior; those follow Base UI and existing tokens. Standard base selected text is neutral while composed source instances use primary; code exposes both colors explicitly. Primary #1789FA against white is about 3.5:1, below normal-text AA, retained and recorded as pending. Folder uses the original curve with a 1px seam overlap and existing shadow token; this is not a claim of pixel-perfect shadow silhouette parity.

Verification: 10 Tabs + 5 catalog interaction stories passed; accessibility reports remain (see TABS-AUDIT.md). Build, token drift and story-file coverage checks passed. Evidence: `output/tabs/`.

### Selection animation - 2026-11-26

Standard underline and Pills background use Base UI Indicator with interruptible 350ms transform/size transitions, cubic-bezier(.4,0,.2,1). Folder color/shadow transition for 320ms. Panel selection stays immediate. Keyboard focus-visible and prefers-reduced-motion disable transitions. The existing Figma template Callout documents this code motion decision; specimens remain static linked instances. No new dependency or public prop.

## Figma set renames (26 Nov 2026, the user confirmed as proposed)

| New name | Original name | Changed prop | instances |
|---|---|---|---|
| `tabs-standard` (`TabsList variant="standard"`) | `crv-tabs-standard` | `size` large / small → `default` / `sm` | 4 → 4 |
| `tabs-standard-trigger` | `crv-tabs-standard-base` | `size` same | 22 → 22 |
| `tabs-pills` (`TabsList variant="pills"`) | `crv-tabs-pills` | `variant` fullWidth / standard → `stretch` true / false | 8 → 8 |
| `tabs-pills-trigger` | `crv-tabs-base` | — | 76 → 76 |
| `tabs-folder-trigger` | `crv-tabs-folder-base` | `selected` yes / no → true / false | 19 → 19 |
| `tabs-folder` (standalone) | `crv-tabs-folder` | — | 4 → 4 |

Individual tab items end with `-trigger` (= `TabsTrigger`); the group uses the bare name (= `TabsList`)
