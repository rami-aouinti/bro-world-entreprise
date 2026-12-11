import {readFile,writeFile,rename} from 'node:fs/promises';
const baseline=JSON.parse(await readFile('app/resources/articles.json','utf8'));
const input=JSON.parse(await readFile(process.argv[2],'utf8'));
if(input?.schemaVersion!==1||!Array.isArray(input.items)||input.items.length>9)throw Error('Invalid blog snapshot');
const seen=new Set();
function text(v,max){if(typeof v!=='string'||!v.trim()||[...v].length>max||/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(v))throw Error('Invalid article text');return v.trim()}
for(const item of input.items){const a=baseline.find(a=>a.slug===item.slug),l=item.locale,k=l+'/'+item.slug,s=item.settings;if(!a||!['en','de','fr'].includes(l)||seen.has(k)||!s||!Array.isArray(s.sections)||s.sections.length!==3)throw Error('Invalid article');seen.add(k);a[l]={title:text(s.title,180),intro:text(s.intro,320),sections:s.sections.map(row=>{if(!Array.isArray(row)||row.length!==2)throw Error('Invalid section');return [text(row[0],180),text(row[1],4000)]})}}
const target='app/resources/articles.json',tmp=target+'.'+process.pid+'.tmp';await writeFile(tmp,JSON.stringify(baseline,null,2)+'\n',{flag:'wx'});await rename(tmp,target);
