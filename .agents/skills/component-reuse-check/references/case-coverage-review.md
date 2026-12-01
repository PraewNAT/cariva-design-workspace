# Case coverage review — Cariva adoption, 2026-11-28

Use at U2/F2 for screen or flow case discovery and when requirements change. This is part of component-reuse-check, not a new skill or a second plan. Scale inspection to the affected feature; a one-control fix needs only its relevant cases.

Informed by the state-coverage, journey, DS-alignment, responsive/accessibility and unresolved-decision review topics in [gstack plan-design-review](https://github.com/garrytan/gstack/blob/main/plan-design-review/sections/review-sections.md), inspected 2026-11-28. These are project-authored integration instructions, not a full gstack installation or a claim of executing its seven-pass workflow. No gstack hooks, design binary, model routing, telemetry or plan storage is required.

## One list, five lenses

First read requirements, saved decisions, current design and case fixtures. Keep the selected Product and approved visual direction. Existing implementation describes current behavior; it does not establish approved requirements. Use one case inventory and stable case IDs throughout these lenses:

| Lens | What to look for | Record |
|---|---|---|
| State coverage | Applicable loading, empty, no results, error/retry, success and partial data/result; missing/long content | For each feature/state, what the user sees, available action and next outcome. Use n/a with a reason where irrelevant; unknown stays unknown |
| Journey | Entry → primary action → result → next step; back/cancel/retry and interruptions relevant to the actual feature | Preconditions, Given/When/Then, feedback visible while waiting, retained/lost work if specified. User feelings are hypotheses unless supported by research; do not invent delays or rules |
| DS alignment | Which actual Core/Product component, variant and token recipe can express each agreed case? | Existing import/API or a verified gap, linked to the same control-to-DS map; no new component by assumption |
| Responsive/accessibility | Product primary viewport + Mobile, long Thai content, keyboard/focus, screen-reader feedback and recovery | Intentional behavior per relevant viewport/input. No extra Tablet unless Product evidence calls for it. Use applicable platform standards, not universal target sizes. Proposed missing behavior is not an approved spec |
| Decisions | Missing rule or conflict that changes what is built | Source, consequence of leaving it open, recommended option and alternatives. Preserve prior exact approvals; do not reopen design choices to chase a score |

Do not construct every possible state × viewport × role combination. Add a case only with an actual requirement or a concrete user-impact rationale. An inapplicable state is not a defect. Out-of-scope behavior stays an explicit exclusion.

## Required output: tables, including proposed responses

Use the case-planning mode of the shared report format. Keep three separate dimensions: requirement certainty, implementation availability, and executed QA status.

| Case ID | Feature / state | Trigger / precondition | Visible expected result + next action | Certainty | Source / rationale | Proposed response / decision | DS + preview coverage |
|---|---|---|---|---|---|---|---|
| Existing ID or proposed ID | Short case name | Given / When | Observable Then | ยืนยันแล้ว / เสนอเพิ่ม / ต้องถาม | Requirement/decision/node or clearly labelled proposal rationale | What to add/check or which choice is needed; name shared Core impact if relevant | Actual component + story/Canvas link if found, otherwise ขาด/ตรวจไม่ได้ |

A planning response is not a defect report: do not label a reasonable proposed edge case as an error in existing work. In the chat, columns may be condensed to `เคส | สถานะ | เหตุผล/ช่องว่าง | แนวทางที่เสนอ | ต้องตัดสินใจ` with a link to the full inventory.

Persist the full inventory in an existing requirements/case document for the affected work item; reuse that destination instead of creating a second authoritative plan. If there is no case document, choose a Product-local document and state the location. No invented story/Canvas URLs; proposed IDs remain proposed until implemented.

| Coverage dimension | How to count |
|---|---|
| Certainty | Confirmed / proposed / unanswered cases and explicit exclusions |
| Implementation | Found / missing / cannot inspect, measured against confirmed in-scope cases only |
| QA | Actually exercised / not exercised, with separate pass/fail/blocked outcomes; existence is not a pass |

Give counts with a denominator and scope. If no cases are confirmed yet, say so rather than calculating a misleading percentage. Do not claim every possible case is covered.

## Fresh review when useful

For a multi-step flow with branches, consequential data loss/permissions, or an explicitly requested second opinion, use a fresh reviewer if available. Give it the requirements, accepted decisions, inventory and relevant artifact paths; ask only for omitted cases, contradictions and unsupported assumptions. It must not invent confirmed rules or change application code. Without delegation, run a separate review pass and label it self-review rather than independent review. Do not require a second agent for trivial work.

Merge reviewer suggestions into the same inventory, deduplicating by trigger/outcome. Keep unsupported suggestions as proposals; never count multiple review voices as proof.

## Decision and handoff

Batch related questions into one concise decision table and ask only choices that change scope/business behavior or lack required authority. Continue independent work while answers are pending. Existing authorization remains valid; a proposal alone is not approval.

Once cases are agreed, use the same IDs in actual stories/fixtures and Canvas where applicable. Hand the agreed inventory to prototype-qa/component-audit; design-qa uses the agreed visual targets. These are task steps, not installed background automation. Do not install gstack, replace current routing, auto-commit, or introduce new design rules or token choices as a side effect.
