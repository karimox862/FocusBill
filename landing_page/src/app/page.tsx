import Answers from "@/components/Answers";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import CTA from "@/components/CTA";

export const metadata = { alternates: { canonical: "/" }, openGraph: {type:"website",url:"https://www.focusbill.me/",siteName:"FocusBill",title:"FocusBill – Freelance Time Tracker and Invoices for Chrome",description:"Track client work in Chrome and turn your billable time into invoices.",images:[{url:"/gallery/01-timer.png",width:1280,height:800,alt:"FocusBill client timer in Chrome"}]}, twitter:{card:"summary_large_image"} };

const gallery = [
    ["01-timer", "Choose a client and start a focus timer in Chrome"],
    ["02-clients", "Compare tracked hours and earnings by client"],
    ["03-review", "Review three unbilled tasks worth $150"],
    ["04-invoice", "Check the invoice breakdown before saving a PDF"],
    ["05-block", "Block selected sites during a focus session"],
];

function Screenshot({ index }: { index: number }) {
    const [file, alt] = gallery[index];
    const src = "/gallery/" + file + ".png";
    return (
        <a href={src} className="block rounded-2xl overflow-hidden border border-white/10">
            <Image src={src} alt={alt} width={1280} height={800} unoptimized priority={index === 0} />
        </a>
    );
}

export default function Home() {
    return (
        <main className="mx-auto max-w-7xl px-6 pb-12">
            <Navbar />
            <section className="grid lg:grid-cols-2 gap-10 items-center pt-36 pb-16">
                <div>
                    <p className="text-emerald-300 font-semibold mb-5">FocusBill for freelancers</p>
                    <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
                        Track client hours. <span className="text-blue-300">Create invoices.</span>
                    </h1>
                    <p className="my-7 text-lg text-slate-300">
                        FocusBill is a free Chrome time tracker for freelancers. Log short calls and revisions by client, then review your hours and create a PDF invoice. No account required for local tracking.
                    </p>
                    <CTA />
                    <a className="block mt-5 text-emerald-300 underline" href="/freelancers">Try the missed income calculator and product tour</a>
                </div>
                <figure>
                    <Screenshot index={0} />
                    <figcaption className="mt-3 text-sm text-slate-300">
                        FocusBill in desktop Chrome with sample client data.
                    </figcaption>
                </figure>
            </section>
            <section id="how-it-works" className="scroll-mt-28 rounded-3xl bg-blue-950 p-8 md:p-12">
                <h2 className="text-3xl font-bold">How three design tasks add up to $150</h2>
                <p className="my-5 text-lg text-slate-200 max-w-3xl">
                    You spend 75 minutes on a logo, 45 on colours and 30 on type samples.
                    That’s 150 minutes, or 2.5 hours. At $60 an hour, your invoice comes to $150.
                </p>
                <a className="underline text-emerald-300" href="/billable-hours-calculator.html">
                    Try your own rate in the free billable hours calculator
                </a>
            </section>
            <a className="block my-6 underline text-emerald-300" href="/tools">Free calculators for overtime, pay raises, decimal hours, business days and profit margins →</a>
            <section id="solution" className="scroll-mt-28 py-16">
                <h2 className="text-3xl font-bold">Review unbilled work and create a PDF invoice</h2>
                <p className="my-5 text-slate-300">
                    Choose the work to bill, check the total and save a PDF. Open any preview for a closer look.
                </p>
                <div className="grid gap-6 md:grid-cols-2">
                    {gallery.slice(1).map(([file], i) => <Screenshot key={file} index={i + 1} />)}
                </div>
                <p className="mt-6 text-slate-300">
                    Check the release notes for your version before using sync across devices.
                    Export a backup before switching devices or removing the extension.
                </p>
            </section>
            <section className="mb-14">
                <h2 className="font-bold text-3xl mb-4">How much are those quick revisions worth?</h2>
                <p className="max-w-2xl text-slate-200">Three five-minute edits each day add up to 75 minutes a week. At $60 an hour, that’s $75 if all five days of edits are billable under your agreement.</p>
                <div className="flex flex-wrap gap-6 text-emerald-300 underline mt-5">
                    <a href="/blog/track-time-multiple-clients">Track hours across clients</a>
                    <a href="/blog/freelance-scope-creep">Quote an extra revision</a>
                    <a href="/blog/hourly-invoice-example">See an itemized invoice</a>
                </div>
            </section>
            <section className="mb-12">
                <h2 className="text-3xl font-bold mb-5">Free tools for client work</h2>
                <div className="grid gap-4 sm:grid-cols-3">
                    {[[ "/invoice-generator","Create a PDF invoice","List services, deduct a deposit and download your invoice."],["/pomodoro-timer","Start a Pomodoro timer","Work for 25 minutes, then take a short break."],["/alternatives","Compare time trackers","See where FocusBill, Toggl, Clockify and other apps fit."]].map(([href,label,copy])=><a key={href} href={href} className="p-6 rounded-2xl bg-blue-950 hover:bg-blue-900"><strong className="text-emerald-300">{label} →</strong><p className="mt-3">{copy}</p></a>)}
                </div>
            </section>
    <nav aria-label="Billing by profession" className="flex flex-wrap justify-center gap-6 p-6 text-emerald-300 underline"><a href="/for/designers">Graphic design invoice template</a><a href="/for/developers">Developer time tracking</a><a href="/for/consultants">Consulting invoice template</a></nav>
            <Answers />
            <footer className="flex flex-wrap items-center justify-between gap-6">
                <CTA />
                <Link className="underline" href="/blog">Freelance billing blog</Link>
                <Link className="underline" href="/support">Support and backups</Link>
                <Link className="underline" href="/privacy-policy">Privacy policy</Link>
            </footer>
        </main>
    );
}
