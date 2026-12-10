import {readFile,writeFile,rename} from 'node:fs/promises';import {pathToFileURL} from 'node:url';import {resolve} from 'node:path';
const pages=["home","solutions","technology","about","resources"];
export function validatePages(input){
 if(input?.schemaVersion!==1||!Array.isArray(input.items)||input.items.length>15)throw Error('Invalid page snapshot');
 const out={};
 for(const item of input.items){if(!item||!['en','de','fr'].includes(item.locale)||!pages.includes(item.slug))throw Error('Unknown page');const k=item.locale+'/'+item.slug;if(Object.hasOwn(out,k))throw Error('Duplicate page');const s=item.settings;if(!s||!pages.includes(s.ctaTarget))throw Error('Invalid target');const v={};for(const [f,max] of Object.entries({title:180,description:4000,ctaLabel:80,seoTitle:180,seoDescription:320})){if(typeof s[f]!=='string'||[...s[f]].length>max||/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(s[f]))throw Error('Invalid text');v[f]=s[f].trim()}if(!v.title||!v.description)throw Error('Missing text');out[k]={...v,ctaTarget:s.ctaTarget}}
 return out;
}
async function main(){if(!process.argv[2])throw Error('Specify page snapshot');const out=validatePages(JSON.parse(await readFile(process.argv[2],'utf8')));const target='app/generated/pages.json',tmp=target+'.'+process.pid+'.tmp';await writeFile(tmp,JSON.stringify(out,null,2)+'\n',{flag:'wx'});await rename(tmp,target);console.log('Prepared '+Object.keys(out).length+' published pages')}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url)main().catch(e=>{console.error(e.message);process.exitCode=1});
