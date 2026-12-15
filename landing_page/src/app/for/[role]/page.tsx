import Image from 'next/image'
import Resource,{meta} from '../../Resource'
import {profiles,Role} from '../profiles'
import Estimate from '../Estimate'
import {storeUrl} from '../../../components/CTA'
export const dynamicParams=false
export function generateStaticParams(){return Object.keys(profiles).map(role=>({role}))}
type Props={params:{role:Role}}
export function generateMetadata({params:{role}}:Props){
 const p=profiles[role]
 return meta('/for/'+role,p.title+' | Free '+(role==='developers'?'ticket calculator':'editable CSV')+' | FocusBill',p.intro,p.image)
}
export default function Page({params:{role}}:Props){
 const p=profiles[role]
 return <Resource path={'/for/'+role} title={p.title} intro={p.intro} questions={p.questions}>
 <div className="actions"><a href={storeUrl}>Track time in Chrome ↗</a><a href={p.link}>{p.action} →</a></div>
 <Estimate role={role} key={role}/>
 <section><h2>Worked example</h2><p>{p.example}</p><h3>Before you invoice</h3><p>{p.advice}</p>
 <blockquote className="border-l-4 border-teal-300 pl-6 my-8"><small>CLIENT MESSAGE YOU CAN ADAPT</small><p className="mt-3">{p.message}</p></blockquote>
 <h2>Inside FocusBill for {role}</h2><p>{p.caption}</p>
 <Image unoptimized src={'/gallery/'+p.image+'.png'} width={1280} height={800} className="rounded-xl w-full h-auto" alt={p.caption}/></section>
 </Resource>
}
