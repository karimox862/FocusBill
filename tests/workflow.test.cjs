const {test}=require('node:test'); const assert=require('node:assert/strict'); const vm=require('node:vm'); const fs=require('node:fs'); const {webcrypto}=require('node:crypto');
function harness() {
 let now=Date.parse('2026-12-11T23:59:00Z'); const saved={appData:{clients:[{id:1,name:'Client',rate:120}],projects:[],timeLogs:[],invoices:[]}}; const queues=new Map();
 const storage={async get(keys){return structuredClone(Object.fromEntries((Array.isArray(keys)?keys:[keys]).map(k=>[k,saved[k]])));},async set(v){Object.assign(saved,structuredClone(v));},async remove(keys){for(const k of Array.isArray(keys)?keys:[keys]) delete saved[k];}};
 const context=vm.createContext({console,structuredClone,crypto:webcrypto,Date:class extends Date{static now(){return now;}},navigator:{locks:{request(k,fn){const p=(queues.get(k)||Promise.resolve()).then(fn);queues.set(k,p.catch(()=>{}));return p;}}},chrome:{storage:{local:storage},alarms:{async create(){},async clear(){}},action:{setBadgeText(){}},notifications:{create(){}}}});
 for(const file of ['store.js','timer.js','billing.js'])vm.runInContext(fs.readFileSync(file,'utf8'),context);
 return {saved,advance(ms){now+=ms;},run(code){return vm.runInContext(code,context);}};
}
test('pause/stop excludes paused wall time; completion retries produce one log',async()=>{const h=harness();await h.run("FocusTimer.handle('startTimer',{client:'1',sessionDuration:600})");h.advance(120000);await h.run("FocusTimer.handle('pauseTimer')");h.advance(3600000);await Promise.all([h.run("FocusTimer.handle('stopTimer')"),h.run("FocusTimer.handle('stopTimer')")]);assert.equal(h.saved.appData.timeLogs.length,1);assert.equal(h.saved.appData.timeLogs[0].duration,2);});
test('resume and delayed wake cap work at planned duration; breaks never bill',async()=>{const h=harness();await h.run("FocusTimer.handle('startTimer',{client:'1',sessionDuration:600})");h.advance(120000);await h.run("FocusTimer.handle('pauseTimer')");h.advance(3600000);await h.run("FocusTimer.handle('pauseTimer')");h.advance(900000);await h.run("FocusTimer.handle('getTimerState')");assert.equal(h.saved.appData.timeLogs[0].duration,10);assert.equal(h.saved.appData.timeLogs[0].date,'2026-12-11T23:59:00.000Z');await h.run("FocusTimer.handle('startTimer',{client:'1',sessionDuration:60,sessionType:'break'})");h.advance(120000);await h.run("FocusTimer.handle('getTimerState')");assert.equal(h.saved.appData.timeLogs.length,1);});
test('replay after log commit before timer reset is idempotent',async()=>{const h=harness();await h.run("FocusTimer.handle('startTimer',{client:'1',sessionDuration:60})");const state=structuredClone(h.saved.timerState);h.advance(120000);await h.run("FocusTimer.handle('getTimerState')");h.saved.timerState=state;await h.run("FocusTimer.handle('getTimerState')");assert.equal(h.saved.appData.timeLogs.length,1);});
test('invoice retry, overlapping entries, fixed rates, legacy review, draft deletion numbering',async()=>{const h=harness();h.saved.appData.timeLogs=[{id:7,client:'1',date:'2026-12-11T23:59:00Z',duration:60,billingReviewed:true},{id:8,client:1,date:'2026-12-12T00:01:00Z',duration:30}];await h.run("globalThis.args={ids:['7'],requestId:'retry',expectedLines:Billing.lines("+JSON.stringify(h.saved.appData)+",['7'])}");const [a,b]=await Promise.all([h.run('Billing.create(args)'),h.run('Billing.create(args)')]);assert.equal(a.id,b.id);assert.equal(a.total,120);await assert.rejects(h.run("Billing.create({...args,requestId:'overlap'})"),/already been invoiced/);h.saved.appData.clients[0].rate=240;assert.equal(h.saved.appData.invoices[0].items[0].rate,120);assert.equal(await h.run('Billing.eligible('+JSON.stringify(h.saved.appData)+','+JSON.stringify(h.saved.appData.timeLogs[1])+')'),false);await h.run("Billing.correct('8',{duration:30,billable:true})");await h.run('globalThis.draftArgs={ids:[8],draft:true,requestId:"draft",expectedLines:Billing.lines('+JSON.stringify(h.saved.appData)+',[8])}');const draft=await h.run('Billing.create(draftArgs)');h.saved.appData.invoices=h.saved.appData.invoices.filter(i=>i.id!==draft.id);const fresh=await h.run('Billing.create({...draftArgs,requestId:"fresh"})');assert.notEqual(fresh.number,draft.number);});
test('stale page saves preserve a newly committed time log',async()=>{const h=harness();const before=structuredClone(h.saved.appData);const after=structuredClone(before);after.clients[0].name='Renamed';h.saved.appData.timeLogs.push({id:'new',duration:2});await h.run('FocusStore.save('+JSON.stringify(before)+','+JSON.stringify(after)+')');assert.equal(h.saved.appData.timeLogs.length,1);assert.equal(h.saved.appData.clients[0].name,'Renamed');});
test('concurrent draft finalizations claim each entry once',async()=>{const h=harness();h.saved.appData.timeLogs=[{id:'entry',client:1,duration:60,date:'2026-12-11T12:00:00Z',billingReviewed:true}];await h.run('globalThis.d={ids:["entry"],draft:true,expectedLines:Billing.lines('+JSON.stringify(h.saved.appData)+',["entry"])}');const a=await h.run('Billing.create({...d,requestId:"a"})');const b=await h.run('Billing.create({...d,requestId:"b"})');const results=await Promise.allSettled([h.run('Billing.finalize('+JSON.stringify(a.id)+')'),h.run('Billing.finalize('+JSON.stringify(b.id)+')')]);assert.equal(results.filter(r=>r.status==='fulfilled').length,1);assert.equal(h.saved.appData.invoices.filter(i=>i.status==='finalized').length,1);});
test('legacy storage is merged without guessing billing links; local calendar boundaries',async()=>{const h=harness();h.saved.timeLogs=[{id:1,duration:20,client:1},{id:'2',duration:30,client:'1'}];h.saved.appData.timeLogs=[{id:'1',duration:20,client:'1'}];await h.run('FocusStore.transaction(()=>{})');assert.equal(h.saved.appData.timeLogs.length,2);assert.equal(h.saved.timeLogs,undefined);assert.ok(h.saved.appData.timeLogs.every(e=>e.billingReviewed===undefined));assert.equal(await h.run("Billing.localDate('2026-12-11T23:59:59')"),'2026-12-11');assert.equal(await h.run("Billing.localDate('2026-12-12T00:00:00')"),'2026-12-12');});

