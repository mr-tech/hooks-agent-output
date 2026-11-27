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
