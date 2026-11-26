import {spawnSync} from 'node:child_process';
import {readFileSync,writeFileSync} from 'node:fs';
const summary=[];
for(const preset of ['mobile','desktop']){
 const output='output/cinematic/lighthouse-'+preset+'.json';
 const args=['node_modules/lighthouse/cli/index.js','http://127.0.0.1:3005','--chrome-path=/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','--chrome-flags=--headless --no-sandbox','--only-categories=performance,accessibility,best-practices','--output=json','--output-path='+output,'--quiet'];
 if(preset==='desktop')args.push('--preset=desktop');
 const run=spawnSync(process.execPath,args,{stdio:'inherit'});if(run.status)process.exit(run.status);
 const r=JSON.parse(readFileSync(output));
 const v={preset,scores:Object.fromEntries(Object.entries(r.categories).map(([k,v])=>[k,Math.round(v.score*100)])),lcpMs:r.audits['largest-contentful-paint'].numericValue,tbtMs:r.audits['total-blocking-time'].numericValue,cls:r.audits['cumulative-layout-shift'].numericValue};
 console.log(v);summary.push(v);
}
writeFileSync('output/cinematic/performance-summary.json',JSON.stringify({date:new Date().toISOString(),environment:'Producción local 3005, Chrome headless, throttling Lighthouse simulado; una corrida por perfil, no teléfono físico',results:summary},null,2));