function cloudDevice(server) {
  const device = harness();
  const ctx = device.run('globalThis');
  ctx.TextEncoder = TextEncoder;
  ctx.SupabaseAuth = {getSession:async()=>({user:{id:'owner'}})};
  ctx.SupabaseDB = {select:async()=>[]};
  device.run(fs.readFileSync('sync.js','utf8'));
  ctx.sync = device.run('SyncEngine');
  ctx.sync.exchange = async (owner,revision,payload)=>{
    if(server.offline) throw Error('offline');
    if(payload) {
      if(server.revision!==revision) throw Error('Revision changed');
      server.payload=JSON.parse(JSON.stringify(payload));
      server.revision++;
    }
    return structuredClone(server);
  };
  return {...device,ctx};
}

test('new sessions, review, draft, final, payment and deletion sync across devices',async()=>{
  const server={revision:0,payload:{}},a=cloudDevice(server),b=cloudDevice(server);
  b.saved.appData.clients=[];
  await a.run("FocusTimer.handle('startTimer',{client:'1',sessionDuration:60})");
  a.advance(15000);
  await a.run("FocusTimer.handle('stopTimer')");
  assert.equal((await a.ctx.sync.fullSync()).status,'success');
  assert.equal((await b.ctx.sync.fullSync()).status,'success');
  const entry=b.saved.appData.timeLogs[0];
  assert.equal(entry.duration,15/60);
  b.ctx.entry=entry;
  await b.run('Billing.correct(entry.id,{duration:30,task:"Review",billable:true})');
  assert.equal((await b.ctx.sync.fullSync()).status,'success');
  await a.ctx.sync.fullSync();
  a.ctx.data=a.saved.appData;
  const draft=await a.run('Billing.create({ids:[data.timeLogs[0].id],draft:true,expectedLines:Billing.lines(data,[data.timeLogs[0].id]),requestId:"a"})');
  await a.ctx.sync.fullSync();
  await b.ctx.sync.fullSync();
  b.ctx.id=draft.id;
  b.saved.appData.invoices[0].items[0]=Object.fromEntries(Object.entries(draft.items[0]).reverse());
  await b.run('Billing.finalize(id)');
  assert.equal(server.payload.invoices[0].total,60);
  await a.ctx.sync.fullSync();
  assert.equal(a.saved.appData.invoices[0].status,'finalized');
  a.saved.appData.invoices[0].status='paid';
  a.saved.appData.notes=[{id:1,content:'Test'}];
  await a.ctx.sync.fullSync();await b.ctx.sync.fullSync();
  assert.equal(b.saved.appData.invoices[0].status,'paid');
  b.saved.appData.notes=[];await b.ctx.sync.fullSync();await a.ctx.sync.fullSync();
  assert.equal(a.saved.appData.notes.length,0);
});
test('stale device cannot issue a second invoice and offline drafts survive',async()=>{
  const server={revision:0,payload:{}},a=cloudDevice(server),b=cloudDevice(server);
  a.saved.appData.timeLogs=[{id:'x',duration:60,client:1,billingReviewed:true}];
  await a.ctx.sync.fullSync();await b.ctx.sync.fullSync();
  for(const d of [a,b])d.ctx.data=d.saved.appData;
  const issue='Billing.create({ids:["x"],expectedLines:Billing.lines(data,["x"]),requestId:"r"})';
  server.offline=true;
  await assert.rejects(b.run(issue),/offline/);
  assert.equal(b.saved.appData.invoices.length,0);
  server.offline=false;
  await a.run(issue);
  await assert.rejects(b.run(issue),/Another device/);
  await b.ctx.sync.fullSync();
  assert.equal(b.saved.appData.invoices.length,1);
  assert.equal(b.saved.appData.invoices[0].id,a.saved.appData.invoices[0].id);
});
test('account mismatch, disabled auto-sync and simultaneous edits cannot silently overwrite data',async()=>{
  const server={revision:0,payload:{}},a=cloudDevice(server),b=cloudDevice(server);
  a.saved.autoSyncEnabled=false;
  assert.equal((await a.ctx.sync.fullSync(true)).status,'disabled');
  await a.ctx.sync.fullSync();await b.ctx.sync.fullSync();
  a.saved.appData.clients[0].rate=61;b.saved.appData.clients[0].rate=62;
  await a.ctx.sync.fullSync();
  assert.match((await b.ctx.sync.fullSync()).message,/Conflicting/);
  assert.equal(b.saved.appData.clients[0].rate,62);
  b.ctx.SupabaseAuth.getSession=async()=>({user:{id:'other'}});
  assert.match((await b.ctx.sync.fullSync()).message,/another sync account/);
  assert.equal(server.payload.clients[0].rate,61);
});
test('legacy import preserves local reviews and does not replay after deletion',async()=>{
  const server={revision:0,payload:{}},a=cloudDevice(server);
  a.ctx.SupabaseDB.select=async name=>name==='time_logs'?[{local_id:10,client:1,duration:12},{local_id:11,client:1,duration:4}]:[];
  a.saved.appData.timeLogs=[{id:'10',duration:12.5,billingReviewed:true}];
  assert.equal((await a.ctx.sync.fullSync()).status,'success');
  assert.equal(a.saved.appData.timeLogs.length,2);
  assert.equal(a.saved.appData.timeLogs[0].duration,12.5);
  assert.ok(!a.saved.appData.timeLogs[1].billingReviewed);
  a.saved.appData.timeLogs.pop();
  await a.ctx.sync.fullSync();await a.ctx.sync.fullSync();
  assert.equal(a.saved.appData.timeLogs.length,1);
});
test('network loss preserves a linked draft and the local timer remains usable',async()=>{
  const server={revision:0,payload:{}},a=cloudDevice(server);
  await a.ctx.sync.fullSync();server.offline=true;
  await a.run("FocusTimer.handle('startTimer',{client:'1',sessionDuration:60})");
  a.advance(30000);await a.run("FocusTimer.handle('stopTimer')");
  a.ctx.data=a.saved.appData;
  a.ctx.id=(await a.run('Billing.create({ids:[data.timeLogs[0].id],draft:true,expectedLines:Billing.lines(data,[data.timeLogs[0].id]),requestId:"offline"})')).id;
  await assert.rejects(a.run('Billing.finalize(id)'),/offline/);
  assert.equal(a.saved.appData.invoices[0].status,'draft');
  server.offline=false;
  await a.run('Billing.finalize(id)');
  assert.equal(server.payload.invoices[0].status,'finalized');
});

