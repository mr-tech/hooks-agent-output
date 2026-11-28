async (page) => {
const ORIGIN='https://hooks.gg', TAG='prod';
const W='/usr/local/bin/hooks/agent-output/verification/020/uat/fix-round/walk/e/';
const pe=[],ce=[]; page.on('pageerror',e=>pe.push(String(e.message).slice(0,300))); page.on('console',m=>{if(m.type()==='error')ce.push(m.text().slice(0,300))});
page.on('dialog',d=>{try{d.accept().catch(()=>{})}catch(e){}});
const sleep=n=>page.waitForTimeout(n);
const out={tag:TAG,origin:ORIGIN};
await page.goto(ORIGIN+'/message/m/new'); await sleep(3000);
const later=page.getByRole('button',{name:"I'll do it later"}); if(await later.count()) await later.click();
const seed=JSON.stringify({content:'seed',components:[],flags:0,embeds:[{description:Array(2000).fill('a').join('\n')}]});
await page.getByRole('button',{name:'Edit',exact:true}).click(); await page.getByRole('button',{name:'JSON',exact:true}).click(); await sleep(500);
await page.locator('.cm-content').click(); await page.keyboard.press('Control+a'); await page.keyboard.insertText(seed);
await page.getByRole('button',{name:'Load',exact:true}).first().click(); await sleep(500);
const red=page.locator('button.bg-red-500'); if(await red.count()) await red.first().click(); await sleep(1500);
const ED='[data-slate-editor="true"]';
if(!(await page.locator(ED).count())){
  const art=page.locator('article.discord-visualizer__embed-wrapper').first();
  const t=await art.locator('button').evaluateAll(bs=>bs.map(b=>b.innerText.length));
  await art.locator('button').nth(t.indexOf(Math.max(...t))).click(); await sleep(1500); }
const ed=page.locator(ED).first();
out.lineCount=await ed.evaluate(e=>e.children.length);
const line=ed.locator(':scope > *').nth(998); await line.scrollIntoViewIfNeeded(); await sleep(500);
const bb=await line.boundingBox();
await page.mouse.click(bb.x+bb.width-3,bb.y+bb.height/2); await sleep(800);
out.caret=await page.evaluate(()=>{const s=getSelection();const e=document.querySelector('[data-slate-editor="true"]');let n=s.anchorNode;while(n&&n.parentElement!==e)n=n.parentElement;return {line:[...e.children].indexOf(n),off:s.anchorOffset}});
await page.evaluate(()=>{window.__k=[];window.__ev=[];window.__loaf=[];
 document.addEventListener('keydown',e=>{const r={key:e.key,t0:performance.now()};window.__k.push(r);requestAnimationFrame(()=>requestAnimationFrame(()=>{r.paintMs=performance.now()-r.t0;}));},true);
 new PerformanceObserver(l=>{for(const x of l.getEntries())window.__ev.push({name:x.name,start:x.startTime,duration:x.duration,processingStart:x.processingStart,processingEnd:x.processingEnd});}).observe({type:'event',durationThreshold:16,buffered:false});
 try{new PerformanceObserver(l=>{for(const x of l.getEntries())window.__loaf.push({start:x.startTime,duration:x.duration,blocking:x.blockingDuration});}).observe({type:'long-animation-frame',buffered:false});}catch(e){window.__loaf='unsupported'}});
for(const k of '0123456789'){ await page.keyboard.press(k); await sleep(1200); }
await sleep(1000);
const r=await page.evaluate(()=>({keys:window.__k,events:window.__ev,loaf:window.__loaf}));
out.perKey=r.keys.map(k=>({key:k.key,keydownToPaintMs:+k.paintMs?.toFixed(1)}));
out.eventEntries=r.events.map(x=>x.name+":"+x.duration+"@"+x.start.toFixed(0)); out.loaf=Array.isArray(r.loaf)?r.loaf.map(x=>[+x.start.toFixed(0),+x.duration.toFixed(1),+x.blocking.toFixed(1)]):r.loaf;
out.line999=await ed.evaluate(e=>e.children[998].innerText.replace(/[﻿​]/g,''));
out.errors={pageerrors:pe,consoleErrors:ce};
await page.screenshot({path:W+'B1-'+TAG+'.png'});
return out;
}
