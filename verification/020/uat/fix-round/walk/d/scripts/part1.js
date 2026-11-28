async (page) => {
const W='/usr/local/bin/hooks/agent-output/verification/020/uat/fix-round/walk/d/';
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
const K=async(k,ms=150)=>{await page.keyboard.press(k);await sleep(ms);};
const alerts=()=>page.evaluate(()=>[...document.querySelectorAll('[role=alert]')].map(a=>a.innerText.slice(0,100)));
const fresh=async()=>{ await reset(); await page.keyboard.type('a\u{1F642}b'); await sleep(1500);
  const n=await ed().locator('img').count(); if(n!==1) throw new Error('img count '+n); };
const imgBox=async()=>{const b=await ed().locator('img').first().boundingBox();return b;};
const selNow=()=>page.evaluate(()=>{const s=getSelection();const a=s.anchorNode;return {collapsed:s.isCollapsed,str:s.toString(),anchor:a&&(a.nodeName+':'+JSON.stringify((a.textContent||'').slice(0,12))+' parent='+(a.parentElement&&a.parentElement.tagName)),off:s.anchorOffset,focus:s.focusNode&&(s.focusNode.nodeName+':'+JSON.stringify((s.focusNode.textContent||'').slice(0,12))),fOff:s.focusOffset}});
const imgStyle=()=>ed().evaluate(e=>{const i=e.querySelector('img');const c=getComputedStyle(i);const p=i.parentElement;const pc=getComputedStyle(p);return {imgClass:i.className.toString(),outline:c.outline,boxShadow:c.boxShadow,bg:c.backgroundColor,parentTag:p.tagName,parentClass:p.className.toString(),parentOutline:pc.outline,parentBoxShadow:pc.boxShadow,parentBg:pc.backgroundColor,gp:p.parentElement.className.toString()}});
const edLines=()=>ed().evaluate(e=>[...e.children].map(c=>c.innerText.replace(/﻿/g,'')));
const R={}; const step=async(k,f)=>{ try{ R[k]=await f(); }catch(e){ R[k]={failure:String(e).slice(0,300)}; } R[k+'_errs']=errsNow(); R[k+'_alerts']=await alerts().catch(()=>null); };
const click1=async(name,key,expected,thenZ)=>{ await fresh(); const b=await imgBox(); const cx=b.x+b.width/2, cy=b.y+b.height/2;
  await page.mouse.click(cx,cy); await sleep(400);
  const o={box:b,click:[cx,cy],sel:await selNow(),style:await imgStyle()};
  await page.screenshot({path:W+name+'-after-click.png'});
  if(key==='v') await page.keyboard.type('v'); else await K(key); await sleep(600);
  o.editorLines=await edLines(); o.imgsAfter=await ed().locator('img').count();
  const j=await readJson(); o.saved=j&&j.content; o.expected=expected;
  await openEd(); await sleep(500);
  o.selAfterReopen=await selNow();
  await page.keyboard.type('z'); await sleep(600);
  o.editorLinesZ=await edLines(); const j2=await readJson(); o.savedZ=j2&&j2.content; o.expectedZ=thenZ;
  await page.screenshot({path:W+name+'-final.png'});
  return o; };
await step('i',()=>click1('i-v','v','avb','avzb'));
await step('ii',()=>click1('ii-bs','Backspace','ab','azb'));
await step('iii',()=>click1('iii-del','Delete','ab','azb'));
await step('iv',async()=>{ await fresh(); await ed().click(); await sleep(200); await K('End'); await K('Left'); await K('Left'); await page.keyboard.type('y'); await sleep(600);
  const o={editorLines:await edLines()}; const j=await readJson(); o.saved=j&&j.content; o.expected='ay\u{1F642}b'; return o; });
await step('v',async()=>{ await fresh(); await ed().click(); await sleep(200); await K('Home'); await K('Right'); await K('Right'); await page.keyboard.type('w'); await sleep(600);
  const o={editorLines:await edLines()}; const j=await readJson(); o.saved=j&&j.content; o.expected='a\u{1F642}wb'; return o; });
await step('vi-down',async()=>{ await reset(); await page.keyboard.type('x'); await K('Enter'); await page.keyboard.type('a\u{1F642}b'); await sleep(1500);
  const o={imgs:await ed().locator('img').count()};
  const l0=ed().locator(':scope > *').nth(0); await l0.click(); await sleep(200); await K('End'); await sleep(250); o.caretBefore=await selNow();
  await K('ArrowDown',300); o.caretAfterDown=await selNow(); await page.keyboard.type('q'); await sleep(600);
  o.editorLines=await edLines(); const j=await readJson(); o.saved=j&&j.content; return o; });
await step('vi-up',async()=>{ await reset(); await page.keyboard.type('a\u{1F642}b'); await sleep(1500); await K('Enter'); await page.keyboard.type('x'); await sleep(400);
  const o={imgs:await ed().locator('img').count()};
  await K('End'); await sleep(250); o.caretBefore=await selNow();
  await K('ArrowUp',300); o.caretAfterUp=await selNow(); await page.keyboard.type('q'); await sleep(600);
  o.editorLines=await edLines(); const j=await readJson(); o.saved=j&&j.content; return o; });
for(const [nm,dx] of [['vii-right',1.5],['vii-left',-1.5]]){
 await step(nm,async()=>{ await fresh(); const b=await imgBox(); const x= dx>0? b.x+b.width+dx : b.x+dx; const y=b.y+b.height/2;
  await page.mouse.click(x,y); await sleep(400); const o={box:b,click:[x,y],sel:await selNow()};
  await page.screenshot({path:W+nm+'-after-click.png'});
  await page.keyboard.type('k'); await sleep(600); o.editorLines=await edLines(); o.imgsAfter=await ed().locator('img').count();
  const j=await readJson(); o.saved=j&&j.content; return o; }); }
for(const [nm,fr] of [['viii-centre',0.5],['viii-leftthird',0.2],['viii-rightthird',0.8]]){
 await step(nm,async()=>{ await reset(); await page.keyboard.type('a\u{1F642}b\u{1F642}c'); await sleep(1800);
  const o={imgs:await ed().locator('img').count()}; const r=await rectOf('b'); const x=r.l+r.w*fr; o.bBox=r; o.clickX=x; o.clickY=r.cy; o.fractionOfB=fr;
  await page.mouse.click(x,r.cy); await sleep(400); o.sel=await selNow(); await page.keyboard.type('n'); await sleep(600);
  o.editorLines=await edLines(); const j=await readJson(); o.saved=j&&j.content; return o; }); }
return R;
}
