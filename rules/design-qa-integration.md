# Code–Design comparison with design-qa

Installed external skill: `design-qa` from OpenAI, `openai/role-specific-plugins`, revision `fe5608d2512a7d6a7b9821ce8a88c48464ecd6e4`, `plugins/product-design/skills/design-qa`. Source: https://github.com/openai/role-specific-plugins/tree/fe5608d2512a7d6a7b9821ce8a88c48464ecd6e4/plugins/product-design/skills/design-qa

Installation on this machine: `~/.codex/skills/design-qa/SKILL.md`. This is an external dependency, not a copied project skill. Upstream main was reset to a placeholder; this is a pinned historical snapshot, not a claim of ongoing maintenance. Install the same revision on another collaborator's machine with the skill-installer helper; include referenced qa-rubric, critical-overrides, communication-protocol and index resources. Installed SOURCE.md records link adjustments.

## When and how

Read the installed skill at F4–F5 for Figma-to-code and at U5 when an agreed visual target exists (Figma frame or approved screenshot/mockup). Use it for affected components or screens, not an unrelated whole-Product redesign. If unavailable, report that dependency and complete unaffected checks; do not claim parity passed. Requirements-only screens without a visual target get component-audit and a stated parity gap.

- Pair the exact design node/revision with the rendered route/story, state, Product theme, viewport and content. Capture both; combine them in one comparison image and crop details where needed.
- Explicitly evaluate typography, spacing/layout, colors/tokens, assets and copy; include responsive/interaction states supported by the source. Read actual computed values for quantitative claims. Visual resemblance does not prove token binding: use audit's direct binding evidence gate when claiming a binding matches or is wrong.
- Save `design-qa.md` at the affected prototype/project root (DS component work uses the target DS package root), naming the scope, source, screenshots, viewport/state, comparison evidence, findings and iteration history. `final result` is `passed` or `blocked`. P0/P1/P2 or missing required evidence blocks parity acceptance; report P3 follow-up separately.
- Default QA-only requests are read-only for application code. Upstream's “apply the fix” instruction applies only within existing user authorization. Surface conflicting design/code edits or shared-Core impact before expanding scope. Preserve Product font roles, tokens and 12px minimum; do not infer or replace fonts/assets based only on appearance.
- After an authorized fix, recapture and compare the same state. Build/lint alone do not prove parity. No automatic Figma writes, deployment or Code Connect publication.

## Boundaries

`component-audit` owns code quality, rendered consistency and accessibility; `audit` owns Figma binding/naming; `design-qa` owns Code–Design visual comparison. Reuse their evidence for the same revision without counting it twice. Project authorization, communication and delivery-link rules take precedence over the historical plugin's generic handoff/share instructions. Do not enable sharing or unrelated plugin workflows from its index.

This adds a manual agent QA workflow, not a CI visual-diff engine, background watcher or automatic bidirectional sync.
