import stories from '../stories.json'
export function GET(){
 const root='https://www.focusbill.me/pulse'
 return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+root+'</loc></url>'+stories.map(p=>'<url><loc>'+root+'/'+p.slug+'</loc><lastmod>'+p.date+'</lastmod></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml'}})
}
