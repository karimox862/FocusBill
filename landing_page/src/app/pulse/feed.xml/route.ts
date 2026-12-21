import stories from '../stories.json'
const escape=(v:string)=>v.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
export function GET(){
 const root='https://www.focusbill.me/pulse'
 return new Response('<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>FocusBill Pulse</title><link>'+root+'</link><description>Trending questions answered</description>'+stories.slice(0,40).map(p=>'<item><title>'+escape(p.title)+'</title><link>'+root+'/'+p.slug+'</link><guid>'+root+'/'+p.slug+'</guid><description>'+escape(p.summary)+'</description><pubDate>'+new Date(p.date).toUTCString()+'</pubDate></item>').join('')+'</channel></rss>',{headers:{'Content-Type':'application/rss+xml'}})
}
