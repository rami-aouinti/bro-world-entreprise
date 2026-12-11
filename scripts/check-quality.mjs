import {readFile,stat,readdir} from 'node:fs/promises';
import {resolve,dirname,join} from 'node:path';
import {gzipSync} from 'node:zlib';
const root=resolve('out'),origin='https://bro-world.de',errors=[],pages=[];
const report=JSON.parse(await readFile(process.argv[2]||'seo-report.json','utf8'));
const paths=[...report.checks.map(x=>x.path),...['','/de','/fr'].flatMap(p=>['/impressum/','/privacy/'].map(s=>p+s))];
const attr=(tag,k)=>tag.match(new RegExp('(?:^|\\s)'+k+'="([^"]*)"','i'))?.[1];
const budgets={htmlGzip:256*1024,initialJsGzip:1024*1024,cssGzip:256*1024,image:5*1024*1024};
const cache=new Map();
async function localFile(url){let path;try{const u=new URL(url,origin);if(u.origin!==origin)return null;path=decodeURIComponent(u.pathname);const f=resolve(root,'.'+path);if(!f.startsWith(root+'/')&&f!==root)throw Error('unsafe path');return (await stat(f)).isDirectory()?join(f,'index.html'):f}catch{return undefined}}
async function gzipSize(file){if(!cache.has(file))cache.set(file,gzipSync(await readFile(file)).length);return cache.get(file)}
for(const path of paths){
 const html=await readFile(root+path+'index.html','utf8');
 const markup=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
 const tags=markup.match(/<(?:a|img|link)\b[^>]*>/gi)||[];
 const js=new Set(),styles=new Set();let images=0;
 if((markup.match(/<h1(?:\s|>)/gi)||[]).length!==1)errors.push(path+' expected one h1');
 if((markup.match(/<main(?:\s|>)/gi)||[]).length!==1)errors.push(path+' expected one main');
 if(!/<main\b[^>]*\bid="main"/i.test(markup))errors.push(path+' missing main anchor');
 for(const tag of tags){
  const image=/^<img\b/i.test(tag),anchor=/^<a\b/i.test(tag);
  const url=attr(tag,image?'src':'href');
  if(image&&attr(tag,'alt')===undefined)errors.push(path+' image missing alt');
  if(!url||url.startsWith('#')||/^(mailto:|tel:|data:)/i.test(url))continue;
  if(!url.startsWith('/')&&!url.startsWith(origin+'/'))continue;
  const file=await localFile(url);
  if(file===undefined){errors.push(path+' missing local target '+url);continue}
  if(!file)continue;
  if(image){images++;if((await stat(file)).size>budgets.image)errors.push(path+' oversized image '+url)}
  if(!anchor&&attr(tag,'rel')==='stylesheet')styles.add(file);
 }
 for(const tag of html.match(/<script\b[^>]*>/gi)||[]){const src=attr(tag,'src');if(!src)continue;const f=await localFile(src);if(f===undefined)errors.push(path+' missing script '+src);else if(f)js.add(f)}
 const htmlGzip=gzipSync(html).length,initialJsGzip=(await Promise.all([...js].map(gzipSize))).reduce((a,b)=>a+b,0),cssGzip=(await Promise.all([...styles].map(gzipSize))).reduce((a,b)=>a+b,0);
 for(const [key,value] of Object.entries({htmlGzip,initialJsGzip,cssGzip}))if(value>budgets[key])errors.push(path+' exceeds '+key+' budget: '+value);
 pages.push({path,htmlGzip,initialJsGzip,cssGzip,images});
}
console.log(JSON.stringify({budgets,pages,errors},null,2));if(errors.length)process.exitCode=1;
