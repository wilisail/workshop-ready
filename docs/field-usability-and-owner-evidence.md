# Field usability limits and the short learning demo

Updated: 30 November 2026 (WIB). This note records prototype limitations and owner-supplied evidence. It is not a field-validation report.

## Current limitation: running offline is not enough

The small image counter uses fixed brightness/colour selection, connected components and size/shape rules. It has no learned image-detector weights. The same method runs on Vercel and in the browser worker.

A field officer or researcher should not have to act as a computer-vision specialist, repeatedly adjusting thresholds, pixel-size limits and a search rectangle for individual photographs. That burden works against the intended purpose of quick, usable field collection, especially where connectivity is unreliable. The current prototype has demonstrated local execution and reviewable records, but has not demonstrated unattended or low-effort counting across uncontrolled field scenes.

The five-seed photograph initially failed with a textured background, a transparent container, shadows and markings. A restricted count area and lower threshold produced an accepted count matching the owner's visible-object review. This establishes a manually calibrated example; it does not establish robust counting on unseen images or field readiness. Internet access does not solve this limitation because both routes use the same counter.

Threshold and count-area changes are processing settings, not edits to the original photograph, training or fine-tuning of a learned model. Their required operator effort is still a product/usability limitation.

## Root cause of the observed refusals

The primary cause is the chosen image method and the preprocessing/automation not yet implemented. The current counter makes a global brightness/colour mask, groups connected selected pixels and applies simple size/shape rules. It does not recognise a seed or learn to separate seeds from wood, container markings or shadows. Low light reduces contrast and increases visible noise; touching objects can become one connected region. Its conservative acceptance rule can reject the whole count when candidate regions are irregular, boundary-clipped, oversized or too dense.

The attached A2 audit records three completed hosted runs, using dark, colour-difference and light foreground modes. All returned countable=false and no accepted count, with saved candidate/rejection evidence. These are deliberate algorithm-level refusals, not a recorded Chrome crash, Vercel out-of-memory error or missing-internet response.

Earlier device/model constraints and concern about memory influenced the decision to use a bounded, lightweight demonstration baseline. They do not establish that more capable CV is impossible on Chrome or Vercel. The original Chrome-managed model limitation is a separate path; this counter has no dependency on that managed model. Better automatic image-quality checks, segmentation, count-area selection and calibrated profiles are additional engineering and validation work, not capabilities already implemented and blocked by the network.

The demonstration therefore separates successful execution from image-method adequacy. Moving the same weak foreground/grouping method to a server does not make it recognise objects better. Any replacement or local fallback still needs profiling and testing on its intended devices and scenes.

## Future usability target and scientific feedback

The intended future experience is capture, automatic checking and a reviewable estimate, with clear recapture guidance or manual fallback when the evidence is inadequate.

Proposed work, not delivered capabilities:

- Agree on a practical capture procedure with scientists and field staff: framing, lighting, background and what should be counted.
- Provide simple capture guides and automatic checks for blur, glare, poor lighting, clipping and unsuitable scenes.
- Evaluate automatic count-area selection and foreground/background separation, or a suitable trained detector. A trained model still needs relevant validation; it is not an automatic remedy.
- Where calibration is appropriate, let a trained administrator establish and lock a tested device/site profile instead of exposing per-photo tuning to ordinary operators.
- Retain clear abstention/manual-review paths and test any local fallback under the same intended conditions.
- Evaluate both measurement errors and operator burden on new observations: missed objects, false positives, refusals, checking time, record completeness and training required.

Scientific partnership is proposed, not established. Expert feedback may change the task, features, reference method or intended deployment. Hardware/network success and public-health usefulness require different evidence.

## Reduced owner learning exercise

The owner has reduced the current exercise to two illustrative cases: BEAD A1, a normally lit five-seed image, and BEAD A2, a dark five-seed image. The angled ten-seed case is skipped. No additional photo case is required for this short personal learning demo.

A1 has a stored default-setting refusal, a manually calibrated hosted count of five and a saved human review of five. The earlier A2 export has three hosted refusals, a reference count of five and no human-review entries. A later owner screenshot, supplied on 30 November, confirms **3 analyses · 1 human review**, human count five, linked to analysis 0f2e2412 with the low-light refusal/manual-count note. The manual-review step is now confirmed by that screenshot.

No additional image case or JSON export is needed for the screenshot demo. A final A2 export is optional backup after the saved review. The earlier exported record and the later screenshot have different capture times; the screenshot does not retroactively change the older JSON.

