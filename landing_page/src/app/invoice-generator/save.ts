import {PDFDocument,StandardFonts,rgb} from 'pdf-lib'
export async function save(id:string,dates:string,from:string,client:string,rows:string[][],totals:string[][],notes:string){
 const doc=await PDFDocument.create()
 const normal=await doc.embedFont(StandardFonts.Helvetica),bold=await doc.embedFont(StandardFonts.HelveticaBold)
 const navy=rgb(.04,.12,.28),teal=rgb(.01,.42,.38)
 let page=doc.addPage([595,842]),y=788
 function draw(s:string,x:number,size=11,heavy=false,right=false,color=navy){
  const font=heavy?bold:normal
  if(right)size=Math.min(size,104*size/Math.max(1,font.widthOfTextAtSize(s,size)))
  page.drawText(s,{x:right?x-font.widthOfTextAtSize(s,size):x,y,size,font,color})
 }
 function top(){
  draw('INVOICE',42,24,true,false,teal)
  draw(id,173,11,true)
  y-=26;draw(dates,42);draw('Page '+doc.getPageCount(),553,10,false,true);y-=32
 }
 function space(height:number){
  if(y-height<40){page=doc.addPage([595,842]);y=788;top();return true}
  return false
 }
 function wrap(text:string,width:number){
  const out:string[]=[]
  for(const paragraph of text.replace(/\r/g,'').replace(/\t/g,' ').split('\n')){
   let line=''
   for(const char of paragraph){
    if(normal.widthOfTextAtSize(line+char,11)>width){
     const n=line.lastIndexOf(' ');const split=n>0?n:line.length
     out.push(line.slice(0,split));line=line.slice(split).trimStart()
    }
    line+=char
   }
   out.push(line)
  }
  return out
 }
 function section(title:string,value:string){
  space(42);draw(title,42,11,true,false,teal);y-=17
  for(const line of wrap(value,502)){space(15);draw(line,42);y-=15}
  y-=15
 }
 function header(){
  draw('SERVICE',42,10,true);draw('QTY',318,10,true,true);draw('RATE',430,10,true,true);draw('AMOUNT',553,10,true,true);y-=22
 }
 top();section('FROM',from);section('BILL TO',client);space(70);header()
 for(const [name,qty,rate,value] of rows){
  const lines=wrap(name,216)
  if(space(lines.length*15+15))header()
  draw(qty,318,10,false,true);draw(rate,430,10,false,true);draw(value,553,10,true,true)
  for(const line of lines){draw(line,42);y-=15}
  y-=10
 }
 space(120);y-=10
 for(const [k,v] of totals){draw(k,280,11,true);draw(v,553,12,true,true,teal);y-=22}
 if(notes.trim())section('NOTES',notes)
 const blob=new Blob([new Uint8Array(await doc.save())],{type:'application/pdf'})
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Invoice-'+id.replace(/[^a-zA-Z0-9_-]/g,'_')+'.pdf'
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
