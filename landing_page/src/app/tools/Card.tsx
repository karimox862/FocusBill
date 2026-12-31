'use client'
import {useState} from 'react'
export default function Card(){
 const [days,set]=useState(Array<string>(14).fill('')), [rate,pay]=useState('24'),[cap,limit]=useState('40'),[mult,factor]=useState('1.5')
 const minutes=days.map(x=>!x?0:/^([01]?\d|2[0-3]):[0-5]\d$/.test(x)||x==='24:00'?+x.split(':')[0]*60 + +x.split(':')[1]:NaN)
 const weeks=[0,7].map(i=>minutes.slice(i,i+7).reduce((a,b)=>a+b,0)/60)
 const ok=weeks.every(Number.isFinite)&&[rate,cap,mult].every(v=>/^\d{1,5}(\.\d{1,2})?$/.test(v))&&+cap>0&&+cap<=168&&+mult>=1
 const extra=weeks.map(w=>Math.max(0,w-Number(cap)))
 return <section className="planner" data-billing-calculator="" data-valid={ok}><h2>Two-week time card</h2><p>Start on the first day of your workweek. Enter time worked after unpaid breaks as H:MM. Leave days off blank.</p>
 <div className="grid sm:grid-cols-3 gap-2">{([['Hourly rate ($)',rate,pay],['Weekly threshold',cap,limit],['Multiplier',mult,factor]] as const).map(([k,v,f])=><label key={k}>{k}<input type="number" step="any" value={v} onChange={e=>f(e.target.value)}/></label>)}</div>
 {[0,1].map(n=><fieldset key={n}><legend>Week {n+1}</legend><div className="grid grid-cols-3 sm:grid-cols-7 gap-2">{days.slice(n*7,n*7+7).map((x,i)=><label key={i}>Day {i+1+n*7}<input placeholder="0:00" value={x} onChange={e=>set(days.map((d,j)=>j===i+n*7?e.target.value:d))}/></label>)}</div></fieldset>)}
 <output aria-live="polite">{ok?<>Week 1 · {weeks[0].toFixed(2)} h ({extra[0].toFixed(2)} overtime)<br/>Week 2 · {weeks[1].toFixed(2)} h ({extra[1].toFixed(2)} overtime)<br/><b>Estimated gross pay ${(Number(rate)*(weeks[0]+weeks[1]+(+mult-1)*(extra[0]+extra[1]))).toFixed(2)}</b></>:'Use H:MM up to 24:00, a rate, a positive threshold up to 168 and a multiplier of at least 1.'}</output>
 <p>Single-rate estimate with weekly overtime only. Check applicable daily rules and exemptions.</p><button onClick={()=>set(['7:00','7:00','7:00','7:00','7:00','','','9:00','9:00','9:00','9:00','9:00','',''])}>Try 35 + 45 hours</button><button onClick={()=>set(days.map(()=>''))}>Clear hours</button></section>
}
