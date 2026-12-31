'use client'
import {Calendar,closed,regions} from './Calendar'
import {useEffect,useState} from 'react'
import {calculate,type Values} from './math'
import type {Tool} from './catalog'
type Field=[string,string,string,string[]?]
const fields:Record<Tool,Field[]>={
 'salary-to-hourly':[['salary','Annual salary ($)','62400'],['weekly','Scheduled hours per week','40'],['leave','Paid weeks off','4'],['extra','Extra hours per working week','5']],
 'project-profitability':[['fee','Project fee ($)','900'],['expenses','Direct expenses ($)','120'],['time','All hours worked','15'],['goal','Target rate ($/hour)','50']],
 'minutes-to-decimal-hours':[['entries','Minutes per session (comma or line separated)','20, 20, 20']],
 'hourly-to-daily-rate':[['hourly','Hourly rate ($)','80'],['daily','Day fee ($)','480'],['paid','Paid hours','6'],['reserved','Hours reserved','8']],
 'freelance-writing-price-calculator':[['words','Paid words','1200'],['word rate','Dollars per word','0.25'],['research','Research hours','2'],['drafting','Drafting hours','5'],['edits','Revision hours','1'],['goal','Target ($/hour)','45'],['expenses','Expenses ($)','20']],
 'overtime-calculator':[['rate','Regular rate ($/h)','24'],['hours','Hours this week','46'],['threshold','Overtime after (h)','40'],['multiplier','Pay multiplier','1.5']],
 'time-to-decimal-calculator':[['hours','Whole hours','7'],['minutes','Minutes (0 to 59)','45'],['decimal','Decimal hours','7.75']],
 'pay-raise-calculator':[['unit','Pay basis','Annual',['Annual','Hourly']],['current pay','Current pay ($)','60000'],['raise','Raise (%)','5'],['new pay','Offered pay ($)','63000'],['hours','Paid hours per week','40'],['weeks','Paid weeks per year','52']],
 'business-days-calculator':[['start','Start date','2027-01-08'],['end','End date (included)','2027-01-15'],['days','Business days (maximum for range)','5'],['min','Minimum days','3'],['region','Holiday calendar · 2026–28','Manual only',Object.keys(regions)],['weekend','Weekend','Sat + Sun',['Sat + Sun','Fri + Sat','Sun only']],['include','Count start if open?','no',['no','yes']],['closures','Closures (YYYY-MM-DD, comma separated)','']],
 'profit-margin-calculator':[['cost','Total cost ($)','600'],['price','Selling price ($)','800'],['target','Target margin (%)','25']]
}
const modes:Partial<Record<Tool,string[]>>={
 'business-days-calculator':['Between dates','From today','Subtract','Delivery range'],'time-to-decimal-calculator':['To decimal','To clock time'],
 'hourly-to-daily-rate':['Hourly to daily','Daily to hourly'],
 'pay-raise-calculator':['By percentage','Compare offers'],'profit-margin-calculator':['Find margin','Find price']
}
export default function Panel({tool}:{tool:Tool}){
 const defaults:Values={...Object.fromEntries(fields[tool].map(([k,,d])=>[k,d])),mode:'0'}
 const [v,set]=useState<Values>(defaults),[notice,say]=useState('')
 function today(){
  const now=new Date()
  return new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
 }
 useEffect(()=>{
  if(tool==='business-days-calculator' && location.hash.startsWith('#plan=')){
   try{const data=JSON.parse(decodeURIComponent(location.hash.slice(6)))
   if(Object.keys(defaults).every(k=>typeof data[k]==='string')&&['0','1','2','3'].includes(data.mode)&&Object.prototype.hasOwnProperty.call(regions,data.region))set(Object.fromEntries(Object.keys(defaults).map(k=>[k,data[k]])))}catch{}
  }
  if(tool==='business-days-calculator' && location.hash==='#today')set(old=>({...old,mode:'1',start:today()}))
 },[tool])
 function change(k:string,value:string){
  set({...v,[k]:value,...(tool==='business-days-calculator'&&k==='mode'?{start:value==='1'?today():v.start}:{}),...(k==='unit'?(value==='Hourly'?{'current pay':'25','new pay':'28'}:{'current pay':'60000','new pay':'63000'}):{})})
  say('')
 }
 let rows:string[][]=[],error=''
 try{rows=calculate(tool,tool==='business-days-calculator'?{...v,closures:closed(v).join(',')}:v)}catch(e){error=(e as Error).message}
 const hidden=v.mode==='0'?['daily','target','decimal','new pay','days']:['hourly','price','raise','end',...(tool==='time-to-decimal-calculator'?['hours','minutes']:[])]
 if(v.mode!=='3')hidden.push('min')
 return <><section className="bench" data-billing-calculator="" data-valid={!error}>
 <div className="entry">
 <div className="flex justify-between items-center gap-3"><small>Try your numbers</small><button className="underline text-sm" onClick={()=>{set(defaults);say('')}}>Reset example</button></div>
 {modes[tool]&&<div className="switch">{modes[tool]?.map((label,i)=><button key={label} aria-pressed={v.mode===String(i)} onClick={()=>change('mode',String(i))}>{label}</button>)}</div>}
 <div className="inputs">{fields[tool].filter(([k])=>!hidden.includes(k)).map(([k,label,,options])=>{
 const bind={value:v[k],onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>)=>change(k,e.target.value)}
 return <label key={k} className={k==='closures'||k==='entries'?'col-span-full':''}>{label}
 {k==='entries'?<textarea rows={3} className="block w-full border rounded-xl p-3 mt-2" {...bind}/>:options?<select {...bind}>{options.map(x=><option key={x}>{x}</option>)}</select>:<input type={['start','end'].includes(k)?'date':k==='closures'?'text':'number'} step="any" placeholder={k==='closures'?'Optional, e.g. 2027-01-13':''} {...bind}/>}</label>
 })}</div>
 {tool==='business-days-calculator'&&v.mode==='1'&&<div className="flex flex-wrap gap-3 text-sm underline"><button onClick={()=>change('start',today())}>Use today</button>{[3,5,10,15].map(n=><button key={n} onClick={()=>change('days',String(n))}>{n} days</button>)}</div>}
 {tool==='overtime-calculator'&&<div className="flex gap-4 text-sm underline"><button onClick={()=>change('multiplier','1.5')}>Time and a half</button><button onClick={()=>change('multiplier','2')}>Double time</button></div>}
 <p className="text-sm text-slate-600">Updates as you type. Your entries stay in this tab.</p>
 </div>
 <div className="receipt"><div aria-live="polite">{error?<p>{error}</p>:rows.map(([label,n],i)=>i?<div key={label} className="row"><span>{label}</span><b>{n}</b></div>:<div key={label}><small>{label}</small><div className="amount">{n}</div></div>)}</div>
 {!error&&<button className="copy" onClick={async()=>{try{await navigator.clipboard.writeText(rows.map(r=>r.join('  ')).join('\n'));window.dispatchEvent(new Event('result_copied'));say('Copied')}catch{say('Select the result to copy')}}}>{notice||'Copy result'}</button>}
 </div></section>
 {tool==='business-days-calculator'&&<><div className="planner"><b>Delivery estimates · business days after start</b><br/>{[[2,3],[3,5],[5,7],[7,10]].map(([min,max])=><button key={min} onClick={()=>{set({...v,mode:'3',start:v.mode==='0'&&v.start===defaults.start?today():v.start,min:String(min),days:String(max)});say('')}}>{min}–{max} days</button>)}</div>{!error&&<Calendar key={JSON.stringify(v)} v={v} rows={rows}/>}</>}</>
}
