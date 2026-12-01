# Cariva Core rules — adapted

For copied/external components, follow [Component adoption flow](component-adoption-flow.md). Reuse our existing components and Product recipes, including radius and geometry, rather than retaining the source library's shape and only changing colors/fonts. Respect explicit task constraints and report remaining gaps before claiming complete adoption.

Adapted from `/Users/natthaphorna/Cariva DS/rules/core-rules.md` and `rules/DESIGN.md` dated 24 November 2026. Used together with AGENTS.md and [Screen design principles](screen-design.md); older requirements are not read as approval to migrate or sync everything

## Reuse existing first

- Search Core and Product components through the Component Reuse Check before creating UI, including sidebar, header, modal, table and composed elements; no exception because writing the layout yourself is faster
- Use existing props/variants/tokens first; if it truly cannot be composed, state the limitation and propose an extension; do not silently create duplicates
- Use semantic colors and font roles per the sections below; do not create a palette from experimental documents over Core
- Core does not depend on a Product's routing/API/business logic; Product-specific parts live in the Product area

## Naming and contract

- Figma components use kebab-case and code uses PascalCase; currently `crv-*` / `Crv*` is used; do not start a new `cv-*` / `Cv*` prefix set or automatically rename existing ones
- Screen frames use `{Flow}/{Screen Name}` in Title Case; state uses ` - {State}`; do not apply screen naming rules to components
- Read the actual props; do not create unsupported props from names in Figma; if there is a mapping, reuse the mapped component
- If several primitives must be composed, separate a wrapper/composition, e.g. button + badge; do not pass badge props to Button
- Keep the existing API and radius, especially for Figma alignment work; do not add props/variables or use special padding values to force a size

## Stack and implementation

- The current runtime is React/shadcn Base UI per the start order of 24 November 2026; MUI/Crv is in legacy reference
- New pages use the actual shadcn API; the Lab's migration-adapters convert only props that have consumers and do not use MUI sx or ThemeProvider
- React is currently 19; do not cite React 18 prohibitions as a permanent reason, and do not rewrite forwardRef that still works without work that calls for it
- When touching a component, check the existing selector/contract points; use markers owned by the component such as `data-ui` or `data-slot` according to the implementation; do not declare that every component has complete attributes/variant table without checking
- Defaults and metrics should come from a single recipe; when adjusting, consolidate within scope and do not rewrite every one to match the structure in the docs

## Where visual values live

- Visual tokens: [Figma DS](https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt), with the full list in [VARIABLES.md](../design-references/figma/VARIABLES.md)
- Current code: `tokens.json` → `npm run tokens:generate` → `src/lib/core/design-system/tokens/tokens.ts`, `generatedPalette.ts` and `semantic.generated.css`; the theme entry is `src/app/globals.css` (shadcn Base UI)
- When told that variables were edited, follow the [Variable change flow](figma-variable-change-flow.md)
- Values from older documents or snapshots are evidence of the time they were read; they do not override the latest Figma or the user's instructions
- Layout and visual hierarchy: [Screen design principles](screen-design.md). Observed Product fonts and known drift: [Font observations](../docs/FONT-OBSERVATIONS.md)

## Colour roles

Use semantic tokens in components and in the CSS/theme adapter; do not put raw hex or primitive Slate/Tailwind values in directly to stand in for a role. Hex values in documents or export files are reference only; they are not permission to hardcode them in the UI.

| Role | Token |
|---|---|
| Page background | `color/bg/white` |
| App shell | `color/bg/subtle` |
| Card/input/menu | `color/on-surface/default` |
| Modal/popover | `color/on-surface/elevated` |
| Primary text/icon | `color/content/primary` |
| Secondary text/icon | `color/content/secondary` |
| Placeholder | `color/content/placeholder` |
| Disabled content | `color/content/disabled` |
| General border/divider | `color/border/default` |
| Emphasized border | `color/border/strong` |
| Disabled border | `color/border/disabled` |
| Focus/system border | `color/border/system` |
| Validation error border | `color/border/error` |
| Primary action | `color/brand/primary/on-surface/default` |
| Selected surface | `color/on-surface/action/selected` |

