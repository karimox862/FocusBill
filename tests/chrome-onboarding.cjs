const {CDP}=require('./cdp.cjs');const assert=require('node:assert/strict');const fs=require('node:fs');
const base=process.env.FOCUSBILL_CDP || 'http://localhost:9438';const extension=process.env.FOCUSBILL_EXTENSION_ID || 'lnmfhmbooldaniijlnbbnapdfenidaje';
const delay=ms=>new Promise(r=>setTimeout(r,ms));const errors=[];
async function page(path){const t=await(await fetch(base+'/json/new?'+encodeURIComponent('chrome-extension://'+extension+'/'+path),{method:'PUT'})).json();const c=new CDP(t.webSocketDebuggerUrl);c.ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.method==='Runtime.exceptionThrown') errors.push(m.params.exceptionDetails);});await c.call('Runtime.enable');await delay(600);return {c,id:t.id};}
(async()=>{
 const popup=await page('popup-new.html');
 const c=popup.c;
 await c.eval('chrome.storage.local.clear()');
 await c.call('Page.reload');await delay(500);
 assert.match(await c.eval("document.querySelector('#guide-action').textContent"),/first client/);
 await c.eval("document.querySelector('#guide-action').click();document.querySelector('#client-name-input').value='Test';document.querySelector('#save-client').click()");
 await delay(400);
 assert.match(await c.eval("document.querySelector('#guide-action').textContent"),/2 of 2/);
 await c.eval(`(async()=>{
   const {appData}=await chrome.storage.local.get('appData');
   const work={id:'first',date:new Date().toISOString(),duration:75,client:appData.clients[0].id,billingReviewed:true};
   appData.timeLogs=[work,{...work,id:'break',sessionType:'break'}];
   await chrome.storage.local.set({appData});
 })()`);
 await c.call('Page.reload');await delay(500);
 assert.match(await c.eval("document.querySelector('#guide-action').textContent"),/Review your time/);
 await c.eval("document.querySelector('#guide-hide').click()");
 await delay(200);await c.call('Page.reload');await delay(500);
 assert(await c.eval("document.querySelector('#first-guide').hidden"));
 const dash=await page('dashboard.html#sessions');
 assert(await dash.c.eval("document.querySelector('#sessions-page').classList.contains('active')"));
 assert.match(await dash.c.eval("document.querySelector('#weekly-summary').textContent"),/1h 15m tracked across 1 active day$/);
 assert.match(await dash.c.eval("document.querySelector('#review-time').textContent"),/1 eligible/);
 assert.deepEqual(errors,[]);
 for(const t of [popup,dash]){await fetch(base+'/json/close/'+t.id);t.c.close()}
 console.log('PASS onboarding, saved session, dismissal, weekly totals, billing review');
})().catch(e=>{console.error(e);process.exit(1)});
