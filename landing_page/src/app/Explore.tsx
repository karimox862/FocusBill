import {keys,catalog} from './tools/catalog'
import stories from './pulse/stories.json'
import {posts} from './blog/posts'

export default function Explore(){
 const story=stories[0], guide=posts[0]
 return <section className="discover" aria-label="Explore FocusBill">
   <div>
     <h2><a href="/tools">Free tools →</a></h2>
     {keys.map(k=><a key={k} href={'/tools/'+k}>{catalog[k].name}</a>)}
     <a href="/billable-hours-calculator.html">Billable hours calculator</a>
   </div>
   <div>
     <h2><a href="/pulse">Pulse →</a></h2>
     <a className="feature-link" href={'/pulse/'+story.slug}>{story.title}</a>
     <p>{story.summary}</p>
   </div>
   <div>
     <h2><a href="/blog">Blog →</a></h2>
     <a className="feature-link" href={'/blog/'+guide.slug}>{guide.title}</a>
     <p>{guide.summary}</p>
   </div>
 </section>
}
