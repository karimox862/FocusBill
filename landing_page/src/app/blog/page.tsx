import {guides} from "./guides";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import {posts} from "./posts";

const title = "Freelance pricing calculators and invoice examples | FocusBill";
const description = "Try free freelance calculators for day rates, rush fees, project margins, billable hours and scope changes. Get invoice examples and client email templates.";
export const metadata = { title,description,alternates:{canonical:"/blog"},openGraph:{title,description,url:"/blog",type:"website",images:["/gallery/04-invoice.png"]} };
export default function Blog(){
  const url = "https://www.focusbill.me/blog";
  return <main className="max-w-5xl mx-auto px-6 py-32">
    <Navbar/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Blog",name:title,url,description,blogPost:posts.map(p=>({"@type":"BlogPosting",headline:p.title,url:url+"/"+p.slug}))})}}/>
    <a href="/" className="text-emerald-300">← FocusBill</a>
    <h1 className="mt-10 text-4xl md:text-6xl font-bold tracking-tight">Freelance billing blog</h1>
    <p className="text-xl text-blue-100 mt-5 max-w-2xl">{description}</p>
    <a className="inline-block text-emerald-300 underline mt-5" href="/freelancers">Calculate income lost to untracked work</a>
    <div className="mt-4 text-emerald-300"><a href="/pomodoro-timer">Online Pomodoro timer</a> · <a href="/invoice-generator">PDF invoice generator</a> · <a href="/alternatives">Compare tools</a></div>
    <div className="my-12 divide-y divide-white/20 border-y border-white/20">
    {posts.map(p=><a key={p.slug} href={"/blog/"+p.slug} className="grid md:grid-cols-[180px_1fr] gap-4 py-9 group">
      <span className="text-emerald-300 font-semibold">{p.topic}{guides.some(g=>g.slug===p.slug) && <Image unoptimized className="mt-4 w-full" width={1000} height={500} src={"/guides/"+p.slug+".svg"} alt=""/>}</span>
      <div><h2 className="text-2xl md:text-3xl font-bold group-hover:text-emerald-300">{p.title}</h2>
      <p className="mt-4 text-blue-100 leading-relaxed">{p.summary}</p><span className="block mt-5 text-emerald-300">See the example →</span></div>
    </a>)}</div>
    <nav aria-label="Billing by profession" className="flex flex-wrap justify-center gap-6 p-6 text-emerald-300 underline"><a href="/for/designers">Graphic design invoice template</a><a href="/for/developers">Developer time tracking</a><a href="/for/consultants">Consulting invoice template</a></nav>
    <a className="underline mr-8 inline-block" href="/billable-hours">Minutes to decimal hours chart</a>
    <a className="underline inline-block" href="/billable-hours-calculator.html">Free billable hours calculator</a>
  </main>
}
