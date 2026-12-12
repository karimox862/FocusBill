// Uses the existing Sessions and Invoices screens, styles, and navigation.
let billingSelection = new Set();
let billingPreview = [];
let billingRequestId = crypto.randomUUID();
let billingBusy = false;
function billingEscape(value) {
  const span = document.createElement('span'); span.textContent = value ?? ''; return span.innerHTML;
}
function renderUnbilled() {
  let panel = document.getElementById('unbilled-work');
  if (!panel) {
    panel = document.createElement('section'); panel.id = 'unbilled-work'; panel.className = 'table-container';
    document.getElementById('sessions-page').prepend(panel);
    panel.innerHTML = `<h2>Unbilled Work</h2><p>Dates use your local timezone and include both endpoints. Sessions belong to the date they started. Select one client per invoice.</p>
      <p>Older entries without source links need review against your historical invoices before billing. Finalized invoices retain their original rates.</p>
      <label>From <input type="date" id="billing-from"></label> <label>Through <input type="date" id="billing-through"></label>
      <div id="billing-entries"></div><p id="billing-total" role="status"></p>
      <button class="btn btn-secondary" id="billing-draft">Save draft</button>
      <button class="btn btn-primary" id="billing-finalize">Finalize selected work</button>
      <p>Local billing: cloud sync pauses after recording or reviewing work in this build. Cloud billing will be available in a follow-up update.</p>`;
    panel.querySelectorAll('input[type=date]').forEach(input => input.addEventListener('change', () => { billingSelection.clear(); renderUnbilled(); }));
    panel.querySelector('#billing-draft').addEventListener('click', () => saveSelectedWork(true));
    panel.querySelector('#billing-finalize').addEventListener('click', () => saveSelectedWork(false));
  }
  const from = panel.querySelector('#billing-from').value, through = panel.querySelector('#billing-through').value;
  const root = panel.querySelector('#billing-entries'); root.replaceChildren();
  const entries = appData.timeLogs.filter(e => !Billing.claimed(appData, e.id) &&
    (!from || Billing.localDate(e.date) >= from) && (!through || Billing.localDate(e.date) <= through));
  const groups = new Map();
  for (const entry of entries) {
    const client = appData.clients.find(c => Billing.same(c.id, entry.client));
    const project = appData.projects.find(p => Billing.same(p.id, entry.project));
    const key = JSON.stringify([String(entry.client), String(entry.project || '')]);
    if (!groups.has(key)) groups.set(key, { label: `${client?.name || 'Unknown client'} / ${project?.name || entry.project || 'No project'}`, entries: [] });
    groups.get(key).entries.push(entry);
  }
  for (const group of groups.values()) {
    const section = document.createElement('div');
    const ready = group.entries.filter(e => Billing.eligible(appData, e));
    const hours = ready.reduce((sum, e) => sum + Number(e.duration) / 60, 0);
    const value = ready.reduce((sum, e) => sum + Billing.money(Number(e.duration) / 60 * Number(appData.clients.find(c => Billing.same(c.id, e.client))?.rate || 0)), 0);
    section.innerHTML = `<h3>${billingEscape(group.label)} — ${hours.toFixed(2)} billable hours · $${value.toFixed(2)}</h3>`;
    for (const entry of group.entries) {
      const eligible = Billing.eligible(appData, entry);
      const row = document.createElement('div'); row.className = 'billing-entry';
      const status = entry.sessionType === 'break' || entry.billable === false ? 'Non-billable' : entry.billingReviewed !== true ? 'Needs historical review' : eligible ? 'Unbilled' : 'Needs client review';
      row.innerHTML = `<label><input type="checkbox" ${eligible ? '' : 'disabled'} ${billingSelection.has(String(entry.id)) ? 'checked' : ''}> ${billingEscape(new Date(entry.date).toLocaleString())} · ${billingEscape(entry.task || 'Work')} · ${Number(entry.duration).toFixed(2)} min · ${status}</label> <button class="btn btn-secondary">Review / correct</button>`;
      row.querySelector('input').addEventListener('change', event => {
        if (event.target.checked) billingSelection.add(String(entry.id)); else billingSelection.delete(String(entry.id));
        billingRequestId = crypto.randomUUID(); updateBillingTotal();
      });
      row.querySelector('button').addEventListener('click', () => correctWork(entry));
      section.append(row);
    }
    root.append(section);
  }
  if (!entries.length) root.textContent = 'No unbilled work in this date range.';
  const visible = new Set(entries.filter(e => Billing.eligible(appData, e)).map(e => String(e.id)));
  billingSelection = new Set([...billingSelection].filter(id => visible.has(id)));
  updateBillingTotal();
}
function updateBillingTotal() {
  let message = 'Select reviewed billable entries to preview an invoice.';
  billingPreview = [];
  try {
    if (billingSelection.size) {
      billingPreview = Billing.lines(appData, [...billingSelection]);
      const total = Billing.money(billingPreview.reduce((sum, line) => sum + line.amount, 0));
      message = `${billingSelection.size} entries · ${billingPreview.reduce((sum, line) => sum + line.quantity, 0).toFixed(2)} hours · Total $${total.toFixed(2)} (no tax or discount)`;
    }
  } catch (error) { message = error.message; }
  document.getElementById('billing-total').textContent = message;
  for (const id of ['billing-draft', 'billing-finalize']) document.getElementById(id).disabled = billingBusy || !billingPreview.length;
}
async function reloadBilling() {
  const { appData: data } = await chrome.storage.local.get('appData');
  appData = { ...appData, ...data }; savedSnapshot = structuredClone(appData);
  updateAllPages(); renderUnbilled();
}
async function saveSelectedWork(draft) {
  if (billingBusy || !billingPreview.length) return;
  billingBusy = true; updateBillingTotal();
  try {
    const invoice = await Billing.create({ ids: [...billingSelection], requestId: billingRequestId, draft, expectedLines: billingPreview });
    billingSelection.clear(); billingRequestId = crypto.randomUUID();
    await reloadBilling(); switchPage('invoices');
    dashboardToast(`${draft ? 'Draft saved' : 'Invoice finalized'}: ${invoice.number}`);
  } catch (error) { dashboardToast(error.message, 'error'); await reloadBilling(); }
  finally { billingBusy = false; updateBillingTotal(); }
}
async function correctWork(entry) {
  const input = prompt('Billable work minutes to keep (trim pauses or breaks here):', entry.duration);
  if (input === null) return;
  const task = prompt('Task description:', entry.task || ''); if (task === null) return;
  const billable = confirm('Include this entry as billable? OK = billable; Cancel = exclude as non-billable.');
  if (entry.billingReviewed !== true && billable && !confirm('I checked historical invoices and confirm this work has not already been billed.')) return;
  try { await Billing.correct(entry.id, { duration: Number(input), task, billable }); await reloadBilling(); }
  catch (error) { dashboardToast(error.message, 'error'); }
}
document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('[data-page="sessions"]').addEventListener('click', reloadBilling);
});
