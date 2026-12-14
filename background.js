// FocusBill MV3 entry point. Register listeners synchronously on every wake.
importScripts('store.js', 'timer.js', 'supabase.js', 'sync.js');
const timerActions = new Set(['startTimer', 'pauseTimer', 'stopTimer', 'resetTimer', 'timerComplete', 'getTimerState']);
chrome.runtime.onMessage.addListener((request, sender, respond) => {
  let work;
  if (timerActions.has(request.action)) work = FocusTimer.handle(request.action, request);
  else if (request.action === 'startBlocking') work = (async () => {
    const { timerState } = await chrome.storage.local.get('timerState');
    const enabled = !!timerState?.isRunning && timerState.sessionType === 'work';
    await chrome.storage.local.set({ blockingState: { enabled, sites: request.sites || [] } });
    return { success: enabled };
  })();
  else if (request.action === 'stopBlocking') work = chrome.storage.local.set({ blockingState: { enabled: false, sites: [] } }).then(() => ({ success: true }));
  else if (request.action === 'triggerSync') work = SyncEngine.fullSync(true);
  else if (request.action === 'getSyncStatus') work = (async () => ({ loggedIn: await SupabaseAuth.isLoggedIn(), lastSyncAt: await SyncEngine.getLastSyncTimestamp(), syncing: SyncEngine._syncing, error: (await chrome.storage.local.get('syncError')).syncError }))();
  else if (request.action === 'enableAutoSync' || request.action === 'disableAutoSync') work = (async () => {
    const enabled = request.action === 'enableAutoSync';
    await chrome.storage.local.set({ autoSyncEnabled: enabled });
    if (enabled) await chrome.alarms.create('autoSync', { periodInMinutes: 10 });
    else await chrome.alarms.clear('autoSync');
    return { success: true };
  })();
  else if (request.action === 'ping') work = Promise.resolve({ status: 'alive' });
  if (!work) return false;
  work.then(respond, error => respond({ success: false, status: 'error', message: error.message }));
  return true;
});
chrome.alarms.onAlarm.addListener(alarm => {
  if (alarm.name === 'timerDeadline' || alarm.name === 'timerTick') FocusTimer.handle('getTimerState').catch(console.error);
  if (alarm.name === 'autoSync' || alarm.name === 'syncPending') SyncEngine.fullSync(true).catch(console.error);
});
async function recover() {
  await FocusStore.transaction(() => {});
  await chrome.alarms.clear('timerTick');
  await FocusTimer.handle('getTimerState');
  const { autoSyncEnabled } = await chrome.storage.local.get('autoSyncEnabled');
  if (autoSyncEnabled !== false && !await chrome.alarms.get('autoSync')) await chrome.alarms.create('autoSync', { periodInMinutes: 10 });
}
chrome.runtime.onStartup.addListener(() => recover().catch(console.error));
chrome.runtime.onInstalled.addListener(() => recover().catch(console.error));
// Suspension can discard alarms; restore the deadline on every worker wake.
recover().catch(console.error);
// Optional, user-enabled redirect blocking uses the existing tabs permission only.
chrome.tabs.onUpdated.addListener(async (tabId, change) => {
  if (!change.url) return;
  await FocusTimer.handle('getTimerState');
  const { blockingState, timerState } = await chrome.storage.local.get(['blockingState', 'timerState']);
  if (!blockingState?.enabled || !timerState?.isRunning || timerState.isPaused || timerState.sessionType !== 'work') return;
  try {
    const host = new URL(change.url).hostname.replace(/^www\./, '');
    if (blockingState.sites.some(site => host === site || host.endsWith('.' + site))) {
      await chrome.tabs.update(tabId, { url: chrome.runtime.getURL('blocked.html') });
    }
  } catch (error) { console.debug(error); }
});

// Persist a retry wake-up before attempting a prompt upload. A sync commit
// includes ledgerState, so a remote change cannot trigger an upload loop.
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local' || !changes.appData || changes.ledgerState || changes.lastSyncAt) return;
  if (JSON.stringify(changes.appData.oldValue?.timeLogs || []) ===
      JSON.stringify(changes.appData.newValue?.timeLogs || [])) return;
  (async () => {
    const {autoSyncEnabled,supabaseSession} = await chrome.storage.local.get(['autoSyncEnabled','supabaseSession']);
    if (!supabaseSession?.user || autoSyncEnabled === false) return;
    await chrome.alarms.create('syncPending',{when:Date.now()+60000});
    const result = await SyncEngine.fullSync(true);
    if (result.status === 'success') await chrome.alarms.clear('syncPending');
  })().catch(console.error);
});
