async (page) => {
const W='/usr/local/bin/hooks/agent-output/verification/020/uat/fix-round/walk/e/';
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
await page.keyboard.press('Escape');
const later=page.getByRole('button',{name:"I'll do it later"}); if(await later.count()) await later.click();
const caretInfo=()=>page.evaluate(()=>{const s=getSelection();return {coll:s.isCollapsed,anchorText:s.anchorNode&&s.anchorNode.textContent.replace(/﻿/g,''),off:s.anchorOffset,before:s.anchorNode&&s.anchorNode.textContent.slice(0,s.anchorOffset),after:s.anchorNode&&s.anchorNode.textContent.slice(s.anchorOffset)}});
const pick=async(o,tag)=>{
  await page.locator('button.font-twemoji').first().click(); await sleep(1000);
  o.pickerSection=await page.evaluate(()=>{const b=document.querySelector('button[aria-label="slate_oracle emoji"]'); if(!b) return null; let e=b; for(let i=0;i<6&&e;i++){const prev=e.previousElementSibling; if(prev&&/\S/.test(prev.innerText||'')&&prev.querySelector&&!prev.querySelector('img')) return (prev.innerText||'').slice(0,60); e=e.parentElement;} return '(heading not found)';});
  o.pickerHasSlateOracle=await page.locator('button[aria-label="slate_oracle emoji"]').count();
  await page.screenshot({path:W+'C2-'+tag+'-picker.png'});
  await page.locator('button[aria-label="slate_oracle emoji"]').first().click(); await sleep(900);
  o.pickerOpenAfterPick=await page.locator('button[aria-label="slate_oracle emoji"]').count();
  await page.screenshot({path:W+'C2-'+tag+'-after.png'});
  const j=await readJson(); o.saved=(j&&'content' in j)?j.content:j; o.errs=errsNow(); };
const E='<:slate_oracle:1574460051593240606>';
out.b={expected:'```\nx'+E+'y\n```',attempts:[]}; await reset(); await paste('```\nxy\n```'); await sleep(500);
const r=await rectOf('xy'); out.b.rect=r;
await page.mouse.click(r.l+(r.r-r.l)/2, r.cy); await sleep(300);
out.b.attempts.push(['click-mid-xy',await caretInfo()]);
if(!(out.b.attempts[0][1].before==='x')){ await page.keyboard.press('Home'); await sleep(150); out.b.attempts.push(['home',await caretInfo()]); await page.keyboard.press('ArrowRight'); await sleep(250); out.b.attempts.push(['right',await caretInfo()]); }
out.b.caret=await caretInfo(); out.b.editorLines=await edText();
if(out.b.caret.before==='x' && out.b.caret.after==='y') await pick(out.b,'b'); else out.b.skipped='caret not between x and y';
out.errsEnd=errsNow();
return out;
}