A2's manual reference was entered after analyses existed, with blinding declared unknown and independence declared by the operator. A1 has no separate reference declaration. None of A2's automated attempts returned an accepted count, so its reference does not create a complete automated/reference pair. These records demonstrate calibration, abstention and operator entry, not independent biological or field accuracy. The original ten-photo protocol remains available as a future structured comparison.

## What the supplied JSON files show

The exports were inspected as local attachments. Raw exports and image bytes have not been added to this public repository.

| Image/record | Stored sequence | Interpretation |
| --- | --- | --- |
| Generated eight-object example, earliest export | No computed analyses; one manual review of eight | A manual review before computation |
| Same generated example, second export | One browser-worker count of eight; two reviews in total | Includes the original manual review and a review linked to the worker result |
| Same generated example, latest export | Worker count of eight, then hosted count of eight; three reviews | Retains earlier history and adds the hosted result and its review |
| Uploaded BEAD A1, final export | Hosted full-frame/threshold-130 refusal; hosted threshold-90 count of five in the selected area; human review of five linked to the successful analysis | One file already contains the failure, adjustment, result and confirmation |
| Uploaded BEAD A2, current export | Three hosted refusals with dark, colour-difference and light modes; manual reference of five by Night operator; no saved human-review entries | Manual reference entry is confirmed; a saved override review would require the separate human-review action |

For A1, both analyses refer to the same original image and reduced-pixel fingerprints. The successful settings were dark objects, threshold 90, minimum area 12, maximum area 10,000, and selected area left 44%, top 48%, width 22%, height 24%. The first run recorded 110 candidate regions and 101 rejected regions; the second recorded five candidates and zero rejected regions. These are saved algorithm results, not an independently verified field assessment.

The JSON identifies actual stored execution routes and settings. A saved device-route entry alone does not independently establish a full browser restart or loss of internet; interpret it alongside the supplied phone screenshots. No elapsed-time value here is a controlled speed benchmark.

## Export once after finishing an image

There is no requirement to export three times per image. New runs and saved reviews are retained in the browser record automatically. After the final human review, export one audit JSON per image you want to retain. That final snapshot contains the earlier analyses, their settings, review links and history present at export time.

Earlier exports are optional checkpoints. The numbered morning files are successive snapshots of one record, not a required three-export procedure. Exporting again is useful only when you want a newer snapshot after a later change.

For the video, a visible result, the separate saved review/history and one brief export action are sufficient to explain the workflow. There is no need to show or read the full JSON. Keep original photo files separately: these audits omit image bytes and are not a general restore/import format.

## Supplied QA/ML screens and lighting shortcuts

The owner supplied Container QA details, synthetic ML held-out comparison (60% versus 70%, three failures missed), prediction/missing-input tables and the welcome screen. These screenshots are available for the narrated learning demo. They do not add biological validation.

Image review now includes Noon / bright and Night / low light starting buttons. They set dark foreground with thresholds 90 and 20 respectively, retain the area/size limits and do not run a count automatically. A1 also needed a selected area; A2's tested low-light settings still refused. These buttons reduce typing, not the need for better capture or expert-tested profiles. See the [tab architecture and preset boundary](tab-process-architecture.md).

## Short demonstration screens

| Screen | Minimal action | What it demonstrates |
| --- | --- | --- |
| Container QA | Load synthetic examples, then open one observation | Structured capture of source, date, stage counts, condition, temperature provenance and separately entered QA outcomes; unknown differs from zero |
| Trends & modelling | Create synthetic prediction example, then Train and evaluate | Actual numeric logistic fitting and held-out comparison for later failed/satisfactory container QA; separate from image counting |
| Data & settings | Scroll to Optional Firebase connection | Retained AI Logic + App Check adapter/configuration point and its actual inactive/unverified status |

The owner also supplied the optional Firebase connection screenshot, visibly Inactive · not configured. It is sufficient to show the connector's current status; no activation is needed for this demonstration.

The fixed synthetic ML example scores 60% accuracy against a 70% constant baseline and misses all three failed test containers. Show that weakness. Seed counts are not copied into biological-stage fields or automatically fed into this model. No dengue-impact prediction is demonstrated.

For the Firebase screenshot, keep the small counter selected. The optional connection panel and configuration form can be shown without entering configuration, saving settings or switching the image method. An inactive/unconfigured or inactive/configuration-saved state is a connector disclosure, not proof of live Firebase inference.

- [Container QA](https://workshop-ready-theta.vercel.app/#containers)
- [Trends & modelling](https://workshop-ready-theta.vercel.app/#trends)
- [Data & settings](https://workshop-ready-theta.vercel.app/#settings)

Build the final voice-note narration around the screens actually captured. The learning story can include the background failure, manual calibration, successful five-object count, difficult-condition limits, structured QA records, exploratory numeric ML and the optional connector.
