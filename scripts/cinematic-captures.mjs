import {chromium,webkit,expect} from '@playwright/test';
import {readFile,writeFile} from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
const origin='http://127.0.0.1:3005';
const browser=await chromium.launch({channel:'chrome',headless:true});
const report={errors:[],requests:[],checks:[],scriptBytes:{}};
const context=await browser.newContext({viewport:{width:1440,height:900}});
const page=await context.newPage();
page.on('pageerror',e=>report.errors.push(e.message));
page.on('response',r=>{if(r.status()>=400)report.requests.push({status:r.status(),url:r.url()})});
const shots='output/cinematic/';
async function shot(name){await page.screenshot({path:shots+name+'.png'})}
async function at(id){await page.locator('#'+id).evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}));await page.waitForTimeout(1200)}
try{
 for(const [kind,width,height] of [['desktop',1440,900],['mobile',390,844]]){
  await page.setViewportSize({width,height});await page.goto(origin);await page.waitForTimeout(1800);
  await shot(kind+'-hero');
  const scripts=await page.evaluate(()=>performance.getEntriesByType('resource').filter(x=>x.initiatorType==='script').map(x=>({url:x.name,startTime:x.startTime,encodedBodySize:x.encodedBodySize})));
  let gzip=0;for(const r of scripts){if(r.url.includes('/_next/static/')){const bytes=await readFile('.next-test/'+new URL(r.url).pathname.replace('/_next/',''));gzip+=gzipSync(bytes).length}}
  report.scriptBytes[kind]={gzipBytes:gzip,scripts};
  for(const id of ['tecnologia','servicios','nosotros','contacto']){await at(id);await shot(kind+'-'+id)}
  await at('tecnologia');await page.getByRole('button',{name:'Cara posterior',exact:true}).click();await page.waitForTimeout(1200);await shot(kind+'-module-back');
  for(let stage=1;stage<=6;stage++){await at('etapa-'+stage);await expect(page.locator('.cx-install-story')).toHaveAttribute('data-active-stage',String(stage));await shot(kind+'-install-'+stage)}
  report.checks.push({kind,overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),canvases:await page.locator('canvas').count()});
 }
 await page.setViewportSize({width:1440,height:900});await page.goto(origin+'/presentacion');
 for(let chapter=1;chapter<=5;chapter++){await page.keyboard.press(String(chapter));await page.waitForTimeout(1200);await shot('presentation-'+chapter);if(chapter===3){for(let i=1;i<4;i++)await page.keyboard.press('ArrowRight');await page.waitForTimeout(1200);await shot('presentation-install-4')}}
 await page.goto(origin+'/#contacto');await page.getByRole('button',{name:'Quiero energía solar en mi hogar'}).click();await shot('form-error');
 await page.getByLabel('Nombre completo').fill('Ensayo Cinemático');await page.getByLabel('Teléfono o celular').fill('70000003');await page.getByLabel('Zona o barrio').fill('Zona sintética QA');await page.getByRole('checkbox').check();await page.getByRole('button',{name:'Quiero energía solar en mi hogar'}).click();await expect(page.getByRole('heading',{name:'¡Gracias, Ensayo!'})).toBeVisible();await shot('form-success');
 await page.goto(origin+'/admin');await page.getByLabel('Contraseña',{exact:true}).fill((await readFile('data/cinematic-admin-password.txt','utf8')).trim());await page.getByRole('button',{name:'Ingresar',exact:true}).click();await expect(page.getByRole('button',{name:'Ensayo Cinemático'})).toBeVisible();await shot('admin-persisted');
 const response=await page.request.get(origin+'/api/admin/leads');report.checks.push({persisted:(await response.json()).leads.some(l=>l.name==='Ensayo Cinemático')});await page.getByRole('button',{name:'Cerrar sesión',exact:true}).click();
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto(origin+'/#etapa-4');await page.waitForTimeout(700);await shot('reduced-motion');
 const fallback=await browser.newContext({viewport:{width:1440,height:900}});await fallback.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(...args){return String(args[0]).startsWith('webgl')?null:get.apply(this,args)}});const noGL=await fallback.newPage();await noGL.goto(origin+'/#etapa-5');await noGL.waitForTimeout(800);await noGL.screenshot({path:shots+'no-webgl.png'});await fallback.close();
 // Real second engine smoke test; no claim about physical iOS.
 const safari=await webkit.launch({headless:true});const sp=await safari.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});await sp.goto(origin);await expect(sp.getByRole('heading',{level:1})).toBeVisible();report.checks.push({engine:'WebKit',overflow:await sp.evaluate(()=>document.documentElement.scrollWidth>innerWidth)});await sp.screenshot({path:shots+'webkit-mobile.png'});await safari.close();
}finally{await writeFile(shots+'browser-report.json',JSON.stringify(report,null,2));console.log({errors:report.errors,requests:report.requests,checks:report.checks,scriptGzip:Object.fromEntries(Object.entries(report.scriptBytes).map(([k,v])=>[k,v.gzipBytes]))});await browser.close()}
