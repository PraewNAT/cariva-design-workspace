# Mira Design System

Mira is a Design System, not a Product/project name. It builds on Core and is consumed by Product HosXP. This workspace's existing implementation remains Draft/mock sample work; no release or production approval is implied by this ownership correction.

| Field | Value |
|---|---|
| Design System ID | mira |
| Extends | Core |
| Source | [components/theme](../../../src/lib/design-systems/mira/) |
| Registry | [workspace/catalog.json](../../../../workspace/catalog.json) |
| Storybook | Design Systems / Mira / Overview, Foundations, Components |
| Primary Figma DS | [MIRA Component Library](https://www.figma.com/design/37MSJL69dK206ouPp4F1xW/MIRA-Component-Library) |
| Additional component sources | [FIGMA-MAPPING.json](FIGMA-MAPPING.json), including Core Figma file specimens |
| Current consumer | [Mock HosXP](../../../../products/mock-hosxp/PRODUCT.md) |

Recorder, Workflow Card, Credit Badge and Credit Tooltip belong to Mira DS. Screens, recording-session state, backend/HIS behavior and fixtures belong to the consuming Product. Core cannot import Mira; Mira cannot import Product prototypes. A Product may consume its declared DS plus Core.

Story titles changed; existing component IDs stay explicit so old Storybook/Canvas links still resolve. Source imports and Code Connect templates were updated locally; publication to Figma has not been run. Historical audit paths describe their original revision.
