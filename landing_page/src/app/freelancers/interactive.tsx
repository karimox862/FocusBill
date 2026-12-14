'use client'
import {useState,useEffect} from 'react'
import Image from 'next/image'

const defaults=['50','20','22']
const fields=['Hourly rate (USD)','Missed minutes per day','Workdays per month']
const limits=[10000,1440,31]
const dollars=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'})
export function Estimate(){
 const [values,set]=useState(defaults)
 const valid=values.every((s,i)=>s!=='' && +s>=0 && +s<=limits[i] && (i===0 ? /^\d*\.?\d{0,2}$/.test(s):Number.isInteger(+s)))
 const [rate,minutes,days]=values.map(Number)
 const monthly=Math.round(rate*100)*minutes*days/6000
 return <div id="estimate">
 <div className="between"><h2>Lost income calculator</h2><button onClick={()=>set(defaults)}>Reset</button></div>
 {fields.map((label,i)=>{
 const update=(v:string)=>set(values.map((old,j)=>i===j?v:old))
 return <div key={label}><label className="between">{label}
 <input type="number" required min="0" max={limits[i]} step={i?1:0.01} value={values[i]} onChange={e=>update(e.target.value)}/></label>
 <input type="range" aria-label={label+' slider'} min="0" step={i?1:0.01} max={Math.min(limits[i],Math.max([200,120,31][i],+values[i]))} value={values[i]||0} onChange={e=>update(e.target.value)}/></div>
 })}
 <output aria-live="polite">{valid?<><div>Potential missed income per month</div><strong>{dollars.format(monthly)}</strong><div>{dollars.format(monthly*12)} per year</div></>:'Enter a rate from $0 to $10,000 with up to two decimal places, 0–1,440 whole minutes and 0–31 whole days.'}</output>
 <aside>Estimate only. Include agreed billable work only.</aside></div>
}
const slides=[
 ['01-timer','Start a timer','Choose a client and task before the next quick edit.'],
 ['02-clients','Check earnings','See hours and revenue for each client.'],
 ['03-review','Review work','Check unbilled sessions before sending a bill.'],
 ['04-invoice','Create a PDF','Review the dates, hours and total on your invoice.']
]
export function Tour(){
 const [index,select]=useState(0)
 const [play,toggle]=useState(false)
 useEffect(()=>{
 if(!play)return
 const id=setInterval(()=>select(i=>(i+1)%slides.length),4800)
 return ()=>clearInterval(id)
 },[play])
 const [file,title,description]=slides[index]
 return <div className="slides"><div>{slides.map(([key,name],i)=><button key={key} aria-pressed={index===i} onClick={()=>{select(i);toggle(false)}}>0{i+1}　{name}</button>)}
 <button onClick={()=>toggle(!play)}>{play?'Ⅱ  Pause tour':'▶  Play tour'}</button></div>
 <figure><Image key={file} src={'/gallery/'+file+'.png'} alt={title+' in FocusBill'} width={1280} height={800} unoptimized/><figcaption>{description} <a href={'/gallery/'+file+'.png'} target="_blank" rel="noreferrer">Enlarge ↗</a></figcaption></figure></div>
}
