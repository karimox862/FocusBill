"use client"
import {useState,useRef} from 'react'
const tasks = [['Homepage design',75],['Client review',45],['Final revisions',30]] as const
export function Demo(){
 const [checked,setChecked]=useState([true,true,false])
 const selected=tasks.filter((_,i)=>checked[i])
 const total=selected.reduce((sum,[,minutes])=>sum+minutes,0)
 const dialog=useRef<HTMLDialogElement>(null)
 return <div className="stage">
<div className="hint">Try the demo<svg width="52" height="55" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2"><path d="M3 1Q-1 36 45 48M35 34L46 49L28 51"/></svg></div>
<svg className="watch" viewBox="0 0 320 355" aria-hidden="true">
<defs><linearGradient id="rim" x1="0" y1="0" x2=".7" y2=".9"><stop stop-color="#799dff"/><stop offset=".45" stop-color="#234de4"/><stop offset="1" stop-color="#00188d"/></linearGradient><linearGradient id="metal"><stop stop-color="#002394"/><stop offset=".35" stop-color="#6d98ff"/><stop offset="1" stop-color="#00197f"/></linearGradient></defs>
<rect x="146" y="26" width="28" height="38" rx="6" fill="url(#metal)"/><rect x="129" y="10" width="62" height="25" rx="8" fill="url(#metal)"/>
<rect x="244" y="54" width="36" height="33" rx="8" fill="url(#rim)" transform="rotate(40 262 70)"/>
<circle cx="162" cy="204" r="146" fill="#001873"/><circle cx="157" cy="195" r="146" fill="url(#rim)"/><circle cx="157" cy="195" r="126" fill="#f8fbff" stroke="#0b2cb2" strokeWidth="5"/>
<g>{Array.from({length:60},(_,i)=><path key={i} d={'M157 81v'+(i%5?6:14)} stroke={i%5?'#aebde1':'#0a258d'} strokeWidth={i%5?2:4} transform={'rotate('+i*6+' 157 195)'}/>)}</g><path d="M157 195V98" stroke="#001a93" strokeWidth="8" strokeLinecap="round"/><path id="hand" d="M157 195V94" stroke="#00b990" strokeWidth="6" strokeLinecap="round" style={{transformOrigin:'157px 195px', transform:'rotate('+(total*2-180)+'deg)'}}/><circle cx="157" cy="195" r="12" fill="#02156c"/>
</svg>

 <div className="sheet">
 <div className="flex"><h3>Website redesign</h3><small>$60 / hr</small></div>
 {tasks.map(([name,minutes],i)=><label key={name}>
 <input type="checkbox" checked={checked[i]} onChange={()=>setChecked(old=>old.map((v,j)=>j===i?!v:v))}/>
 <span>{name}</span><em>{minutes} min</em><b>${minutes}</b></label>)}
 <div className="flex sum"><div><small>{Math.floor(total/60)}h {total%60}m selected</small><output aria-live="polite">${total}.00</output></div>
 <button id="preview" disabled={!total} onClick={()=>dialog.current?.showModal()}>Preview invoice →</button></div></div>
 <dialog ref={dialog} aria-labelledby="sample">
 <div className="flex"><img src="/wordmark.png" width="124" alt="FocusBill"/><button onClick={()=>dialog.current?.close()}>Close ×</button></div>
 <h2 id="sample">Sample invoice</h2><p>Website redesign · $60 per hour</p>
 {selected.map(([name,min])=><div className="flex" key={name}>{name} · {min}m<b>${min}</b></div>)}
 <hr/><div className="flex"><strong>Total due</strong><strong>${total}.00</strong></div>
 <a className="cta" href="/invoice-generator">Open blank invoice generator →</a></dialog>
 </div>
}
const shots = [
 ['Timer','01-timer','Start a focus timer for a client in Chrome'],
 ['Clients','02-clients','Compare tracked hours and earnings by client'],
 ['Time logs','03-review','Review three unbilled tasks worth $150'],
 ['Invoices','04-invoice','Check an invoice breakdown before saving a PDF'],
 ['Blocking','05-block','Block selected sites during a focus session']
]
export function Tour(){
 const [active,setActive]=useState(0)
 const [,file,alt]=shots[active]
 const src='/gallery/'+file+'.png'
 return <section id="product"><div className="flex"><h2 id="solution">Inside FocusBill</h2>
 <div className="tabs">{shots.map(([name],i)=><button key={name} aria-pressed={active===i} onClick={()=>setActive(i)}>{name}</button>)}</div></div>
 <a href={src}><img className="show" id="shot" src={src} alt={alt} width="1280" height="800" loading="lazy"/></a></section>
}
