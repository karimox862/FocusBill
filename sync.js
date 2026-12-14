// ============================================================
// FocusBill — Cloud Sync Engine
// ============================================================
// Bidirectional sync between chrome.storage.local and Supabase.
// Strategy: local-first — local storage is source of truth,
//           cloud revisions protect invoice history. Legacy tables are read once.
// Requires: supabase.js (SupabaseAuth, SupabaseDB)
// ============================================================

// ── Table mappings: local field names ↔ DB column names ──────

const SYNC_TABLES = {
  clients: {
    remote: 'clients',
    localToRemote: function (item, userId) {
      return {
        user_id: userId,
        local_id: item.id,
        name: item.name,
        rate: item.rate || 0,
        updated_at: item.updated_at || new Date().toISOString()
      };
    },
    remoteToLocal: function (row) {
      return {
        id: row.local_id,
        name: row.name,
        rate: row.rate || 0,
        updated_at: row.updated_at
      };
    }
  },

  timeLogs: {
    remote: 'time_logs',
    localToRemote: function (item, userId) {
      return {
        user_id: userId,
        local_id: item.id,
        date: item.date,
        client: item.client || null,
        project: item.project || null,
        task: item.task || null,
        duration: item.duration,
        session_type: item.sessionType || 'work',
        updated_at: item.updated_at || new Date().toISOString()
      };
    },
    remoteToLocal: function (row) {
      return {
        id: row.local_id,
        date: row.date,
        client: row.client || '',
        project: row.project || '',
        task: row.task || '',
        duration: row.duration,
        sessionType: row.session_type || 'work',
        updated_at: row.updated_at
      };
    }
  },

  projects: {
    remote: 'projects',
    localToRemote: function (item, userId) {
      return {
        user_id: userId,
        local_id: item.id,
        name: item.name,
        client_id: item.clientId || null,
        type: item.type || 'hourly',
        description: item.description || null,
        status: item.status || 'active',
        deadline: item.deadline || null,
        amount: item.amount || null,
        milestones: item.milestones || [],
        updated_at: item.updated_at || new Date().toISOString()
      };
    },
    remoteToLocal: function (row) {
      return {
        id: row.local_id,
        name: row.name,
        clientId: row.client_id,
        type: row.type || 'hourly',
        description: row.description || '',
        status: row.status || 'active',
        deadline: row.deadline || null,
        amount: row.amount || null,
        milestones: row.milestones || [],
        createdAt: row.created_at || new Date().toISOString(),
        updated_at: row.updated_at
      };
    }
  },

  invoices: {
    remote: 'invoices',
    localToRemote: function (item, userId) {
      return {
        user_id: userId,
        local_id: item.id,
        number: item.number,
        client_id: item.clientId || null,
        type: item.type,
        items: item.items || [],
        subtotal: item.subtotal || 0,
        tax_rate: item.taxRate || 0,
        tax_amount: item.taxAmount || 0,
        discount: item.discount || 0,
        total: item.total || 0,
        notes: item.notes || null,
        due_date: item.dueDate || null,
        status: item.status || 'draft',
        paid_at: item.paidAt || null,
        updated_at: item.updated_at || new Date().toISOString()
      };
    },
    remoteToLocal: function (row) {
      return {
        id: row.local_id,
        number: row.number,
        clientId: row.client_id,
        type: row.type,
        items: row.items || [],
        subtotal: row.subtotal || 0,
        taxRate: row.tax_rate || 0,
        taxAmount: row.tax_amount || 0,
        discount: row.discount || 0,
        total: row.total || 0,
        notes: row.notes || '',
        dueDate: row.due_date || null,
        status: row.status || 'draft',
        paidAt: row.paid_at || null,
        createdAt: row.created_at || new Date().toISOString(),
        updated_at: row.updated_at
      };
    }
  },

  expenses: {
    remote: 'expenses',
    localToRemote: function (item, userId) {
      return {
        user_id: userId,
        local_id: item.id,
        description: item.description,
        amount: item.amount,
        category: item.category || null,
        date: item.date || null,
        client: item.client || null,
        receipt: item.receipt || null,
        tax_deductible: item.taxDeductible === true,
        notes: item.notes || null,
        updated_at: item.updated_at || new Date().toISOString()
      };
    },
    remoteToLocal: function (row) {
      return {
        id: row.local_id,
        description: row.description,
        amount: row.amount,
        category: row.category || '',
        date: row.date || '',
        client: row.client || '',
        receipt: row.receipt || null,
        taxDeductible: row.tax_deductible === true,
        notes: row.notes || '',
        updated_at: row.updated_at
      };
    }
  },

  notes: {
    remote: 'notes',
    localToRemote: function (item, userId) {
      return {
        user_id: userId,
        local_id: item.id,
        title: item.title || null,
        content: item.content || '',
        client: item.client || null,
        project: item.project || null,
        updated_at: item.updated_at || new Date().toISOString()
      };
    },
    remoteToLocal: function (row) {
      return {
        id: row.local_id,
        title: row.title || '',
        content: row.content || '',
        client: row.client || null,
        project: row.project || null,
        date: row.created_at || new Date().toISOString(),
        updated_at: row.updated_at
      };
    }
  }
};

