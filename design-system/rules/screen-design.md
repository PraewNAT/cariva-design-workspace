# Screen design principles

How Cariva work screens should be laid out. Colour, font, date and component rules are in [Core rules](core-rules.md); the order of work is in [workflow map](workflow-map.md).

Direction: clean, friendly and work-tool-like; keep information dense within groups that read easily, and leave clear space between groups. (Moved from the former `design-system/DESIGN.md`, 1 December 2026; written 25 November 2026.)

## Surfaces and depth

Let differences in surface help group information before adding borders or shadows. Use the existing semantic token colors.

| Area | Guidance | Token used |
|---|---|---|
| Main content background | Use white as the base of new pages; leave space between work groups | `color/bg/white` |
| App shell / large work groups | Use a light gray background when a workspace or a meaningful group must be separated | `color/bg/subtle` |
| Card / data panel | Use a white panel on a different-level background; a shadow is not the default for every Card | `color/on-surface/default` |
| Inner background of a controls group | An extra pattern for when multiple levels of interaction must be shown; not the default for filter/toolbar | `color/on-surface/subtle` |
| Borders and dividers | Use when needed to see boundaries or to read continuous data | `color/border/default` |
| Overlay / panels floating above the page | Use the existing surface and elevation recipe | `color/on-surface/elevated` |

- A white background next to a white panel can still use a border; there is no requirement to remove the border of every Card or Table
- Use an inset shell **only where it is needed to group interaction**, such as a selector whose inner boundary must be visible, or a step panel with multiple levels of interaction; it is not the default pattern of every section
- **Do not wrap a chart, chart group or whole table in a gray background and then nest a white panel inside it.** Let charts and tables be a single-layer panel, using borders/dividers only as far as they help the boundary read
- **Start a table's filter/toolbar by placing the controls directly on the page background**, grouping with spacing and alignment; do not wrap the whole bar in a gray background just because a filter and a search field are together. Show the selected state on the control itself, such as an underline or bolder text
- Table data is a white background; for a summary-number strip a light background may be used when the whole strip is one group and has no white panel nested inside it
- Before adding a shell you must be able to explain which controls it groups or which interaction it separates; if it exists only to create a decorative frame, leave space between the groups instead
- Shadows suit an overlay or a panel that must actually look floating; use a shadow/elevation token or the existing recipe, and if there is none yet, propose adding one first; do not copy multi-layer shadow values in for one page
- Friendliness comes from white space, surfaces and hierarchy together; do not change the radius of an agreed component to look like the reference image
- `bg/subtle` is Slate 100 and `bg/solid` is Slate 200. The phrase “flat color background” is not a token name; a gradient is a separate matter. The default for work pages is a flat color background; do not add a glow or gradient to every group

## Layout and density

- Spacing scale: follow the spacing rule in [agent rules](agent-rules.md) (Required checks and docs); mobile and large screens may use different steps of that scale
- Lay out the page so the headings, key tasks and the information needed for decisions are seen before secondary details; align the left edges of headings, numbers and data groups so they relate to each other
- Airy between groups, compact within a group: use the existing spacing tokens, such as gap 12/16px between related information and 24/32px between major sections, chosen by content and viewport
- A Panel uses padding by the existing size and recipe, such as 16/24px; do not use the values above to override the padding of Button, Input or Accordion
- One Card should answer one clear question or combine one clear task; there is no need to split every number into the same Card pattern. A summary strip or a shared group of numbers can be used
- Use columns of different sizes when the data has different weight, such as a main chart paired with tasks to follow; use an equal grid when the data should be compared directly
- On mobile, order the groups by importance and keep readable text sizes; a table that must be wide scrolls within the table area and does not make the whole page overflow

## Information order and typography

- Keep the font-family and type scale of the chosen Product Style (see [Core rules](core-rules.md)); the user deferred the new font decision, so it has not been changed to Cosmica or Manrope
- Use weight 600 for key headings, 500 for item names or actions and 400 for content, per the existing text styles; do not make every part equally bold
- Main content in new work should start from 14/16px and use 12px for necessary metadata; do not reduce important data across a whole table to 12px just to fit more data in. The existing component contract must be kept until an adjustment is approved
- Summary numbers must sit near the label and unit, showing the time period or comparison base when needed; do not use large numbers as decoration. Choose an existing text style according to importance
- Use secondary text via `content/secondary`; `content/placeholder` is for placeholders and is not used in place of metadata across a whole page
- Do not add negative tracking to the whole page, or apply English heading styles to Thai without checking vowels, tone marks and line wrapping

## Controls, charts and details that make a page easy to read

- Make the primary action stand out according to the importance of the task, using the existing variants and brand colors; secondary actions use the existing secondary patterns; do not make every button equally prominent
- Keep the Button/Input size, padding, radius, icon and focus recipe per Core, both on the page and in a modal; do not replace the existing contract with a reference's button height, radius or surface
- A status tag uses text and a semantic color that matches the status; do not add a dot before the tag and do not use a middle dot (`·`) to separate metadata
- A chart must have a readable data-series name, unit and time period; use the data-series colors per the accent rule in [Core rules](core-rules.md), make the colors and line patterns in the legend match the actual chart, and keep the grid as secondary information
- Use the existing icon family by role; a person image is used when it helps identify the owner or the data owner; do not automatically add an avatar, icon badge or illustration to every Card
- Vivid colors, natural imagery and texture are used as emphasis only in meaningful contexts; if more is wanted, make it a separate Product experiment first; do not use it in place of status colors or add decorative scenes behind tables and forms
- Motion responds to actions and respects reduced motion; the data-reading area should stay still, and no scrolling text or automatically changing words in work-page headings

## Not adopted from imported references

The surface and layout guidance adapted ideas from an imported marketing-site reference. Not adopted: its font and colour palette, 13/15px font sizes, glossy black buttons, marketing sizes and radius, chapter-level spacing of 128–160px, and large terrain, glass or wordmark imagery as dashboard defaults.

These principles set the direction for new work. They are not evidence that code, experimental pages or Figma already follow them: check what exists first, keep experiments separate from Core, and update stories and docs with an audit.
