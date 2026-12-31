import Batch from '../Batch'
import {notFound} from 'next/navigation'
import {catalog,keys,type Tool} from '../catalog'
import {art} from '../art'
import Panel from '../Panel'
type Props={params:{slug:Tool}}
export const dynamicParams=false
export const generateStaticParams=()=>keys.map(slug=>({slug}))
export function generateMetadata({params:{slug}}:Props){
 if(!keys.includes(slug))notFound()
 const t=catalog[slug],url='/tools/'+slug
 return {title:t.title,description:t.summary,alternates:{canonical:url},openGraph:{title:t.title,description:t.summary,url,siteName:'FocusBill',...(art[slug]?{images:art[slug]!.map(x=>({url:x.src,alt:x.alt,width:1200,height:630}))}:{})}}
}
export default function Page({params:{slug}}:Props){
 if(!keys.includes(slug))notFound()
 const t=catalog[slug],base='https://www.focusbill.me',url=base+'/tools/'+slug
 const data={'@context':'https://schema.org','@graph':[
 {'@type':'WebApplication',name:t.name,url,description:t.summary,applicationCategory:'BusinessApplication',operatingSystem:'Any',offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},publisher:{'@type':'Organization',name:'FocusBill',url:base}},
 {'@type':'BreadcrumbList',itemListElement:['FocusBill','Tools',t.name].map((name,i)=>({'@type':'ListItem',position:i+1,name,item:[base,base+'/tools',url][i]}))}]}
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data)}}/>
 <a href="/tools" className="tag">Tools / {t.topic}</a><h1>{t.name}</h1><p className="intro">{t.summary}</p>
 <Panel key={slug} tool={slug}/>
 {slug==='business-days-calculator'&&<div className="reading"><h2>How long is 4 business days?</h2><p>Four business days after Monday is Friday. After Thursday, it’s Wednesday of the following week. Both examples exclude the starting day and skip Saturday and Sunday. A weekday closure can move the result later.</p>
 <h2>When will a 2–3 business day delivery arrive?</h2><p>For a Friday dispatch, expect Tuesday or Wednesday if Monday is open. If Monday is a holiday the carrier observes, expect Wednesday or Thursday. Use the dispatch date as your start date and select 2–3.</p>
 <h2>How long is 7 to 10 business days?</h2><p>Usually 9 to 14 calendar days for a weekday start without holidays when counting after the start, skipping Saturdays and Sundays. For a Thursday, December 31, 2026 start, skipping New Year’s Day moves the range to January 12 through 15, 2027. Choose a range above and check the start date. Add processing time separately if shipping starts after dispatch.</p>
 <p>Choose a regional calendar for observed closures in 2026 to 2028. Canada assumes next available weekdays for weekend holidays. Substitute days and employer schedules vary. Choose No automatic holidays to replace the preset. Saved calendar windows include intervening days.</p>
 <a href="/tools/resources">Compare calendars and download 2027 workdays →</a>
 <h2>Which holidays should I exclude?</h2><p>Use the schedule of the business handling your order. Compare the <a href="https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/">US federal calendar</a>, <a href="https://www.gov.uk/bank-holidays">UK bank holidays</a> or <a href="https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/annual-vacations.html">Canadian federal guidance</a>. Private carriers can follow different schedules. Enter extra dates under Custom closures.</p></div>}
 {slug==='time-to-decimal-calculator'&&<><Batch/><div className="reading"><h2>How do I convert a week of timesheets?</h2><p>Paste 7:45, 6:20, 8:15, 7:30 and 5:50 on separate lines. The 2,140 minutes total 35.6667 hours. At $50 per hour that gives $1,783.33 with a single final rounding. Compare an increment of 15 with 1 before invoicing.</p></div></>}
 <div className="planner"><a href="/tools/resources">Free PDF charts and Excel templates</a><a href="/blog/biweekly-timesheet-calculator#card">Two-week time card</a><a href="/blog/time-clock-calculator-lunch-break">Hours minus lunch</a></div>
 {slug==='business-days-calculator'&&<div className="reading"><h2>How do I find 3 business days from today?</h2><p>Select Add days, Use today and then 3 under Quick dates. Starting on Friday, Monday is day one and Wednesday is day three if weekends are off. If Monday is closed, enter its date and the deadline moves to Thursday.</p><h2>How many working days are between two dates?</h2><p>Choose Between dates. The end counts if open. Set Count start to yes for a full work schedule. Monday through Friday then counts as five days instead of four.</p></div>}
 {art[slug]?.map(x=><img key={x.src} src={x.src} alt={x.alt} width="1200" height="630" loading="lazy" className="mx-auto mt-8 rounded-2xl w-full max-w-2xl"/>)}
 <div className="reading"><small>Calculation guide · FocusBill</small><h2>How does the {t.name.toLowerCase()} work?</h2>
 <p><b>{t.formula}</b></p><p>{t.example}</p>
 {slug==='time-to-decimal-calculator'&&<table className="w-full"><caption>Minutes to decimal hours</caption><thead><tr><th>Minutes</th><th>Hours (4 decimals)</th></tr></thead><tbody>{[1,5,6,10,12,15,20,25,30,35,40,45,50,55,60].map(m=><tr key={m}><td>{m}</td><td>{(m/60).toFixed(4)}</td></tr>)}</tbody></table>}
 <h2>{t.question}</h2><p>{t.answer}</p><p>{t.limit}</p>
 {slug==='overtime-calculator'&&<p>See the <a href="https://www.dol.gov/agencies/whd/overtime">US Department of Labor overtime guidance</a> for federal coverage and <a href="https://www.law.cornell.edu/cfr/text/29/778.104">29 CFR § 778.104</a> for the rule on averaging weeks.</p>}
 <a href={t.link}>{t.action} →</a></div>
 <h2 className="!mt-16">Related calculators</h2><div className="tiles">{keys.filter(k=>k!==slug).map(k=><a key={k} href={'/tools/'+k}><small>{catalog[k].topic}</small>{catalog[k].name} →</a>)}</div></>
}
