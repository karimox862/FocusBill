'use client'
import {useState} from 'react'
import {profiles,Role} from './profiles'
export default function Estimate({role}:{role:Role}){
 const p=profiles[role]
 const [values,set]=useState(p.defaults.map(String))
 const valid=values.every(x=>x!=='' && +x>=0 && +x<=1000000 && /^\d+(\.\d{1,2})?$/.test(x))
 const [a,b,c,d]=values.map(Number)
 const dev=role==='developers', design=role==='designers'
 const extra=Math.max(0,c-b)
 const total=dev?(a+b)*d/60:design?a+b*c/60:a+extra*d
 const format=(n:number)=>n.toLocaleString('en-US',{style:'currency',currency:'USD'})
 function download(){
 const lines=dev?[[a,d,'=B8*C8/60'],[b,d,'=B9*C9/60'],[c,0,0]]:design?[[1,a,'=B8*C8'],[b,c,'=B9*C9/60']]:[[1,a,'=B8*C8'],['=MAX(0,B14-B13)',d,'=B9*C9']]
 const data=[['Invoice number','Enter number'],['From','Your details'],['Bill to','Client details'],['Issued','Date'],['Due','Date'],['Service period','Dates'],['Description',dev?'Minutes':design?'Units or minutes':'Units or hours','Rate USD','Amount USD'],...lines.map((l,i)=>[p.rows[i]+(design&&i===1?' (minutes)':''),...l]),...(!dev?[[]]:[]),['Subtotal','=ROUND(SUM(D8:D10),2)'],['Payment instructions','Enter terms'],...(role==='consultants'?[['Included hours',b],['Approved hours',c]]:[])]
 const url=URL.createObjectURL(new Blob(['\uFEFF'+data.map(row=>row.map(x=>'"'+x+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
 const anchor=document.createElement('a')
 anchor.href=url
 anchor.download='focusbill-'+role+'.csv'
 anchor.click()
 setTimeout(()=>URL.revokeObjectURL(url),3000)
 }
 return <div className="panel" data-billing-calculator="" data-valid={valid}>
 <h2>{p.heading}</h2><p>{p.rule}</p>
 <div className="grid sm:grid-cols-2 gap-4">{p.fields.map((f,i)=><label key={f}>{f}<input className="block w-full p-3 rounded-lg text-slate-900 mt-2 bg-white" type="number" min="0" max="1000000" step=".01" value={values[i]} onChange={e=>set(values.map((v,j)=>j===i?e.target.value:v))}/></label>)}</div>
 <div aria-live="polite" className="my-6">{valid?<><small>SUBTOTAL BEFORE TAX AND CREDITS</small><strong className="block text-3xl my-2 break-words">{format(total)}</strong>{dev?a+b+' billable minutes · '+c+' excluded':design?format(a)+' package + '+format(b*c/60)+' revisions':extra.toFixed(2)+' extra hours · '+format(extra*d)+' overage'}</>:'Enter 0 to 1,000,000 with up to two decimal places.'}</div>
 <div className="actions"><button className="primary disabled:opacity-50" disabled={!valid} onClick={download}>Download editable CSV ↓</button><button onClick={()=>set(p.defaults.map(String))}>Reset example</button></div>
 <p className="mt-4">Your numbers stay in this browser. Open the CSV in a spreadsheet with formulas enabled. Replace sample descriptions and add any taxes or credits before sending.</p>
 </div>
}
