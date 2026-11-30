# Ten-photo pilot and public-health storyline

Updated: 30 November 2026. **The ten-photo bead protocol below remains a proposed structured comparison.** The current owner learning exercise uses two seed-proxy cases; the angled-ten case is skipped. A1's audit records a default-setting refusal, a calibrated count of five and a saved human review. A2's earlier audit records hosted refusals and a manual reference of five; a later owner screenshot confirms a saved human review of five linked to the refused analysis. Separate/blinded photo-reference validation and a field study remain pending. See [field usability, owner evidence and export guidance](field-usability-and-owner-evidence.md).

## The measurement question

Can the small counter estimate visible bead counts from phone photographs, using a fixed method and honest comparison with separately obtained reference counts? The beads test the image/count/review pipeline. They do not represent measured Wolbachia prevalence or dengue cases.

## Current testing scope and evidence boundaries

**The public-health ML and photo counter are separate tracks.** The counter applies fixed classical CV rules to pixels. The numeric model learns from earlier container observations and separately entered later QA outcomes. Saving photo references does not train either component, and photo results do not automatically enter the QA/model dataset.

| Track | Current testing scope | Evidence still required |
| --- | --- | --- |
| Software and network workflow | Automated/controlled checks of hosted and browser execution, routing, offline preparation/reopening, local records, review history and exports; owner phone execution evidence is recorded separately | Completed owner photo-reference/count exports and a practical field-workflow evaluation |
| Photo counter | Generated proxies and controlled software cases; a physical-photo pilot compares computed counts with separately obtained manual references | Measured errors for the actual uploaded photos; biological detector validation before any automated larvae-count claim |
| Public-health numeric ML | Local logistic-regression fitting and held-out evaluation on explicitly synthetic container QA examples | Appropriate real observations, later outcome labels, expert review and evaluation on new data |
| Public-health value | Published Wolbachia research informs the intended observations, context and questions | Evidence that the tool is useful for programme staff; no dengue-impact or improved-health-outcome result is established by these tests |

The fixed synthetic ML example scores 60% accuracy against a 70% constant baseline and misses all three failed test containers. It demonstrates training and evaluation, not improved prediction. Its target is later failed/satisfactory container QA, not Wolbachia infection or dengue reduction.

Established research gives the workflow its purpose and requirements. Successful proxy counting cannot be extrapolated into accurate biological counting or public-health effectiveness. The missing bridge is evaluation with relevant observations and programme users.

Owner audit exports support A1's calibrated count/review and A2's hosted refusals/manual-reference declaration; the later screenshot confirms A2's saved manual review. The two-case learning exercise is not an independently referenced field-accuracy dataset. Describe the actual material and conditions; use **Uploaded synthetic / test image** for this diagnostic category and select the matching report scope. Do not relabel seeds as prepared beads or biological larvae. The bead protocol below remains the proposed prepared-bead comparison.

## Current practical limit

Per-image threshold and count-area tuning is a burden for ordinary field staff. Offline computation alone does not resolve that usability problem. A1's calibrated success is a learning example, not proof that the counter is ready for untrained field use. Planned work with scientists and field users should evaluate guided capture, automatic quality checks and segmentation/detection or locked calibration profiles on relevant new data. The [detailed limitation and feedback target](field-usability-and-owner-evidence.md#future-usability-target-and-scientific-feedback) states what remains unimplemented.

## Take ten photos

This is the original proposed reference protocol. The owner may complete the shorter two-case personal learning demo described above without completing this protocol.

Use a plain matte background, separated beads and a frame in which all intended objects remain visible.

| Setup/unit reference | Planned objects | Photos | Conditions |
| --- | --- | --- | --- |
| DEMO-A | 5 beads | A1, A2, A3 | Normal lighting/top-down; dimmer lighting; slightly angled view |
| DEMO-B | 10 beads | B1, B2, B3 | The same three conditions |
| DEMO-C | 15 beads | C1, C2, C3 | The same three conditions |
| DEMO-D | Empty setup | D1 | Normal lighting, zero visible beads |

This is ten images from four physical setups, not ten independent containers. Keep each arrangement unchanged between its three photographs; repeated photos retain the same unit reference. These count levels vary counting difficulty, not time, life stage, release dose or predicted disease effect.

Manually check visible objects on each original photo. Planned bead quantities are not automatically valid photo reference counts: clipped/hidden objects and a changed count area matter. Count the same area used by the algorithm. Keep the full-frame area and one fixed counter configuration for the first comparison. Report difficult cases; retain reasons for any exclusion. If settings are tuned using these images, retain a new untouched set for a later evaluation.

Ten is a manageable engineering pilot, not a statistical minimum or proof of biological accuracy.

## Enter each photo and its separate reference

