import Link from "next/link";
import Navbar from "@/components/Navbar";
import CTA from "@/components/CTA";

export const metadata = {
    title: "How to calculate billable hours | Minutes to decimal hours chart",
    description: "Convert hours and minutes to an invoice total with a decimal hours chart, a worked example at $75/hour and a free calculator.",
    openGraph: {title:"How to calculate billable hours",url:"/billable-hours",images:["/gallery/04-invoice.png"]},
    alternates: { canonical: "/billable-hours" },
};
export default function Guide() {
    return <main className="max-w-3xl mx-auto px-6 py-32 space-y-6 text-lg leading-relaxed">
        <Navbar />
        <Link href="/blog" className="text-emerald-300">FocusBill / Freelancer guides</Link>
        <h1 className="text-4xl md:text-5xl font-bold">How to calculate billable hours</h1>
        <p>Subtract breaks and non-billable work, divide the remaining minutes by 60, then multiply by your hourly rate. At $75 an hour, 2 hours and 20 minutes is 140 ÷ 60 × $75 = <strong>$175</strong> before tax.</p>
        <a href="/billable-hours-calculator.html" className="inline-block bg-blue-700 rounded-xl px-5 py-3 font-semibold">Calculate your invoice total</a>
        <h2 className="text-2xl font-bold">Minutes to decimal hours</h2>
        <table className="w-full text-left text-base">
            <caption className="text-left pb-3">Examples at $75 per hour. Values shown to four decimals where needed.</caption>
            <thead className="text-emerald-300"><tr><th>Minutes</th><th>Hours</th><th>Amount</th></tr></thead>
            <tbody>{[5,10,15,20,25,30,40,45,50,60,75,90].map(m =>
                <tr key={m} className="border-b border-white/20"><th className="py-2" scope="row">{m}</th><td>{Number((m/60).toFixed(4))}</td><td>${(m*75/60).toFixed(2)}</td></tr>)}</tbody>
        </table>
        <h2 className="text-2xl font-bold">Is 1 hour 30 minutes equal to 1.30 hours?</h2>
        <p>No. Thirty minutes is half an hour, so enter 1.5 hours. Entering 1.30 means 1 hour and 18 minutes. At $75 per hour, that would leave $15 off the invoice.</p>
        <h2 className="text-2xl font-bold">Should I round each task?</h2>
        <p>Follow your client agreement. For exact-minute billing, keep the full minutes until you calculate each line amount. Rounding three 20-minute tasks to 0.33 hours each loses 0.01 hours, or $0.75 at this rate.</p>
        <h2 className="text-2xl font-bold">Which freelance tasks can I bill?</h2>
        <p>Check the agreed scope. A client call, revisions and research can all count if covered by your agreement. Keep your own bookkeeping and breaks separate. For mixed hourly rates, calculate each group separately before adding the totals.</p>
        <p>FocusBill lets you track tasks by client in Chrome and turn your time into an invoice.</p>
        <CTA />
        <p><Link className="underline" href="/support">Get help with FocusBill</Link></p>
    </main>;
}
