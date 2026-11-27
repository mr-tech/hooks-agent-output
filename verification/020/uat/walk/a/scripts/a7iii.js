const KS=['iii'];
const R=[];
const cases={
 ii:async(o,withZ)=>{await page.keyboard.type('a\u{1F642}b c');await sleep(1200);
   const img=await ed().locator('img').first().boundingBox(); const cx=img.x+img.width/2, cy=img.y+img.height/2;
   await page.mouse.click(cx,cy); await sleep(300);
   o.afterClick=await page.evaluate(()=>{const s=getSelection();return {collapsed:s.isCollapsed,anchor:s.anchorNode&&(s.anchorNode.nodeName+':'+JSON.stringify((s.anchorNode.textContent||'').slice(0,12))+' parent='+s.anchorNode.parentElement.tagName),off:s.anchorOffset}});
   const c=await rectOf('c');
   await drag({x:cx,y:cy},{x:c.r+1,y:c.cy},o);
   o.edAfter=await edText(); o.imgsAfter=await ed().locator('img').count();
   if(withZ){await page.keyboard.type('z');await sleep(500);o.edAfterZ=await edText();}},
 iii:async(o,withZ)=>{await page.keyboard.type('xy');await sleep(600);
   const src=await page.evaluate((sel)=>{const ed=document.querySelector(sel);const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(ed.contains(n))continue;const i=n.textContent.indexOf('access more');if(i>=0){const r=document.createRange();r.setStart(n,i);r.setEnd(n,i+'access more'.length);const s=getSelection();s.removeAllRanges();s.addRange(r);const b=r.getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2,txt:s.toString(),parent:n.parentElement.tagName+'.'+n.parentElement.className.toString().slice(0,40)};}}return null;},ED);
   o.source=src;
   if(!src) return;
   const x=await rectOf('x');
   await drag({x:src.x,y:src.y},{x:x.r+0.5,y:x.cy},o);
   o.edAfter=await edText();
   if(withZ){await page.keyboard.type('z');await sleep(500);o.edAfterZ=await edText();}},
 iv:async(o,withZ)=>{await paste('x\n> q\ny');await sleep(500);
   const q=await rectOf('q'); const y=await rectOf('y');
   await page.mouse.move(q.l+0.5,q.cy); await page.mouse.down(); for(let i=1;i<=8;i++){await page.mouse.move(q.l+(y.r-q.l)*i/8,q.cy+(y.cy-q.cy)*i/8);await sleep(30);} await page.mouse.up(); await sleep(400);
   o.selected=await page.evaluate(()=>getSelection().toString());
   const x=await rectOf('x'); const q2=await rectOf('q');
   await drag({x:q2.l+q2.w/2,y:q2.cy},{x:x.r+1,y:x.cy},o);
   o.edAfter=await edText(); o.edCls=await ed().evaluate(e=>[...e.children].map(c=>c.className.toString()));
   if(withZ){await page.keyboard.type('z');await sleep(500);o.edAfterZ=await edText();}}
};
for(const k of KS){ for(const z of [false,true]){ try{R.push(await std('A7'+k+(z?'-z':'-drop'),async(o)=>{await cases[k](o,z);}));}catch(e){R.push({name:'A7'+k+(z?'-z':'-drop'),failure:String(e).slice(0,200),errs:errsNow()});} } }
return R.map(o=>({failure:o.failure,name:o.name,afterClick:o.afterClick,source:o.source,selected:o.selected,dragEvents:o.dragEvents,edAfter:o.edAfter,imgsAfter:o.imgsAfter,edCls:o.edCls,edAfterZ:o.edAfterZ,saved:o.savedContentEscaped,errs:o.errs}));
}
