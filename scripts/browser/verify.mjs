import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir, readFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';

const host = 'http://127.0.0.1:4173';
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '4173', '--strictPort'], { stdio: 'pipe' });
let serverLogs = '';
server.stderr.on('data', (data) => { serverLogs += data; });
server.stdout.on('data', (data) => { serverLogs += data; });
const executablePath = process.env.PORTFOLIO_CHROME_PATH;
const launchOptions = { ...(executablePath ? { executablePath } : {}), args: ['--no-sandbox', '--disable-dev-shm-usage'] };
const axe = await readFile(new URL('../../node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
const sections = ['overview', 'projects', 'experience', 'certifications', 'personal-builds', 'contact'];
let assertions = 0, scans = 0;
const results = [];
function check(value, label) { assert.ok(value, label); assertions++; }
function attachErrors(page) {
  const errors = [];
  page.setDefaultTimeout(10000);
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  return errors;
}
async function load(page) {
  await page.goto(host, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.locator('h1').waitFor();
}
async function pointerClick(page, locator) {
  // Locator.click may auto-scroll a sticky header to its original layout
  // position. Click its real viewport coordinates, as a visitor would.
  const rect = await locator.boundingBox();
  assert.ok(rect && rect.width && rect.height, 'Visible navigation control');
  await page.mouse.click(rect.x + rect.width / 2, rect.y + rect.height / 2);
}
async function activeSection(page, id, label) {
  // Check the settled scroll-spy state, not the immediate onClick state.
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const current = await page.locator('header nav:visible a[aria-current="location"]').evaluateAll(links => links.map(link=>link.getAttribute('href')));
  check(current.length === 1 && current[0] === `#${id}`, `${label}: active ${id}, found ${current}` + (current[0] !== `#${id}` ? JSON.stringify(await page.evaluate(id=>({y:scrollY,hash:location.hash,top:document.getElementById(id)?.getBoundingClientRect().top,pad:getComputedStyle(document.documentElement).scrollPaddingTop}),id)) : ''));
}
async function geometry(page, label) {
  const result = await page.evaluate(() => {
    const visible = (el) => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden';
    const controls = Array.from(document.querySelectorAll('header a, header button, .text-link')).filter(visible);
    return {
      overflow: document.documentElement.scrollWidth > innerWidth + 1,
      tooSmall: controls.filter((el) => el.getBoundingClientRect().height < 43.5).map((el) => el.textContent || el.getAttribute('aria-label')),
      clipped: Array.from(document.querySelectorAll('h1,h2,h3,dd,.entry-meta,.technology-list li')).filter(visible).filter((el) => { const r=el.getBoundingClientRect(); return r.left < -1 || r.right > innerWidth+1; }).map((el) => el.textContent),
    };
  });
  check(!result.overflow, `${label}: no horizontal overflow`);
  check(result.tooSmall.length === 0, `${label}: 44px controls ${result.tooSmall}`);
  check(result.clipped.length === 0, `${label}: content fits ${result.clipped}`);
}
async function accessibility(page, label) {
  await page.addScriptTag({ content: axe });
  const result = await page.evaluate(async () => window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'] } }));
  check(result.violations.length === 0, `${label}: axe violations ${JSON.stringify(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})))}`);
  scans++;
  return result.incomplete.map(({ id }) => id);
}
let browser;
try {
  for (let attempt=0; attempt<100; attempt++) {
    if (server.exitCode !== null) throw new Error(`Preview failed: ${serverLogs}`);
    try { if ((await fetch(host)).ok) break; } catch { /* Wait for preview startup. */ }
    if (attempt===99) throw new Error('Preview did not start');
    await new Promise(resolve => setTimeout(resolve,100));
  }
  browser = await chromium.launch(launchOptions);
  for (const width of [320,390,768,1024,1440]) {
    for (const theme of ['light','dark']) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      await context.addInitScript((value) => localStorage.setItem('theme', value),theme);
      const page=await context.newPage(); const errors=attachErrors(page);
      await load(page);
      const label=`${width}px ${theme}`;
      await geometry(page,label);
      check(await page.locator('h1').count()===1,`${label}: single H1`);
      check(await page.locator('h2').allTextContents().then(h=>h.map(t=>t.replace(/^\d+\s*/,''))).then(h=>JSON.stringify(h)===JSON.stringify(['Projects','Experience','Certifications','Personal Builds','Contact'])),`${label}: H2 section hierarchy`);
      check(await page.locator('#projects article').count()===3,`${label}: three approved projects`);
      check(await page.locator('#projects dt').count()===9,`${label}: challenge/contribution/outcome present`);
      check(await page.locator('a[aria-label*="Verify"]').count()===4,`${label}: four named verification links`);
      check(await page.locator('a[aria-label*="Live "]').count()===3,`${label}: named app links`);
      check(await page.locator('a[href="mailto:ferianbagaskara@gmail.com"]').count()===2,`${label}: unchanged email near top and contact`);
      const isMobile = await page.getByRole('button',{name:'Sections',exact:true}).isVisible();
      if (!isMobile) await activeSection(page,'overview',`${label} fresh load`);
      for (const id of sections.slice(1)) {
        if (isMobile) await pointerClick(page,page.getByRole('button',{name:'Sections',exact:true}));
        const nav=page.getByRole('navigation',{name:isMobile?'Section navigation':'Primary',exact:true});
        await pointerClick(page,nav.locator(`a[href="#${id}"]`));
        check(await page.evaluate(id=>document.activeElement?.id===id,id),`${label}: ${id} gets focus`);
        check(await page.locator(`#${id}`).evaluate(el=>el.getBoundingClientRect().top >= document.querySelector('header').getBoundingClientRect().bottom-1),`${label}: ${id} not hidden by header`);
        if (isMobile) {
          check(await page.getByRole('button',{name:'Sections',exact:true}).getAttribute('aria-expanded')==='false',`${label}: disclosure closes on navigation`);
          await pointerClick(page,page.getByRole('button',{name:'Sections',exact:true}));
          await activeSection(page,id,label);
          await pointerClick(page,page.getByRole('button',{name:'Sections',exact:true}));
        } else await activeSection(page,id,label);
      }
      const incomplete=await accessibility(page,label);
      check(errors.length===0,`${label}: no browser errors ${errors}`);
      results.push({ label, incomplete });
      console.log(`PASS ${label}`);
      if (process.env.PORTFOLIO_CAPTURE && [390,1440].includes(width)) {
        await mkdir('test-results', { recursive: true });
        const preview = await context.newPage();
        await load(preview);
        check(await preview.evaluate(()=>scrollY===0 && document.fonts.status==='loaded'),`${label} screenshot fresh page at top`);
        check(await preview.locator('header nav a[href="#overview"][aria-current="location"]').count()===2,`${label} screenshot Overview active`);
        await preview.screenshot({ path: `test-results/${width}-${theme}.png`, fullPage: true });
        await preview.screenshot({ path: `test-results/${width}-${theme}-viewport.png` });
        await preview.close();
      }
      await context.close();
    }
  }
  // Both final anchors can clamp to the same bottom scroll position on desktop.
  // Explicit fragment navigation must not be overridden by natural scroll state.
  for (const viewport of [{width:1440,height:900},{width:1024,height:768}]) {
    const context = await browser.newContext({viewport,reducedMotion:'reduce'});
    const page=await context.newPage(); await load(page);
    const primary=page.getByRole('navigation',{name:'Primary'});
    const label=`${viewport.width}×${viewport.height}`;
    await pointerClick(page,primary.locator('a[href="#personal-builds"]'));
    await activeSection(page,'personal-builds',`${label} click Personal Builds`);
    await pointerClick(page,primary.locator('a[href="#contact"]'));
    await activeSection(page,'contact',`${label} click Contact`);
    await page.goBack(); await activeSection(page,'personal-builds',`${label} Back`);
    await page.goForward(); await activeSection(page,'contact',`${label} Forward`);
    await pointerClick(page,primary.locator('a[href="#personal-builds"]'));
    await page.keyboard.press('Home'); await page.waitForFunction(()=>scrollY<=2); await activeSection(page,'overview',`${label} Home from anchored section`);
    await page.keyboard.press('End'); await page.waitForFunction(()=>scrollY+innerHeight>=document.documentElement.scrollHeight-2); await activeSection(page,'contact',`${label} natural End`);
    await pointerClick(page,primary.locator('a[href="#personal-builds"]'));
    await page.evaluate(()=>scrollTo(0,0)); await activeSection(page,'overview',`${label} scroll-away`);
    await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight)); await activeSection(page,'contact',`${label} natural scroll back to bottom`);
    const deep=await context.newPage();
    await deep.goto(`${host}/#personal-builds`,{waitUntil:'networkidle'});
    await activeSection(deep,'personal-builds',`${label} fresh fragment`);
    await deep.reload({waitUntil:'networkidle'});
    await activeSection(deep,'personal-builds',`${label} reload fragment`);
    await context.close();
  }
  // Keyboard disclosure, native fragment history, resize focus, and theme persistence.
  console.log('PASS layout and automated accessibility matrix');
  const context=await browser.newContext({ viewport:{width:390,height:640}, reducedMotion:'reduce' });
  const page=await context.newPage(); const errors=attachErrors(page); await load(page);
  await page.goto(`${host}/#experience`,{waitUntil:'networkidle'});
  await page.evaluate(()=>document.fonts.ready);
  check(await page.locator('#experience').evaluate(el=>{const top=el.getBoundingClientRect().top;const bottom=document.querySelector('header').getBoundingClientRect().bottom;return top>=bottom-1 && top<=bottom+40;}),'Direct fragment opens the requested section below the header');
  await page.goto(host,{waitUntil:'networkidle'});

  await page.keyboard.press('Tab'); check(await page.getByText('Skip to content',{exact:true}).evaluate(el=>el===document.activeElement),'Skip link first');
  await page.keyboard.press('Enter'); check(await page.evaluate(()=>document.activeElement?.id==='main-content'),'Skip targets main');
  const toggle=page.getByRole('button',{name:'Sections',exact:true}); await toggle.focus(); await page.keyboard.press('Enter');
  await page.keyboard.press('Tab'); // Theme control precedes disclosed links in DOM.
  await page.keyboard.press('Tab');
  check(await page.evaluate(()=>document.activeElement?.getAttribute('href')==='#overview'),'Menu keyboard reaches links');
  await page.keyboard.press('Escape'); check(await toggle.evaluate(el=>el===document.activeElement),'Escape restores trigger');
  await toggle.click(); await page.getByRole('navigation',{name:'Section navigation'}).locator('a[href="#projects"]').click();
  check(new URL(page.url()).hash==='#projects','Native hash navigation');
  await toggle.click(); await page.getByRole('navigation',{name:'Section navigation'}).locator('a[href="#contact"]').click();
  await page.goBack(); check(new URL(page.url()).hash==='#projects','Native Back restores fragment');
  await toggle.click(); await page.getByRole('navigation',{name:'Section navigation'}).locator('a[href="#experience"]').focus();
  await page.setViewportSize({width:1440,height:900});
  await page.waitForFunction(()=>document.activeElement?.closest('.desktop-nav')!==null);
  check(await page.evaluate(()=>document.activeElement?.getAttribute('href')==='#experience'),'Resize preserves corresponding desktop link focus');
  await page.setViewportSize({width:390,height:640}); await page.waitForFunction(()=>document.activeElement?.classList.contains('sections-toggle'));
  check(await toggle.evaluate(el=>el===document.activeElement),'Resize restores mobile trigger');
  await page.getByRole('button',{name:'Switch to dark mode'}).click(); await page.reload();
  check(await page.locator('html').getAttribute('class')==='dark','Theme persists after reload');
  await page.getByRole('button',{name:'Switch to light mode'}).click();
  await page.setViewportSize({width:320,height:240}); await toggle.click();
  const menu=page.getByRole('navigation',{name:'Section navigation'});
  await menu.locator('a[href="#contact"]').scrollIntoViewIfNeeded();
  check(await menu.locator('a[href="#contact"]').evaluate(el=>el.getBoundingClientRect().bottom <= innerHeight+1),'Short viewport menu scrolls to Contact');
  await menu.locator('a[href="#contact"]').click();
  await page.setViewportSize({width:390,height:640}); await toggle.click();
  await page.locator('h1').click({force:true}); check(await toggle.getAttribute('aria-expanded')==='false','Outside pointer closes menu');
  await toggle.click(); await page.locator('#overview a').focus(); check(await toggle.getAttribute('aria-expanded')==='false','Focus leaving header closes menu');
  await page.emulateMedia({ forcedColors:'active' }); await toggle.focus();
  await page.keyboard.press('Tab'); await page.keyboard.press('Shift+Tab');
  check(await toggle.evaluate(el=>getComputedStyle(el).outlineStyle!=='none'),'Forced colors keyboard focus visible');
  check(errors.length===0,`Interaction errors: ${errors}`); await context.close();
  console.log('PASS keyboard, disclosure, theme, history and resize');
  // Real Chromium browser-default font size changes media-query rem breakpoints.
  for (const fontSize of [20,32]) {
    const largeBrowser=await chromium.launch({...launchOptions,args:[...launchOptions.args,`--blink-settings=defaultFontSize=${fontSize},defaultFixedFontSize=${fontSize}`]});
    const large=await largeBrowser.newContext({viewport:{width:1024,height:900},reducedMotion:'reduce'});
    try {
      const page=await large.newPage(); await load(page);
      check(await page.evaluate(()=>parseFloat(getComputedStyle(document.documentElement).fontSize))===fontSize,`Actual ${fontSize}px default applied`);
      for (const width of [320,390,768,1024,1440]) {
        await page.setViewportSize({width,height:900}); await geometry(page,`${fontSize}px font at ${width}px`);
      }
      await accessibility(page,`${fontSize}px default font`);
    } finally { await large.close(); await largeBrowser.close(); }
  }
  console.log('PASS genuine enlarged browser-default font matrix');
  // Font loading must not make navigation or text unusable before local fonts arrive.
  for (const width of [320,1024,1440]) {
    const pending=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
    let release;
    const gate=new Promise(resolve=>{release=resolve});
    await pending.route('**/*.woff2',async route=>{await gate; await route.continue();});
    const page=await pending.newPage();
    try {
      await page.goto(host,{waitUntil:'domcontentloaded'}); await page.locator('h1').waitFor();
      await geometry(page,`Pending font ${width}px`);
      release(); await page.evaluate(()=>document.fonts.ready);
      await geometry(page,`Settled font ${width}px`);
    } finally { release(); await pending.close(); }
  }
  // Privacy/restricted storage is not a reason for a blank portfolio.
  const blocked=await browser.newContext(); await blocked.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw new Error('Storage disabled')}})});
  const restricted=await blocked.newPage(); await load(restricted); await restricted.getByRole('button',{name:'Switch to dark mode'}).click();
  check(await restricted.locator('html').getAttribute('class')==='dark','Theme works with blocked storage'); await blocked.close();
  console.log(JSON.stringify({assertions,axeScans:scans,results,limitations:['Native screen reader, physical devices and external link destinations require separate manual review.']},null,2));
} finally { await browser?.close(); server.kill(); }
