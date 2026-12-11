import {readFile,writeFile,mkdir} from 'node:fs/promises';import {createHash} from 'node:crypto';
const raw=await readFile(process.argv[2],'utf8');if(raw.length>102*1024*1024)throw Error('Showcase snapshot too large');
const input=JSON.parse(raw),products=['commerce','shopware','crm','workspace','helpdesk','connect'],ext={'image/png':'png','image/jpeg':'jpg','image/webp':'webp'};
if(input.schemaVersion!==1||!Array.isArray(input.items)||input.items.length>36)throw Error('Invalid showcase');
const seen=new Set(),counts={},out=[];await mkdir('public/showcase',{recursive:true});
for(const a of input.items){if(!products.includes(a.product)||!Object.hasOwn(ext,a.mime)||typeof a.mediaId!=='string'||!/^[a-f0-9]{32}$/.test(a.mediaId)||seen.has(a.mediaId)||typeof a.data!=='string'||a.data.length>2796204)throw Error('Invalid media');
seen.add(a.mediaId);counts[a.product]=(counts[a.product]||0)+1;if(counts[a.product]>6)throw Error('Too many images');
const bytes=Buffer.from(a.data,'base64'),hash=createHash('sha256').update(bytes).digest('hex');if(!bytes.length||bytes.length>2097152||hash!==a.sha256)throw Error('Invalid checksum');
const signature=a.mime==='image/png'?bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex')):a.mime==='image/jpeg'?bytes[0]===255&&bytes[1]===216&&bytes[2]===255:bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP';if(!signature)throw Error('Invalid signature');
if(!Number.isInteger(a.width)||!Number.isInteger(a.height)||a.width<1||a.height<1||a.width>4096||a.height>4096)throw Error('Invalid dimensions');
const entry={product:a.product,file:a.mediaId+'-'+hash+'.'+ext[a.mime],width:a.width,height:a.height};for(const f of ['title','alt','description']){entry[f]={};for(const l of ['en','de','fr']){const v=a[f]?.[l];if(typeof v!=='string'||!v.trim()||[...v].length>500||/[\x00-\x1f\x7f]/.test(v))throw Error('Invalid copy');entry[f][l]=v.trim()}}
await writeFile('public/showcase/'+entry.file,bytes);out.push(entry)}
await writeFile('app/solutions/showcase.json',JSON.stringify(out,null,2)+'\n');
