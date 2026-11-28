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
const T='a\u{1F642}b c';
await page.keyboard.press('Escape');
const later=page.getByRole('button',{name:"I'll do it later"}); if(await later.count()) await later.click();
const rr=(i0,i1)=>ed().evaluate((e,[a,b])=>{const line=e.children[0];const w=document.createTreeWalker(line,NodeFilter.SHOW_TEXT);let n,pos=0,res={};const parts=[];while(n=w.nextNode()){const t=n.textContent.replace(/[﻿]/g,'');if(t.length)parts.push([n,n.textContent]);}
 const find=(ch,nth)=>{let c=0;for(const [n,t] of parts){for(let k=0;k<t.length;k++){if(t[k]===ch){if(c++===nth){const r=document.createRange();r.setStart(n,k);r.setEnd(n,k+1);const q=r.getBoundingClientRect();return {l:q.left,r:q.right,t:q.top,b:q.bottom,cy:(q.top+q.bottom)/2};}}}}return null;};
 return {a:find('a',0),b:find('b',0),c:find('c',0),img:(()=>{const i=line.querySelector('img');if(!i)return null;const q=i.getBoundingClientRect();return {l:q.left,r:q.right,cy:(q.top+q.bottom)/2};})()};},[i0,i1]);
const prep=async()=>{
  await page.getByRole('button',{name:'Edit',exact:true}).click(); await page.getByRole('button',{name:'JSON',exact:true}).click(); await sleep(500);
  await page.locator('.cm-content').click(); await page.keyboard.press('Control+a'); await page.keyboard.insertText(JSON.stringify({content:T,components:[],flags:0,embeds:[]}));
  await page.getByRole('button',{name:'Load',exact:true}).first().click(); await sleep(400);
  await page.locator('button.bg-red-500').first().click(); await sleep(1500);
  await openEd(); await sleep(1200);
  await page.waitForFunction(s=>document.querySelector(s).querySelectorAll('img').length===1,ED,{timeout:20000}).catch(()=>{});
  await ed().evaluate(e=>e.blur&&0);
};
const run=async(withZ)=>{
  const o={withZ}; await prep();
  o.start={imgs:await ed().evaluate(e=>e.querySelectorAll('img').length),text:(await edText()).join('|')};
  const g=await rr(); o.geom=g;
  const sx=g.a.l+g.a.r>0?g.a.l+(g.a.r-g.a.l)*0.25:0, ex=g.b.l+(g.b.r-g.b.l)*0.75, y=g.a.cy;
  await page.mouse.move(sx,y); await page.mouse.down(); await sleep(150);
  for(let i=1;i<=10;i++){ await page.mouse.move(sx+(ex-sx)*i/10,y); await sleep(40); }
  await page.mouse.up(); await sleep(500);
  o.selection=await page.evaluate(()=>{const s=getSelection();const r=s.rangeCount?s.getRangeAt(0):null;return {text:String(s),collapsed:s.isCollapsed,imgsInRange:r?r.cloneContents().querySelectorAll('img').length:null,anchor:s.anchorNode&&(s.anchorNode.nodeName+':'+(s.anchorNode.textContent||'').slice(0,10)),aOff:s.anchorOffset,focus:s.focusNode&&(s.focusNode.nodeName+':'+(s.focusNode.textContent||'').slice(0,10)),fOff:s.focusOffset}});
  const g2=await rr(); const from={x:(g2.img.l+g2.img.r)/2,y:g2.img.cy}; const to={x:g2.c.l+(g2.c.r-g2.c.l)*0.75,y:g2.c.cy};
  o.from=from; o.to=to;
  await drag(from,to,o); await sleep(800);
  o.afterDrop={imgs:await ed().evaluate(e=>e.querySelectorAll('img').length),lines:await ed().evaluate(e=>e.children.length),text:(await edText()).join('|'),imgPosition:await ed().evaluate(e=>{const l=e.children[0];return [...l.childNodes].map(function f(n){return n.nodeType===3?n.textContent.replace(/﻿/g,''):(n.querySelector&&n.querySelector('img')?'[IMG]':n.textContent)}.bind(null)).join('')})};
  if(withZ){ await page.keyboard.type('z'); await sleep(800); o.afterZ={imgs:await ed().evaluate(e=>e.querySelectorAll('img').length),text:(await edText()).join('|')}; }
  await page.screenshot({path:W+'B8-'+(withZ?'z':'drop')+'-editor.png'});
  const j=await readJson(); o.saved=j.content; o.errs=errsNow(); return o; };
out.r1=await run(false); out.r2=await run(true);
return out;
}
