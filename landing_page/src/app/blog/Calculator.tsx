"use client";
import Shift from "./Shift";
import {useState} from "react";
const usd=(n:number)=>n.toLocaleString('en-US',{style:'currency',currency:'USD'});
type Tool={title:string, fields:[string,number][], compute:(...values:number[])=>string};
const tools:Record<string,Tool>={
 "freelance-income-plan-2027":{title:"Plan your billable days",fields:[["Annual revenue ($)",90000],["Billable days",150],["Billable hours per day",6]],compute:(t,d,h)=>!d||d>365||!h||h>24?"Check days and hours":usd(t/d)+" per day · "+usd(t/d/h)+" per hour"},
 "retainer-invoice-overage":{title:"Calculate a combined invoice",fields:[["Next retainer ($)",1000],["Approved extra minutes",140],["Credit minutes",0],["Extra hourly rate ($)",90]],compute:(f,m,c,r)=>usd(f+Math.max(0,m-c)*r/60)+" combined before tax"},
 "freelance-rate-increase-letter":{title:"Compare next year’s rates",fields:[["Current rate ($)",80],["New rate ($)",92],["Hours",10]],compute:(a,b,h)=>!a?"Enter a positive starting rate":((b/a-1)*100).toFixed(1)+"% change · "+usd(b*h)+" new total"},
 "bill-ai-code-review":{title:"Estimate review cost",fields:[["Review minutes",30],["Hourly rate ($)",96],["Approved cap ($)",48]],compute:(m,r,c)=>usd(m*r/60)+(m*r/60>c?" · above cap, seek approval":" · within cap")},
 "invoice-partial-payment":{title:"Calculate the balance",fields:[["Invoice total ($)",1200],["Payments allocated ($)",450],["Credits ($)",0]],compute:(t,p,c)=>t<p+c?"Check overpayment or credit":usd(t-p-c)+" due"},
 "christmas-timesheet-reminder":{title:"Plan a review window",fields:[["Logs to review",6],["Minutes per log",10]],compute:(a,b)=>a*b+" minutes to reserve"},
 "biweekly-timesheet-calculator":{title:"Calculate two weeks at one rate",fields:[["Week one hours",12.5],["Week two hours",15.75],["Hours already billed",2],["Hourly rate ($)",72]],compute:(a,b,c,d)=>c>a+b?"Check billed hours":usd((a+b-c)*d)+" to invoice"},
 "time-subtraction-calculator":{title:"Subtract an overnight break",fields:[["Minutes to midnight",80],["Minutes after midnight",75],["Break minutes",20],["Hourly rate ($)",96]],compute:(a,b,c,d)=>c>a+b?"Check break length":(a+b-c)+" minutes · "+usd((a+b-c)*d/60)},
 "uk-invoice-generator-checklist":{title:"Check a service subtotal before VAT",fields:[["Hours",4],["Hourly rate (£)",55],["Fixed extras (£)",40]],compute:(a,b,c)=>"£"+(a*b+c).toFixed(2)+" before VAT"},
 "freelance-contract-template":{title:"Check the revised budget",fields:[["Approved hours",10],["Hours used",8],["New estimate (hours)",3],["Hourly rate ($)",85]],compute:(a,b,c,d)=>usd(Math.max(0,b+c-a)*d)+" extra approval needed"},
 "freelance-writer-per-word-rate":{title:"Compare a writing assignment",fields:[["Paid words",1200],["Dollars per word",0.25],["Total hours",8]],compute:(a,b,c)=>c?usd(a*b)+" · "+usd(a*b/c)+" per hour":"Enter working hours"},
 "freelance-makeup-artist-quote":{title:"Check the event balance",fields:[["Trial ($)",90],["Event services total ($)",330],["Travel ($)",60],["Already paid ($)",120]],compute:(a,b,c,d)=>d>a+b+c?"Check excess payment":usd(a+b+c-d)+" remaining"},
 "what-does-freelance-mean":{title:"Estimate earnings before costs",fields:[["Paid hours",8],["Hourly rate ($)",40],["Unpaid hours",2]],compute:(a,b,c)=>a+c?usd(a*b)+" gross · "+usd(a*b/(a+c))+" per working hour":"Enter working hours"},
 "graphic-design-file-handoff":{title:"Price two adaptations",fields:[["Vertical layout minutes",40],["Banner minutes",20],["Hourly rate ($)",90]],compute:(a,b,c)=>usd((a+b)*c/60)+" for both layouts"},

 "year-end-unbilled-work":{title:"Check an approved revision",fields:[["Extra minutes approved and worked",30],["Minutes already invoiced",0],["Hourly rate ($)",80]],compute:(m,b,r)=>b>m?"Check previously invoiced minutes":usd((m-b)*r/60)+" remaining"},
 "gpt-63-astra-freelance-billing":{title:"Compare hourly and fixed fees",fields:[["Actual minutes",45],["Hourly rate ($)",80],["Fixed quote ($)",160]],compute:(m,r,f)=>usd(m*r/60)+" hourly · "+usd(f)+" fixed"},
 "freelance-day-rate":{title:"Day rate calculator",fields:[["Hourly target ($)",80],["Hours per day",6],["Direct costs ($)",40]],compute:(r,h,d)=>h>24||!h?"Enter more than 0 and up to 24 hours.":usd(r*h+d)+" per day · "+usd(r*h)+" for labour"},
 "freelance-rush-fee":{title:"Rush fee calculator",fields:[["Urgent work ($)",600],["Premium (%)",25]],compute:(f,p)=>{const extra=Math.round(f*p)/100;return usd(f+extra)+" total · "+usd(extra)+" rush fee"}},
 "project-profit-margin":{title:"Project profit margin calculator",fields:[["Revenue ($)",2000],["Hours worked",20],["Labour cost per hour ($)",60],["Other costs ($)",300]],compute:(f,h,r,c)=>{const net=f-h*r-c;return f?usd(net)+" profit · "+(100*net/f).toFixed(1)+"% margin":"Enter positive revenue to calculate a margin."}},
 "billable-utilization-rate":{title:"Billable utilization calculator",fields:[["Total hours worked",40],["Billable hours",26]],compute:(h,b)=>!h||b>h?"Total hours must be positive and cover all billable time.":(100*b/h).toFixed(1)+"% billable · "+Number((h-b).toFixed(2))+" non-billable hours"},
 "freelance-scope-creep":{title:"Extra work calculator",fields:[["Extra work (hours)",3],["Testing and handover (hours)",1],["Hourly rate ($)",75],["Original fee ($)",1200]],compute:(h,t,r,f)=>usd((h+t)*r)+" extra · "+usd(f+(h+t)*r)+" revised fee"}
};
export default function Calculator({slug}:{slug:string}){
 return slug==="time-clock-calculator-lunch-break"?<Shift/>:<Fields slug={slug}/>;
}
function Fields({slug}:{slug:string}){
 const tool=tools[slug];
 const defaults=()=>tool.fields.map(([,value])=>String(value));
 const [values,setValues]=useState(defaults);
 const valid=values.every(v=>v.trim()!==""&&Number.isFinite(+v)&&+v>=0&&+v<=100000000);
 return <section data-billing-calculator="" data-valid={valid} className="rounded-2xl border border-emerald-300/40 bg-slate-50 p-6 space-y-5">
  <h2 className="font-bold text-2xl">{tool.title}</h2>
  <p className="text-base text-slate-600">Change the example below. Your numbers stay in this browser.</p>
  <div className="grid sm:grid-cols-2 gap-4">{tool.fields.map(([name],i)=><label className="text-base" key={name}>{name}
    <input type="number" min="0" step="any" inputMode="decimal" value={values[i]} className="mt-2 block w-full rounded-lg border border-slate-300 bg-white text-slate-900 px-3 py-2" onChange={e=>setValues(values.map((v,j)=>i===j?e.target.value:v))}/>
  </label>)}</div>
  <output className="block font-semibold text-[#001391] break-words" aria-live="polite">{valid?tool.compute(...values.map(Number)):"Fill in every field with a non-negative number up to 100 million."}</output>
  <button className="text-sm underline" onClick={()=>setValues(defaults())}>Reset example</button>
 </section>
}
