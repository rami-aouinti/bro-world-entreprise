import {readFile,writeFile,mkdir,rename} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const slots=["brand","favicon","commerce","shopware","crm","workspace","helpdesk","connect","hero"];
const extensions={'image/png':'png','image/jpeg':'jpg','image/webp':'webp'};
export function validateBrand(input){
 if(input?.schemaVersion!==1||!Array.isArray(input.items)||input.items.length>slots.length)throw Error('Invalid brand snapshot');
 const seen=new Set(),out=[];
 for(const a of input.items){
  if(!a||!slots.includes(a.slot)||seen.has(a.slot)||!Object.hasOwn(extensions,a.mime)||typeof a.alt!=='string'||a.alt.length>500||typeof a.data!=='string'||a.data.length>14*1024*1024||!/^([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(a.data)||typeof a.sha256!=='string')throw Error('Invalid asset');
  const bytes=Buffer.from(a.data,'base64'),hash=createHash('sha256').update(bytes).digest('hex');
  if(!bytes.length||bytes.length>10*1024*1024||hash!==a.sha256)throw Error('Asset checksum or size mismatch');
  const signature=a.mime==='image/png'?bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex')):a.mime==='image/jpeg'?bytes[0]===255&&bytes[1]===216&&bytes[2]===255:bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP';
  if(!signature)throw Error('Asset signature mismatch');
  seen.add(a.slot);out.push({slot:a.slot,alt:a.alt,bytes,filename:hash+'.'+extensions[a.mime]});
 }
 return out;
}
async function main(){
 if(!process.argv[2])throw Error('Specify brand snapshot path');
 const items=validateBrand(JSON.parse(await readFile(process.argv[2],'utf8')));await mkdir('public/brand-assets',{recursive:true});const manifest={};
 for(const a of items){const target='public/brand-assets/'+a.filename;await writeFile(target,a.bytes);manifest[a.slot]={src:'/brand-assets/'+a.filename,alt:a.alt}}
 const target='app/generated/brand.json',tmp=target+'.'+process.pid+'.tmp';await writeFile(tmp,JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});await rename(tmp,target);console.log('Prepared '+items.length+' brand assignments');
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url)main().catch(e=>{console.error(e.message);process.exitCode=1});
