// Renders /tmp/kit/<size>/*.html (from gen.py) to PDFs in public/downloads/,
// fails if any page's content runs past its sheet, and writes site images.
// Run from a folder where puppeteer-core is installed (e.g. /tmp/pp):
//   node /home/claude/scam-proof-site/tools/kit/pdf.mjs
import puppeteer from 'puppeteer-core';
import fs from 'fs';
const OUT = '/home/claude/scam-proof-site/public/downloads';
const IMG = '/tmp/kit/img';
fs.mkdirSync(IMG, { recursive: true });
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage();
let bad = [];
for (const size of ['letter', 'a4', 'slides']) {
  for (const f of fs.readdirSync(`/tmp/kit/${size}`).filter((x) => x.endsWith('.html'))) {
    const n = f.replace('.html', '');
    await p.goto(`file:///tmp/kit/${size}/${f}`);
    await p.evaluate(() => document.fonts.ready);
    const over = await p.evaluate(() => [...document.querySelectorAll('.sheet')].map((s, i) => {
      const r = s.getBoundingClientRect(); const foot = s.querySelector('.foot');
      const limit = foot ? foot.getBoundingClientRect().top : r.bottom;
      let max = 0; s.querySelectorAll(':scope > *:not(.foot):not(.run):not(.frame):not(.glow):not(.chars):not(.bot)').forEach((c) => { max = Math.max(max, c.getBoundingClientRect().bottom); });
      return max > limit - 2 ? i + 1 : 0;
    }).filter(Boolean));
    if (over.length) bad.push(`${size}/${n}: page ${over.join(',')}`);
    if (n.startsWith('_')) continue;
    await p.pdf({ path: size === 'slides' ? `${OUT}/${n}.pdf` : `${OUT}/${n}-${size}.pdf`, preferCSSPageSize: true, printBackground: true });
    if (size === 'slides') {
      await p.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });
      const els = await p.$$('.sheet');
      for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: `${IMG}/${n}-${i + 1}.png` });
    }
    if (size === 'letter') {
      // one PNG per page for the site (816 x 1056 CSS px per Letter page)
      await p.setViewport({ width: 816, height: 1056, deviceScaleFactor: 1 });
      const count = await p.evaluate(() => document.querySelectorAll('.sheet').length);
      for (let i = 0; i < count; i++) {
        const el = (await p.$$('.sheet'))[i];
        await el.screenshot({ path: `${IMG}/${n}${count > 1 ? '-' + (i + 1) : ''}.png` });
      }
    }
  }
}
await b.close();
if (bad.length) { console.log('OVERFLOW:\n' + bad.join('\n')); process.exit(1); }
console.log('ok');
