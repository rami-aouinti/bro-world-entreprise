import {readFile,writeFile,rename} from 'node:fs/promises';import {pathToFileURL} from 'node:url';import {resolve} from 'node:path';
const targets=["solutions","technology","about","resources"],products=["commerce","shopware","crm","workspace","helpdesk","connect"];
function text(v,max){if(typeof v!=='string'||!v.trim()||[...v].length>max||/[\x00-\x1f\x7f]/.test(v))throw Error('Invalid text');return v.trim()}
export function validateNavigation(input){
 if(input?.schemaVersion!==1||!Array.isArray(input.items)||input.items.length>3)throw Error('Invalid snapshot');
 const out={};
 for(const item of input.items){if(!item||!['en','de','fr'].includes(item.locale)||item.slug!=='navigation')throw Error('Invalid locale or slug');const k=item.locale+'/navigation';if(Object.hasOwn(out,k))throw Error('Duplicate locale');const s=item.settings;if(!s||typeof s.showGithub!=='boolean')throw Error('Invalid settings');const v={};
 for(const name of ['header','footer']){const links=s[name];if(!Array.isArray(links)||links.length<1||links.length>4)throw Error('Invalid menu');const seen=new Set();v[name]=links.map(x=>{if(!x||!targets.includes(x.target)||seen.has(x.target))throw Error('Invalid target');seen.add(x.target);return {target:x.target,label:text(x.label,48)}})}
 if(!Array.isArray(s.products)||s.products.length>6||s.products.some(x=>!products.includes(x))||new Set(s.products).size!==s.products.length)throw Error('Invalid products');
 out[k]={...v,products:s.products,tagline:text(s.tagline,180),showGithub:s.showGithub};
 }return out;
}
async function main(){if(!process.argv[2])throw Error('Specify navigation snapshot');const out=validateNavigation(JSON.parse(await readFile(process.argv[2],'utf8')));const target='app/generated/navigation.json',tmp=target+'.'+process.pid+'.tmp';await writeFile(tmp,JSON.stringify(out,null,2)+'\n',{flag:'wx'});await rename(tmp,target);console.log('Prepared navigation for '+Object.keys(out).length+' locales')}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url)main().catch(e=>{console.error(e.message);process.exitCode=1});