test('auth handles confirmation, rejects profile swaps and serializes rotating refresh tokens',async()=>{
 const h=harness(),ctx=h.run('globalThis');
 ctx.AbortSignal=AbortSignal;
 h.run(fs.readFileSync('supabase.js','utf8'));
 const auth=h.run('SupabaseAuth');
 let calls=0,reply={user:{id:'owner'}},status=200;
 ctx.fetch=async()=>{calls++;return {ok:status===200,status,json:async()=>reply}};
 await auth.signUp('person@example.test','dummy-only');
 assert.equal(h.saved.supabaseSession,undefined);
 reply={...reply,access_token:'old',refresh_token:'first',expires_in:1};
 await auth.signIn('person@example.test','dummy-only');
 status=503;
 await assert.rejects(auth.getValidToken(),/Temporary/);
 assert.equal(h.saved.supabaseSession.refresh_token,'first');
 status=200;calls=0;
 reply={...reply,access_token:'new',refresh_token:'second',expires_in:3600};
 assert.deepEqual(await Promise.all([auth.getValidToken(),auth.getValidToken()]),['new','new']);
 assert.equal(calls,1);
 h.saved.ledgerState={owner:'owner'};
 reply={...reply,user:{id:'other'}};
 await assert.rejects(auth.signIn('other@example.test','dummy-only'),/original account/);
 assert.equal(h.saved.supabaseSession.user.id,'owner');
 await auth.signOut();
 assert.equal(h.saved.supabaseSession,undefined);
});

