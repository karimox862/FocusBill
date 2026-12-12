const extension=process.env.FOCUSBILL_EXTENSION_ID || 'lnmfhmbooldaniijlnbbnapdfenidaje';
const {CDP}=require('./cdp.cjs');const assert=require('node:assert/strict');
(async()=>{const base=process.env.FOCUSBILL_CDP || 'http://localhost:9438';const t=await(await fetch(base+'/json/new?'+encodeURIComponent('chrome-extension://'+extension+'/popup-new.html'),{method:'PUT'})).json();const c=new CDP(t.webSocketDebuggerUrl);await new Promise(r=>setTimeout(r,500));
if(process.argv[2]==='prepare'){
 await c.eval(`(async()=>{const {appData}=await chrome.storage.local.get('appData');await chrome.storage.local.set({restartExpectedLogs:appData.timeLogs.length+1});})()`);
 await c.eval(`appData.settings.workDuration=0.05;document.getElementById('client-select').value=String(appData.clients[0].id);document.getElementById('task-input').value='Browser restart recovery';document.getElementById('start-btn').click()`);
 await new Promise(r=>setTimeout(r,150));assert.equal(await c.eval('timerState.isRunning'),true);c.close();
 const v=await(await fetch(base+'/json/version')).json();const b=new CDP(v.webSocketDebuggerUrl);await b.call('Browser.close');b.close();console.log('Browser closed with a saved running countdown.');
}else{await c.eval('chrome.runtime.sendMessage({action:"getTimerState"})');const r=await c.eval('chrome.storage.local.get(["appData","timerState","restartExpectedLogs"])');assert.equal(r.timerState.isRunning,false);assert.equal(r.appData.timeLogs.length,r.restartExpectedLogs);assert.equal(r.appData.timeLogs.at(-1).duration,0.05);console.log('PASS: browser restart completed expired countdown once, capped at 3 seconds.');c.close();}
})().catch(e=>{console.error(e);process.exitCode=1;setTimeout(()=>process.exit(1),500)});
