import {readFile,writeFile,rename,mkdir} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const slugs=['commerce','shopware','crm','workspace','helpdesk','connect'];
const locales=['en','de','fr'];
export function validateSnapshot(input){
 if(input?.schemaVersion!==1||!Array.isArray(input.items))throw Error('Invalid snapshot schema');
 const result={};const seen=new Set();
 for(const x of input.items){
  if(!x||!locales.includes(x.locale)||!slugs.includes(x.slug)||typeof x.title!=='string'||!x.title.trim()||x.title.length>180||typeof x.description!=='string'||!x.description.trim()||x.description.length>20000)throw Error('Invalid or unsupported content record');
  const key=x.locale+'/'+x.slug;if(seen.has(key))throw Error('Duplicate '+key);seen.add(key);result[key]={title:x.title,description:x.description};
 }
 for(const locale of locales)for(const slug of slugs)if(!seen.has(locale+'/'+slug))throw Error('Missing published content: '+locale+'/'+slug);
 return result;
}
async function main(){
 const source=process.argv[2];if(!source)throw Error('Usage: npm run cms:prepare -- /path/to/snapshot.json');
 const result=validateSnapshot(JSON.parse(await readFile(source,'utf8')));
 await mkdir('app/generated',{recursive:true});const target='app/generated/cms-content.json';const temporary=target+'.'+process.pid+'.tmp';
 await writeFile(temporary,JSON.stringify(result,null,2)+'\n',{flag:'wx'});await rename(temporary,target);
 console.log('Prepared '+Object.keys(result).length+' published records');
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url)main().catch(e=>{console.error(e.message);process.exitCode=1});
