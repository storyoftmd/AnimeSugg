// Smoke test: loads the pages with the network blocked and checks for script errors and horizontal overflow.
// Run: NODE_PATH=$(npm root -g) node tests/smoke.js   (needs playwright + chromium)
const { chromium } = require('playwright');
const path = require('path');
const routes = ['#/', '#/play', '#/trivia', '#/mycard', '#/bingo', '#/watch', '#/powers', '#/watchlist', '#/season', '#/top', '#/secrets'];
(async () => {
  const b = await chromium.launch(); let fail = 0;
  for (const file of ['index.html', 'beta/index.html']) for (const w of [390, 1280]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } }); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); await p.route(/^https?:/, r => r.abort());
    for (const r of routes) {
      await p.goto('file://' + path.resolve(file) + r); await p.waitForTimeout(700);
      if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) { console.log('OVERFLOW', file, w, r); fail++; }
    }
    if (errs.length) { console.log('ERRORS', file, w, errs.slice(0, 3)); fail++; }
    await p.close();
  }
  await b.close(); console.log(fail ? 'FAIL' : 'PASS'); process.exit(fail ? 1 : 0);
})();
