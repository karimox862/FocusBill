"use client";
import {useState} from "react";
const usd=(n:number)=>n.toLocaleString('en-US',{style:'currency',currency:'USD'});
type Tool={title:string, fields:[string,number][], compute:(...values:number[])=>string};
const tools:Record<string,Tool>={
 "year-end-unbilled-work":{title:"Check an approved revision",fields:[["Extra minutes approved and worked",30],["Minutes already invoiced",0],["Hourly rate ($)",80]],compute:(m,b,r)=>b>m?"Check previously invoiced minutes":usd((m-b)*r/60)+" remaining"},
 "gpt-63-astra-freelance-billing":{title:"Compare hourly and fixed fees",fields:[["Actual minutes",45],["Hourly rate ($)",80],["Fixed quote ($)",160]],compute:(m,r,f)=>usd(m*r/60)+" hourly · "+usd(f)+" fixed"},
 "freelance-day-rate":{title:"Day rate calculator",fields:[["Hourly target ($)",80],["Hours per day",6],["Direct costs ($)",40]],compute:(r,h,d)=>h>24||!h?"Enter more than 0 and up to 24 hours.":usd(r*h+d)+" per day · "+usd(r*h)+" for labour"},
 "freelance-rush-fee":{title:"Rush fee calculator",fields:[["Urgent work ($)",600],["Premium (%)",25]],compute:(f,p)=>{const extra=Math.round(f*p)/100;return usd(f+extra)+" total · "+usd(extra)+" rush fee"}},
 "project-profit-margin":{title:"Project profit margin calculator",fields:[["Revenue ($)",2000],["Hours worked",20],["Labour cost per hour ($)",60],["Other costs ($)",300]],compute:(f,h,r,c)=>{const net=f-h*r-c;return f?usd(net)+" profit · "+(100*net/f).toFixed(1)+"% margin":"Enter positive revenue to calculate a margin."}},
 "billable-utilization-rate":{title:"Billable utilization calculator",fields:[["Total hours worked",40],["Billable hours",26]],compute:(h,b)=>!h||b>h?"Total hours must be positive and cover all billable time.":(100*b/h).toFixed(1)+"% billable · "+Number((h-b).toFixed(2))+" non-billable hours"},
 "freelance-scope-creep":{title:"Extra work calculator",fields:[["Extra work (hours)",3],["Testing and handover (hours)",1],["Hourly rate ($)",75],["Original fee ($)",1200]],compute:(h,t,r,f)=>usd((h+t)*r)+" extra · "+usd(f+(h+t)*r)+" revised fee"}
};
export default function Calculator({slug}:{slug:string}){
 const tool=tools[slug];
 const defaults=()=>tool.fields.map(([,value])=>String(value));
 const [values,setValues]=useState(defaults);
 const valid=values.every(v=>v.trim()!==""&&Number.isFinite(+v)&&+v>=0&&+v<=100000000);
 return <section data-billing-calculator="" data-valid={valid} className="rounded-2xl border border-emerald-300/40 bg-slate-900 p-6 space-y-5">
  <h2 className="font-bold text-2xl">{tool.title}</h2>
  <p className="text-base text-blue-100">Change the example below. Your numbers stay in this browser.</p>
  <div className="grid sm:grid-cols-2 gap-4">{tool.fields.map(([name],i)=><label className="text-base" key={name}>{name}
    <input type="number" min="0" step="any" inputMode="decimal" value={values[i]} className="mt-2 block w-full rounded-lg bg-white text-slate-900 px-3 py-2" onChange={e=>setValues(values.map((v,j)=>i===j?e.target.value:v))}/>
  </label>)}</div>
  <output className="block font-semibold text-emerald-300 break-words" aria-live="polite">{valid?tool.compute(...values.map(Number)):"Fill in every field with a non-negative number up to 100 million."}</output>
  <button className="text-sm underline" onClick={()=>setValues(defaults())}>Reset example</button>
 </section>
}
