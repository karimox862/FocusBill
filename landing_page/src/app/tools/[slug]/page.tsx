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
 {slug==='business-days-calculator'&&<div className="reading"><h2>How do I find 3 business days from today?</h2><p>Choose From today to use your device’s local date. Select 3 days. Starting on Friday, Monday is day one and Wednesday is day three if weekends are off. If Monday is closed, enter its date and the deadline moves to Thursday.</p><h2>How many working days are between two dates?</h2><p>Choose Between dates. The end counts if open. Set Count start to yes for a full work schedule. Monday through Friday then counts as five days instead of four.</p></div>}
 {art[slug]?.map(x=><img key={x.src} src={x.src} alt={x.alt} width="1200" height="630" loading="lazy" className="mx-auto mt-8 rounded-2xl w-full max-w-2xl"/>)}
 <div className="reading"><small>Calculation guide · FocusBill</small><h2>How does the {t.name.toLowerCase()} work?</h2>
 <p><b>{t.formula}</b></p><p>{t.example}</p>
 {slug==='time-to-decimal-calculator'&&<table className="w-full"><caption>Minutes to decimal hours</caption><thead><tr><th>Minutes</th><th>Hours (4 decimals)</th></tr></thead><tbody>{[1,5,6,10,12,15,20,25,30,35,40,45,50,55,60].map(m=><tr key={m}><td>{m}</td><td>{(m/60).toFixed(4)}</td></tr>)}</tbody></table>}
 <h2>{t.question}</h2><p>{t.answer}</p><p>{t.limit}</p>
 {slug==='overtime-calculator'&&<p>See the <a href="https://www.dol.gov/agencies/whd/overtime">US Department of Labor overtime guidance</a> for federal coverage and <a href="https://www.law.cornell.edu/cfr/text/29/778.104">29 CFR § 778.104</a> for the rule on averaging weeks.</p>}
 <a href={t.link}>{t.action} →</a></div>
 <h2 className="!mt-16">Related calculators</h2><div className="tiles">{keys.filter(k=>k!==slug).map(k=><a key={k} href={'/tools/'+k}><small>{catalog[k].topic}</small>{catalog[k].name} →</a>)}</div></>
}
