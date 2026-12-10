import {readFile,writeFile,rename} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
export function validateAppearance(data){
 if(data?.schemaVersion!==1||!data.settings||typeof data.settings!=='object')throw Error('Invalid appearance snapshot');
 const s=data.settings,out={};
 for(const k of ['primary','secondary','darkPrimary','darkSecondary']){if(typeof s[k]!=='string'||!/^#[a-f0-9]{6}$/i.test(s[k]))throw Error('Invalid color');out[k]=s[k].toLowerCase()}
 if(!Number.isInteger(s.radius)||s.radius<4||s.radius>24||!['system','sans','serif'].includes(s.font)||typeof s.brand!=='string'||!s.brand.trim()||[...s.brand].length>40||/[\x00-\x1f\x7f]/.test(s.brand))throw Error('Invalid appearance settings');
 return {...out,radius:s.radius,font:s.font,brand:s.brand.trim()};
}
async function main(){if(!process.argv[2])throw Error('Specify appearance snapshot path');const data=validateAppearance(JSON.parse(await readFile(process.argv[2],'utf8')));const target='app/generated/appearance.json',tmp=target+'.'+process.pid+'.tmp';await writeFile(tmp,JSON.stringify(data,null,2)+'\n',{flag:'wx'});await rename(tmp,target);console.log('Prepared published appearance')}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url)main().catch(e=>{console.error(e.message);process.exitCode=1});
