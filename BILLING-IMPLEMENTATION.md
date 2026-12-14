> Historical report for 2.6.0. See README for 2.6.1 cloud sync.

# Local timer-to-invoice implementation

This is the first, local/offline portion of the requested change. **It is not a complete sync-enabled release.** New timer logs, entry review, or invoice creation set `appData.billingVersion = 2`; cloud sync then returns an explicit paused/error message without uploading or overwriting the ledger. Existing local data is retained. Do not publish this build as a seamless cloud-sync upgrade.

Cross-device finalization needs an authenticated server transaction with unique claims on source entry IDs, an idempotency key, immutable finalized lines, conflict reporting, and compatible migrations. The old push-then-pull schema cannot enforce that invariant. No server migration or live account mutation was attempted. Local claims use a shared Web Lock and a single storage transaction. Timer completion commits a stable-ID log before clearing saved timer state; interrupted completion can be replayed.

## Baselines and active routes

- Working tree: repository `karimox862/FocusBill`, local `main`, starting commit `bfa5c82`; implementation started at version 2.5.0. The release version is now 2.6.0; GitHub publication was requested separately. Chrome Web Store publication has not been performed.
- [Manifest](./manifest.json) opens [popup-new.html](./popup-new.html), which loads [popup-new.js](./popup-new.js). The older popup files are inactive.
- Popup messages reach [background.js](./background.js) and [timer.js](./timer.js). The dashboard opens through the popup button. Its Sessions screen hosts [Unbilled Work](./unbilled.js); Create Invoice routes there. Invoices open [invoice.html](./invoice.html) with an encoded data snapshot.
- [store.js](./store.js) serializes local changes and migrates separate legacy `timeLogs` only after the combined data has been saved. [billing.js](./billing.js) owns source claims and finalized rate/amount snapshots.
- The published 2.5.0 binary was not available or independently downloaded. Its four permissions are taken from the task's supplied baseline. The repository's `files.zip` declares 1.0.0 and is not a published 2.5.0 fixture. No upgrade of an actual Web Store installation was tested.

## Confirmed defects and changes

| Trigger | Previous behavior | Change |
|---|---|---|
| Popup tracks a numeric client selected from HTML | String ID fails strict numeric invoice comparison | Normalize IDs across billing and touched client/project routes |
| Stop or finish, then asynchronous storage callback runs | Callback reads reset mutable timer fields | Capture session state and commit log before resetting |
| Stop while paused; wake after countdown expired | Pause/sleep wall time gets billed | Freeze remaining time while paused; cap countdown work at planned duration |
| Completion retries or worker recovery | Fresh log IDs permit duplicates | Stable session ID, serialized recovery, idempotent log insertion |
| Break completion | Break can become invoiceable time | Do not create billable break logs; historical breaks cannot be selected |
| Open page saves after worker adds a log | Whole stale `appData` overwrites newer work | Apply page changes against latest data inside a shared lock |
| Finalize overlapping work or click twice | No source claims | Source IDs on lines, atomic eligibility check, request ID retry handling |
| Delete an invoice then create another | Array-length numbering reuses numbers | UUID-based invoice numbers, independent of count; only drafts are deletable |
| Render dated hourly invoice lines | Treated as raw logs, yields NaN and recalculates rates | Distinguish raw duration from saved line quantity; render frozen amounts |
| Invoice task contains `%` | URL is decoded twice and can throw | Decode once through URLSearchParams |
| Print / Download PDF | Inline handlers violate MV3 CSP; PDF library absent | External click handlers call native Print / Save as PDF, offline |
| Invoice has notes | Renderer targets nonexistent element | Insert notes into actual payment container |
| Invoice total is zero | Truthy fallback replaces legitimate zero | Nullish fallback preserves zero |
| Sync mixes numeric and string IDs | Same logical record can appear twice | Normalize merge keys |

## Shipped local workflow

