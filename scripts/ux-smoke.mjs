import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
const root=resolve('out'),types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2'};
const server=createServer(async(req,res)=>{try{const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);let file=resolve(root,'.'+path);if(file!==root&&!file.startsWith(root+sep))throw Error('invalid path');if((await stat(file)).isDirectory())file=resolve(file,'index.html');const data=await readFile(file);res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream'});res.end(data)}catch{res.writeHead(404);res.end('Not found')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
let browser;
try{
 browser=await chromium.launch({headless:true});
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 async function fit(label){await page.evaluate(()=>document.fonts.ready);const size=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,offenders:[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>document.documentElement.clientWidth+2&&e.getBoundingClientRect().width>0).slice(0,8).map(e=>e.tagName+'.'+String(e.className).slice(0,100))}));assert.ok(size.scroll<=size.width+2,label+' horizontal overflow '+JSON.stringify(size))}
 async function image(selector){const img=page.locator(selector).first();await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());assert.ok(await img.evaluate(el=>el.naturalWidth>0),selector+' failed to load')}
 for(const width of [320,390,768,1280,1440]){
  await page.setViewportSize({width,height:900});
  for(const path of ['/','/de/','/fr/']){
   await page.goto(origin+path);await page.locator('h1').waitFor();await fit(path+' '+width);await image('.header .logo img');await image('.homepage-brand-visual img');
   assert.ok(await page.locator('.homepage-brand-section + .homepage-engineering').count(), 'Brand image must precede Engineering');
   assert.equal(await page.locator('main h1').count(),1);assert.equal(await page.locator('#solutions .home-solution').count(),6);assert.equal(await page.locator('#use-cases .home-related a').count(),6);assert.equal(await page.locator('#use-cases .industry-card').count(),3);assert.equal(await page.locator('#use-cases .industry-steps li').count(),9);assert.equal(await page.locator('#contact a').getAttribute('href'),path==='/'?'/contact/':path+'contact/');
  }
 }
 await page.goto(origin+'/');await page.evaluate(()=>localStorage.setItem('bw-theme','light'));await page.reload();await page.waitForFunction(()=>document.documentElement.dataset.theme==='light');await page.getByRole('button',{name:'Use dark theme'}).click();await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');await page.reload();await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');await fit('dark desktop');assert.ok(await page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--space-6').trim()==='24px'),'Corporate spacing tokens missing');
 const trigger=page.locator('.nav-disclosure button');await trigger.click();assert.ok(await page.locator('#solutions-menu').isVisible());assert.equal(await page.locator('#solutions-menu .mega-grid a').count(),6);await fit('desktop mega menu');await page.keyboard.press('Escape');assert.equal(await trigger.getAttribute('aria-expanded'),'false');assert.ok(await trigger.evaluate(e=>document.activeElement===e));
 await page.setViewportSize({width:390,height:844});await page.getByRole('button',{name:'Toggle navigation'}).click();assert.ok(await page.locator('#public-navigation').isVisible());await trigger.click();await fit('mobile mega menu');assert.ok(await page.locator('#solutions-menu .mega-all').isVisible());await page.keyboard.press('Escape');assert.ok(!(await page.locator('#solutions-menu').isVisible()));await page.keyboard.press('Escape');assert.ok(!(await page.locator('#public-navigation').isVisible()));
 for(const prefix of ['', '/de','/fr'])for(const slug of ['commerce','shopware','crm','workspace','helpdesk','connect']){
  await page.goto(origin+prefix+'/solutions/'+slug+'/');assert.equal(await page.locator('main h1').count(),1);assert.equal(await page.locator('.product-step').count(),3);assert.equal(await page.locator('#solution-focus article').count(),3);assert.equal(await page.locator('#related-solutions a').count(),2);assert.equal(await page.locator('#use-cases .industry-card').count(),1);assert.equal(await page.locator('#product-experience .experience-journey li').count(),3);assert.equal(await page.locator('.product-section-nav a[href="#product-experience"]').count(),1);assert.equal(await page.locator('#product-experience a[href="https://shop.bro-world.de/"]').count(),slug==='commerce'?1:0);await fit(prefix+'/'+slug+' mobile');
 }
 for(const prefix of ['', '/de','/fr'])for(const kind of ['about','technology']){await page.goto(origin+prefix+'/'+kind+'/');assert.equal(await page.locator('main h1').count(),1);assert.equal(await page.locator(kind==='about'?'#vision-mission article':'#reference-architecture li').count(),kind==='about'?2:5);await fit(prefix+'/'+kind+' mobile')}
 for(const prefix of ['', '/de','/fr']){await page.goto(origin+prefix+'/resources/');assert.equal(await page.locator('#insights .resource-card').count(),3);await fit(prefix+'/resources mobile');await page.locator('.resource-topics button').nth(1).click();assert.equal(await page.locator('#insights .resource-card').count(),1);await page.locator('#insights .resource-card a').click();await page.locator('.resource-article').waitFor();assert.equal(await page.locator('.resource-article article section').count(),3);await fit(prefix+'/article mobile')}
 for(const prefix of ['', '/de','/fr']){await page.goto(origin+prefix+'/documentation/');assert.equal(await page.locator('main h1').count(),1);assert.equal(await page.locator('#documentation-guides .docs-entry').count(),5);await fit(prefix+'/documentation mobile');await page.locator('.resource-topics button').nth(1).click();assert.equal(await page.locator('#documentation-guides .docs-entry').count(),1)}
 for(const prefix of ['', '/de','/fr']){await page.goto(origin+prefix+'/contact/?kind=demo&product=commerce');await page.waitForFunction(()=>document.querySelector('input[name="product"]')?.value==='commerce');assert.equal(await page.locator('input[name="kind"]').inputValue(),'demo');await fit(prefix+'/contact mobile')}
 let requestBody;await page.route('**/api/v1/contact',r=>{requestBody=r.request().postDataJSON();return r.fulfill({status:503,json:{error:'contact_disabled'}})});await page.locator('input[name="name"]').fill('Demo User');await page.locator('input[name="email"]').fill('demo@example.invalid');await page.locator('textarea[name="message"]').fill('Example request');await page.locator('input[name="privacy"]').check();await page.locator('#contact-form button[type="submit"]').click();await page.locator('#contact-form [role="alert"]').waitFor();assert.equal(requestBody.kind,'demo');assert.ok(requestBody.message.includes('Bro World Commerce'));assert.equal(requestBody.privacyAcknowledged,true);assert.equal(await page.locator('textarea[name="message"]').inputValue(),'Example request');
 for(const prefix of ['', '/de','/fr'])for(const kind of ['impressum','privacy']){await page.goto(origin+prefix+'/'+kind+'/');assert.equal(await page.locator('main h1').count(),1);assert.equal(await page.locator('.legal-draft').count(),1);assert.equal(await page.locator('footer .footer-legal a').count(),3);await fit(prefix+'/'+kind+' mobile')}
 for(const prefix of ['', '/de','/fr'])for(const width of [320,1440]){await page.setViewportSize({width,height:900});await page.goto(origin+prefix+'/solutions/');assert.equal(await page.locator('.portfolio-card').count(),6);assert.equal(await page.locator('.portfolio-card .status-label').count(),6);await fit(prefix+'/solutions '+width)}
 // Basic semantic and keyboard checks, not a WCAG certification.
 for(const prefix of ['', '/de','/fr']){
  await page.goto(origin+prefix+'/');await page.waitForFunction(l=>document.documentElement.lang===l,prefix.slice(1)||'en');
  assert.equal(await page.locator('main').count(),1);assert.equal(await page.locator('img:not([alt])').count(),0);
  await page.keyboard.press('Tab');assert.ok(await page.locator('.skip-link').evaluate(e=>document.activeElement===e));await page.keyboard.press('Enter');
  assert.equal(new URL(page.url()).hash,'#main');
  await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior),'auto');await page.emulateMedia({reducedMotion:'no-preference'});
 }
 // Browser-only mocked CMS responses; no production credentials or network calls.
 await page.route('**/api/v1/oidc/config',r=>r.fulfill({json:{enabled:true,issuer:'https://example.invalid/realms/test',clientId:'test'}}));
 await page.route('**/api/v1/oidc/session',r=>r.fulfill({json:{connected:true}}));
 await page.route('**/api/admin/solutions',r=>r.fulfill({json:{items:[{id:1,slug:'commerce',locale:'en',title:'Commerce',description:'Example content',published:true,position:0}]}}));
 await page.setViewportSize({width:390,height:844});
 await page.goto(origin+'/admin/');await page.locator('.admin-overview').waitFor();await fit('admin mobile overview');
 await page.getByRole('button',{name:'Open navigation'}).click();await page.locator('.admin-nav').getByRole('button',{name:'Solutions',exact:true}).click();await page.getByRole('button',{name:'New entry'}).waitFor();await fit('admin mobile solutions');
 await page.getByRole('button',{name:'New entry'}).click();await page.getByRole('dialog').waitFor();await page.getByRole('button',{name:'Cancel',exact:true}).click();
 await page.setViewportSize({width:1440,height:900});await page.locator('.admin-nav').getByRole('button',{name:'Overview',exact:true}).click();await page.locator('.admin-overview').waitFor();await fit('admin desktop');
 assert.deepEqual(errors,[],'Uncaught browser errors');console.log('Responsive, brand image, theme persistence and mocked admin navigation checks passed.');
}finally{await browser?.close();await new Promise(r=>server.close(r))}
