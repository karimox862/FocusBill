import {useState} from 'react'
import {Calendar,closed,regions} from './Calendar'
import {calculate,type Values} from './math'
import './deadline.css'

const pretty=(date:string)=>new Date(date).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})
const choices=[1,2,3,4,5,7,10,15,30]
const ranges=[[2,3],[3,5],[5,7],[7,10],[10,15]]
type Props={v:Values,set:(v:Values)=>void,today:()=>string,rows:string[][],error:string}
export default function Deadline({v,set,today,rows,error}:Props){
 const [notice,say]=useState('')
 const between=v.mode==='0',range=v.mode==='3',back=v.mode==='2'
 const update=(patch:Values)=>{say('');set({...v,...patch})}
 const end=between?v.end:rows[0]?.[1]
 const answer=error?'':between?rows[0][1]+' workday'+(rows[0][1]==='1'?'':'s'):range?(rows[1][1].slice(0,4)===end.slice(0,4)?pretty(rows[1][1]).split(',')[0]:pretty(rows[1][1]))+' – '+pretty(end):pretty(end)
 const omitted=error?[]:Array.from(new Set(closed(v))).sort().filter(d=>d>=(back?end:v.start)&&d<=(back?v.start:end)&&(d!==v.start||v.include==='yes')&&!weekends(v).includes(new Date(d).getUTCDay()))
 function weekends(v:Values){return v.weekend==='Fri + Sat'?[5,6]:v.weekend==='Sun only'?[0]:[6,0]}
 function field(k:string,label:string,type:string){
 return <label>{label}<input type={type} min={type==='date'?'1900-01-01':'1'} max={type==='date'?'2199-12-31':'10000'} value={v[k]} onChange={e=>update({[k]:e.target.value})}/></label>
 }
 function lookup(n:number){
 try{return pretty(calculate('business-days-calculator',{...v,mode:'1',days:String(n),closures:closed(v).join(',')})[0][1])}catch{return 'Outside calendar'}
 }
 return <div className="deadline">
 <section className="desk" data-billing-calculator="" data-valid={!error} aria-label="Business day planner">
 <div className="controls">
 <div className="modes">{['Between dates','Add days','Subtract','Delivery range'].map((s,i)=><button key={s} aria-pressed={v.mode===String(i)} onClick={()=>update({mode:String(i),...(i===3&&!range?{days:'10',min:'7'}:{})})}>{s}</button>)}</div>
 <div className="pair">{field('start','Start date','date')}
 {between?field('end','End date (included)','date'):range?<div className="pair">{field('min','Min days','number')}{field('days','Max days','number')}</div>:field('days','Business days','number')}</div>
 <button className="today" onClick={()=>update({start:today()})}>Use today</button>
 <div className="chips"><strong>Quick dates</strong>{choices.map(n=><button key={n} aria-pressed={!range&&!between&&+v.days===n} onClick={()=>update({mode:back?'2':'1',days:String(n)})}>{n}</button>)}</div>
 <div className="chips"><strong>Delivery windows · business days</strong>{ranges.map(([a,b])=><button key={a} aria-pressed={range&&+v.min===a&&+v.days===b} onClick={()=>update({mode:'3',days:String(b),min:String(a)})}>{a}–{b}</button>)}</div>
 <label>Holiday calendar<select value={v.region} onChange={e=>update({region:e.target.value})}>{Object.keys(regions).map(x=><option key={x} value={x}>{x==='Manual only'?'No automatic holidays':x}</option>)}</select></label>
 <small>{v.region==='Manual only'?'Choose a region to skip observed holidays.':'Regional holidays cover 2026–2028. Check employer closures.'}</small>
 <div className="pair"><label>Weekend<select value={v.weekend} onChange={e=>update({weekend:e.target.value})}>{['Sat + Sun','Fri + Sat','Sun only'].map(s=><option key={s}>{s}</option>)}</select></label>
 <label>Count start if open?<select value={v.include} onChange={e=>update({include:e.target.value})}><option value="no">No</option><option value="yes">Yes</option></select></label></div>
 <details open={!!v.closures||undefined}><summary>Custom closures</summary><label>Dates separated by commas<input placeholder="2027-01-04, 2027-01-05" value={v.closures} onChange={e=>update({closures:e.target.value})}/></label></details>
 </div>
 <div className="outcome">
 <div className="sky" aria-live="polite"><strong>{error?'Check dates':between?'Working time':range?'Delivery window':'Your deadline'}</strong>
 {error?<p>{error}</p>:<><output>{answer}</output><span>{rows[rows.length-4]?.[1]} working · {rows[rows.length-3]?.[1]} weekend · {rows[rows.length-2]?.[1]} closed</span></>}</div>
 {!error&&<><Calendar key={JSON.stringify(v)} v={v} rows={rows}/>
 {omitted.length>0&&<p className="omit">Closures skipped: {omitted.map(pretty).join(' · ')}</p>}
 <button className="copydate" onClick={async()=>{try{await navigator.clipboard.writeText([answer,v.region,...rows.map(r=>r.join(': '))].join('\n'));window.dispatchEvent(new Event('result_copied'));say('Copied')}catch{say('Select the result to copy')}}}>{notice||'Copy result'}</button></>}
 </div></section>
 {!error&&<section className="reference"><h2>Business days from {pretty(v.start)}</h2><p>Counting forward {v.include==='yes'?'including the start if open':'after the start'}, with your weekend and holiday settings.</p>
 <dl>{choices.map(n=><div key={n}><dt>{n} {n===1?'day':'days'}</dt><dd>{lookup(n)}</dd></div>)}</dl></section>}
 </div>
}
