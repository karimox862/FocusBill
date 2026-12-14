// Run after deployment. Pass only changed paths, or --initial for a new site.
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const key = '1d6ed005abb54544b249b52b15f6feb1';
const host = 'www.focusbill.me';
const base = 'https://' + host;
const sitemap = readFileSync(new URL('../public/sitemap.xml',import.meta.url),'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const args = process.argv.slice(2);
const urlList = args.length===1 && args[0]==='--initial' ? urls : [...new Set(args.map(p=>base+p))];
if (!urlList.length || urlList.some(url=>!urls.includes(url)||new URL(url).origin!==base)) throw Error('Pass changed sitemap paths such as /blog');
const keyLocation = base+'/'+key+'.txt';
if(execFileSync('curl',['-fsS',keyLocation],{encoding:'utf8'}).trim()!==key) throw Error('Deploy verification file first');
const response=execFileSync('curl',['-sS','--max-time','30','-H','Content-Type: application/json','--data-binary','@-','-w','\n%{http_code}','https://api.indexnow.org/indexnow'],{input:JSON.stringify({host,key,keyLocation,urlList}),encoding:'utf8'});
console.log(urlList.length,'URLs',response.slice(-220));
if(!/\n20[02]$/.test(response))process.exitCode=1;
