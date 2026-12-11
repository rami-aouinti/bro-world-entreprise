import {readFile,stat} from 'node:fs/promises';
import assert from 'node:assert/strict';
const products=['commerce','shopware','crm','workspace','helpdesk','connect'];
const manifest=JSON.parse(await readFile('app/solutions/showcase.json','utf8'));
assert.ok(Array.isArray(manifest)&&manifest.length<=36,'Invalid screenshot manifest');
const seen=new Set();
for(const a of manifest){
 assert.ok(products.includes(a.product),'Unknown product');
 assert.ok(typeof a.file==='string'&&/^[a-z0-9][a-z0-9_-]*\.(png|jpg|webp)$/.test(a.file),'Invalid local image filename');
 assert.ok(!seen.has(a.file),'Duplicate image');seen.add(a.file);
 assert.ok(Number.isInteger(a.width)&&Number.isInteger(a.height)&&a.width>0&&a.height>0&&a.width<=7680&&a.height<=7680,'Invalid dimensions');
 for(const field of ['title','alt','description'])for(const locale of ['en','de','fr'])assert.ok(typeof a[field]?.[locale]==='string'&&a[field][locale].trim().length>0&&a[field][locale].length<=500,'Missing localized copy');
 const f=await stat('public/showcase/'+a.file);assert.ok(f.isFile()&&f.size>0&&f.size<=2*1024*1024,'Image must be a local file <= 2 MiB');
}
console.log('Validated '+manifest.length+' showcase assets');
