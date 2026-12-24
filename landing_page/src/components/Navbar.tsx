"use client"
import {usePathname} from 'next/navigation'
import {storeUrl} from './CTA'

const links = [['/','Home'],['/tools','Tools'],['/pulse','Pulse'],['/blog','Blog']]
export default function Navbar(){
 const path = usePathname()
 return <header className="sitebar"><div>
   <a className="brand" href="/"><span>B</span>FocusBill</a>
   <nav aria-label="Main">{links.map(([href,label])=>
    <a key={href} href={href} aria-current={path===href?'page':path.startsWith(href+'/')?'location':undefined}>{label}</a>)}</nav>
   <a className="get" href={storeUrl}>Add to Chrome →</a>
 </div></header>
}
