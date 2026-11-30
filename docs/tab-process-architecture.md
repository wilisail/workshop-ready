# How the tabs connect

Updated 30 November 2026 (WIB). This describes the implemented app.

**Image review counts photos. Container QA records structured observations. Trends & modelling fits numeric ML using a study snapshot of QA observations.** Seed photos do not automatically become biological observations or model inputs.

```mermaid
flowchart TD
    photo["Image review: photo"] --> cv["CV: Vercel or browser worker"]
    cv --> review["Estimate or refusal + human review"]
    review --> audit["Local image history + exports"]
    qa["Container QA: entered observations"] --> study["Study & review: plan + fixed snapshot"]
    study --> ml["Trends & modelling: numeric ML + evaluation"]
    qa --> plan["Inspection planning: rules + human decisions"]
    study -->|"optional study evidence"| plan
    review -.->|"manual source reference only; no automatic transfer"| qa
    settings["Data & settings: routing + offline assets"] --> cv
```

![Current image-review and container-QA paths.](figures/tab-process.svg)

| Tab | Current job | Boundary |
| --- | --- | --- |
| Overview | Welcome, synthetic summaries and navigation | No measured field or dengue effect |
| Image review | Save photos; request classical CV on Vercel/in a worker; retain results, refusals, separate references and human reviews | No trained larvae detector, species identification or infection assay |
| Container QA | Record sources, dates, starting quantity, stages, condition, temperature/source and separately assessed outcomes | No automatic photo analysis or image-generated QA verdict |
| Study & review | Record question/method, freeze input snapshots, calculate descriptive/readiness checks and retain reviews | A descriptive check does not train a model |
| Trends & modelling | Fit logistic regression on earlier numeric QA observations; evaluate later QA predictions against baselines | No photo-pixel ML or dengue-impact model |
| Inspection planning | Build an evidence-linked queue with explicit rules; record human decisions | Scores do not rank the queue; no external notification or release authorisation |
| Data & settings | Execution preference, service check, offline preparation and optional Firebase configuration | No shared sync or verified connection merely from saving settings |
| How to use | Explain the controls and boundaries | No separate analysis/backend |

## Which records train the example?

The three built-in Container QA records are synthetic form examples. **Create synthetic prediction example** separately makes a self-contained study snapshot with 100 synthetic records, including repeated visits and exclusions. It does not train on the two seed photos or silently consume those three form examples.

For a user-data study, eligible Container QA observations must be explicitly captured into a study snapshot. Inputs include age, container-water temperature, stage/starting-egg ratios and condition, plus missingness indicators. The target is a separately dated later failed/satisfactory QA assessment. Groups are separated chronologically; repeated visits do not become independent test containers.

The fixed example has ten held-out groups: model accuracy 60%, constant-baseline accuracy 70%, and all three failed groups missed. This demonstrates fitting and honest evaluation, not useful field prediction. Case charts remain separate synthetic context.

## Quick lighting buttons

Image review offers **Noon / bright** (dark foreground, threshold 90) and **Night / low light** (dark foreground, threshold 20). These change only foreground/threshold, retain the count area and size limits, and wait for the next explicit count request. Both execution routes use the same settings; no model download is added.

These are experimental starting points, not validated capture profiles. A1's bright success also required its selected area; the tested low-light A2 still refused. Neither button automatically finds the count area, removes backgrounds or separates touching seeds. Improve capture or save a human review when the image remains unsuitable.

Free libraries such as OpenCV offer more processing methods, including adaptive thresholding, but importing a library does not supply a task-validated seed/larvae detector. The baseline was a scope/design choice, not a demonstrated Chrome/Vercel prohibition. A stronger method and administrator-tested profiles remain engineering and scientific/field-user evaluation work.

- [OpenCV.js thresholding](https://docs.opencv.org/4.x/d7/dd0/tutorial_js_thresholding.html)
- [Owner evidence and usability limits](field-usability-and-owner-evidence.md)
- [Three short narration batches](demo-outline.md)
