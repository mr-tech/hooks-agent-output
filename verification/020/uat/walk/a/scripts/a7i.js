const R=[];
R.push(await std('A7i-drop-only',async(o)=>{await page.keyboard.type('abc def');await sleep(600);
 const r=await rectOf('abc'); await page.mouse.dblclick(r.l+r.w/2,r.cy); await sleep(300);
 o.selected=await page.evaluate(()=>getSelection().toString()); 
 const f=await rectOf('def'); const abc=await rectOf('abc');
 await drag({x:abc.l+abc.w/2,y:abc.cy},{x:f.r+1,y:f.cy},o);
 o.edAfter=await edText(); o.sel2=await page.evaluate(()=>({coll:getSelection().isCollapsed,s:getSelection().toString()}));}));
R.push(await std('A7i-drop-z',async(o)=>{await page.keyboard.type('abc def');await sleep(600);
 const r=await rectOf('abc'); await page.mouse.dblclick(r.l+r.w/2,r.cy); await sleep(300);
 o.selected=await page.evaluate(()=>getSelection().toString());
 const f=await rectOf('def'); const abc=await rectOf('abc');
 await drag({x:abc.l+abc.w/2,y:abc.cy},{x:f.r+1,y:f.cy},o);
 o.edAfter=await edText(); await page.keyboard.type('z'); await sleep(500); o.edAfterZ=await edText();}));
return R.map(o=>({name:o.name,selected:o.selected,dragEvents:o.dragEvents,edAfter:o.edAfter,sel2:o.sel2,edAfterZ:o.edAfterZ,saved:o.savedContentEscaped,errs:o.errs}));
}
