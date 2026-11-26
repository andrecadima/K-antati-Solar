import {chromium} from '@playwright/test';
import sharp from 'sharp';
import {mkdir,writeFile} from 'node:fs/promises';
const origin=process.env.CINEMATIC_ORIGIN||'http://127.0.0.1:3001';
if(!origin.endsWith(':3001'))throw new Error('Usar solo el servidor experimental 3001');
await mkdir('public/cinematic',{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage();
const report=[];
async function render(name,query,width,height){
 await page.setViewportSize({width,height});
 await page.goto(origin+'/escena/poster?'+query);
 await page.waitForSelector('html[data-ready=true]',{timeout:45000});
 await page.waitForTimeout(2000);
 const bytes=await page.locator('canvas').screenshot();
 await sharp(bytes).webp({quality:80}).toFile('public/cinematic/'+name+'.webp');
 if(name==='hero-maqueta')await sharp(bytes).avif({quality:48,effort:5}).toFile('public/cinematic/'+name+'.avif');
 report.push({name,...await page.evaluate(()=>window.kantatiRender)});
 console.log(name);
 return bytes;
}
try{
 for(let i=1;i<=6;i++){
  await render('install-'+i,'stage='+i,1920,1080);
  const bytes=await render('install-'+i+'-mobile','stage='+i,900,1125);
  if(i===2)await sharp(bytes).resize(1200,1500).webp({quality:80}).toFile('public/cinematic/services-maqueta.webp');
 }
 for(const face of ['front','back']){
  const query='product=1'+(face==='back'?'&back=1':'');
  await render('module-'+face,query,1200,1500);
  await render('module-'+face+'-mobile',query,800,1000);
 }
 await render('hero-maqueta','stage=1&hero=1',2560,1440);
 await render('hero-maqueta-mobile','stage=1&hero=1',1080,1920);
 await mkdir('output/cinematic',{recursive:true});
 await writeFile('output/cinematic/render-metrics.json',JSON.stringify(report,null,2));
}finally{await browser.close()}