// ── Sync Engine ──────────────────────────────────────────────

const SyncEngine = {
  _syncing: false,

  getLastSyncTimestamp: function () {
    return new Promise(function (resolve) {
      chrome.storage.local.get(['lastSyncAt'], function (result) {
        resolve(result.lastSyncAt || null);
      });
    });
  },

  setLastSyncTimestamp: function (ts) {
    return new Promise(function (resolve) {
      chrome.storage.local.set({ lastSyncAt: ts }, resolve);
    });
  },

  /**
   * Merge two arrays by id. Newer updated_at wins on conflicts.
   * Items only in remote get added. Items only in local stay.
   */
  mergeArrays: function (localArr, remoteArr) {
    var merged = new Map();

    (localArr || []).forEach(function (item) {
      merged.set(String(item.id), Object.assign({}, item));
    });

    (remoteArr || []).forEach(function (remoteItem) {
      var existing = merged.get(String(remoteItem.id));
      if (!existing) {
        merged.set(String(remoteItem.id), remoteItem);
      } else {
        var localTime = new Date(existing.updated_at || 0).getTime();
        var remoteTime = new Date(remoteItem.updated_at || 0).getTime();
        if (remoteTime > localTime) {
          merged.set(String(remoteItem.id), remoteItem);
        }
      }
    });

    return Array.from(merged.values());
  },

  /** Pull settings from user_settings and merge with local */
  pullSettings: async function (currentSettings) {
    var rows = await SupabaseDB.select('user_settings');
    if (!rows || rows.length === 0) return currentSettings;
    var r = rows[0];
    return {
      userName: r.user_name || currentSettings.userName || '',
      userEmail: r.user_email || currentSettings.userEmail || '',
      userCompany: r.user_company || currentSettings.userCompany || '',
      companyAddress: r.company_address || currentSettings.companyAddress || '',
      companyLogo: r.company_logo || currentSettings.companyLogo || '',
      defaultRate: r.default_rate != null ? r.default_rate : (currentSettings.defaultRate || 75),
      paymentTerms: r.payment_terms || currentSettings.paymentTerms || '',
      taxRate: r.tax_rate != null ? r.tax_rate : (currentSettings.taxRate || 0),
      stripeLink: r.stripe_link || currentSettings.stripeLink || '',
      paypalLink: r.paypal_link || currentSettings.paypalLink || '',
      workDuration: r.work_duration != null ? r.work_duration : (currentSettings.workDuration || 25),
      shortBreak: r.break_duration != null ? r.break_duration : (currentSettings.shortBreak || 5),
      longBreak: currentSettings.longBreak || 15
    };
  },

  // Never update the old per-table format. It loses review flags and source IDs.
  async legacy(userId, local) {
    const payload = {};
    for (const [key, mapping] of Object.entries(SYNC_TABLES)) {
      const rows = [];
      for (;;) {
        const page = await SupabaseDB.select(mapping.remote, {
          filters: [{column:'user_id', op:'eq', value:userId}],
          order:'id.asc', offset:rows.length, limit:500
        });
        rows.push(...page);
        if (page.length < 500) break;
      }
      const present = new Set((local[key] || []).map(x => String(x.id)));
      payload[key] = rows.filter(row => !present.has(String(row.local_id))).map(mapping.remoteToLocal);
    }
    const [old] = await SupabaseDB.select('user_settings', { filters:[{column:'user_id',op:'eq',value:userId}] });
    if (old) {
      payload.settings = await this.pullSettings(local.settings || {});
      payload.blockedSites = old.blocked_sites || [];
    }
    return payload;
  },

  async exchange(userId, expected = null, proposed = null) {
    const token = await SupabaseAuth.getValidToken();
    if (!token) throw Error('Sign in again to sync.');
    const res = await fetch(REST_URL + '/rpc/focusbill_sync_v3', {
      method:'POST', headers:await SupabaseDB._headers(token),
      signal:AbortSignal.timeout(15000),
      body:JSON.stringify({account_id:userId, expected, proposed})
    });
    if (!res.ok) {
      const {message} = await res.json().catch(() => ({}));
      throw Error(message || 'Cloud unavailable. Check your connection and sync again.');
    }
    return res.json();
  },

  // JSONB reorders keys. Compare canonical content, never field insertion order.
  canonical(value) {
    return JSON.stringify(value, (_, v) => v && typeof v === 'object' && !Array.isArray(v)
      ? Object.fromEntries(Object.keys(v).sort().map(k => [k,v[k]])) : v);
  },

  async fingerprint(item) {
    if (item === undefined) return null;
    const bytes = new TextEncoder().encode(this.canonical(item));
    const hash = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(hash), x => x.toString(16).padStart(2,'0')).join('');
  },

  async merge(local, remote, previous, finalizing) {
    const payload = {}, hashes = {};
    const choose = async (key, a, b, preference=false) => {
      const [left,right] = await Promise.all([this.fingerprint(a),this.fingerprint(b)]);
      const base = previous?.[key] ?? null;
      let value;
      if (left === right || right === base) value = a;
      else if (left === base || (!previous && preference)) value = b;
      else throw Error('Conflicting changes to ' + key + '. Export local data and review before retrying.');
      if (finalizing && left !== right && value === b && !preference) {
        throw Error('Another device changed work. Use Sync Now and review the invoice again.');
      }
      if (value !== undefined) hashes[key] = value === a ? left : right;
      return value;
    };
    for (const key of Object.keys(SYNC_TABLES)) {
      const indexed = rows => new Map((rows || []).map(row => [String(row.id),row]));
      const a = indexed(local[key]), b = indexed(remote[key]);
      payload[key] = [];
      for (const id of new Set([...a.keys(), ...b.keys()])) {
        const row = await choose(key + '/' + id, a.get(id), b.get(id));
        if (row) payload[key].push(row);
      }
    }
    for (const key of ['settings','blockedSites']) {
      const item = await choose(key,local[key],remote[key],true);
      if (item !== undefined) payload[key] = item;
    }
    return {payload,hashes};
  },

  async reconcile(data, state, userId, finalizing=false) {
    if (state && state.owner !== userId) throw Error('This profile belongs to another sync account. Use a separate Chrome profile.');
    const cloud = await this.exchange(userId);
    if (state && cloud.revision < state.revision) throw Error('Cloud history changed. Export your local records before recovery.');
    const remote = cloud.revision ? cloud.payload : await this.legacy(userId,data);
    const {payload,hashes} = await this.merge(data,remote,state?.hashes,finalizing);
    const result = cloud.revision && this.canonical(cloud.payload) === this.canonical(payload)
      ? cloud : await this.exchange(userId,cloud.revision,payload);
    Object.assign(data,payload,{billingVersion:2});
    return {ledgerState:{owner:userId,revision:result.revision,hashes},lastSyncAt:new Date().toISOString(),syncError:null};
  },

  // Called inside the local write lock. No final invoice is exposed until
  // the authenticated server commits the revision and checks source claims.
  async commitInvoice(data, state) {
    const session = await SupabaseAuth.getSession();
    if (!session?.user) {
      if (state) throw Error('Sign back in to verify billed entries. You can still save drafts offline.');
      return {};
    }
    return this.reconcile(data,state,session.user.id,true);
  },

  fullSync(automatic=false) {
    return navigator.locks.request('focusbill-data', async () => {
      this._syncing = true;
      try {
        const saved = await chrome.storage.local.get(['appData','ledgerState','autoSyncEnabled']);
        if (automatic && saved.autoSyncEnabled === false) return {status:'disabled'};
        const session = await SupabaseAuth.getSession();
        if (!session?.user) return {status:'not_logged_in'};
        const data = saved.appData || {};
        let meta;
        try {
          meta = await this.reconcile(data,saved.ledgerState,session.user.id);
        } catch (err) {
          // Only re-read a stale revision. Never retry invoice issuance or overwrite conflicts.
          if (!/^Revision changed/.test(err.message)) throw err;
          meta = await this.reconcile(data,saved.ledgerState,session.user.id);
        }
        await chrome.storage.local.set({appData:data,...meta});
        return {status:'success',syncedAt:meta.lastSyncAt};
      } catch (err) {
        await chrome.storage.local.set({syncError:err.message});
        return {status:'error',message:err.message};
      } finally { this._syncing = false; }
    });
  }
};

// ── Exports ──────────────────────────────────────────────────

if (typeof window !== 'undefined') {
  window.SyncEngine = SyncEngine;
  window.SYNC_TABLES = SYNC_TABLES;
}
if (typeof self !== 'undefined' && typeof window === 'undefined') {
  self.SyncEngine = SyncEngine;
  self.SYNC_TABLES = SYNC_TABLES;
}
