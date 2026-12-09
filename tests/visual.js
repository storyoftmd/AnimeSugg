// Visual check: screenshots key routes (phone width, network blocked, frozen clock, no animation) and compares with tests/baseline.
// Update baselines: NODE_PATH=$(npm root -g) node tests/visual.js --update
// Compare:          NODE_PATH=$(npm root -g) node tests/visual.js   (needs: npm i -g pngjs)
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const routes = { home: '#/', play: '#/play', trivia: '#/trivia', bingo: '#/bingo', mycard: '#/mycard', powers: '#/powers' };
const update = process.argv.includes('--update'), THRESH = 0.02; // fail above 2% changed pixels
(async () => {
  const b = await chromium.launch(); let fail = 0;
  for (const [name, r] of Object.entries(routes)) {
    const p = await b.newPage({ viewport: { width: 390, height: 844 } });
    await p.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' }); await p.route(/^https?:/, x => x.abort());
    await p.addInitScript(() => { localStorage.setItem('animescout.welcome.v1', '1'); }); await p.clock.install({ time: new Date('2026-12-09T12:00:00') });
    await p.goto('file://' + path.resolve('index.html') + r); await p.clock.runFor(1500); await p.addStyleTag({ content: '*{animation:none!important;transition:none!important}' });
    const buf = await p.screenshot(); const f = path.join('tests/baseline', name + '.png'); await p.close();
    if (update || !fs.existsSync(f)) { fs.writeFileSync(f, buf); console.log('wrote', f); continue; }
    const { PNG } = require('pngjs'); const a = PNG.sync.read(fs.readFileSync(f)), c = PNG.sync.read(buf);
    if (a.width !== c.width || a.height !== c.height) { console.log('SIZE CHANGED', name); fail++; continue; }
    let n = 0; for (let i = 0; i < a.data.length; i += 4) if (Math.max(Math.abs(a.data[i] - c.data[i]), Math.abs(a.data[i + 1] - c.data[i + 1]), Math.abs(a.data[i + 2] - c.data[i + 2])) > 40) n++;
    const diff = n / (a.width * a.height);
    console.log(name, (diff * 100).toFixed(2) + '% changed'); if (diff > THRESH) fail++;
  }
  await b.close(); console.log(fail ? 'FAIL' : 'PASS'); process.exit(fail ? 1 : 0);
})();
