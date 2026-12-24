'use client'
import {useEffect,useState} from 'react'
const empty=()=>({description:'',qty:'1',rate:''})
function date(days:number){
 const now=new Date()
 now.setDate(now.getDate()+days)
 return [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-')
}
export default function Invoice(){
 const [lines,set]=useState([empty()])
 const [info,update]=useState({from:'',client:'',number:'INV-001',issued:'',due:'',currency:'USD',tax:'0',deposit:'0',notes:''})
 const [message,say]=useState(''),[busy,wait]=useState(false)
 useEffect(()=>update(x=>({...x,issued:date(0),due:date(14)})),[])
 useEffect(()=>{
   if(location.hash!=='#shift') return
   try {
     const [minutes,cents]=JSON.parse(sessionStorage.getItem('fb:shift')||'[]')
     sessionStorage.removeItem('fb:shift')
     if(!Number.isSafeInteger(minutes)||minutes<1||minutes>600000||
        !Number.isSafeInteger(cents)||cents<1||cents>10000000) throw Error()
     const total=Math.round(minutes*cents/60)
     if(total<1 || (minutes%3!==0 && total>10000000)) throw Error()
     // Invoice quantities have two decimal places. Keep exact-minute totals for repeating fractions.
     const exact=minutes%3===0
     set([{description:'Client work ('+minutes+' min at USD '+(cents/100).toFixed(2)+'/hr)',
       qty:exact?(minutes/60).toFixed(2):'1',rate:((exact?cents:total)/100).toFixed(2)}])
     performance.mark('invoice_hours_imported')
     window.dispatchEvent(new Event('invoice_hours_imported'))
     say(exact?'Hours imported. Review the service and rate.':'Imported as one service to preserve exact-minute billing.')
   } catch {say('No valid shift found. Enter your service manually.')}
   history.replaceState(history.state,'',location.pathname+location.search)
 },[])
 const bind=(key:keyof typeof info)=>({value:info[key],onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>)=>update({...info,[key]:e.target.value})})
 const money=(c:number)=>info.currency+' '+(c/100).toFixed(2)
 const cents=(s:string)=>Math.round(Number(s)*100)
 const amounts=lines.map(l=>Math.round(cents(l.qty)*cents(l.rate)/100))
 const subtotal=amounts.reduce((a,b)=>a+b,0)
 const tax=Math.round(subtotal*cents(info.tax)/10000),deposit=cents(info.deposit)
 const due=subtotal+tax-deposit
 const totals=[['Subtotal',money(subtotal)],['Tax ('+Number(info.tax)+'%)',money(tax)],['Paid',money(deposit)],['Balance due',money(due)]]
 const rows=lines.map((l,i)=>[l.description,l.qty,money(cents(l.rate)),money(amounts[i])])
 const dates='Issued '+info.issued+'     Due '+info.due
 const issue=info.due<info.issued?'Choose a due date on or after the issue date.':due<0?'Payment exceeds the total. Check the deposit.':!info.number.trim()||!info.from.trim()||!info.client.trim()||lines.some(l=>!l.description.trim())?'Fill out the invoice number, names and services.':''
 async function download(){
   if(issue){say(issue);return}
   wait(true)
   try{
    const {save}=await import('./save')
    await save(info.number,dates,info.from,info.client,rows,totals,info.notes)
    window.dispatchEvent(new Event('invoice_pdf_created'))
    say('PDF created. Check your downloads.')
   }catch{say('Use Print and select Save as PDF for this character set or browser.')}
   finally{wait(false)}
 }
 return <>
 <form className="sheet" autoComplete="off" onChange={()=>say('')} onSubmit={e=>{e.preventDefault();download()}}>
 <p>Download before leaving. For scripts such as Arabic, choose Print and save as PDF. Use decimal hours, such as 1.5 for 90 minutes.</p>
 <div className="pair">
 <label>Invoice number<input required maxLength={32} {...bind('number')}/></label>
 <label>Currency<select {...bind('currency')}>{['USD','EUR','GBP','MAD','CAD','AUD','INR','CHF','AED','BRL','NZD','ZAR'].map(c=><option key={c}>{c}</option>)}</select></label>
 <label>Issue date<input type="date" required {...bind('issued')}/></label>
 <label>Due date<input type="date" required {...bind('due')}/></label>
 <label>From<textarea aria-label="From" required maxLength={300} rows={3} placeholder="Your name and address" {...bind('from')}/></label>
 <label>Bill to<textarea aria-label="Bill to" required maxLength={300} rows={3} placeholder="Client and address" {...bind('client')}/></label>
 </div>
 <h2>Services</h2>
 {lines.map((line,i)=><div className="line" key={i}>
 {(['description','qty','rate'] as const).map((k,j)=><label key={k}>{['Service','Qty / hours','Rate'][j]}
 <input required maxLength={180} type={j?'number':'text'} step={j?'0.01':undefined} min={j===1?0.01:0} max={j===1?10000:100000} value={line[k]} onChange={e=>set(lines.map((l,n)=>n===i?{...l,[k]:e.target.value}:l))}/></label>)}
 <button type="button" disabled={lines.length===1} aria-label={'Remove service '+(i+1)} onClick={()=>set(lines.filter((_,n)=>n!==i))}>×</button>
 </div>)}
 <button type="button" disabled={lines.length>=50} onClick={()=>set([...lines,empty()])}>+ Add service</button>
 <div className="pair">
 <label>Tax (%)<input required type="number" min="0" max="100" step=".01" {...bind('tax')}/></label>
 <label>Already paid<input required type="number" min="0" max="500000000000" step=".01" {...bind('deposit')}/></label>
 </div>
 <label>Payment instructions or notes<textarea rows={2} maxLength={600} {...bind('notes')}/></label>
 <div className="totals" aria-live="polite">{totals.map(([key,value],i)=><div key={key}>{key}<br/>{i===3?<strong>{value}</strong>:value}</div>)}</div>
 <div className="actions"><button className="primary" disabled={busy}>{busy?'Creating PDF…':'Download PDF'}</button>
 <button type="button" onClick={e=>{if(e.currentTarget.form?.reportValidity()){if(issue)say(issue);else window.print()}}}>Print</button></div>
 <div role="status">{message}</div>
 </form>
 <article className="paper"><h2>Invoice {info.number}</h2>{dates}<h3>From</h3>{info.from}<h3>Bill to</h3>{info.client}
 <table><thead><tr>{['Service','Qty','Rate','Amount'].map(x=><th key={x}>{x}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{r.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table>
 {totals.map(([k,v])=><div key={k}>{k}　{v}</div>)}<br/>{info.notes}</article>
 </>
}
