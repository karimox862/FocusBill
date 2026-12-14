// One cross-context lock for local read/modify/write transactions.
const FocusStore = {
  transaction(fn) {
    return navigator.locks.request('focusbill-data', async () => {
      const saved = await chrome.storage.local.get(['appData', 'timeLogs', 'ledgerState']);
      const data = saved.appData || {};
      for (const key of ['clients', 'projects', 'timeLogs', 'invoices']) data[key] ||= [];
      for (const log of saved.timeLogs || []) {
        if (!data.timeLogs.some(x => String(x.id) === String(log.id))) data.timeLogs.push(log);
      }
      const issued = new Set(data.invoices.filter(i => i.status !== 'draft').map(i => String(i.id)));
      const result = await fn(data);
      const issuing = data.invoices.some(i => i.status === 'finalized' && !issued.has(String(i.id)));
      const sync = issuing && typeof SyncEngine !== 'undefined'
        ? await SyncEngine.commitInvoice(data, saved.ledgerState) : {};
      await chrome.storage.local.set({ appData: data, ...sync });
      if (saved.timeLogs) await chrome.storage.local.remove('timeLogs');
      return result;
    });
  },
  // Apply only this page's changes; do not overwrite sessions created while it was open.
  save(before, after) {
    return this.transaction(data => {
      for (const key of Object.keys(after)) {
        if (JSON.stringify(before[key]) === JSON.stringify(after[key])) continue;
        if (Array.isArray(after[key]) && after[key].every(x => x && typeof x === 'object' && 'id' in x)) {
          const old = new Map((before[key] || []).map(x => [String(x.id), x]));
          const next = new Map(after[key].map(x => [String(x.id), x]));
          data[key] = (data[key] || []).filter(x => !old.has(String(x.id)) || next.has(String(x.id)));
          for (const [id, item] of next) {
            if (JSON.stringify(old.get(id)) === JSON.stringify(item)) continue;
            const index = data[key].findIndex(x => String(x.id) === id);
            if (index < 0) data[key].push(item); else data[key][index] = item;
          }
        } else data[key] = after[key];
      }
      return structuredClone(data);
    });
  }
};
