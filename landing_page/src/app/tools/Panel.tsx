'use client'
import {useState} from 'react'
import {calculate,type Values} from './math'
import type {Tool} from './catalog'
type Field=[string,string,string,string[]?]
const fields:Record<Tool,Field[]>={
 'overtime-calculator':[['rate','Regular rate ($/h)','24'],['hours','Hours this week','46'],['threshold','Overtime after (h)','40'],['multiplier','Pay multiplier','1.5']],
 'time-to-decimal-calculator':[['hours','Whole hours','7'],['minutes','Minutes (0 to 59)','45'],['decimal','Decimal hours','7.75']],
 'pay-raise-calculator':[['unit','Pay basis','Annual',['Annual','Hourly']],['current pay','Current pay ($)','60000'],['raise','Raise (%)','5'],['new pay','Offered pay ($)','63000'],['hours','Paid hours per week','40'],['weeks','Paid weeks per year','52']],
 'business-days-calculator':[['start','Start date','2027-01-08'],['end','End date (included)','2027-01-15'],['days','Workdays to add','5'],['weekend','Weekend','Sat + Sun',['Sat + Sun','Fri + Sat','Sun only']],['include','Count start if open?','no',['no','yes']],['closures','Closures (YYYY-MM-DD, comma separated)','']],
 'profit-margin-calculator':[['cost','Total cost ($)','600'],['price','Selling price ($)','800'],['target','Target margin (%)','25']]
}
const modes:Partial<Record<Tool,string[]>>={
 'business-days-calculator':['Count days','Add days'],'time-to-decimal-calculator':['To decimal','To clock time'],
 'pay-raise-calculator':['By percentage','Compare offers'],'profit-margin-calculator':['Find margin','Find price']
}
export default function Panel({tool}:{tool:Tool}){
 const defaults={...Object.fromEntries(fields[tool].map(([k,,d])=>[k,d])),mode:'0'}
 const [v,set]=useState<Values>(defaults),[notice,say]=useState('')
 function change(k:string,value:string){
  set({...v,[k]:value,...(k==='unit'?(value==='Hourly'?{'current pay':'25','new pay':'28'}:{'current pay':'60000','new pay':'63000'}):{})})
  say('')
 }
 let rows:string[][]=[],error=''
 try{rows=calculate(tool,v)}catch(e){error=(e as Error).message}
 const hidden=v.mode==='0'?['target','decimal','new pay','days']:['price','raise','end',...(tool==='time-to-decimal-calculator'?['hours','minutes']:[])]
 return <section className="bench" data-billing-calculator="" data-valid={!error}>
 <div className="entry">
 <div className="flex justify-between items-center gap-3"><small>Try your numbers</small><button className="underline text-sm" onClick={()=>{set(defaults);say('')}}>Reset example</button></div>
 {modes[tool]&&<div className="switch">{modes[tool]?.map((label,i)=><button key={label} aria-pressed={v.mode===String(i)} onClick={()=>change('mode',String(i))}>{label}</button>)}</div>}
 <div className="inputs">{fields[tool].filter(([k])=>!hidden.includes(k)).map(([k,label,,options])=>{
 const bind={value:v[k],onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>change(k,e.target.value)}
 return <label key={k} className={k==='closures'?'col-span-full':''}>{label}
 {options?<select {...bind}>{options.map(x=><option key={x}>{x}</option>)}</select>:<input type={['start','end'].includes(k)?'date':k==='closures'?'text':'number'} step="any" placeholder={k==='closures'?'Optional, e.g. 2027-01-13':''} {...bind}/>}</label>
 })}</div>
 {tool==='overtime-calculator'&&<div className="flex gap-4 text-sm underline"><button onClick={()=>change('multiplier','1.5')}>Time and a half</button><button onClick={()=>change('multiplier','2')}>Double time</button></div>}
 <p className="text-sm text-slate-600">Updates as you type. Your entries stay in this tab.</p>
 </div>
 <div className="receipt"><div aria-live="polite">{error?<p>{error}</p>:rows.map(([label,n],i)=>i?<div key={label} className="row"><span>{label}</span><b>{n}</b></div>:<div key={label}><small>{label}</small><div className="amount">{n}</div></div>)}</div>
 {!error&&<button className="copy" onClick={async()=>{try{await navigator.clipboard.writeText(rows.map(r=>r.join('  ')).join('\n'));say('Copied')}catch{say('Select the result to copy')}}}>{notice||'Copy result'}</button>}
 </div></section>
}
