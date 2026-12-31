import {useState} from 'react'
import type {Values} from './math'
import holidays from './holidays.json'
export const regions:Record<string,string[]>={'Manual only':[],...holidays}
export function closed(v:Values){return [...(regions[v.region]||[]),...v.closures.split(/[\s,]+/).filter(Boolean)]}
const fmt=(d:Date)=>d.toISOString().slice(0,10)
export function Calendar({v,rows}:{v:Values,rows:string[][]}){
 const [offset,move]=useState(v.mode==="0"||v.mode==="2"?0:9999)
 const [msg,set]=useState('')
 const end=v.mode==='0'?v.end:rows[0][1], start=v.start
 const low=start<end?start:end,high=start>end?start:end
 const first=new Date(low.slice(0,7)+'-01')
 const last=new Date(high.slice(0,7)+'-01')
 const max=(last.getUTCFullYear()-first.getUTCFullYear())*12+last.getUTCMonth()-first.getUTCMonth()
 const at=Math.max(0,Math.min(offset,max))
 first.setUTCMonth(first.getUTCMonth()+at)
 const blank=first.getUTCDay(),month=first.getUTCMonth(),days=[]
 const skip=new Set(closed(v))
 const weekend=v.weekend==='Sun only'?[0]:v.weekend==='Fri + Sat'?[5,6]:[0,6]
 for(let d=new Date(first);d.getUTCMonth()===month;d.setUTCDate(d.getUTCDate()+1)){
 const k=fmt(d),reason=k<low||k>high?'Outside':k===start&&v.include!=='yes'?'Start excluded':weekend.includes(d.getUTCDay())?'Weekend':skip.has(k)?'Closure':v.mode==='3'&&k>=rows[1][1]?'Window':'Workday'
 days.push(<button key={k} title={reason} aria-label={k+' '+reason} data-kind={reason} data-due={k===end&&v.mode!=='0'} style={{gridColumnStart:days.length?undefined:blank+1}} onClick={()=>set(k+' · '+reason)}>{d.getUTCDate()}</button>)
 }
 const from=v.mode==='3'?rows[1][1]:end
 function save(){
 const to=new Date(end);to.setUTCDate(to.getUTCDate()+1)
 const content=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//FocusBill//Dates//EN','BEGIN:VEVENT','UID:'+crypto.randomUUID()+'@focusbill.me','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,''),'DTSTART;VALUE=DATE:'+from.replaceAll('-',''),'DTEND;VALUE=DATE:'+fmt(to).replaceAll('-',''),'SUMMARY:Estimated '+(v.mode==='3'?'delivery window':'deadline'),'END:VEVENT','END:VCALENDAR',''].join('\r\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type:'text/calendar'}));a.download='focusbill.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 }
 return <div className="planner"><div className="flex justify-between items-center"><button disabled={!at} aria-label="Previous month" onClick={()=>move(at-1)}>←</button><b>{first.toLocaleDateString('en-US',{month:'long',year:'numeric',timeZone:'UTC'})}</b><button disabled={at===max} aria-label="Next month" onClick={()=>move(at+1)}>→</button></div>
 <div className="days">{'SMTWTFS'.split('').map((x,i)=><b key={i}>{x}</b>)}{days}</div>
 <p><span className="key">Workday</span><span className="key off">Skipped</span>{v.mode!=='0'&&<span className="key due">{v.mode==='3'?'Delivery':'Due date'}</span>}</p><p role="status">{msg}</p>
 {v.mode!=='0'&&<button onClick={save}>Save to calendar</button>}
 <button title="Includes dates and closures" onClick={async()=>{try{await navigator.clipboard.writeText(location.origin+location.pathname+'#plan='+encodeURIComponent(JSON.stringify(v)));set('Link copied including dates and closures')}catch{set('Clipboard unavailable')}}}>Copy plan link</button></div>
}
