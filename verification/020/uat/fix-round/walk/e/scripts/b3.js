async (page) => {
const pe=[],ce=[]; page.on('pageerror',e=>pe.push(String(e.message).slice(0,300))); page.on('console',m=>{if(m.type()==='error')ce.push(m.text().slice(0,300))});
page.on('dialog',d=>{try{d.accept().catch(()=>{})}catch(e){}});
const W='/usr/local/bin/hooks/agent-output/verification/020/uat/fix-round/walk/e/';
const sleep=n=>page.waitForTimeout(n);
const ED='[data-slate-editor="true"]';
const out={steps:[]}; const trace=async(l)=>{out.trace=(out.trace||[]);out.trace.push([l,await page.locator(ED).count()]);};
const later=page.getByRole('button',{name:"I'll do it later"}); if(await later.count()) await later.click();
const seed=JSON.stringify({content:'seed',components:[],flags:0,embeds:[{description:Array(1000).fill('a🙂').join('\n')}]});
await page.getByRole('button',{name:'Edit',exact:true}).click(); await page.getByRole('button',{name:'JSON',exact:true}).click(); await sleep(500);
await page.locator('.cm-content').click(); await page.keyboard.press('Control+a'); await page.keyboard.insertText(seed);
await page.getByRole('button',{name:'Load',exact:true}).first().click(); await sleep(500);
const red=page.locator('button.bg-red-500'); if(await red.count()) await red.first().click(); await sleep(1500);
if(!(await page.locator(ED).count())){
  const art=page.locator('article.discord-visualizer__embed-wrapper').first();
  const t=await art.locator('button').evaluateAll(bs=>bs.map(b=>b.innerText.length));
  await art.locator('button').nth(t.indexOf(Math.max(...t))).click(); await sleep(1500); }
const ed=page.locator(ED).first();
await page.waitForFunction(s=>document.querySelector(s).querySelectorAll('img').length===1000,ED,{timeout:60000}).catch(()=>{});
out.imgs=await ed.evaluate(e=>e.querySelectorAll('img').length); out.lines0=await ed.evaluate(e=>e.children.length);
out.line1Html=await ed.evaluate(e=>e.children[1].innerHTML.slice(0,400));
await page.evaluate(()=>{
 window.__lt=()=>[...document.querySelector('[data-slate-editor="true"]').children].map(c=>{let s='';const w=(n)=>{if(n.nodeType===3)s+=n.textContent;else if(n.nodeName==='IMG')s+=(n.getAttribute('alt')||'?');else n.childNodes.forEach(w)};w(c);return s.replace(/[﻿​]/g,'');});
 window.__lastMut=0; new MutationObserver(()=>{window.__lastMut=performance.now()}).observe(document.querySelector('[data-slate-editor="true"]'),{subtree:true,childList:true,characterData:true,attributes:true});
 window.__t0=0; document.addEventListener('keydown',e=>{window.__t0=performance.now();window.__lastMut=0;window.__paint=0;requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__paint=performance.now()-window.__t0}))},true);
});
const digest=async()=>page.evaluate(async()=>{const L=window.__lt();const t=L.join('\n');const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
 return {lines:L.length,len:t.length,sha256:h,nonDefault:L.map((x,i)=>x==='a🙂'?null:[i,x]).filter(Boolean).slice(0,10),nonDefaultCount:L.filter(x=>x!=='a🙂').length,imgs:document.querySelector('[data-slate-editor="true"]').querySelectorAll('img').length,line1:L[1],line0:L[0],line2:L[2]};});
const press=async(key,label)=>{ await page.keyboard.press(key); await sleep(1500);
  const t=await page.evaluate(()=>({settleMs:window.__lastMut?+(window.__lastMut-window.__t0).toFixed(1):null,paintMs:+(window.__paint||0).toFixed(1)}));
  const d=await digest(); const s={label,key,...t,...d}; out.steps.push(s); return s; };
const line=ed.locator(':scope > *').nth(1); await line.scrollIntoViewIfNeeded(); const bb=await line.boundingBox();
await page.mouse.click(bb.x+bb.width-3,bb.y+bb.height/2); await sleep(500); await page.keyboard.press('Home'); await sleep(500);
out.caret=await page.evaluate(()=>{const s=getSelection();const e=document.querySelector('[data-slate-editor="true"]');let n=s.anchorNode;while(n&&n.parentElement!==e)n=n.parentElement;return {line:[...e.children].indexOf(n),off:s.anchorOffset}});
await trace('beforeDigest'); out.before=await digest();
try{
for(let i=0;i<3;i++) await press('`','type-backtick-'+(i+1));
// JSON read
const readDesc=async()=>{ await page.getByRole('button',{name:'Edit',exact:true}).click(); await sleep(500); await page.getByRole('button',{name:'JSON',exact:true}).click(); await sleep(1500);
  const t=await page.locator('.cm-content').first().evaluate(c=>c.cmView.view.state.doc.toString()); const c=page.locator('button[aria-label="close modal"]:visible'); if(await c.count()){await c.first().click(); await sleep(500);}
  const d=JSON.parse(t).embeds[0].description; const L=d.split('\n'); return {len:d.length,lines:L.length,line1:L[1],line0:L[0],othersAllDefault:L.every((x,i)=>i===1||x==='a🙂'),nonDefault:L.map((x,i)=>x==='a🙂'?null:[i,x]).filter(Boolean).slice(0,5)};};
let n=0,done=false;
for(;n<40&&!done;){ n++; const s=await press('Control+z','undo-'+n); if(s.lines===1000&&s.nonDefaultCount===0) done=true; }
out.undoPresses=n; out.undoDone=done;
let r=0,rdone=false,used='Control+Shift+z';
for(;r<40&&!rdone;){ r++; const s=await press(used,'redo-'+r); if(s.line1==='```a🙂'&&s.lines===1000&&s.nonDefaultCount===1) rdone=true;
  if(!rdone&&r===1&&s.nonDefaultCount===0&&s.lines===1000){ used='Control+y'; out.redoFallback='Ctrl+Shift+Z did nothing; switched to Ctrl+Y'; r=0; } }
out.redoPresses=r; out.redoDone=rdone; out.redoKey=used;
out.jsonAfterRedo=await readDesc();
}catch(e){out.exception=String(e).slice(0,300);await trace('exc');}
out.errors={pageerrors:pe,consoleErrors:ce};
await page.screenshot({path:W+'B3-final.png'});
return out;
}
