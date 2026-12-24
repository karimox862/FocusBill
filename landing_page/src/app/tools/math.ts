import type {Tool} from './catalog'
export type Values=Record<string,string>
const usd=(x:number)=>x.toLocaleString('en-US',{style:'currency',currency:'USD'})
const pct=(n:number)=>n.toFixed(2)+'%'
const day=86400000
function date(s:string){
 const n=Date.parse(s+'T00:00:00Z')
 if(!/^\d{4}-\d\d-\d\d$/.test(s)||!Number.isFinite(n)||new Date(n).toISOString().slice(0,10)!==s||s<'1900-01-01'||s>'2199-12-31') throw Error('Use valid dates from 1900 through 2199.')
 return n
}
export function calculate(tool:Tool,v:Values):string[][]{
 function num(key:string,max=1e8,min=0,places=2){
  const s=v[key], n=Number(s)
  if(!/^(?:\d+\.?\d*|\.\d+)$/.test(s)||n<min||n>max||(s.split('.')[1]?.length||0)>places)
   throw Error('Check '+key+'. Enter '+min+' to '+max+(places?' with up to '+places+' decimals.':' in whole numbers.'))
  return n
 }
 const alt=v.mode==='1'
 switch(tool){
 case 'overtime-calculator':{
  const h=num('hours',168),rate=num('rate'),limit=num('threshold',168),m=num('multiplier',10,1)
  const extra=Math.max(0,Math.round((h-limit)*100)/100),base=Math.min(h,limit)
  const regular=Math.round(Math.round(rate*100)*Math.round(base*100)/100)
  const ot=Math.round(Math.round(rate*100)*Math.round(extra*100)*Math.round(m*100)/10000)
  return [['Weekly gross pay',usd((regular+ot)/100)],['Regular · '+base+' h',usd(regular/100)],['Overtime · '+extra+' h',usd(ot/100)],['Overtime rate',usd(rate*m)+'/h'],['Extra premium included',usd(extra*rate*(m-1))]]
 }
 case 'time-to-decimal-calculator':{
  const seconds=alt?Math.round(num('decimal',100000,0,6)*3600):(num('hours',99999,0,0)*60+num('minutes',59,0,0))*60
  const clock=[Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':')
  const decimal=seconds/3600
  const pair=[['Decimal hours',String(+decimal.toFixed(6))],['Hours : minutes : seconds',clock]]
  return [...(alt?pair.reverse():pair),['Total minutes',String(+(seconds/60).toFixed(4))],['Two-decimal entry',decimal.toFixed(2)]]
 }
 case 'pay-raise-calculator':{
  const old=num('current pay',1e7,0.01),hours=num('hours',168,0.01)*num('weeks',52,1)
  const rate=alt?num('new pay',1e7):old*(1+num('raise',1000)/100)
  const annual=rate*(v.unit==='Hourly'?hours:1),diff=(rate-old)*(v.unit==='Hourly'?hours:1)
  return [['New annual pay',usd(annual)],['Change',pct((rate-old)/old*100)],['Annual difference',usd(diff)],['Monthly difference',usd(diff/12)],['Hourly equivalent',usd(annual/hours)]]
 }
 case 'profit-margin-calculator':{
  const cost=Math.round(num('cost',1e7,alt?0.01:0)*100)
  const price=alt?Math.ceil(cost*10000/(10000-Math.round(num('target',99.99)*100))):Math.round(num('price')*100)
  const profit=price-cost
  const rows=[['Profit margin',price?pct(profit/price*100):'Undefined'],['Selling price',usd(price/100)]]
  return [...(alt?rows.reverse():rows),['Profit',usd(profit/100)],['Markup',cost?pct(profit/cost*100):'Undefined']]
 }
 case 'business-days-calculator':{
  const start=date(v.start),end=alt?Infinity:date(v.end),target=alt?num('days',10000,1,0):Infinity
  if(end<start)throw Error('Choose an end date on or after the start.')
  const closed=new Set(v.closures.split(/[\s,]+/).filter(Boolean).map(date))
  const weekend=v.weekend==='Fri + Sat'?[5,6]:v.weekend==='Sun only'?[0]:[6,0]
  let count=0,off=0,holidays=0,last=start
  for(let t=start+(v.include==='yes'?0:day);t<=end&&count<target;t+=day){
   if(t>Date.UTC(2199,11,31))throw Error('Result falls after 2199.')
   last=t
   if(weekend.includes(new Date(t).getUTCDay()))off++
   else if(closed.has(t))holidays++
   else count++
  }
  return [...(alt?[['Due date',new Date(last).toISOString().slice(0,10)]]:[]),['Business days',String(count)],['Weekend days',String(off)],['Other closures',String(holidays)],['Calendar days counted',String(count+off+holidays)]]
 }
 }
}
