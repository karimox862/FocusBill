import Resource,{meta} from '../Resource'
import {products} from './products'
const intro='Compare five tools for tracking hours, staying focused and billing clients. Start with the task that takes the most time each week.'
export const metadata=meta('/alternatives','Compare freelance time trackers and focus apps | FocusBill',intro,'02-clients')
export default function Page(){return <Resource title="Which time tracker fits your work?" path="/alternatives" intro={intro}>
 {products.map(p=><a className="card" key={p.slug} href={'/alternatives/'+p.slug}><strong>FocusBill vs {p.name} →</strong><p>{p.answer}</p></a>)}
 <p>Written by FocusBill. We compare workflows using the official sources linked on each page. Some features require paid plans or specific devices.</p>
 </Resource>}