- `bg` is for page-level backgrounds; `on-surface` is for component surfaces and interaction states; `content` is for text and icons
- `brand/primary` and `brand/secondary` are used by brand role; do not interpret brand secondary as secondary text
- Destructive/error/validation use `color/status/error/*`; success/warning/info use the status family that matches the meaning, with text or an icon, and do not rely on color alone
- `color/accent/*` is for chart data series, avatars or decorative groups; do not use it in place of error/validation/brand colors; the legend and line patterns must also help tell the data apart
- Focus uses `color/border/system`; do not create text/icon/danger/field/foreground color groups or new aliases to get around an existing semantic token
- On a filled surface use the `content/on-fill` of that family when the runtime has a mapping; `content/inverse` is for inverse backgrounds, and `content/on-brand` is the existing compatibility token, not a new token whose use should be extended
- If a token is missing, report the gap/proposal; do not silently create a token or adjust a color for one page
- On-fill exists in Figma and `tokens.json` for all 7 families (read 26 November 2026); see [DS team decisions](../docs/DS-TEAM-DECISIONS.md) for the contrast fixes still waiting, and do not claim AA passes because a token exists
- Some primary and filled colour pairs in Figma fail AA contrast for normal-size text. Report it and fix at the source per the team's decision; do not change a colour for one page to make an audit pass, and do not call it fully accessible

## Fonts and text

- UI is for controls, tables, labels and screen text; prose is for continuous reading paragraphs; display is for the selected display/marketing contexts and is not automatically used for forms/tables
- Choose the Product/mode first; do not assume every Product uses the same font. Foundation fonts are separate from Product Style and must not be used to override a Product's role
- Use the role names `ui`/`prose`; the `sans`/`serif` present in legacy are compatibility aliases
- Do not choose Inter/Roboto or a new font as a design choice on your own. A generic CSS fallback may be kept for robustness, but do not claim the fallback is rendering the Figma font
- Check the font assets and weights actually loaded, especially fonts that depend on Adobe Fonts; report fallbacks/missing files and do not assume they are installed
- **Never render text smaller than 12px**, including metadata, badges, chart labels and tooltips, and on mobile. The legacy `label/xsmall` 10px is not an option in new UI
- Choose the existing text style or recipe first (heading 24/20/16, body, label and prose 16/14/12, caption 12); do not change font size for one page to force a control height. Weights are 400/500/600/700 as the styles provide
- Read sizes and line heights from the Typography mode and the actual component contract before changing them; check real Thai text (vowels, tone marks, long text) and computed sizes on desktop, mobile and portals

## Dates

- Dates in input fields and date display text use **DD/MM/YYYY**, for example `20/01/2022`, with day and month zero-padded to two digits
- Date ranges use `20/01/2022 - 09/02/2022`
- This is the display format only; it does not automatically change the CE/BE year or existing data values

## UI and accessibility

- Label is not a placeholder; an input must have an accessible name when its label is hidden
- Errors must have text and not rely on color change alone; icon buttons must have an accessible name
- Do not use a leading dot on status tags and do not use a middle dot to separate text
- Every rendered font must be >=12px; check long Thai, mobile, keyboard and modal focus restoration
- Use state/touch areas appropriate to the context, without forcing a change to the button's visual height to match old example numbers
- Border/shadow/radius use the agreed component or Product recipe; do not let the reference's no-border/no-pill rules override what the user chose
- Every UI change must check consumers on pages and portals and run a Component Audit with evidence

## Documentation and variable changes

- When the user says variables were adjusted, run the [Figma variable change flow](figma-variable-change-flow.md), reading every collection/mode/type completely
- After changing a component/token, check the related docs and stories, then audit before finishing; do not require creating a .md for every component or seven document types
- Code states the props/behavior actually implemented; Figma/agreements state the visual specification, with unimplemented gaps separated out
- Editing Markdown does not automatically permit writing to Figma; update only destinations that have a mapping and are in scope, and report what remains
- Do not start release numbering, publish, merge or delete source/branches automatically

## Points not accepted from the original

| Original statement | Agreement used here |
|---|---|
| content/secondary = Slate 500 | Slate 700 from current Figma |
| border/default/strong/disabled = Slate 300/400/200 | Slate 200/300/100 from current Figma |
| cariva app = Aktiv/Google Sans | IBM Plex Thai/Looped per the current Product Style; HosXP is a separate mode |
| label/xsmall 10px | Not allowed below 12px |
| Mandatory permanent MUI / React 18 | React 19 / shadcn Base UI active; MUI frozen |
| Mandatory radius, no-pill, button medium 36px | Keep the latest component contract; not changed from imported documents |
| No border on any card | Use the agreed Product recipe; do not wipe the table trial the user likes |
| warning on-fill must be dark but the token is still white | Report the conflict/contrast; do not change the source color or override silently |
| Every component already has a data-slot/variant table | Check the actual implementation before claiming |
| Every doc edit must sync Figma immediately | Do only the permitted mapping/scope; do not claim automation that does not yet exist |
