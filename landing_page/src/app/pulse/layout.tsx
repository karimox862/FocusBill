import './pulse.css'
import {storeUrl} from '@/components/CTA'
export default function Layout({children}:{children:React.ReactNode}){
return <div className="pulse">
<header><div><a className="word" href="/pulse"><span>B</span> FocusBill <strong>Pulse</strong></a>
<nav><a href="/tools">Tools</a><a href="/pulse">Latest</a><a href="/blog">Guides</a><a href="/">The app</a></nav>
<a className="install" href={storeUrl}>Add to Chrome ↗</a></div></header>
{children}
<footer><div><b>FocusBill Pulse</b><a href="/pulse/feed.xml">RSS feed</a><a href="/support">Contact & corrections</a><a href="/privacy-policy">Privacy</a></div></footer>
</div>}
