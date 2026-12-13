import Link from "next/link";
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
    return <section className="pb-16 max-w-3xl">
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />
        <h2 className="text-3xl font-bold">Freelance time tracking questions</h2>
        {questions.map(([q,a])=><div key={q} className="my-6">
            <h3 className="font-semibold text-xl mb-2">{q}</h3><p className="text-slate-300">{a}</p>
        </div>)}
        <Link className="underline text-emerald-300" href="/billable-hours">See the billable hours conversion chart and invoice examples</Link>
    </section>;
}
