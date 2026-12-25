// node tools/webstills.mjs <outdir> <scale> [names...]
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import {bundle} from '@remotion/bundler';
import {guides,topics,extra,cuts} from '../src/web/specs.mjs';
import fs from 'fs';
const [,,out,scale,...names]=process.argv; fs.mkdirSync(out,{recursive:true});
const serveUrl=await bundle({entryPoint:'src/web/index.tsx',outDir:'/tmp/webbuild',publicDir:'public'});
const browser=await openBrowser('chrome',{browserExecutable:'/usr/bin/google-chrome',chromiumOptions:{gl:'swangle'}});
const jobs=[...Object.entries(guides).map(([k,v])=>[k,v,'scene']),...Object.entries(topics).map(([k,v])=>['topic-'+k,v,'scene']),...Object.entries(extra).map(([k,v])=>[k,v,k==='cast'?'scene':'square']),...Object.entries(cuts).map(([k,v])=>[k,v,'cut'])].filter(([k])=>!names.length||names.includes(k));
for(const [k,inputProps,id] of jobs){ const t=Date.now(); try{
 const composition=await selectComposition({serveUrl,id,inputProps,puppeteerInstance:browser});
 await renderStill({composition,serveUrl,inputProps,frame:0,output:`${out}/${k}.png`,imageFormat:'png',puppeteerInstance:browser,scale:+scale,chromiumOptions:{gl:'swangle'}});
 console.log('OK',k,((Date.now()-t)/1000).toFixed(1)); }catch(e){console.log('ERR',k,String(e.message).slice(0,300));}}
await browser.close({silent:true});
