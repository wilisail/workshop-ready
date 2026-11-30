# Owner phone check: 30 November 2026

**Owner-supplied Android-phone screenshots support connected counting, prepared offline browser execution, saved review history and a return to hosted counting on a generated bead proxy. Step 3 (prepared photographs and the practical observation trial) is not done.** This is owner-device evidence in addition to the earlier controlled browser tests.

## Evidence reviewed

The owner supplied nine screenshots in the conversation. They are not copied into this public repository. References below identify the supplied image filenames; this note records what was visible, not an independent device/network audit.

| Screenshot | Visible result | Supported conclusion |
| --- | --- | --- |
| `1000328332.jpg` | Hosted bead service responded; 984 ms; 30 November 2026, 06:32:42 | Service reachability on the phone at that check |
| `1000328334.jpg`, `1000328335.jpg` | Generated eight-object image; initially no computed analyses and one manual count of eight | Initial manual review stays distinct from a computed estimate |
| `1000328337.jpg` | App assets prepared; 10/10 assets saved at 07:00:03 | This browser reported complete app/worker preparation |
| `1000328338.jpg` | Browser offline; image workspace available | App UI available in the reported offline state |
| `1000328339.jpg` | Eight accepted image regions with numbered marks | Image-processing evidence displayed with the result |
| `1000328340.jpg` | Chrome reports no internet; computed estimate 8; Counted in this browser; 0.2 s; browser-worker/no-upload routing text | Reported offline execution on the phone, rather than just manual entry |
| `1000328341.jpg` | No-internet banner; one analysis and two human reviews, including on-device analysis and a review referencing it | Analysis and review histories retained separately in the phone workspace |
| `1000328343.jpg` | Computed estimate 8; Counted on Vercel; 3.1 s; primary hosted-route explanation | Hosted execution after the owner's reported reconnection |

The elapsed readings are individual UI measurements, not a controlled phone-versus-server speed benchmark. The final online reviewer label is visible in an input; that screenshot alone does not show that the final review was saved.

## How an app with a Vercel URL works offline

While connected, Vercel delivers the app's HTML, styles, JavaScript and small counting-worker code. The service worker saves versioned application assets on the device. During a disconnected reopening, the browser can serve those saved files under the same original URL.

The counter then executes in a **Web Worker on the phone's processor**. Photos, results and reviews remain in that browser's local storage. No Vercel function is reachable or needed for this local count. This counter has fixed image-processing rules and no learned model weights to download.

When reachable again, the cloud-first policy can use the hosted Vercel Node function, which receives a reduced pixel copy. Records do not automatically synchronise to a shared database.

Source boundaries: [offline asset worker](../scripts/offline-worker.ts), [counting runtime](../src/lib/counter-runtime.ts) and [routing policy](../src/lib/counter-routing.ts).

## Status and remaining evidence

- Owner phone evidence now supports the hosted → offline worker → hosted sequence, local review/history and usable mobile presentation for this example.
- The supplied screenshots do not independently establish a full browser-process restart/cold reopening, downloaded-export contents, or durability after such a restart. Confirm those separately if not already performed.
- A separate owner laptop test is not established by phone screenshots.
- Step 3 remains pending: actual prepared bead photos, separately obtained reference counts, honest error/missingness reporting and available public-health observations. A synthetic rehearsal does not complete a real field trial.
- Mobile operation is a promising fit for portable field collection/review. Actual researcher/officer usability, biological counting accuracy and health outcomes remain unverified.
- Recording/upload/submission and the existing inactive Firebase integration boundary are unchanged.

The video can now show the phone workflow with its visible source labels. Preserve generated/synthetic labels and use only the actions actually demonstrated.
