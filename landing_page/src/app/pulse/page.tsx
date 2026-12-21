import stories from './stories.json'
import Image from 'next/image'
export const metadata={title:'FocusBill Pulse | Trending questions answered',description:'Practical answers to rising searches in technology, business and daily life, with original sources and worked examples.',alternates:{canonical:'/pulse',types:{'application/rss+xml':'/pulse/feed.xml'}}}
export default function Pulse(){
return <main><h1 className="tag">Trending in the US</h1>
{stories.map((p,i)=><a key={p.slug} className={i?'story':'story lead'} href={'/pulse/'+p.slug}>
<div><small>{p.category} · {p.date}</small><h2>{p.title.split(': ')[0]}{p.title.includes(': ')&&<>: <strong>{p.title.split(': ').slice(1).join(': ')}</strong></>}</h2><p>{p.summary}</p><b>Read the story →</b></div>
<Image priority={!i} unoptimized src={'/pulse/'+p.slug+'.svg'} width={1200} height={675} alt={p.alt}/></a>)}</main>}
