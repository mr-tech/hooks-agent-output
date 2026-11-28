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
