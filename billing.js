// Local billing ledger. Finalized lines are snapshots, never live rate calculations.
const Billing = {
  sameLines(a, b) {
    const fields = ['sourceEntryIds','projectId','description','date','quantity','rate','amount'];
    return JSON.stringify(a,fields) === JSON.stringify(b,fields);
  },
  same(a, b) { return String(a) === String(b); },
  money(value) { return Math.round((value + Number.EPSILON) * 100) / 100; },
  claimed(data, id, except) {
    return data.invoices.some(invoice => !this.same(invoice.id, except) && invoice.status !== 'draft' &&
      (invoice.items || []).some(item => (item.sourceEntryIds || []).some(source => this.same(source, id))));
  },
  eligible(data, entry) {
    return entry.sessionType !== 'break' && entry.billable !== false && entry.billingReviewed === true &&
      Number(entry.duration) > 0 && !this.claimed(data, entry.id) && data.clients.some(c => this.same(c.id, entry.client));
  },
  localDate(date) {
    const d = new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  },
  lines(data, ids) {
    if (!ids.length || new Set(ids.map(String)).size !== ids.length) throw new Error('Select distinct work entries.');
    const entries = ids.map(id => data.timeLogs.find(e => this.same(e.id, id)));
    if (entries.some(e => !e || !this.eligible(data, e))) throw new Error('Selection changed, needs review, or has already been invoiced. Refresh and review.');
    if (new Set(entries.map(e => String(e.client))).size !== 1) throw new Error('Select work for one client per invoice.');
    return entries.map(entry => {
      const client = data.clients.find(c => this.same(c.id, entry.client));
      const rate = Number(client.rate);
      if (!Number.isFinite(rate) || rate < 0) throw new Error('Set a valid client rate first.');
      return { sourceEntryIds: [String(entry.id)], projectId: entry.project || '', description: entry.task || 'Professional Services',
        date: entry.date, quantity: Number(entry.duration) / 60, rate, amount: this.money(Number(entry.duration) / 60 * rate) };
    });
  },
  async create({ ids, requestId, draft = false, expectedLines }) {
    return FocusStore.transaction(data => {
      const existing = data.invoices.find(i => i.requestId === requestId);
      if (existing) return existing;
      const items = this.lines(data, ids);
      if (!this.sameLines(items, expectedLines)) throw new Error('Time or rates changed. Review the refreshed preview before saving.');
      const entry = data.timeLogs.find(e => this.same(e.id, ids[0]));
      const client = data.clients.find(c => this.same(c.id, entry.client));
      const subtotal = this.money(items.reduce((sum, item) => sum + item.amount, 0));
      const invoice = { id: crypto.randomUUID(), requestId, number: `INV-${crypto.randomUUID().toUpperCase()}`,
        clientId: client.id, clientSnapshot: structuredClone(client), type: 'hourly', items, subtotal, total: subtotal,
        taxRate: 0, taxAmount: 0, discount: 0, status: draft ? 'draft' : 'finalized',
        createdAt: new Date().toISOString(), updated_at: new Date().toISOString(),
        notes: 'Source entries and rates are recorded on each line.' };
      data.invoices.push(invoice);
      data.billingVersion = 2;
      return invoice;
    });
  },
  async finalize(id) {
    return FocusStore.transaction(data => {
      const invoice = data.invoices.find(i => this.same(i.id, id));
      if (!invoice) throw new Error('Invoice not found.');
      if (invoice.status !== 'draft') return invoice;
      if (invoice.requestId && ['fixed', 'milestone'].includes(invoice.type)) {
        invoice.status = 'finalized'; invoice.updated_at = new Date().toISOString(); return invoice;
      }
      const ids = (invoice.items || []).flatMap(i => i.sourceEntryIds || []);
      if (!ids.length) throw new Error('Historical draft has no source links. Review its work and create a linked invoice.');
      const current = this.lines(data, ids);
      if (!this.sameLines(current, invoice.items)) throw new Error('Draft time or rates changed. Delete this draft and review a fresh preview.');
      invoice.status = 'finalized'; invoice.updated_at = new Date().toISOString();
      data.billingVersion = 2;
      return invoice;
    });
  },
  async correct(id, values) {
    return FocusStore.transaction(data => {
      const entry = data.timeLogs.find(e => this.same(e.id, id));
      if (!entry || this.claimed(data, id)) throw new Error('Finalized work cannot be edited.');
      if (!Number.isFinite(values.duration) || values.duration <= 0 || values.duration > 1440) throw new Error('Enter minutes between 0 and 1440.');
      Object.assign(entry, values, { billingReviewed: true, updated_at: new Date().toISOString() });
      data.billingVersion = 2;
    });
  }
};
