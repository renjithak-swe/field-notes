const {chromium}=require(process.env.PLAYWRIGHT||'@playwright/test');
// Run: python3 -m http.server 8766 -d <folder holding bso/>, then PLAYWRIGHT=<path to @playwright/test> node docs/verify.js (from anywhere)
const P=require('path').resolve(__dirname,'..'),B='http://localhost:8766/bso/',pages=['index','explored','experiments','discussions','roadmap'];
(async()=>{const b=await chromium.launch();let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}};
const watch=p=>{p.on('console',m=>m.type()==='error'&&ok(false,'console '+m.text()+' '+p.url()));p.on('pageerror',e=>ok(false,'pageerror '+e.message));p.on('response',r=>r.status()>=400&&ok(false,r.status()+' '+r.url()));p.on('request',r=>{const u=r.url();ok(u.startsWith('http://localhost:8766/bso')||u.startsWith('data:'),'external '+u)})};
const text=p=>p.evaluate(()=>{const c=document.querySelector('body').cloneNode(true);c.querySelectorAll('script,style,noscript').forEach(n=>n.remove());return c.textContent.replace(/\s+/g,' ').trim()});
const hrefs=p=>p.$$eval('a[href]',a=>a.map(x=>x.getAttribute('href')));
// every original link survives
const q=await b.newPage({javaScriptEnabled:false});const n=await b.newPage({javaScriptEnabled:false});
for(const g of pages){await q.goto('file://'+P+'/'+g+'.html');await n.goto(B+g+'.html');
// wording was rewritten at the author's request (see docs/wording-before-rewrite); links must still all be there
const a=await hrefs(q),c=await hrefs(n);a.forEach(h=>ok(c.includes(h),'lost link '+g+' '+h));
ok(await n.$$eval('.m-item,.m-wait',e=>!e.length),'nojs state '+g)}
// pages: loads, reload, local links, overflow, reduced motion
for(const [name,w,h] of [['desktop',1440,900],['tablet',834,1112],['mobile',390,844]]){const p=await b.newPage({viewport:{width:w,height:h}});watch(p);
for(const g of pages){await p.goto(B+g+'.html');await p.reload();
for(let y=0;y<14000;y+=500){await p.mouse.wheel(0,500);await p.waitForTimeout(40)}await p.waitForTimeout(2600);
ok(await p.$$eval('.m-wait',e=>!e.length),'sequence stuck '+g+name);
ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+g+name);
await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(300);await p.screenshot({path:`${P}/docs/screenshots/after/${g}-${name}.png`,fullPage:true});
if(name=='desktop')for(const l of await hrefs(p))if(!/^(https?:|#)/.test(l)){const r=await p.request.get(new URL(l,p.url()).href);ok(r.ok(),'broken '+l)}}
await p.close()}
const r=await b.newPage({reducedMotion:'reduce'});watch(r);for(const g of pages){await r.goto(B+g+'.html');ok(await r.evaluate(()=>document.getAnimations().length===0&&!document.querySelector('.m-wait,.m-live,.motion-toggle')),'reduced '+g)}
const p=await b.newPage({viewport:{width:1440,height:900}});watch(p);
await p.goto('http://localhost:8766/bso');ok((await p.title()).includes('Blind Spot'),'no-slash');
// four cards + back/forward + keyboard
ok(await p.locator('.cards a').count()===4,'4 cards');
const seen=[];for(let i=0;i<14;i++){await p.keyboard.press('Tab');seen.push(await p.evaluate(()=>document.activeElement.getAttribute('href')))}
['explored.html','experiments.html','discussions.html','roadmap.html'].forEach(h=>ok(seen.includes(h),'tab '+h));
await p.locator('.cards a').first().focus();await p.waitForTimeout(900);ok(await p.evaluate(()=>document.getAnimations().length>0),'loops running');
await p.click('.cards a[href="explored.html"]');await p.click('text=Explore the prototype →');ok(p.url().endsWith('prototype/index.html'),'proto link '+p.url());
await p.goBack();ok(p.url().includes('explored'),'back');await p.goForward();ok(p.url().includes('prototype'),'fwd');
const opts=await p.$$eval('#jump option',o=>o.map(x=>x.value).filter(Boolean));for(const v of opts){await p.selectOption('#jump',v);ok((await p.locator('body').innerText()).length>200,'proto '+v)}
await p.reload();console.log('proto screens',opts.length,p.url());await p.click('text=Back to independent work');ok(p.url().includes('explored.html#prototype'),'proto back');
// experiments
await p.goto(B+'experiments.html');const s=p.locator('#bso-art-range');await s.focus();await p.keyboard.press('ArrowRight');ok(await p.locator('#bso-art-state').innerText()==='36% pixel representation','slider');
await p.click('#bso-art-reset');ok(await s.inputValue()==='35','reset');
const c1=await p.locator('#sample-caption').innerText();await p.selectOption('#scale','4');await p.check('#threshold');ok(c1!==await p.locator('#sample-caption').innerText(),'sampling');
await p.goto(B+'reference/architecture.html');console.log('arch links',(await hrefs(p)).filter(h=>/\.\.|index|explored|^http:/.test(h)).slice(0,4));
// motion previews + hero frames
const v=await b.newContext({viewport:{width:1280,height:800},recordVideo:{dir:P+'/docs/motion',size:{width:1280,height:800}}});const m=await v.newPage();
await m.goto(B+'index.html');await m.waitForTimeout(1900);await m.screenshot({path:require('os').tmpdir()+'/hero-mid.png'});await m.waitForTimeout(3200);for(const c of await m.$$('.cards a')){await c.hover();await m.waitForTimeout(1300)}await m.screenshot({path:require('os').tmpdir()+'/cards-hover.png'});
await m.goto(B+'experiments.html');for(let i=0;i<30;i++){await m.mouse.wheel(0,130);await m.waitForTimeout(220)}await v.close();
console.log('failures',fails);await b.close()})();
