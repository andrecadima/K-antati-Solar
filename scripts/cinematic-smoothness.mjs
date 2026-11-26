import {chromium,expect} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
import {cpus} from 'node:os';
const deviceScaleFactor=Number(process.env.CINEMATIC_DPR||2);
const origin='http://127.0.0.1:3005',out='output/cinematic/smoothness/';
const browser=await chromium.launch({channel:'chrome',headless:true});
const reports=[];await mkdir(out,{recursive:true});
try{
for(const [kind,width,height] of [['desktop',1440,900],['mobile',390,844]]){
 const page=await browser.newPage({viewport:{width,height},deviceScaleFactor,reducedMotion:'no-preference'});
 await page.addInitScript(()=>{
  const nativeRAF=requestAnimationFrame.bind(window);window.qaTick=0;window.qaPhase='';window.qaFrames={};window.qaLongTasks=[];
  window.requestAnimationFrame=cb=>nativeRAF(t=>{window.qaTick=t;cb(t)});
  for(const Context of [window.WebGLRenderingContext,window.WebGL2RenderingContext]){
   if(!Context)continue;
   for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){
    const original=Context.prototype[name];if(typeof original!=='function')continue;
    Context.prototype[name]=function(...args){if(window.qaPhase){const list=window.qaFrames[window.qaPhase]??=[];if(list.at(-1)!==window.qaTick)list.push(window.qaTick)}return original.apply(this,args)};
   }
  }
  new PerformanceObserver(list=>{for(const entry of list.getEntries())if(window.qaPhase)window.qaLongTasks.push({phase:window.qaPhase,duration:entry.duration})}).observe({type:'longtask',buffered:true});
 });
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(origin+'/#etapa-1');const shell=page.locator('.cx-install-sticky .cx-scene');await expect(shell.getByRole('button',{name:'Versión estática',exact:true})).toBeVisible();
 await page.waitForTimeout(5500);
 for(let stage=2;stage<=6;stage++){
  await page.evaluate(stage=>window.qaPhase='stage-'+stage,stage);
  await page.locator('#etapa-'+stage).evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}));
  await page.waitForTimeout(1700);
  await expect(shell).toHaveAttribute('data-live','true');
  await expect(shell.getByRole('button',{name:'Versión estática',exact:true})).toBeVisible();
 }
 const trace=await page.evaluate(()=>{window.qaPhase='';return{frames:window.qaFrames,longTasks:window.qaLongTasks,live:document.querySelector('.cx-install-sticky .cx-scene').dataset.live}});
 const intervals=Object.values(trace.frames).flatMap(frames=>frames.slice(1).map((t,i)=>t-frames[i])).filter(ms=>ms>0).sort((a,b)=>a-b);
 const quantile=p=>intervals[Math.min(intervals.length-1,Math.floor(intervals.length*p))];
 const report={kind,viewport:{width,height},deviceScaleFactor,host:cpus()[0].model,medianFrameMs:quantile(.5),p95FrameMs:quantile(.95),medianFPS:1000/quantile(.5),samples:intervals.length,framesOver50ms:intervals.filter(t=>t>50).length,liveAfterPause:trace.live,errors,longTasks:trace.longTasks,limitation:'Chrome headless en host local y viewport emulado. No demuestra FPS en el dispositivo físico de Andre.',trace};
 reports.push(report);console.log({kind,medianFrameMs:report.medianFrameMs,p95FrameMs:report.p95FrameMs,samples:report.samples,framesOver50ms:report.framesOver50ms,live:report.liveAfterPause,errors});
 await page.screenshot({path:out+kind+'-after-fix.png'});await page.close();
}
}finally{await writeFile(out+'render-profile.json',JSON.stringify(reports,null,2));await browser.close()}
