import {readFile,writeFile,rename} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const locales=['en','de','fr'],categories=['architecture','integration','delivery'];
function text(v,max){if(typeof v!=='string'||!v.trim()||[...v].length>max||/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(v))throw Error('Invalid article text');return v.trim()}
export function applyBlog(baseline,input){
 if(input?.schemaVersion!==1||!Array.isArray(input.items)||input.items.length>90)throw Error('Invalid blog snapshot');
 const out=structuredClone(baseline),seen=new Set(),groups=new Map();
 for(const item of input.items){const l=item?.locale,slug=item?.slug,k=l+'/'+slug,s=item?.settings;if(typeof slug!=='string'||slug.length>64||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)||!locales.includes(l)||seen.has(k)||!s||!Array.isArray(s.sections)||s.sections.length!==3)throw Error('Invalid article');seen.add(k);
 const content={title:text(s.title,180),intro:text(s.intro,320),sections:s.sections.map(row=>{if(!Array.isArray(row)||row.length!==2)throw Error('Invalid section');return [text(row[0],180),text(row[1],4000)]})};
 const a=out.find(a=>a.slug===slug);if(a){a[l]=content;continue}
 if(!categories.includes(s.category))throw Error('Invalid category');const group=groups.get(slug)||{slug,category:s.category,source:''};if(group.category!==s.category)throw Error('Category mismatch');group[l]=content;groups.set(slug,group);
 }
 for(const group of groups.values()){if(!locales.every(l=>group[l]))throw Error('Incomplete published translations');out.push(group)}
 if(out.length>30)throw Error('Article limit');return out;
}
async function main(){const baseline=JSON.parse(await readFile('app/resources/articles.json','utf8')),input=JSON.parse(await readFile(process.argv[2],'utf8'));const out=applyBlog(baseline,input);const target='app/resources/articles.json',tmp=target+'.'+process.pid+'.tmp';await writeFile(tmp,JSON.stringify(out,null,2)+'\n',{flag:'wx'});await rename(tmp,target)}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url)main().catch(e=>{console.error(e.message);process.exitCode=1});
