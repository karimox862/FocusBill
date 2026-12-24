# FocusBill — Focus. Track. Bill.

FocusBill is a Chrome Manifest V3 extension for solo freelancers: focus on a task, track work by client and project, review billable time, and turn it into an invoice. The core workflow works locally and offline, without an account.

## Free browser tools

- [Pomodoro timer](https://www.focusbill.me/pomodoro-timer) for focus rounds and breaks.
- [Billable hours calculator](https://www.focusbill.me/billable-hours-calculator.html) to convert minutes into an amount.
- [PDF invoice generator](https://www.focusbill.me/invoice-generator) for hourly work, fixed fees and deposits.
- [Compare FocusBill with other time trackers and focus apps](https://www.focusbill.me/alternatives).

### Planning a client project

- Before quoting, enter costs and a target margin in the [profit margin calculator](https://www.focusbill.me/tools/profit-margin-calculator). A $600 project at a 25% margin needs an $800 quote.
- Set the delivery date with the [business days calculator](https://www.focusbill.me/tools/business-days-calculator). Enter the dates your client is closed.
- For timesheets, use the [time to decimal calculator](https://www.focusbill.me/tools/time-to-decimal-calculator). For example, 7 hours 45 minutes is 7.75 hours.

The [full calculator collection](https://www.focusbill.me/tools) also includes [overtime](https://www.focusbill.me/tools/overtime-calculator) and [pay raise](https://www.focusbill.me/tools/pay-raise-calculator) estimates.

## Latest version: 2.6.2

The repository contains version **2.6.2**. This does not mean that version has been published to the Chrome Web Store.

### What's new

- **Unbilled Work:** group entries by client/project, filter by inclusive local date ranges, select work, and preview billable hours and value.
- **Entry review:** correct kept work minutes and task descriptions, or exclude non-billable work. Older entries without reliable invoice links require explicit historical review.
- **Safer invoices:** source-entry IDs, exact rates and amounts are saved on finalized lines. Repeated clicks and overlapping selections cannot finalize the same entries twice locally. Changing a client's rate does not change a finalized invoice.
- **Clear invoice states:** save drafts, finalize reviewed work, and mark invoices paid. Only drafts can be deleted; finalized history is retained. Invoice numbers no longer depend on the number of existing invoices.
- **Reliable countdown recovery:** saved session identity prevents duplicate logs; paused time and breaks are not billed, and delayed completion is capped at the planned session duration.
- **Faster popup:** project selection, recent client/project combinations, and **Resume last task**.
- **Offline printing:** **Print / Save as PDF** uses the browser's print dialog, with no external PDF library or internet connection required.
- **Reduced permissions:** no all-site host permissions, automatic all-site content scripts, or `webNavigation` permission.

**Cloud sync in 2.6.2** — Export a backup first and upgrade all devices. Deploy [ledger-v3.sql](supabase/ledger-v3.sql) before enabling the new client. The first sync imports legacy records. The import reads records in pages. Apply [registration-v4.sql](supabase/registration-v4.sql) after the ledger migration for profile creation and the admin report. Older clients cannot see new ledger changes. Use one account per Chrome profile.

Without an account you can work entirely offline. Signed-in invoice finalization syncs the workspace even when automatic sync is off. Once linked, you need the same account and internet to finalize an invoice. Timers and drafts still work offline. If both devices edit the same record, export both copies and reconcile differences before retrying.

See the [changelog](./CHANGELOG.md) and [implementation and verification report](./BILLING-IMPLEMENTATION.md) for details and remaining limitations.

## Install or test in Chrome / Brave

1. Download or clone this repository and extract it if necessary.
2. For testing, use a separate browser profile so existing FocusBill data stays separate.
3. Open `chrome://extensions` in Chrome or `brave://extensions` in Brave.
4. Enable **Developer mode**, click **Load unpacked**, and select the repository folder containing [manifest.json](./manifest.json).
5. Pin FocusBill through the browser's Extensions menu and open it.

For an existing unpacked installation using the same folder, click **Reload** on its extension card after updating the files, then reopen the popup and dashboard. Do not uninstall an existing installation just to update it: uninstalling can remove its local data. Use the dashboard's data export before migrating valuable records. An unpacked installation does not automatically inherit a Web Store installation's data.

## Track work and create an invoice

1. Open the popup and add or select a client with an hourly rate.
2. Optionally select a project, enter a task description, and click **Start Focus**.
3. Close and reopen the popup as needed. Use **Pause**, **Resume**, or **Stop** to control the session.
4. Open **Full Dashboard ? Sessions ? Unbilled Work**.
5. Set the date range. Dates use your local timezone, include both endpoints, and assign a session to the date it started.
6. Use **Review / correct** to adjust work minutes or the task description. Choose whether the entry is billable. For older entries, check historical invoices before confirming that the work has not already been billed.
7. Select reviewed entries for one client and check the total. Choose **Save draft** or **Finalize selected work**.
8. Open the invoice from **Invoices**. Click **Print / Save as PDF**, then choose **Save as PDF** in the browser's print dialog.

For a quick check, create a client at $120/hour, record a short session, and correct it to 30 billable minutes. The preview should be $60. After finalization, changing the client's rate must leave that invoice at $60.

Drafts do not reserve entries. Finalizing a draft checks whether its time or rates changed or another invoice already claimed the work. Recreate a draft if its preview is stale. Finalized work cannot be edited or deleted through the billing workflow.

Selected-work invoices currently have no tax or discount. **Fixed / milestone invoice** remains available on the Invoices screen with tax and discount controls. Historical invoices retain their stored amounts.

## Website blocking

Enable **Block Sites** deliberately in the popup and manage blocked domains in the dashboard's Settings. Blocking uses navigation redirects during active work sessions. It stops when the session ends and does not apply while paused or on a break.

This is best-effort redirect blocking, not a network firewall. Advanced blocking is deferred.

## Permissions and data

The manifest requests only:

| Permission | Purpose |
|---|---|
| `storage` | Save local clients, work, settings, timer state, and invoices |
| `tabs` | Open extension pages and redirect blocked-site navigation |
| `notifications` | Notify when a session completes |
| `alarms` | Wake the service worker for countdown completion and existing sync scheduling |

The core workflow uses `chrome.storage.local` and needs no account. The repository also contains optional Supabase authentication and sync code, so it should not be described as never communicating with a server.

## Active extension files

| File | Role |
|---|---|
| [manifest.json](./manifest.json) | Version, permissions, and active entry points |
| [popup-new.html](./popup-new.html), [popup-new.js](./popup-new.js), [popup-new.css](./popup-new.css) | Active toolbar popup |
| [background.js](./background.js), [timer.js](./timer.js) | Service worker, durable countdown, and session blocking |
| [store.js](./store.js) | Serialized local updates and legacy log migration |
| [dashboard.html](./dashboard.html), [dashboard.js](./dashboard.js) | Clients, projects, sessions, invoices, and settings |
| [unbilled.js](./unbilled.js), [billing.js](./billing.js) | Unbilled Work UI, invoice snapshots, and source-entry claims |
| [invoice.html](./invoice.html), [invoice.js](./invoice.js) | Invoice rendering and offline printing |
| [sync.js](./sync.js), [supabase.js](./supabase.js) | Optional cloud integration and revision checks |

The older [popup.html](./popup.html) and [popup.js](./popup.js) are not the manifest's active popup. Some older troubleshooting documents describe previous releases. Follow this README for the latest release.

## Verification

Run the local regression suite with Node.js:

```sh
node --test tests/workflow.test.cjs
```

Fifteen regression tests cover timer accounting/recovery, idempotency, overlapping invoice claims, frozen rates, historical review, migration, date boundaries, stale-page saves, and sync conflicts and network failures.

The unpacked build was also exercised in isolated Chrome through popup/dashboard/invoice controls, including offline PDF generation, recent tasks, and session blocking. Browser test setup and commands are documented in the [verification report](./BILLING-IMPLEMENTATION.md#repeating-browser-checks).

**Test limitations:** the popup document was driven in a tab rather than the native toolbar popup. Native print-dialog interaction, a real Web Store upgrade, and live authenticated multi-device sync were not verified. Restart recovery required reattaching the session-scoped unpacked extension after restarting the test browser. Brave manual testing is still recommended.

## Troubleshooting

- **Missing work:** check the selected date range and client. Review older entries before billing them; already-finalized or non-billable entries cannot be selected.
- **PDF export:** use **Print / Save as PDF** and select the PDF destination. No PDF download library or CDN is used.
- **Sync conflict** — Back up each device and check the account and connection before retrying.
- **Changes not appearing:** reload the unpacked extension and reopen its pages. Check its Errors panel on the browser's extensions page.
- **Blocking not active:** check the domain list, enable Block Sites, and ensure a work session is running and not paused.

Recurring invoices, payment integrations and advanced blocking remain follow-up work.

## Chrome Web Store package

Run `python3 package-extension.py` from the repository root. Upload the generated versioned ZIP only. The legacy `files.zip` is obsolete. The package excludes the website, tests and development files.

Website: https://www.focusbill.me/
Privacy: https://www.focusbill.me/privacy-policy

### Database checks for 2.6.2

For a new project apply schema.sql, ledger-v3.sql and registration-v4.sql in that order. Existing v3 deployments need only registration-v4.sql. Use the Supabase SQL editor as an operator. Compare auth.users against public.users by ID. An Auth registration can exist before the email is confirmed. Resolve conflicting email ownership manually, never link by email alone.

The admin view public.focusbill_time_logs returns duration in minutes, including fractions. It reads ledger entries for migrated accounts and falls back to public.time_logs for older accounts. Do not sum both stores. Sync all old devices before upgrading. Writes from 2.5 after ledger migration remain separate. Keep exports of every device. Local-only use and disabled automatic sync do not create automatic cloud logs. A signed-in manual sync includes local records. On connection failure use Sync Now after reconnecting.

Run node --test tests/workflow.test.cjs and, with @electric-sql/pglite installed, node tests/database.mjs. The latter uses a temporary PostgreSQL database with synthetic identities.