test('legacy import reads >1000 entries and retries a concurrent initial revision once',async()=>{
 const server={revision:0,payload:{}},a=cloudDevice(server);
 const rows=Array.from({length:1003},(_,i)=>({local_id:i+1,duration:1}));
 a.ctx.SupabaseDB.select=async(name,o)=>name==='time_logs'?rows.slice(o.offset,o.offset+o.limit):[];
 const exchange=a.ctx.sync.exchange;
 let stale=true;
 a.ctx.sync.exchange=async(...args)=>{
   if(args[2] && stale){stale=false;throw Error('Revision changed. Sync again.')}
   return exchange(...args);
 };
 assert.equal((await a.ctx.sync.fullSync()).status,'success');
 assert.equal(server.payload.timeLogs.length,1003);
 assert.equal(server.payload.timeLogs.at(-1).id,1003);
});

test('worker keeps periodic alarm, uploads new logs, skips cloud echoes and disabled sync',async()=>{
 const h=harness(),ctx=h.run('globalThis'),noop={addListener(){}},events=[];
 const tick=()=>new Promise(resolve=>setImmediate(resolve));
 ctx.importScripts=()=>{};
 ctx.chrome.runtime={onStartup:noop,onInstalled:noop,onMessage:noop};
 ctx.chrome.tabs={onUpdated:noop};
 ctx.chrome.alarms={onAlarm:noop,get:async()=>({}),clear:async()=>{},create:async name=>events.push(name)};
 ctx.chrome.storage.onChanged={addListener:fn=>ctx.change=fn};
 ctx.SyncEngine={fullSync:async automatic=>{events.push(automatic);return {status:'success'}}};
 h.run(fs.readFileSync('background.js','utf8'));
 await tick();
 const change={appData:{newValue:{timeLogs:[{id:'abc'}]}}};
 ctx.change(change,'local');await tick();
 h.saved.supabaseSession={user:{id:'user'}};
 h.saved.autoSyncEnabled=false;ctx.change(change,'local');await tick();
 h.saved.autoSyncEnabled=true;ctx.change({...change,ledgerState:{}},'local');await tick();
 assert.deepEqual(events,[]);
 ctx.change(change,'local');await tick();
 assert.deepEqual(events,['syncPending',true]);
});
