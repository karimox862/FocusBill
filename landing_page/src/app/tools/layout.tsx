import '../pulse/pulse.css'
import './tools.css'
export default function Layout({children}:{children:React.ReactNode}){
return <div className="pulse toolkit"><header><div><a className="word" href="/"><span>B</span> FocusBill <strong>Tools</strong></a><nav><a href="/pulse">Pulse</a><a href="/blog">Guides</a><a href="/invoice-generator">Invoices</a></nav><a className="install" href="/tools">All tools</a></div></header>
<main>{children}</main>
<footer><div><b>FocusBill</b><a href="/pulse">Pulse</a><a href="/support">Corrections</a><a href="/privacy-policy">Privacy</a></div></footer></div>}
