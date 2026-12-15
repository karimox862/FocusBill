import {storeUrl} from '../../components/CTA'
import {Estimate,Tour} from './interactive'
import './style.css'

export const metadata={
 title:'Lost Income Calculator for Freelancers | FocusBill',
 description:'Estimate the value of missed billable minutes. See how to track freelance hours, review unbilled work and create invoices in Chrome.',
 openGraph:{type:'website',url:'/freelancers',title:'How much billable work goes untracked?',description:'Estimate missed income using your rate, minutes and workdays.',images:['/gallery/03-review.png']},
 alternates:{canonical:'/freelancers'}
}
const rows=[
 ['Short tasks','Remember each edit at the end of the day','Start a timer for the client and project'],
 ['Different rates','Look up each rate and multiply hours','See tracked hours and earnings by client'],
 ['Invoice prep','Check old notes and copy totals','Review unbilled work and create a PDF invoice']
]
const questions=[
 ['How do you estimate missed income?','Multiply your hourly rate by the minutes you missed each day, divide by 60 and multiply by working days. The annual estimate assumes 12 similar months. Only count time your client agreed to pay for.'],
 ['What if I charge a fixed fee?','Use the timer to check your effective hourly rate. Extra time affects your margin, but it only increases your invoice if the client agrees to additional charges.'],
 ['Do I need an account?','You can track time locally without an account. Sign in if you want optional cloud sync. Back up local records before removing the extension.'],
 ['Can I install it on my phone?','Install FocusBill from the Chrome Web Store in desktop Chrome. You can use this calculator on your phone.']
]
function Install(){
 return <a className="install" href={storeUrl}><svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M3 5.8A11 11 0 0 1 22 7H12a5 5 0 0 0-5 4.8ZM2.35 7l5.3 9A5.5 5.5 0 0 0 14 17l-3.5 6A11 11 0 0 1 2.35 7M22.4 8.4A11 11 0 0 1 12 23l5-8.4a5.5 5.5 0 0 0-1-6.2Z"/></svg>Add to Chrome</a>
}
export default function Page(){
 return <main className="freelance">
 <header><nav><a href="/" className="word">Focus<span>Bill</span></a><a href="#tour">Product tour</a><a href="#faq">FAQ</a><Install/></nav></header>
 <section className="hero">
 <div><small>TIME TRACKING FOR FREELANCERS</small>
 <h1>Get those<br/><span>billable hours</span><br/>back.</h1>
 <p>A quick revision here. A client call there. Track the minutes you usually forget and turn them into invoices in Chrome.</p>
 <Install/><aside>Desktop Chrome · No account required</aside></div>
 <Estimate/>
 </section>
 <section id="tour"><small>INSIDE FOCUSBILL</small><h2>From first minute to final invoice</h2><Tour/></section>
 <section><h2>What changes when you track as you work?</h2>
 <table><thead><tr><th>Task</th><th>Manual tracking</th><th>FocusBill</th></tr></thead><tbody>{rows.map(([task,a,b])=><tr key={task}><th>{task}</th><td>{a}</td><td>{b}</td></tr>)}</tbody></table></section>
 <section aria-label="Missed income example">
 <h2>What are 20 missed minutes a day worth?</h2>
 <p>At $50 an hour over 22 workdays, 440 unrecorded minutes equal 7 hours and 20 minutes. Multiply 440 by $50 and divide by 60 to get <strong>$366.67</strong> before tax. Count only time you can bill under your contract.</p>
 <p>Check <a href="/blog/round-billable-time">when to round your time</a> or <a href="/blog/track-time-multiple-clients">how to separate client hours</a>.</p>
 </section>
 <section id="faq"><h2>Frequently asked questions</h2>
 {questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
 <p>Calculator amounts stay in your browser. With your consent, analytics records calculator use and store clicks. <a href="/privacy-policy">Privacy policy</a></p>
 <Install/></section>
 </main>
}