- Sessions → Unbilled Work groups entries by client/project, shows reviewed billable hours and value, uses inclusive local calendar date ranges, and previews selected totals for one client.
- Review/correct changes kept work minutes and task description; users can exclude non-billable work. An old unlinked entry needs an explicit historical-invoice review acknowledgment. No invoice association is guessed.
- Drafts do not claim work. Finalization revalidates entries and the rate/amount preview. A changed draft must be recreated; a competing finalized invoice prevents finalization. Paid status requires a non-draft invoice.
- Finalized lines retain source IDs, quantities, rates, rounded amounts and project IDs. Finalized invoices retain the client snapshot. Finalized work cannot be edited/deleted, and finalized/historical invoices cannot be deleted through the UI.
- Invoice numbers use full UUIDs rather than sequential count-based numbering. Invoices show draft/finalized/paid status and the source-date span. New selected-work invoices currently have no tax or discount; historical invoices retain their stored tax/discount values. Fixed/milestone creation remains available separately with its existing tax/discount controls, immutable amounts, and retry-safe UUID identity.
- Popup adds project selection, three recent client/project combinations, and Resume last task. It preserves the existing visual components and needs no account.
- Corrections can trim non-work time from entries. An interactive keep/trim/split-break recovery dialog is deferred; countdown recovery never bills beyond the planned session.
- Overview/client/session estimates still use the current client rate, excluding non-billable work; they are not accounting revenue reports. Finalized invoice totals are immutable snapshots.

## Permissions and blocking

| Baseline | Permissions / site access |
|---|---|
| Published 2.5.0, supplied in task | storage, tabs, notifications, alarms |
| Starting GitHub code | Above plus webNavigation; `<all_urls>` host permission; content.js/content.css on `<all_urls>` |
| Result | storage, tabs, notifications, alarms; no host permissions or automatic content scripts |

The blocked page remains web-accessible, which does not grant host access. Blocking is a best-effort navigation redirect using the existing tabs permission, enabled through the popup; it is not a network firewall. It does not block paused sessions or breaks. Stop/completion clears persisted blocking state. The blocker page's inline script was moved to a local file for MV3 CSP compatibility.

Chrome's extension-management API in the French test profile reported `Consulter votre historique de navigation` and `Afficher les notifications` (read browsing history; display notifications). It reported no manifest errors, runtime errors, or install warnings. Actual Web Store installation/update warning dialogs were not tested.

## Verification performed

- `node --test tests/workflow.test.cjs`: **8 passing tests** covering pause/stop, resume, delayed wake, capped completion, breaks, completion replay after commit, retry IDs, overlapping claims, frozen rates, historical review, draft deletion/new numbering, stale-page preservation, concurrent draft finalization, legacy storage migration, midnight calendar dates, normalized sync identities, and sync's fail-closed behavior.
- Unpacked installed Chrome, isolated profile, through CDP: client created with popup controls; start; close/reopen popup document; stop all service workers and recover; pause/resume/stop; open Sessions; correct entry through dialogs; select and preview; double-click finalize; open invoice with its normal view handler.
- Offline network emulation on invoice page: reload/render with a percent-containing task, correct $60 total, no NaN; both buttons invoke printing; Chrome `Page.printToPDF` generated an approximately 83 KB PDF in memory. No remote library is needed.
- Fixed-price invoice creation with tax and discount, duplicate save clicks, and draft finalization passed through the dashboard controls.
- Popup project/recent/resume checks and deliberate blocker enabling passed; a controlled invalid test hostname redirected during the session and did not redirect after stopping.
- Real test-browser shutdown/restart with an expired three-second fixture: reattached unpacked extension, recovered exactly one three-second log. **Caveat:** CDP-loaded extensions are session-scoped, so reattachment was required; persistent ordinary-install startup was not verified.
- JavaScript syntax checks on changed entry points and `git diff --check` passed.

Not run: native toolbar popup sizing/interaction (the same popup document was driven in a tab), human interaction with Chrome's OS print/save dialog, real published-package upgrade, live authenticated cloud reconnect/multi-device conflicts, or real Web Store install warnings. These are not claimed as passing. Recurring invoices, payment providers, advanced blocking and server billing sync remain follow-ups.

## Repeating browser checks

Use **only an isolated disposable Chrome profile**: the workflow test clears that extension's storage. Node 24 needs no npm dependencies. Launch Chrome headless with a separate `--user-data-dir`, `--remote-debugging-port=9438`, and `--enable-unsafe-extension-debugging`. Use CDP `Extensions.loadUnpacked` with this repository's absolute path; record the returned extension ID.

Set `FOCUSBILL_CDP` to the debugging HTTP origin and `FOCUSBILL_EXTENSION_ID` to that ID. Then run, in order:

```text
node --test tests/workflow.test.cjs
node tests/chrome-workflow.cjs
node tests/chrome-popup.cjs
node tests/chrome-permissions.cjs
```

For restart verification, run `node tests/chrome-restart.cjs prepare`, relaunch the same test profile and reattach the unpacked extension, then run `node tests/chrome-restart.cjs check`. Browser tests default to this session's test origin/extension ID if environment variables are omitted.
