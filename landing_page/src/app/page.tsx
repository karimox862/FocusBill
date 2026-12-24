import Answers from "@/components/Answers"
import {storeUrl} from "@/components/CTA"
import {Demo,Tour} from "./HomeDemo"
import {keys,catalog} from "./tools/catalog"
import "./home.css"

const title="FocusBill | Freelance Time Tracker & PDF Invoices for Chrome"
const description="Track billable hours by client, block distracting sites and create PDF invoices in Chrome. Try the interactive demo and free calculators without signing in."
const image={url:"/gallery/01-timer.png",width:1280,height:800,alt:"FocusBill client timer in Chrome"}
export const metadata={title,description,alternates:{canonical:"/"},openGraph:{title,description,url:"/",siteName:"FocusBill",type:"website",images:[image]},twitter:{card:"summary_large_image",title,description,images:[image.url]}}

export default function Home(){
 return <main className="fbhome" id="home"><section className="hero" id="how-it-works"><div>
<div className="tag">Time tracking for freelancers</div>
<h1>Track your time.<br/><span>Bill every minute.<svg aria-hidden="true" viewBox="0 0 200 17" fill="none"><path d="M3 14Q90 -1 197 7" stroke="#06c59a" strokeWidth="5" strokeLinecap="round"/></svg></span></h1>
<p>Track client work in Chrome and turn your hours into a PDF invoice.</p>
<div className="actions"><a className="cta" href={storeUrl}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4.3"/><path d="M12 7.7H21M8.3 14.2L3.7 6.6M15.7 14.2L11.5 22"/></svg>Add to Chrome</a><a className="tour" href="#product"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="10"/><path d="M10 8L16 12L10 16Z" fill="currentColor"/></svg>See how it works</a></div>
<div className="note">Free to use · No account needed for local tracking</div></div>

 <Demo/></section>
 <Tour/>
 <section id="tools"><div className="flex"><h2>Free tools</h2><a href="/tools">All calculators →</a></div>
 <div className="links">
 <a href="/billable-hours-calculator.html">Billable hours <span>→</span></a>
 {keys.map(k=><a key={k} href={'/tools/'+k}>{catalog[k].name.replace(' calculator','')}<span>→</span></a>)}
 <a href="/invoice-generator">PDF invoice generator <span>→</span></a>
 <a href="/pomodoro-timer">Pomodoro timer <span>→</span></a>
 <a href="/freelancers">Missed income <span>→</span></a>
 </div></section>
 <section className="read"><div><h3>Pulse</h3><a href="/pulse">Explore trending stories →</a></div><div><h3>Blog</h3><a href="/blog">Read the freelance billing guides →</a></div></section>
 <Answers/>
 </main>
}
