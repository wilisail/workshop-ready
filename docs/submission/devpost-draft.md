# Devpost text to paste

Updated 30 November 2026 (WIB). Copy the matching sections into the form. The final video URL and entrant/team fields remain to be completed; no submission is recorded yet.

## Project name

Wolbachia Field Review

## Tagline

Cloud-first field review, local fallback, and human decisions kept visible.

## Inspiration

Public-health field work can involve uneven connectivity, repeated observations and decisions that need a clear evidence trail. I wanted to learn how a browser tool could keep processing visible, preserve observations and human corrections, and continue useful work without internet after preparation.

Wolbachia research provides the public-health context. The project explores supporting collection/review tasks; it does not claim that counting more or fewer objects establishes dengue reduction.

## What it does

Image review saves a photo locally, counts bead/seed proxies using a small computer-vision method, and preserves the original result or refusal alongside human reviews. The normal route uses a Vercel Node function; an allowed fallback runs the same method in a browser worker. Prepared assets allow offline use in the same browser/profile. Reconnecting permits hosted processing without automatically synchronising records to a shared database.

Container QA is a separate structured workspace for source references, dates, stage counts, conditions, temperature provenance and separately supported later outcomes. Study & review preserves plans, fixed input snapshots and reviews. Trends & modelling fits a numeric logistic model and compares it with baselines on held-out groups. Inspection planning uses explicit rules and records human decisions.

## How we built it

React, TypeScript and Vite provide the interface. A bounded colour/connected-components counter shares its implementation between Vercel CPU processing and a Web Worker. Service-worker caching supports prepared offline use. IndexedDB and local browser storage retain images, observations and histories; exports preserve their evidence.

The image method is classical CV, with no learned image-detector weights. Numeric ML is a separate TypeScript logistic-regression implementation using earlier QA observations and later failed/satisfactory labels, grouped chronological evaluation and training-only preprocessing. The supplied example is synthetic; it does not train on uploaded seed photographs.

## Firebase AI Logic

An optional Firebase AI Logic image adapter and App Check configuration point are implemented, but the demonstrated connector is inactive and unconfigured. No live Firebase inference or Gemini Nano execution is claimed. The demonstrated counting routes are Vercel and the browser worker.

## Challenges

Running offline and producing reliable measurements are different tasks. The basic counter struggled with wood texture, container markings and low light. A restricted count area and adjusted threshold recovered a five-object example; the night photo still produced refusals and needed a human count.

Bright/low-light buttons now reduce manual entry, but remain experimental starting points, not validated capture profiles. Better processing, capture guidance and testing with scientists and field users remain necessary.

## Accomplishments

- Owner phone screenshots show offline worker counting, saved reviews and a return to hosted counting.
- An uploaded five-seed test retains its initial refusal, calibrated count of five and human confirmation.
- The night photo preserves failed automated attempts and a saved manual review of five.
- Synthetic Container QA and ML screens demonstrate observations, missingness, fitting and held-out evaluation.
- The public app, source, guide and MIT licence are available without an evaluator account.

These are software and illustrative proxy-test results, not biological validation or measured field benefit. The synthetic model scored 60% accuracy against a 70% constant baseline and missed all three failed test groups; no useful predictive improvement is claimed.

## What we learned

Compare a model with a simple baseline, not only with whether it runs. Keep failure, missing data and manual intervention visible. Local execution is useful, but a practical field tool also needs low operator effort, reliable capture and validation on the intended task.

## What's next

Seek feedback and potential partnership with entomologists, public-health researchers and field staff. Review the real question, capture procedure, fields, reference methods and later outcome labels before evaluating a stronger image method or numeric model on relevant new data. Scientific partnership is proposed, not established.

Future usability extensions could explore delivery checks, central-kitchen handovers and school meal programme records. Photos could support visible quantity/condition review; food safety would still require appropriate measurements and expert procedures. These extensions are not implemented or validated here.

## Built with

React; TypeScript; Vite; Node.js; Vercel; Web Workers; Service Workers; IndexedDB; classical computer vision; logistic regression.

Optional Firebase SDK / AI Logic / App Check adapter: inactive in the demonstrated build. Supabase is not connected. No paid LLM API is required for the demonstrated small counter.

## Existing work and AI assistance

The repository began as an earlier WorkshopReady notes-prototype scaffold. The Wolbachia interface, counting routes, offline preparation, review/reference records, QA/study/model workflow, inspection planning and guide are the current project; dated notes and commits retain that history. AI-assisted development used Codex. No external scientific endorsement, adoption or field-deployment claim is made. Confirm any additional contributor or prior-work details in the entrant form.

## Links / remaining fields

- Try it: https://workshop-ready-theta.vercel.app/
- Instructions: https://workshop-ready-theta.vercel.app/#guide
- Source: https://github.com/wilisail/workshop-ready
- Licence: MIT
- Platform: Web
- Public YouTube demo URL: **ADD FINAL VIDEO URL**
- Entrant/team details: **COMPLETE WITH YOUR DETAILS**
- Final submission URL/confirmation: **NOT SUBMITTED**

The [official requirements](https://firebasehybridaihackathon.devpost.com/rules) were rechecked on 30 November 2026. The inactive connector does not establish the required Firebase runtime integration. Preserve the factual disclosure above; do not tick an assertion that contradicts it.
