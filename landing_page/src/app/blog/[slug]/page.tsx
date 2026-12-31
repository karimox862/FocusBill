import Card from '../../tools/Card'
import '../../tools/tools.css'
import Calculator from "../Calculator";
import {pricing} from "../pricing";
import {guides} from "../guides";
import Image from "next/image";
import {notFound} from "next/navigation";

import CTA from "@/components/CTA";
import {posts} from "../posts";

type Props = {params:{slug:string}};
export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({slug})=>({slug}));
function find({params}:Props){return posts.find(p=>p.slug===params.slug) ?? notFound()}
const base = "https://www.focusbill.me";
const releases: Record<string,string[]> = {
  "freelance-income-plan-2027": ["2026-12-31","FocusBill’s freelance day-rate guide","https://www.focusbill.me/blog/freelance-day-rate"],
  "retainer-invoice-overage": ["2026-12-29","FocusBill’s monthly retainer worksheet","https://www.focusbill.me/blog/monthly-retainer-hours"],
  "freelance-rate-increase-letter": ["2026-12-27","FocusBill’s hourly rate worksheet","https://www.focusbill.me/blog/freelance-hourly-rate"],
  "bill-ai-code-review": ["2026-12-25","GitHub’s guide to agentic engineering","https://github.blog/ai-and-ml/github-copilot/beyond-code-generation-a-developers-guide-to-agentic-engineering/"],
  "invoice-partial-payment": ["2026-12-23","Stripe’s guide to partial payments","https://docs.stripe.com/invoicing/partial-payments"],
  "christmas-timesheet-reminder": ["2026-12-21","Review your December time entries","/blog/year-end-unbilled-work"],
  "time-clock-calculator-lunch-break": ["2026-12-21","Microsoft Support — Add or subtract time in Excel","https://support.microsoft.com/en-us/office/add-or-subtract-time-16aa6697-6d6e-49c1-8e2c-3398a7cad6ad"],
  "biweekly-timesheet-calculator": ["2026-12-21","Microsoft Support — SUMIFS function","https://support.microsoft.com/en-us/office/sumifs-function-c9e748f5-7ea7-455d-9406-611cebce642b"],
  "time-subtraction-calculator": ["2026-12-21","Microsoft Support — Add or subtract time in Excel","https://support.microsoft.com/en-us/office/add-or-subtract-time-16aa6697-6d6e-49c1-8e2c-3398a7cad6ad"],
  "uk-invoice-generator-checklist": ["2026-12-21","GOV.UK — What invoices must include","https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include"],
  "freelance-contract-template": ["2026-12-21","NYC Department of Consumer and Worker Protection — Freelance worker rights","https://www.nyc.gov/site/dca/workers/workersrights/freelancer-workers.page"],
  "freelance-writer-per-word-rate": ["2026-12-21","Compare hourly and fixed pricing","/blog/fixed-price-vs-hourly"],
  "freelance-makeup-artist-quote": ["2026-12-21","Create an itemised invoice","/invoice-generator"],
  "what-does-freelance-mean": ["2026-12-21","IRS — Independent contractor defined","https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-defined"],
  "graphic-design-file-handoff": ["2026-12-21","Explore the designer calculator","/for/designers"],

  "year-end-unbilled-work": ["2026-12-21","QuickBooks year-end checklist","https://quickbooks.intuit.com/learn-support/en-global/help-article/year-end-processes/quickbooks-online-year-end-guide-checklist/L12AH6Ukb_ROW_en"],
  "gpt-63-astra-freelance-billing": ["2026-12-19","OpenAI’s GPT-6.3 Astra announcement","https://openai.com/index/introducing-gpt-6-3-astra/"],
};
const groups = [
  ["freelance-income-plan-2027","freelance-day-rate"],
  ["retainer-invoice-overage","monthly-retainer-hours"],
  ["freelance-rate-increase-letter","freelance-hourly-rate"],
  ["bill-ai-code-review","hourly-invoice-example"],
  ["invoice-partial-payment","deposit-invoice-example"],
  ["christmas-timesheet-reminder","year-end-unbilled-work","time-clock-calculator-lunch-break"],
  ["time-clock-calculator-lunch-break","round-billable-time","christmas-timesheet-reminder"],
  ["biweekly-timesheet-calculator","track-time-multiple-clients","time-subtraction-calculator"],
  ["time-subtraction-calculator","round-billable-time","biweekly-timesheet-calculator"],
  ["uk-invoice-generator-checklist","hourly-invoice-example","freelance-contract-template"],
  ["freelance-contract-template","freelance-scope-creep","uk-invoice-generator-checklist"],
  ["freelance-writer-per-word-rate","freelance-hourly-rate","freelance-makeup-artist-quote"],
  ["freelance-makeup-artist-quote","deposit-invoice-example","freelance-writer-per-word-rate"],
  ["what-does-freelance-mean","fixed-price-vs-hourly","graphic-design-file-handoff"],
  ["graphic-design-file-handoff","freelance-scope-creep","what-does-freelance-mean"],

  ["year-end-unbilled-work","freelance-scope-creep"],
  ["gpt-63-astra-freelance-billing","fixed-price-vs-hourly"],
  ["hourly-invoice-example","deposit-invoice-example","overdue-invoice-email","monthly-retainer-hours"],
  ["round-billable-time","track-time-multiple-clients","billable-utilization-rate","hourly-invoice-example"],
  ["freelance-hourly-rate","freelance-day-rate","fixed-price-vs-hourly","project-profit-margin"],
  ["freelance-scope-creep","freelance-rush-fee","monthly-retainer-hours","fixed-price-vs-hourly"]
];
function related(slug:string) {
  const links = new Set(groups.filter(group=>group.includes(slug)).flat());
  return posts.filter(post=>post.slug!==slug && links.has(post.slug));
}
export function generateMetadata(props:Props){
  const p=find(props), url="/blog/"+p.slug,title=p.title+" | FocusBill", description=p.summary;
  const published=releases[p.slug]?.[0] ?? "2026-12-14";
  const image = releases[p.slug] ? "/guides/"+p.slug+".svg" : p.topic==="Invoicing" ? "/gallery/04-invoice.png" : "/gallery/02-clients.png";
  return {title,description,alternates:{canonical:url},openGraph:{type:"article",images:[image],publishedTime:published,url,title,description},twitter:{card:"summary_large_image",images:[image],title,description}}
}
export default function Post(props:Props){
  const p=find(props),url=base+"/blog/"+p.slug;
  const author={"@type":"Organization",name:"FocusBill",url:base+"/"};
  const picture=guides.some(g=>g.slug===p.slug) ? "/guides/"+p.slug+".svg" : undefined;
  const release=releases[p.slug], published=release?.[0] ?? "2026-12-14";
  const interactive=!!release || pricing.some(g=>g.slug===p.slug);
  const data={"@context":"https://schema.org","@graph":[
    {"@type":"BlogPosting",image:picture ? base+picture : undefined,mainEntityOfPage:url,headline:p.title,description:p.summary,datePublished:published,author,publisher:author,articleBody:[p.summary,p.intro,p.result,...p.sections.flat()].join(" "),articleSection:p.topic,inLanguage:"en"},
    {"@type":"BreadcrumbList",itemListElement:[["FocusBill",base+"/"],["Blog",base+"/blog"],[p.title,url]].map(([name,item],i)=>({"@type":"ListItem",position:i+1,name,item}))}
  ]};
  return <main className="max-w-3xl mx-auto px-5 py-12 text-lg leading-relaxed">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data)}}/>
    <nav className="text-[#001391]"><a href="/">FocusBill</a> / <a href="/blog">Blog</a> / {p.topic}</nav>
    <article className="mt-8 space-y-6">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{p.title}</h1>
      <p className="text-sm text-slate-600">By FocusBill · <time dateTime={published}>{published.slice(-2)} December 2026</time></p>
      <p className="text-xl border-l-4 border-emerald-300 pl-5">{p.summary}</p>
      {p.slug==="time-clock-calculator-lunch-break" && <Calculator slug={p.slug}/>}
      <p>{p.intro}</p>
      {picture && <Image unoptimized src={picture} width={1000} height={500} alt={p.caption+" — "+p.result} />}
      <div className="bg-slate-50 border border-blue-300/20 rounded-2xl p-4 md:p-7">
        <table className="w-full text-sm md:text-base text-left">
          <caption className="font-semibold text-left pb-5">{p.caption}</caption>
          <thead className="text-[#001391]"><tr>{p.columns.map(c=><th scope="col" key={c} className="p-1 last:text-right">{c}</th>)}</tr></thead>
          <tbody>{p.rows.map(([label,a,b])=><tr className="border-b border-slate-200" key={label}><th scope="row" className="font-normal py-4 px-1">{label}</th><td className="px-1">{a}</td><td className="text-right px-1">{b}</td></tr>)}</tbody>
        </table>
        <p className="mt-5 font-semibold text-[#001391]">{p.result}</p>
      </div>
      {p.slug==="time-clock-calculator-lunch-break" ? null : interactive ? <Calculator key={p.slug} slug={p.slug}/> : <a className="inline-block text-[#001391] underline" href="/billable-hours-calculator.html">Try your own numbers in the free calculator</a>}
      {p.sections.map(([question,answer])=><section className="pt-3" key={question}><h2 className="font-bold text-2xl mb-3">{question}</h2><p>{answer}</p></section>)}
    {release && <p><a className="underline text-[#001391]" href={release[2]}>{release[1]}</a></p>}
    {p.slug==='biweekly-timesheet-calculator'&&<div id="card"><Card/></div>}
    {['biweekly-timesheet-calculator','time-clock-calculator-lunch-break','freelance-day-rate'].includes(p.slug)&&<div className="planner"><a href="/tools/time-to-decimal-calculator#batch">Convert timesheets</a><a href="/tools/resources">Get free worksheets</a><a href="/tools/project-profitability">Check project profit</a></div>}
    {p.slug==='freelance-day-rate' &&<a className="underline" href="/tools/hourly-to-daily-rate">Compare paid and reserved hours</a>}
    {p.slug==='freelance-writer-per-word-rate'&&<a className="underline" href="/tools/freelance-writing-price-calculator">Price research, writing and revisions</a>}
    </article>
    <div className="my-12"><CTA/></div>
    <aside className="space-y-4 border-t border-slate-200 pt-6"><h2 className="font-bold text-xl">Related guides</h2>
      {related(p.slug).map(x=><a key={x.slug} className="block text-[#001391]" href={"/blog/"+x.slug}>{x.title}</a>)}
      <a className="block text-[#001391]" href="/invoice-generator">Create an itemized PDF invoice</a>
      <a className="block text-[#001391]" href="/freelancers">Estimate the cost of untracked client work</a>
      <a className="block text-[#001391]" href="/billable-hours">How to calculate billable hours</a>
    </aside>
  </main>
}
