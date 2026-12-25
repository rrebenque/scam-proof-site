import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import {bundle} from '@remotion/bundler';
import fs from 'fs';
const serveUrl = await bundle({entryPoint: 'src/web/index.tsx', outDir: '/tmp/webbuild', publicDir: 'public'});
const browser = await openBrowser('chrome', {browserExecutable: '/usr/bin/google-chrome', chromiumOptions: {gl: 'swangle'}});
fs.mkdirSync('/tmp/rec',{recursive:true}); const all={};
for (const slug of fs.readFileSync('/tmp/slugs.txt','utf8').trim().split('\n')) {
  try { const inputProps={slug}; const rows=[];
  const composition = await selectComposition({serveUrl, id:'rec', inputProps, puppeteerInstance:browser});
  await renderStill({composition, serveUrl, inputProps, frame:0, output:`/tmp/rec/${slug}.jpeg`, imageFormat:'jpeg', puppeteerInstance:browser, scale:0.6, onBrowserLog:l=>{ if(l.text.startsWith('REC ')) rows.push(l.text.slice(4)); }});
  all[slug]={}; rows.map(x=>JSON.parse(x)).forEach(r=>{all[slug][r.n]=[r.screen,r.params]}); } catch(e){ console.log('ERR',slug,String(e.message).slice(0,200)); }
}
fs.writeFileSync('/tmp/rec/all.json',JSON.stringify(all)); await browser.close({silent:true});
