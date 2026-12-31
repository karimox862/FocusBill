'use client'
import {useState} from 'react'
const money=(n:number)=>n.toLocaleString('en-US',{style:'currency',currency:'USD'})
const example='7:45\n6:20\n8:15\n7:30\n5:50'
export default function Batch(){
 const [raw,edit]=useState(example),[rate,price]=useState('50'),[step,round]=useState('1'),[msg,say]=useState('')
 const entries=raw.trim().split(/[\n,]+/).map((line,i)=>{
 const m=line.trim().match(/^(?:(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*\s+)?(\d{1,4}):([0-5]\d)(?::00)?$/i)
 const mins=m?+m[2]*60 + +m[3]:NaN
 return [i+1,mins,Math.round(mins/+step)*+step]
 })
 const sum=(i:number)=>entries.reduce((a,x)=>a+x[i],0)
 const exact=sum(1),total=sum(2),valid=Number.isFinite(total)&&entries.length<=1000&&/^\d{1,6}(\.\d{1,2})?$/.test(rate)&&+rate<=100000
 const amount=(n:number)=>Math.round(n*Math.round(+rate*100)/60)/100
 async function download(excel:boolean){
 const rows=[['Entry','Actual minutes','Rounded minutes','Decimal hours'],...entries.map(r=>[...r,r[2]/60]),['Total',exact,total,total/60],['Rate USD',+rate],['Amount USD',amount(total)]]
 const a=document.createElement('a')
 if(excel){
 const {zipSync,strToU8}=await import('fflate')
 const ns='http://schemas.openxmlformats.org/',rel=ns+'officeDocument/2006/relationships',ss=ns+'spreadsheetml/2006/main'
 const types='application/vnd.openxmlformats-officedocument.'
 const link=(path:string,type:string)=>strToU8('<Relationships xmlns="'+ns+'package/2006/relationships"><Relationship Id="rId1" Type="'+rel+'/'+type+'" Target="'+path+'"/></Relationships>')
 const bytes=zipSync({'[Content_Types].xml':strToU8('<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="'+types+'package.relationships+xml"/><Override PartName="/xl/workbook.xml" ContentType="'+types+'spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="'+types+'spreadsheetml.worksheet+xml"/></Types>'),
 '_rels/.rels':link('xl/workbook.xml','officeDocument'),'xl/_rels/workbook.xml.rels':link('worksheets/sheet1.xml','worksheet'),
 'xl/workbook.xml':strToU8('<workbook xmlns="'+ss+'" xmlns:r="'+rel+'"><sheets><sheet name="Hours" sheetId="1" r:id="rId1"/></sheets></workbook>'),
 'xl/worksheets/sheet1.xml':strToU8('<worksheet xmlns="'+ss+'"><cols><col min="1" max="4" width="22" customWidth="1"/></cols><sheetData>'+rows.map(r=>'<row>'+r.map(v=>typeof v==='number'?'<c><v>'+v+'</v></c>':'<c t="inlineStr"><is><t>'+v+'</t></is></c>').join('')+'</row>').join('')+'</sheetData></worksheet>')})
 a.href=URL.createObjectURL(new Blob([new Uint8Array(bytes)]))
 }else a.href=URL.createObjectURL(new Blob([rows.map(r=>r.join(',')).join('\r\n')],{type:'text/csv'}))
 a.download='FocusBill-hours.'+(excel?'xlsx':'csv');a.click();window.dispatchEvent(new Event(excel?'excel_export':'csv_export'));setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 }
 return <section id="batch" className="planner" data-billing-calculator="" data-valid={valid}>
 <h2>Convert a timesheet in one go</h2>
 <p>Paste up to 1,000 durations from Excel, one per line. Use H:MM, optionally with a weekday. For two weeks, enter 14 lines and use 0:00 for days off.</p>
 <div className="grid gap-4 sm:grid-cols-2"><label>Time entries<textarea rows={6} value={raw} onChange={e=>edit(e.target.value)}/></label>
 <div><label>Hourly rate ($)<input type="number" min="0" step=".01" value={rate} onChange={e=>price(e.target.value)}/></label><label>Nearest minutes per entry<input type="number" min="1" max="60" list="increments" value={step} onChange={e=>round(e.target.value)}/></label><datalist id="increments">{[1,5,6,10,15,30].map(x=><option key={x} value={x}/>)}</datalist></div></div>
 {valid&&Number.isInteger(+step)&&+step>=1&&+step<=60?<><output aria-live="polite"><b>{Math.floor(exact/60)}h {exact%60}m actual · {money(amount(exact))}</b><br/>After rounding · {(total/60).toFixed(4)} hours · {money(amount(total))}<br/>Difference · {money(amount(total)-amount(exact))}</output>
 <p>1 keeps exact minutes. Ties round up per entry. Check your agreement and payroll rules before using rounded values.</p>
 <button onClick={()=>download(false)}>CSV</button><button onClick={()=>download(true)}>Excel</button>
 {total>0&&total<=600000&&amount(total)>0&&amount(total)<=100000&&<button onClick={()=>{try{sessionStorage.setItem('fb:shift',JSON.stringify([total,Math.round(+rate*100)]));location.assign('/invoice-generator#shift')}catch{say('Storage unavailable. Copy the total manually.')}}}>Invoice this total →</button>}{msg}</>:<p role="alert">Check each duration, the rate and a whole increment of 1 to 60 minutes.</p>}
 <button onClick={()=>{edit(example);price('50');round('1')}}>Reset sample</button></section>
}
