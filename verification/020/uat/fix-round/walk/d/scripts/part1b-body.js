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

await step('iv',async()=>{ await fresh(); await ed().click(); await sleep(200); await K('End'); await K('ArrowLeft'); await K('ArrowLeft'); await page.keyboard.type('y'); await sleep(600);
  const o={editorLines:await edLines()}; const j=await readJson(); o.saved=j&&j.content; o.expected='ay\u{1F642}b'; return o; });
await step('v',async()=>{ await fresh(); await ed().click(); await sleep(200); await K('Home'); await K('ArrowRight'); await K('ArrowRight'); await page.keyboard.type('w'); await sleep(600);
  const o={editorLines:await edLines()}; const j=await readJson(); o.saved=j&&j.content; o.expected='a\u{1F642}wb'; return o; });
for(const [nm,key,exp] of [['i-inlineZ','v','avzb'],['ii-inlineZ','Backspace','azb'],['iii-inlineZ','Delete','azb']]){
 await step(nm,async()=>{ await fresh(); const b=await imgBox(); await page.mouse.click(b.x+b.width/2,b.y+b.height/2); await sleep(400);
  if(key==='v') await page.keyboard.type('v'); else await K(key); await sleep(500); await page.keyboard.type('z'); await sleep(600);
  const o={editorLines:await edLines()}; const j=await readJson(); o.saved=j&&j.content; o.expected=exp; return o; }); }
return R;
}
