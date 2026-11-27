async (page) => {
const W='/usr/local/bin/hooks/agent-output/verification/020/uat/walk/a/';
const pe=[],ce=[]; page.on('pageerror',e=>pe.push(String(e.message).slice(0,300))); page.on('console',m=>{if(m.type()==='error')ce.push(m.text().slice(0,300))});
const ED='[data-slate-editor="true"][aria-label="message content"]';
const sleep=(n)=>page.waitForTimeout(n);
const ed=()=>page.locator(ED).first();
const readJson=async()=>{
  await page.getByRole('button',{name:'Edit',exact:true}).click(); await page.getByRole('button',{name:'JSON',exact:true}).click(); await sleep(500);
  const t=await page.evaluate(()=>[...document.querySelectorAll('.cm-content .cm-line')].map(l=>l.textContent).join('\n'));
  await page.getByRole('button',{name:'Cancel',exact:true}).last().click(); await sleep(400);
  let o; try{o=JSON.parse(t);}catch(e){return {raw:t,err:String(e)};} return o; };
const openEd=async()=>{ if(await page.locator(ED).count()) return;
  await page.evaluate(()=>document.querySelector('.discord-visualizer__message-content button').focus()); await page.keyboard.press('Enter'); await sleep(800); await page.locator(ED).first().waitFor({timeout:8000}); };
const loadSeed=async()=>{
  await page.getByRole('button',{name:'Edit',exact:true}).click(); await page.getByRole('button',{name:'JSON',exact:true}).click(); await sleep(500);
  await page.locator('.cm-content').click(); await page.keyboard.press('Control+a'); await page.keyboard.insertText('{"content":"seed","components":[],"flags":0,"embeds":[]}');
  await page.getByRole('button',{name:'Load',exact:true}).first().click(); await sleep(400);
  await page.locator('button.bg-red-500').first().click(); await sleep(800); };
const reset=async()=>{ await loadSeed(); await openEd(); await ed().click(); await page.keyboard.press('Control+a'); await page.keyboard.press('Delete'); await sleep(400); };
const paste=async(t)=>{ await page.evaluate(x=>navigator.clipboard.writeText(x),t); await page.keyboard.press('Control+v'); await sleep(700); };
const lines=()=>ed().evaluate(e=>[...e.children].map(c=>({cls:c.className.toString(),text:c.innerText,html:c.innerHTML.slice(0,200)})));
const esc=s=>JSON.stringify(s);
const saveStep=(name,obj)=>({name,...obj});
await page.context().grantPermissions(['clipboard-read','clipboard-write'],{origin:'http://127.0.0.1:3000'});
const out={};
const errsNow=()=>({pageerrors:pe.splice(0),consoleErrors:ce.splice(0)});
const std=async(name,act,opts={})=>{
  if(!opts.noReset) await reset();
  const o={name}; await act(o); await sleep(600);
  o.editorLines=await lines().catch(e=>String(e));
  o.editorImgs=await page.evaluate(sel=>document.querySelector(sel)?document.querySelector(sel).querySelectorAll('img').length:null,ED);
  o.sel=await page.evaluate(()=>{const s=getSelection();return {collapsed:s.isCollapsed,anchor:s.anchorNode&&(s.anchorNode.nodeName+':'+(s.anchorNode.textContent||'').slice(0,20)),off:s.anchorOffset}});
  await page.screenshot({path:W+name+'-editor.png'});
  const j=await readJson(); o.json=j; o.savedContentEscaped=(j&&'content' in j)?JSON.stringify(j.content):'(content key absent)';
  await sleep(500);
  o.preview=await page.evaluate(()=>{const c=document.querySelector('.discord-visualizer__message-content');return {html:c.innerHTML.replace(/class="[^"]*"/g,'').slice(0,700),bq:[...c.querySelectorAll('blockquote')].map(b=>b.innerText),imgs:c.querySelectorAll('img').length,code:[...c.querySelectorAll('code')].map(b=>b.innerText)}});
  await page.screenshot({path:W+name+'-preview.png'});
  o.errs=errsNow(); return o; };
const styleRead=()=>ed().evaluate(e=>{const f=['border-left','background-color','font-family','color','padding-left'];const g=(el)=>{const c=getComputedStyle(el);const o={tag:el.tagName,className:el.className.toString()};f.forEach(k=>o[k]=c.getPropertyValue(k));return o;};
 return [...e.children].map((l,i)=>({i,text:l.innerText,line:g(l),children:[...l.querySelectorAll('blockquote,code,pre,span[class]')].filter(x=>x.className&&!x.hasAttribute('data-slate-leaf')).map(g)}));});
const rectOf=(sub,nth=0)=>page.evaluate(({sel,sub,nth})=>{const e=document.querySelector(sel);const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n,c=0;while(n=w.nextNode()){const i=n.textContent.indexOf(sub);if(i>=0){if(c++<nth)continue;const r=document.createRange();r.setStart(n,i);r.setEnd(n,i+sub.length);const b=r.getBoundingClientRect();return {x:b.x,y:b.y,w:b.width,h:b.height,l:b.left,r:b.right,cy:b.y+b.height/2};}}return null;},{sel:ED,sub,nth});
const drag=async(from,to,o)=>{ await page.evaluate(()=>{window.__dd=[];for(const t of ['dragstart','dragover','drop','dragend']) document.addEventListener(t,e=>{window.__dd.push(t+':'+(e.dataTransfer?[...e.dataTransfer.types].join('|'):''));},true);});
 await page.mouse.move(from.x,from.y); await page.mouse.down(); await sleep(150);
 const N=12; for(let i=1;i<=N;i++){await page.mouse.move(from.x+(to.x-from.x)*i/N,from.y+(to.y-from.y)*i/N); await sleep(40);} await sleep(200); await page.mouse.up(); await sleep(700);
 o.dragEvents=[...new Set(await page.evaluate(()=>window.__dd))]; };
const edText=()=>ed().evaluate(e=>[...e.children].map(c=>c.innerText.replace(/﻿/g,'')));
await reset();
const o={};
await page.keyboard.type('xy'); await sleep(600);
o.edBeforeSel=await page.locator(ED).count();
const src=await page.evaluate((sel)=>{const ed=document.querySelector(sel);const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(ed.contains(n))continue;const i=n.textContent.indexOf('access more');if(i>=0){const r=document.createRange();r.setStart(n,i);r.setEnd(n,i+'access more'.length);const s=getSelection();s.removeAllRanges();s.addRange(r);const b=r.getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2,txt:s.toString()};}}return null;},ED);
o.src=src; o.edAfterSel=await page.locator(ED).count();
if(src){
 const x=await rectOf('x'); o.xrect=x;
 await page.evaluate(()=>{window.__dd=[];for(const t of ['dragstart','dragover','drop','dragend']) document.addEventListener(t,e=>{window.__dd.push(t);},true);});
 await page.mouse.move(src.x,src.y); o.hoverSel=await page.evaluate(()=>getSelection().toString()); await page.mouse.down(); await sleep(200);
 o.edAfterDown=await page.locator(ED).count(); o.selAfterDown=await page.evaluate(()=>getSelection().toString());
 for(let i=1;i<=12;i++){await page.mouse.move(src.x+((x?x.r:0)-src.x)*i/12,src.y+((x?x.cy:0)-src.y)*i/12);await sleep(40);}
 o.edAfterMove=await page.locator(ED).count(); await page.mouse.up(); await sleep(700);
 o.edAfterUp=await page.locator(ED).count(); o.dd=await page.evaluate(()=>window.__dd);
}
await page.screenshot({path:W+'A7iii-probe.png'});
o.errs=errsNow();
return o;
}
