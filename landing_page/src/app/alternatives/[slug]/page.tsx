import Resource,{meta} from '../../Resource'
import {products} from '../products'
import {notFound} from 'next/navigation'
import {storeUrl} from '../../../components/CTA'
export const dynamicParams=false
export const generateStaticParams=()=>products.map(({slug})=>({slug}))
type Props={params:{slug:string}}
function find({params}:Props){return products.find(p=>p.slug===params.slug)??notFound()}
export function generateMetadata(props:Props){
 const p=find(props)
 return meta('/alternatives/'+p.slug,p.name+' alternative for freelancers | FocusBill',p.answer,['forest','blocksite'].includes(p.slug)?'05-block':'02-clients')
}
export default function Page(props:Props){
 const p=find(props),focus=['forest','blocksite'].includes(p.slug)
 return <Resource path={'/alternatives/'+p.slug} title={'FocusBill vs '+p.name} intro={p.answer}>
 <p>By FocusBill · Sources checked December 15, 2026</p>
 <table><caption className="text-left text-xl font-bold mb-3">What to compare before choosing</caption>
 <thead><tr><th scope="col">Decision</th><th scope="col">{p.name}</th><th scope="col">FocusBill</th></tr></thead>
 <tbody><tr><th scope="row">Choose for</th><td>{p.feature}</td><td>{focus?'Website blocking tied to billable work':'Solo time tracking and PDF invoices in Chrome'}</td></tr>
 <tr><th scope="row">Check first</th><td>Which plan and devices support {p.intent}?</td><td>Do you work in desktop Chrome and send your own invoices?</td></tr></tbody></table>
 <h2>When is {p.name} the better choice?</h2><p>{p.example}</p>
 <h2>What do the two tools have in common?</h2><p>{p.overlap}</p>
 <h2>How can you test the difference?</h2><p>{p.test}</p>
 <a href={focus?'/pomodoro-timer':'/invoice-generator'}>{focus?'Try a free online timer':'Create a sample PDF invoice'}</a> · <a href={'/blog/'+p.guide}>{p.link}</a>
 <h3>Before you switch</h3><p>Keep copies of any records you need. Test one project before changing your routine. This comparison uses published features and does not assume direct migration or matching free plans.</p>
 <p>Sources include <a href={p.source}>{p.name}’s official website</a> and the <a href={storeUrl}>FocusBill Chrome listing</a>. Features can vary by plan and region.</p>
 <p>Also compare {products.filter(other=>other!==p && ['forest','blocksite'].includes(other.slug)===focus).map(other=><a key={other.slug} className="mr-4" href={'/alternatives/'+other.slug}>{other.name}</a>)}</p>
 <a href="/alternatives">Compare all five alternatives</a></Resource>
}
