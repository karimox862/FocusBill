
import { storeUrl } from "./CTA";

const questions = [
    ["What is FocusBill?", "FocusBill is a Chrome extension for freelancers. It combines a focus timer, optional site blocking, client time tracking and invoice creation."],
    ["How do I turn billable minutes into an invoice?", "Group the minutes by client and rate. Divide minutes by 60 and multiply by the hourly rate. For example, 45 minutes at $80 an hour comes to $60 before tax."],
    ["Can I track time without an account?", "Yes. The timer works locally in Chrome. You can choose to sign in to sync your work. Export a backup before changing devices."],
    ["Can I block distractions while tracking time?", "Yes. Choose the domains you want to block and enable Block Sites. FocusBill redirects matching tabs during active focus sessions."],
];
const site = "https://www.focusbill.me/";
const schema = {
    "@context": "https://schema.org",
    "@graph": [
        {"@type":"WebSite",name:"FocusBill",url:site},
        {"@type":"SoftwareApplication",name:"FocusBill",url:site,installUrl:storeUrl,
            applicationCategory:"BusinessApplication",operatingSystem:"Chrome on desktop",
            description:questions[0][1],screenshot:site+"gallery/01-timer.png",
            offers:{"@type":"Offer",price:"0",priceCurrency:"USD",url:storeUrl}},
        {"@type":"FAQPage",mainEntity:questions.map(([name,text])=>({
            "@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}
        }))},
    ]
};

export default function Answers() {
    return <section className="questions">
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />
        <h2>Common questions</h2>
        {questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        <details><summary>More freelancer resources</summary>
        <div className="links">
        <a href="/billable-hours">Billable hours chart</a>
        <a href="/blog/track-time-multiple-clients">Tracking multiple clients</a>
        <a href="/blog/freelance-scope-creep">Pricing extra revisions</a>
        <a href="/blog/hourly-invoice-example">Hourly invoice example</a>
        <a href="/for/designers">For designers</a><a href="/for/developers">For developers</a>
        <a href="/for/consultants">For consultants</a><a href="/alternatives">Compare trackers</a>
        </div></details>
    </section>
}
