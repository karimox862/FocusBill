"use client";
import {useState} from "react";

const example = {start:"08:45",end:"17:15",lunch:"45",admin:"15",rate:"64",next:false};
const minutes = (time:string) => {
  const [h,m] = time.split(":").map(Number);
  return 60*h+m;
};
const input = "block mt-1 w-full min-w-0 rounded-lg border border-slate-300 bg-white text-slate-900 p-3";

export default function Shift(){
  const [s,set] = useState(example);
  const [error,warn] = useState("");
  const elapsed = minutes(s.end)-minutes(s.start)+(s.next?1440:0);
  const billable = elapsed-Number(s.lunch)-Number(s.admin);
  const cents = Math.round(Number(s.rate)*100);
  const total = Math.round(billable*cents/60);
  const issue = !(elapsed>0 && elapsed<=1440) ? "Check the times. Select next day for an overnight shift up to 24 hours."
    : ![s.lunch,s.admin].every(v=>/^\d+$/.test(v)) ? "Use whole minutes for both deductions."
    : billable<0 ? "Deductions exceed the shift."
    : !/^\d+(\.\d{1,2})?$/.test(s.rate) || cents>10000000 ? "Enter a rate from $0 to $100,000 with up to two decimals."
    : billable%3!==0 && total>10000000 ? "Split this shift into smaller entries for invoices over $100,000." : "";
  function invoice(){
    try {
      sessionStorage.setItem("fb:shift",JSON.stringify([billable,cents]));
      location.assign("/invoice-generator#shift");
    } catch {warn("Browser storage is unavailable. Enter the result manually in the invoice generator.")}
  }
  return <section data-billing-calculator="" data-valid={!issue} className="rounded-2xl bg-slate-50 p-6 space-y-5">
    <h2 className="font-bold text-2xl">Calculate your billable shift</h2>
    <div className="grid sm:grid-cols-2 gap-4">
      {(["start","end","lunch","admin","rate"] as const).map((key,i)=>
        <label key={key} className="min-w-0 text-base">{["Clock in","Clock out","Unpaid lunch (min)","Other non-billable time (min)","Hourly rate (USD)"][i]}
        <input className={input} type={i<2?"time":"number"} min={i<2?undefined:0} step={i===4?"0.01":undefined}
          value={s[key]} onChange={e=>set({...s,[key]:e.target.value})}/></label>)}
      <label className="flex items-center gap-2 text-base"><input type="checkbox" checked={s.next} onChange={e=>set({...s,next:e.target.checked})}/>Clock out next day</label>
    </div>
    <output aria-live="polite" className="block bg-blue-50 rounded-xl p-4">
      {issue || <><span className="block text-sm">{elapsed} − {s.lunch} − {s.admin} = {billable} billable minutes</span>
      <strong className="block text-[#001391] text-3xl my-2">${(total/100).toFixed(2)}</strong>
      {Math.floor(billable/60)}h {billable%60}m · {(billable/60).toFixed(4)} decimal hours</>}
    </output>
    <p className="text-sm">We calculate from exact minutes before tax. Times use the same clock without daylight saving adjustments.</p>
    <div className="flex flex-wrap gap-4">
      <button className="bg-[#001391] text-white font-bold px-4 py-3 rounded-lg disabled:opacity-50" disabled={!!issue||total<=0} onClick={invoice}>Create PDF invoice</button>
      <button className="underline" onClick={()=>{set(example);warn("")}}>Reset example</button>
    </div>
    {error && <p role="alert">{error}</p>}
    <a className="underline text-sm" href="/billable-hours-calculator.html">Already know your hours and minutes?</a>
  </section>
}
