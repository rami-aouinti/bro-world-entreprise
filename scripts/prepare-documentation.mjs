import {readFile,writeFile,rename} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';import {resolve} from 'node:path';
export function applyDocumentation(baseline,input){
 if(input?.schemaVersion!==1||!Array.isArray(input.items)||input.items.length>baseline.length)throw Error('Invalid documentation snapshot');
 const out=structuredClone(baseline),seen=new Set();
 for(const item of input.items){const m=typeof item?.id==='string'&&/^guide-([1-9][0-9]*)$/.exec(item.id);const index=m?Number(m[1])-1:-1;if(index<0||index>=out.length||seen.has(item.id))throw Error('Unknown or duplicate guide');seen.add(item.id);const s=item.settings;
 for(const [field,max] of Object.entries({title:180,description:500})){const value={};for(const l of ['en','de','fr']){const v=s?.[field]?.[l];if(typeof v!=='string'||[...v].length>max||/[\x00-\x1f\x7f]/.test(v)||(field==='title'&&!v.trim()))throw Error('Invalid guide text');value[l]=v.trim()}out[index][field]=value}}
 return out;
}
async function main(){const target='app/documentation/guides.json',baseline=JSON.parse(await readFile(target,'utf8')),input=JSON.parse(await readFile(process.argv[2],'utf8'));const out=applyDocumentation(baseline,input);const tmp=target+'.'+process.pid+'.tmp';await writeFile(tmp,JSON.stringify(out,null,2)+'\n',{flag:'wx'});await rename(tmp,target)}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url)main().catch(e=>{console.error(e.message);process.exitCode=1});
