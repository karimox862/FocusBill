const fs = require('node:fs');
class CDP {
 constructor(url) { this.ws = new WebSocket(url); this.seq = 0; this.pending = new Map(); this.ready = new Promise(r => this.ws.addEventListener('open',r)); this.ws.addEventListener('message', e => { const m = JSON.parse(e.data); if(m.id) { const p=this.pending.get(m.id); this.pending.delete(m.id); if(m.error)p.reject(new Error(m.error.message));else p.resolve(m.result); } }); }
 async call(method,params={}) { await this.ready; return new Promise((resolve,reject)=>{const id=++this.seq;this.pending.set(id,{resolve,reject});this.ws.send(JSON.stringify({id,method,params}));}); }
 async eval(expression) {const r=await this.call('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw new Error(JSON.stringify(r.exceptionDetails));return r.result.value;}
 close(){this.ws.close();}
}
module.exports={CDP};
