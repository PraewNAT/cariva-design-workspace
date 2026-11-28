# HosXP Code–Design QA — 2026-11-28

final result: blocked

Read-only trial of external OpenAI design-qa. No implementation or Figma edits were made. This is a scoped visual comparison, not complete flow acceptance, a token-binding audit, or an automatic pixel-diff score.

## Scope and evidence

- Source: https://www.figma.com/design/cc5bDyHoQauXzugSwTH4Wd/CarivaSpace-for-HosXP?node-id=812-34976
- Source section: ASR Recorder → Transcribe → Rating. Initial context was sparse metadata; individual child design-context responses and screenshots were fetched before comparison.
- Implementation: local Storybook, file `src/HosxpHome.stories.tsx`; current checkout HEAD observed as `1a560d1`, with unrelated working-tree changes. No claim of deployed parity.
- Capture viewport: 1280×800, deviceScaleFactor 1, light environment, fonts ready, `screenOnly=1&canvasStill=1`, CSS animation/transition frozen. Canvas/workspace chrome excluded.
- Evidence directory: [output/design-qa-hosxp-2026-11-28](../../../../output/design-qa-hosxp-2026-11-28/).
- `figma-N.png`: original MCP design render, 1024×640; `code-N.png`: browser screenshot, 1280×800. Comparison scales the reference uniformly to 1280×800. No exact pixel-match/antialiasing conclusions from this resampling.
- `comparison-N.png`: source left, implementation right in one image, all five inspected. `detail-N.png`: combined focused central/right region, inspected for recording, note text and feedback. Fine asset/icon pixel fidelity remains limited by reference resolution.
- `browser.json`: computed styles/geometry, overflow and pageerror evidence. `font-probe.json`: note font/line-height and diagnostic font probes. `figma-excerpts.json`: relevant generated design-context excerpts; these are resolved-code hints, not proof of variable binding identity.

| N | Source node | Local story suffix | State normalization |
|---|---|---|---|
| 0 | 812:34676 | ready | Idle, exact mock patient/content |
| 1 | 613:16455 | recording | Recording; design 1s vs fixture 5s, timer difference excluded from defects |
| 2 | 515:29109 | generating | Generating; progress animation phase excluded |
| 3 | 515:29643 | note-ready | Generated note, same static note copy |
| 4 | 629:30690 | feedback-form | Not a same-state visual pass: Figma Good-selected inline vs code Good-feedback panel. Reported as behavior/state mismatch; reproduced with actual Good click |

## Findings

| Severity / status | Location | Difference and evidence | Impact / next action |
|---|---|---|---|
| P1 / needs fix | Good Rating | Figma 629:30690 shows Good selected inline, then 629:32122 in section metadata leads to feedback toast. `comparison-4.png` shows code opening a large form overlay; browser interaction from Note Ready confirms Good click creates one dialog. `FeedbackBar` passes onGood to this flow. | Adds a form step and covers note text. Align Good interaction/selected state to approved Figma; preserve separate Bad reason flow. Do not assume the existing Good form is approved merely because a story exists. |
| P2 / needs fix | Note result text layout | `comparison-3.png` and `detail-3.png`: same HPI copy wraps differently (design first medication line ends at “metformin”; code fits “1000 mg BID,”). Figma context gives max-width 820px with 32px horizontal padding for HPI; code text spans a wider available region. Both source and browser specify Google Sans 14px/22px, so this is not evidence of a wrong font family. | Text density/line wrapping diverges. Measure the source text container and align `hosxp-result` section width/padding before changing typography. |
| P2 / recorded design deviation | Generating top bar | Source 515:29109 hides logo; code still shows it (`comparison-2.png`). Patient History starts further right in code. This was already documented in README. | Visible mismatch remains. Use state-specific topbar composition if exact Figma matching is requested. |
| P3 / recorded demo addition | Ready / Recording | Code adds “Prototype demo · ข้อมูลและการบันทึกเสียงเป็นของจำลอง” under placeholders; Figma has no line (`comparison-0/1.png`). | Demo disclosure, already documented. Classify deliberately; remove/move only if requested for parity captures. |

No P0 observed in the inspected states. Totals: 1 P1, 2 P2, 1 P3. Two P2/P3 deviations were already recorded; they are not newly introduced defects.

## Five required fidelity surfaces

1. **Typography:** display hierarchy and size are close; browser Ready heading 36px/48px with `Malila, Georgia, serif`. UI stack is Aktiv Grotesk Thai/IBM Plex Sans Thai. Note computed Google Sans 14px/22px matches the design-context declarations. Existing README says fonts were unavailable earlier; that historical statement is not proof of current fallback. `document.fonts.check` and loaded FontFace lists alone cannot prove which local font rendered, so exact UI/display font identity is unverified. No unsupported “wrong font” finding.
2. **Spacing/layout:** overall 310px patient sidebar, two-column structure, main note position and floating recorder placement are close in normalized images. Note text wrapping/width is actionable above. No horizontal overflow in these five captures (scrollWidth = 1280). Exact per-property pixel parity is not claimed.
3. **Colors/tokens:** broad pale page background/white surfaces, blue primary/red recording and status colors match visually. Design context page fallback #f1f5f9; code uses existing tokens. Metric-unit contrast is visibly stronger in code and was previously authorized to use content/secondary; not counted as a new defect. Decorative-button gradient/motion was separately user-approved. Actual Figma variable bindings were not audited; no binding pass/fail claimed.
4. **Assets:** ready microphone/note artwork and generating-note artwork match subject and slot visually. Recorder waveform is frozen for the comparison; motion/real audio fidelity not assessed. Icon-family/stroke differences are visible at detail level but are not individually scored without native-resolution verification and reconciliation with approved DS replacement. Saving/success artwork was not captured; existing README records icon substitutions, so this review cannot pass their asset fidelity.
5. **Copy/content:** patient data, headings, HPI mock text and action labels are substantially the same in inspected states. Demo disclosure is the known addition. Good-feedback form adds content/interaction absent from the selected Good source state (P1).

## Gaps and open questions

- Not reviewed: pause/stopped/playback, save/loading/success/closing, hide recorder, discard/new-record confirmations, Bad Rating, error/empty/edit-result branches and their transitions. Section metadata shows these exist; several were explicitly documented as not built. Not counted as a pass or as newly authorized implementation work.
- No Mobile Figma target supplied: mobile parity cannot be assessed. No tablet inferred.
- Primary interaction exercised: Good click from Note Ready. No actual recording/API/backend call; no full keyboard/accessibility regression in this visual QA trial.
- Browser page errors: none captured. Console messages were not collected; no clean-console claim.
- No raw screenshot percentage score; no full token binding, accessibility or complete flow coverage claim.
- Exact current Product font roles/modes need direct Figma resolution before a font-alignment fix.

## Comparison history

Iteration 1: captured source and browser states, combined each pair, inspected full views and focused regions, and reproduced Good click. P1/P2 remain. No fixes applied because this was an audit-only request; therefore no post-fix iteration exists.

## Implementation checklist (proposal only)

1. Confirm and implement the intended Good-selected → toast behavior from Figma.
2. Align generated-note text container width/padding, recapture at 1280×800, then compare wrapping again.
3. Reconcile Generating logo and other recorded deviations with approved source before any change.
4. Audit the remaining main-path and branch states separately; rerun comparison after authorized fixes.

`blocked` means design parity acceptance is blocked by findings and incomplete evidence, not that the Prototype cannot run.
