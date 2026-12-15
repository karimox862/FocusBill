# FocusBill 2.7.0 candidate

The Chrome Web Store release remains unchanged.

- New users can add a client and rate from the popup, then move to the task field. The guide hides during focus and after two saved work sessions. Dismissal stays on this device.
- The first saved session links directly to Time Logs. No automatic tabs or reminders.
- Overview shows the last seven local calendar days including today. Breaks are excluded. The review button counts eligible unbilled entries across all dates using the existing billing rules.
- No additional Chrome permissions, external tracking or database changes.

## Release checks

Build with `python package-extension.py`. Run `node --test tests/workflow.test.cjs`. In a disposable Chromium profile supporting extensions, set FOCUSBILL_CDP and FOCUSBILL_EXTENSION_ID. Run `node tests/chrome-onboarding.cjs` and the existing workflow, popup, permissions and restart checks. These tests clear local storage. Never run against a working profile.

The unit tests and browser UI smoke test with mocked extension APIs passed. Administrator policy prevented loading the extension in the test environment. Before publishing, run the actual Chrome suite and check an upgrade from 2.6.1 with demo clients, invoices and linked sync. Confirm finalized entries stay out of billing review.
