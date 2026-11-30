# Three short voice recordings for the screenshot demo

Updated 30 November 2026 (WIB). This replaces the longer rehearsal script with the owner's two-photo learning demo. Record three separate voice notes, at a relaxed pace, roughly 50–60 seconds each. Pause briefly between paragraphs. Read only the spoken paragraphs. The edit will follow the actual recordings. Final narration, YouTube URL and submission are still pending.

## Batch 1 — welcome, network and local fallback

Hi, this is Wolbachia Field Review, a personal learning prototype for public-health field work. I wanted to explore three things: clear network behaviour, traceable observations, and local fallback when the internet disappears.

The normal route sends a reduced image to Vercel for counting. After preparing the browser online, the small counter can also run on the phone itself. These screenshots show an offline count of eight, a saved human review, and a later return to hosted counting.

The original photos and records stay in this browser. Reconnecting enables cloud processing again; it does not synchronise records to a shared database.

## Batch 2 — photo tests, human review and Container QA

The image review tab tests counting with seeds as stand-ins, rather than biological field samples. In the bright photo, restricting the count area and adjusting the brightness threshold produced five marked objects. In low light, the method refused a count, and I saved a manual review of five while keeping those failed attempts.

This is a simple computer-vision baseline, not a trained larvae detector. Lighting presets reduce typing, but do not solve poor contrast or touching objects.

Container QA is a separate record form. It stores stage counts, conditions, temperature and separately assessed outcomes. Here the records are synthetic, and missing information stays different from zero.

## Batch 3 — numeric ML, connector and next work

Trends and modelling is where the numeric machine learning happens. It uses earlier container observations to learn about later QA outcomes, with separate held-out groups for evaluation.

In this synthetic example, the logistic model scored sixty percent accuracy, compared with seventy percent for a constant baseline. It missed all three failed containers. Showing that matters: a working training pipeline is not the same as a useful predictor.

The optional Firebase connector is present but inactive. Next, I want feedback from scientists and field users on capture quality, relevant data, and practical usefulness. This prototype does not establish Wolbachia infection or dengue impact.

## Matching screenshot edit

The silent edit arranges owner-supplied screenshots; it is not a continuous live interaction recording. Synthetic/proxy and execution-source labels remain visible. It is ready for the owner's narration; final timing will follow that audio.

| Batch / approximate time | Screen sequence | Evidence |
| --- | --- | --- |
| 1 / 0:00–0:58 | Welcome → service/network panel → offline worker eight → hosted eight after reconnecting | Phone screenshots; no claim of an owner laptop cold restart |
| 2 / 0:58–1:56 | A1 marked five → A2 rejected regions → A2 saved human review → synthetic QA details and unknown outcomes | Calibration and abstention, not independent biological accuracy |
| 3 / 1:56–2:54 | ML accuracy and missed failures → optional Firebase status → tab diagram / future feedback | Actual numeric fitting, weak result disclosed; inactive connector |

The angled-ten case is skipped. No further photo capture is required. The supplied A2 history screenshot confirms one human review of five linked to analysis 0f2e2412. Another JSON export is optional backup, not needed for the video.

Record without music and leave a brief quiet moment at each end. Prefer natural speech to rushing. Finalise at no longer than three minutes; trim pauses or wording if needed. [Official video requirements](https://firebasehybridaihackathon.devpost.com/rules), rechecked 30 November 2026, specify a public YouTube link, up to three minutes, and English or English subtitles.

See [tab architecture](tab-process-architecture.md) and [Devpost text](submission/devpost-draft.md). Entrant details and publication/submission links remain unfilled until supplied/observed.
