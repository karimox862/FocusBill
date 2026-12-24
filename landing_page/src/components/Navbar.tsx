"use client"
import {usePathname} from 'next/navigation'
import {storeUrl} from './CTA'

const links = [['/','Home'],['/tools','Tools'],['/pulse','Pulse'],['/blog','Blog']]
export default function Navbar(){
 const path = usePathname()
 const items=path==='/'?[['#product','Product'],['#tools','Free tools'],...links.slice(2)]:links
 return <header className="sitebar"><div>
   <a className="brand" href="/"><img src="/wordmark.png" width="154" height="29" alt="FocusBill home"/></a>
   <nav aria-label="Main">{items.map(([href,label])=>
    <a key={href} href={href} aria-current={path===href?'page':path.startsWith(href+'/')?'location':undefined}>{label}</a>)}</nav>
   <a className="get" href={storeUrl}>Add to Chrome →</a>
 </div></header>
}
