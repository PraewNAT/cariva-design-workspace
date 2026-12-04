# Font observations

What was read in Figma and seen in code at a given date. These are observations, not rules; the rules are in [Core rules](../rules/core-rules.md) and the live values come from Figma. Moved from the former `design-system/DESIGN.md` on 1 December 2026.

## Fonts by Product Style

Read live from Figma on 24 November 2026; temporary values until the user confirms with the team.

| Role | cariva app | HosXP |
|---|---|---|
| `font-family/ui` | IBM Plex Sans Thai | Aktiv Grotesk Thai |
| `font-family/prose` | IBM Plex Sans Thai Looped | Google Sans |
| `font-family/display` | Malila | Malila |

- The active `carivaApp` uses IBM Plex Sans Thai UI / Looped prose in shadcn; the HosXP and Malila assets are not yet certified complete; the font values in code/core are a legacy reference

## Known drift

An older document specifies a body line-height of 20/16, but local tokens still have 22/18 in some roles; record this as drift and do not change geometry across Core by copying the document. Check real Thai text, including vowels/tone marks, long text and the computed size on desktop/mobile/portal.

## Product font observations — 2026-11-27

HosXP Homepage 812:34676 (file cc5bDyHoQauXzugSwTH4Wd): UI Aktiv Grotesk Thai, prose Google Sans, display Malila. Mira DS 37MSJL69dK206ouPp4F1xW resolves UI Aktiv Grotesk Thai and display Malila from Product Style modes cariva app/back office. Aktiv/Malila font assets are not installed; previews use explicit Product-local fallbacks and do not claim font parity. Core font tokens remain unchanged. Mira-specific card colors belong to its local Mira Semantic collection, not Core brand overrides.

## BWC Core prototype observation — 2026-11-30

Recorded by the BWC prototype work; included with the Product prototype PR on 4 December 2026.

BWC physician prototype explicitly selects Core DS. Core UI role uses IBM Plex Sans Thai via --font-ui; no BWC-specific Figma Product Style mode was supplied or verified. External BWC DESIGN.md documents use conflicting font/color directions and are not adopted as Core overrides. Code remains on the existing Core UI font provisionally; this is not a claim of BWC Figma font parity. Product-level visual review is recorded in products/bwc/AUDIT.md at workspace root.