1. Save the photo with **Image review → Your image tests → Add an image** and select the bead-proxy kind. The built-in generated example cannot receive this prepared-photo declaration.
2. Count visible objects manually on the original photo before requesting a computed result. A row-by-row count, repeated once, is a simple documented reference method.
3. Under **Separate reference count**, fill the following fields. The example is for A1 and must be replaced by what actually happened.

| Exact field/control | Example or selection | Meaning |
| --- | --- | --- |
| Image evidence declaration | Prepared bead photo — operator declared | An uploaded photo of the physical bead setup, rather than a generated illustration |
| Physical setup / container and batch reference | DEMO-A-20261130 | Stable ID for that physical arrangement; use the same ID for A1/A2/A3 |
| Reference count | 5, only after manually confirming five visible beads | The separate reference, not the model result; blank is unknown, zero is checked empty |
| Reference counter / reviewer | Wili — manual reference | Who performed that count; a self-entered label |
| How the reference was obtained | Manually counted visible beads twice on the original full-frame photo before any computed result. | Actual counting method and matching area |
| Reference counter did not see the computed estimate | Yes — operator declared, only if true | Blinding concerns whether this photo's computed estimate had been seen before obtaining its reference; use No or Unknown otherwise |
| Count obtained separately from the computed estimate | Tick only after a separately obtained manual count | The count was not copied or deduced from the CV result |
| Exclude this photo from error metrics | Normally leave unticked | Retain difficult photos; any exclusion needs a documented reason |

The same person may photograph, manually count and run the counter. A second person is not required by this app. A separately obtained reference, blinded counting and independent physical units are different concepts: ticking the reference checkbox does not make repeated photos independent units or certify scientific independence.

4. Click **Save separate reference** before **Count this image**. Then inspect the original computed result and save a human review/correction separately. If a reference needs correcting, recount the original image and record a reasoned amendment.
5. Repeat for all ten photos. Keep the reference obtained without seeing this image's estimate. Knowledge of an earlier generated example does not itself determine blinding for a new photo.
6. In **Photo validation report**, use the prepared-photo scope and export the validation CSV/audit. Report completed/missing pairs, errors, units and exclusions. Retain original photos separately. If a photo is rerun, the report uses its latest result and keeps earlier runs in history; it does not add another independent photo or select the best result.

## Connect Step 3 to Step 4

| Layer | Evidence and question | What this project demonstrates now |
| --- | --- | --- |
| Counting component | Prepared bead photos plus separately obtained references: how large are count errors under the chosen conditions? | Phone capture/import, offline/hosted counting, review history and descriptive errors |
| Operational container QA | Dated stage/condition observations and separately supported outcomes: which records or containers need review? | Manual QA entry, provenance, fixed study inputs and human inspection decisions; synthetic examples where actual observations are unavailable |
| Wolbachia establishment | Tested mosquito specimens: is the intervention established in the population? | Research context; the photo counter does not measure infection status |
| Dengue impact | Appropriately designed clinical/epidemiological outcome evaluation | Published evidence and separate synthetic context; no app-derived causal effect |

Use **New counting study** with bead-proxy origin if carrying these actual bead-photo pairs into Study & review. Copy the photo/unit references and paired counts deliberately; there is no automatic photo-to-study import. Keep any synthetic example study separate.

For **Container QA**, use available real observations with their source/date/origin, or retain a clearly labelled synthetic rehearsal. Do not place bead counts into biological larva/pupa fields. A future biological image method would need its own appropriate validation; current biological images are manual-review material.

## Planned scientific partnership and feedback

**Status: a proposed next step. This plan does not claim an established scientific partnership, external validation or endorsement.** Seek feedback from entomologists/vector-control scientists, epidemiologists or public-health researchers, and programme field staff.

The proposed collaboration would:

1. Review the operational question and intended use: which observations matter, what later QA outcome is meaningful, and what a field officer should inspect or decide.
2. Review the form, stage definitions, observation timing, temperature basis, reference-count method, unit grouping and missing-data handling. Expert feedback may change the features, target or method.
3. Agree on an appropriate pilot with relevant data and separately supported references/outcome labels. Specify evaluation units, sampling, permissions and data access before collecting a new field dataset.
4. Evaluate a suitable image method against those references and the numeric ML against simple baselines using new held-out groups. Report exclusions, uncertainty, missed failures and false alarms; retain a fresh evaluation set after tuning.
5. Test workflow usefulness with staff: completeness and traceability of records, checking time, review workload, offline failures and follow-up decisions. Operational improvement requires its own measured evidence.

Record feedback, resulting changes, unresolved questions and protocol/model versions. Keep public-health impact evaluation separate from software success, proxy-count accuracy and container-QA prediction. Findings and any partner attribution should reflect what collaborators actually reviewed and agreed to.

## Scientific narrative

