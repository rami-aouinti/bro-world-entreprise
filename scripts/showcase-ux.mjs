import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
const root=resolve(process.argv[2]||'out');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.json':'application/json','.woff2':'font/woff2'};
const server=createServer(async(req,res)=>{try{let p=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(p!==root&&!p.startsWith(root+sep))throw Error('path');if((await stat(p)).isDirectory())p=resolve(p,'index.html');res.writeHead(200,{'Content-Type':types[extname(p)]||'application/octet-stream'});res.end(await readFile(p))}catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
 browser=await chromium.launch();
 const page=await browser.newPage();
 for(const width of [390,1440])for(const prefix of ['', '/de','/fr']){
 await page.setViewportSize({width,height:900});
 await page.goto('http://127.0.0.1:'+server.address().port+prefix+'/solutions/commerce/');
 const preview=page.locator('.showcase-featured .showcase-preview');
 await preview.waitFor();
 assert.equal(await preview.count(),1);
 await preview.locator('img').evaluate(img=>img.decode());
 assert.ok(await preview.locator('img').evaluate(img=>img.naturalWidth>0));
 await preview.click();
 const dialog=page.getByRole('dialog');
 await dialog.waitFor();
 assert.equal(await dialog.locator('img.showcase-full').count(),1);
 await page.keyboard.press('Escape');
 await dialog.waitFor({state:'hidden'});
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2));
 }
 console.log('Showcase lightbox and responsive fixture checks passed');
}finally{await browser?.close();await new Promise(r=>server.close(r))}
