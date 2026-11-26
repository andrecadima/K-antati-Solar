import {chromium,webkit,expect} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
const origin='http://127.0.0.1:3001',out='output/cinematic/refinement/';
await mkdir(out,{recursive:true});
const b=await chromium.launch({channel:'chrome',headless:true}),p=await b.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
const report={errors:[],checks:[]};p.on('pageerror',e=>report.errors.push(e.message));
async function shot(name){await p.screenshot({path:out+name+'.png'})}
async function anchor(id){await p.locator('#'+id).evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}));await p.waitForTimeout(250)}
try{
 await p.goto(origin);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);await shot('desktop-hero-top');await p.locator('.cx-nav').screenshot({path:out+'brand-zoom-night.png',scale:'css'});
 await p.evaluate(()=>scrollTo({top:200,behavior:'instant'}));await p.waitForTimeout(100);await shot('desktop-hero-compact');
 await anchor('nosotros');await shot('desktop-nosotros');await p.locator('.cx-cartela').screenshot({path:out+'brand-zoom-cal.png'});
 await anchor('contacto');await shot('desktop-contacto');await p.locator('.lead-form').screenshot({path:out+'desktop-form.png'});
 await p.getByRole('button',{name:'Quiero energía solar en mi hogar'}).click();await expect(p.getByRole('alert')).toBeVisible();await shot('form-error');
 await p.locator('.cx-footer').scrollIntoViewIfNeeded();await shot('desktop-footer');
 await p.setViewportSize({width:390,height:844});await p.goto(origin);await p.waitForTimeout(250);await shot('mobile-hero');await p.getByRole('button',{name:'Menú'}).click();await shot('mobile-menu');await p.keyboard.press('Escape');await anchor('nosotros');await shot('mobile-nosotros');await anchor('contacto');await p.locator('.lead-form').screenshot({path:out+'mobile-form.png'});
 for(const width of [320,360,390,768,1080,1440,1920]){await p.setViewportSize({width,height:900});await p.goto(origin);report.checks.push({width,overflow:await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),brand:await p.locator('.cx-nav .cx-brand').boundingBox()})}
 await p.setViewportSize({width:1440,height:900});await p.goto(origin+'/presentacion');await shot('presentation-1');await p.keyboard.press('2');await shot('presentation-2');await p.keyboard.press('5');await shot('presentation-5');await p.getByRole('button',{name:'Abrir formulario'}).click();await p.locator('.kiosk-content').screenshot({path:out+'presentation-kiosk-form.png'});
 const safari=await webkit.launch({headless:true});const sp=await safari.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});await sp.goto(origin);await sp.waitForTimeout(500);await sp.screenshot({path:out+'webkit-mobile-hero.png'});report.checks.push({engine:'WebKit',overflow:await sp.evaluate(()=>document.documentElement.scrollWidth>innerWidth)});await safari.close();
}finally{await writeFile(out+'browser-report.json',JSON.stringify(report,null,2));console.log(report);await b.close()}