For the population-replacement Wolbachia approach relevant here, the intervention establishes virus-blocking Wolbachia in the mosquito population. The Yogyakarta randomised trial reported 77.1% protective efficacy against symptomatic virologically confirmed dengue. That supports the intervention, not a bead-count-to-dengue equation or a causal claim about this app. [1]

Operational deployment literature describes container QA using larvae, pupae and pupal skins in temporal context, with specimen testing for infection and disease surveillance as separate measurements. [2] A decline in visible larvae can have different explanations; stage/timing and an appropriate reference method are needed before interpreting it as emergence or failure.

The proposed product claim is: **a phone-based workflow for auditable field observations, count checking and human review when connectivity is unreliable**. Improved field efficiency, biological accuracy and health effects remain hypotheses to evaluate with domain collaborators.

### Suggested presentation wording

“Wolbachia programmes need field observations that remain traceable when connectivity is unreliable. Our prototype lets an operator collect and review records on a phone and run a small counter offline. Prepared beads test the counting component against manual references. Container QA preserves biological context and human decisions; laboratory infection monitoring and dengue surveillance remain separate evidence.”

References:

1. Utarini et al., *Efficacy of Wolbachia-Infected Mosquito Deployments for the Control of Dengue*, NEJM (2021). https://pmc.ncbi.nlm.nih.gov/articles/PMC8103655/
2. O'Neill et al., *Scaled deployment of Wolbachia to protect the community from dengue and other Aedes transmitted arboviruses*, Gates Open Research (2018), version 2, Quality assurance procedures and Monitoring. https://pmc.ncbi.nlm.nih.gov/articles/PMC6305154.2/

This pilot is a software/measurement rehearsal, not a rearing or release protocol. Published sources inform the workflow without certifying this prototype or its example observations.

## Future usability extensions

**Status: proposed future work, not implemented or validated in the current release.** These extensions reuse the idea of photos tied to a physical unit, separate measurements and human review. They remain separate from the ten-photo Wolbachia bead pilot.

### Goods deliveries, central kitchens and the school meal programme

The first proposed question is: **Was the expected quantity delivered, with complete contents and acceptable visible packaging?**

| Checkpoint | Photo evidence | Proposed cloud CV/OCR assistance | Operational purpose |
| --- | --- | --- | --- |
| Goods delivery to a warehouse, shop or field site | Visible units, item labels and packaging | Count visible packages, read labels and flag possible visible damage or leakage | Compare with the order and document discrepancies |
| Ingredient reception at a central kitchen | Ingredient packages, batch/expiry labels and condition | Assist label transcription and flag missing information or visible packaging damage | Connect incoming ingredients to supplier and production batch |
| Meal packing | Consistent overhead views of selected trays | Compare visible components with the planned menu and flag possible omissions | Support checks before dispatch |
| Kitchen dispatch and school receipt | Matching shipment views at both ends | Compare recorded quantities, labels and visible condition | Document discrepancies during handover |
| School meal programme receipt and serving | Received packages and selected meal samples | Assist checks of menu completeness, packaging and recorded arrival time | Give receiving staff a structured review record |

Each record would need a delivery/batch ID, checkpoint, expected quantity or menu, observation time, operator, supporting measurements and final human decision. Repeated views remain linked to the same physical shipment. Sampled trays do not establish the condition of every meal.

### Cloud-first processing and local fallback

The current Vercel function and browser worker run the same small bead-counting method. They do not recognise general goods, food components or packaging defects.

The extension would require task-specific detection/OCR and validation. While connected, cloud processing could compare findings with order/menu records. Offline, staff could preserve photos, measurements and manual checks, with unavailable analysis explicitly pending. An upload queue and shared batch records would support reconciliation after reconnecting; these capabilities are future work. Current records remain local to one browser. Any automated local fallback would need validation for its intended task.

### Food inspection boundaries

Photographs can support visible checks. They cannot establish absence of pathogens, allergens or chemical contamination, nor determine core temperature or exact nutritional content from appearance. Measured temperature, handling history, applicable tests and trained assessment remain separate evidence. WHO notes that contaminated food can appear, taste and smell unchanged: [food-safety guidance](https://www.who.int/europe/news-room/fact-sheets/item/public-health-advice-on-food-safety-during-summer).

Proposed outputs should identify possible discrepancies for review. Food-safety and distribution decisions remain with responsible staff following their procedures.

### Small future demonstration

Use a labelled crate containing six sealed bottles or empty meal containers. Take three dispatch photos (overview, label and condition) and the same three views at receipt: **six photos per handover**. Use staged shortages or damaged empty outer packaging to test discrepancies. Record human references separately before computer analysis.

Evaluate count/transcription errors, missed discrepancies, false alarms and time spent checking. This is a workflow pilot; it does not demonstrate reduced illness or certify food safety.

Suggested narrative: **A phone-based inspection record connecting dispatch to receipt, helping staff document quantities, completeness, visible condition and measured checks while preserving evidence when connectivity drops.**
