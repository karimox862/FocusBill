import stories from '../stories.json'
import {notFound} from 'next/navigation'
import Image from 'next/image'
type Props={params:{slug:string}}
export const dynamicParams=false
export const generateStaticParams=()=>stories.map(({slug})=>({slug}))
function get({params}:Props){
 const p=stories.find(x=>x.slug===params.slug)??notFound()
 return {p,url:'https://www.focusbill.me/pulse/'+p.slug,image:'https://www.focusbill.me/pulse/'+p.slug+'.svg'}
}
export function generateMetadata(props:Props){
 const {p,url,image}=get(props)
 return {title:p.title+' | FocusBill Pulse',description:p.summary,alternates:{canonical:url},robots:{index:true,follow:true,googleBot:{'max-image-preview':'large' as const}},openGraph:{type:'article',title:p.title,url,description:p.summary,publishedTime:p.date,images:[{url:image,alt:p.alt,width:1200,height:675}]},twitter:{card:'summary_large_image',images:[image]}}
}
export default function Story(props:Props){
 const {p,url,image}=get(props)
 const org={'@type':'Organization',name:'FocusBill Pulse',url:'https://www.focusbill.me/pulse'}
 const data={'@context':'https://schema.org','@type':'Article',headline:p.title,mainEntityOfPage:url,description:p.summary,image,author:org,publisher:org,datePublished:p.date,articleSection:p.category,citation:p.sources.map(x=>x[1]),inLanguage:'en-US'}
 return <main><article>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}}/>
 <a href="/pulse">← Pulse</a> · {p.category}
 <h1>{p.title}</h1><p className="intro">{p.summary}</p>
 <small>FocusBill Pulse · <time dateTime={p.date}>{p.date}</time> · AI-assisted</small>
 <Image priority unoptimized src={image} width={1200} height={675} alt={p.alt}/>
 {p.sections.map(([q,...body])=><section key={q}><h2>{q}</h2>{body.map(t=><p key={t}>{t}</p>)}</section>)}
 <h2>Original sources</h2>{p.sources.map(([name,href])=><a key={href} className="ref" href={href}>{name} ↗</a>)}
 <h2>More from Pulse</h2>{stories.filter(x=>x.slug!==p.slug).slice(0,3).map(x=><a className="ref" key={x.slug} href={'/pulse/'+x.slug}>{x.title}</a>)}
 </article></main>
}
