import {readFile} from 'node:fs/promises';
const origin='https://bro-world.de';
const articles=JSON.parse(await readFile('app/resources/articles.json','utf8'));
const routes=['/','/solutions/','/technology/','/about/','/resources/','/contact/','/documentation/',...['commerce','shopware','crm','workspace','helpdesk','connect'].map(s=>'/solutions/'+s+'/'),...articles.map(a=>'/resources/'+a.slug+'/')];
const locales=['en','de','fr'],url=(l,r)=>origin+(l==='en'?'':'/'+l)+r;
const errors=[],checks=[];
for(const route of routes)for(const locale of locales){
 const path=(locale==='en'?'':'/'+locale)+route;
 const html=await readFile('out'+path+'index.html','utf8');
 const tags=html.match(/<(?:link|meta)\b[^>]*>/gi)||[];
 const attr=(tag,k)=>tag.match(new RegExp('(?:^|\\s)'+k+'="([^"]*)"','i'))?.[1];
 const link=(rel,lang)=>tags.find(t=>attr(t,'rel')===rel&&(!lang||attr(t,'hreflang')===lang));
 const meta=(key,value)=>tags.find(t=>attr(t,key)===value);
 const tests={oneH1:(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').match(/<h1(?:\s|>)/gi)||[]).length===1,title:!!html.match(/<title>[^<]+<\/title>/),description:!!attr(meta('name','description')||'','content'),canonical:attr(link('canonical')||'','href')===url(locale,route),hreflang:[...locales,'x-default'].every(l=>attr(link('alternate',l)||'','href')===url(l==='x-default'?'en':l,route)),openGraph:!!attr(meta('property','og:title')||'','content'),twitter:!!attr(meta('name','twitter:card')||'','content')};
 for(const [k,v] of Object.entries(tests))if(!v)errors.push(path+' '+k);
 checks.push({path,checks:tests});
}
const sitemap=await readFile('out/sitemap.xml','utf8');
for(const route of routes)for(const locale of locales)if(!sitemap.includes('<loc>'+url(locale,route)+'</loc>'))errors.push('Missing sitemap URL '+url(locale,route));
if(sitemap.includes('<loc>'+origin+'/admin/'))errors.push('Admin in sitemap');
for(const route of ['/impressum/','/privacy/'])for(const locale of locales){const path=(locale==='en'?'':'/'+locale)+route;const html=await readFile('out'+path+'index.html','utf8');if(!/name="robots"[^>]*content="[^"]*noindex/.test(html))errors.push(path+' legal draft noindex missing');if(sitemap.includes('<loc>'+url(locale,route)+'</loc>'))errors.push(path+' legal draft in sitemap')}
const admin=await readFile('out/admin/index.html','utf8');if(!/name="robots"[^>]*content="[^"]*noindex/.test(admin))errors.push('Admin noindex missing');
console.log(JSON.stringify({pages:checks.length,checks,errors},null,2));if(errors.length)process.exitCode=1;
