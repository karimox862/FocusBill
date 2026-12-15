import {storeUrl} from '../components/CTA'
import './resources.css'
export const root='https://www.focusbill.me'
export function meta(path:string,title:string,description:string,image='04-invoice'){
 return {title,description,alternates:{canonical:path},openGraph:{url:path,title,description,type:'website',siteName:'FocusBill',images:['/gallery/'+image+'.png']},twitter:{card:'summary_large_image',title,description,images:['/gallery/'+image+'.png']}}
}
export default function Resource({path,title,intro,children,questions=[],tool=false}:{path:string,title:string,intro:string,children:React.ReactNode,questions?:string[][],tool?:boolean}){
 const url=root+path
 const crumbs=[['FocusBill','/'],...(path.startsWith('/alternatives/')?[['Compare','/alternatives']]:[]),[title,path]]
 const schema={'@context':'https://schema.org','@graph':[
 {'@type':tool?'WebApplication':'WebPage',name:title,url,description:intro,inLanguage:'en',...(tool?{operatingSystem:'Any',applicationCategory:'BusinessApplication',offers:{'@type':'Offer',price:0,priceCurrency:'USD'}}:{})},
 {'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,p],i)=>({'@type':'ListItem',position:i+1,name,item:root+p}))}
 ]}
 return <main className="fbtools">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
 <nav><a className="logotype" href="/">Focus<span>Bill</span></a><a href="/invoice-generator">Invoice</a><a href="/pomodoro-timer">Timer</a><a href="/alternatives">Compare</a></nav>
 <header><small>{tool?'FREE FREELANCE TOOLS':'FREELANCER’S GUIDE'}</small><h1>{title}</h1><p>{intro}</p></header>
 {children}
 <aside><h2>Track client work in Chrome</h2><p>Pick a client, block distracting sites during a session and review unbilled time before creating a PDF invoice. Local tracking works without an account.</p>
 <a className="primary" href={storeUrl}>Get FocusBill for Chrome ↗</a> <a href="/freelancers">See the product tour</a></aside>
 {questions.length>0&&<section><h2>Common questions</h2>{questions.map(([q,a])=><div key={q}><h3>{q}</h3><p>{a}</p></div>)}</section>}
 <footer><a href="/blog">Billing guides</a><a href="/billable-hours-calculator.html">Billable hours calculator</a><a href="/privacy-policy">Privacy</a></footer>
 </main>
}
