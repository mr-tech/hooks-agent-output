const R=[];
for(const z of [false,true]){
R.push(await std('A7ii-sel'+(z?'-z':'-drop'),async(o)=>{await page.keyboard.type('a\u{1F642}b c');await sleep(1200);
 const img=await ed().locator('img').first().boundingBox(); const cx=img.x+img.width/2, cy=img.y+img.height/2;
 await page.mouse.click(cx,cy); await sleep(300); await page.keyboard.press('Shift+ArrowLeft'); await sleep(300);
 o.selAfterShift=await page.evaluate(()=>({coll:getSelection().isCollapsed,str:getSelection().toString()}));
 const c=await rectOf('c');
 await drag({x:cx,y:cy},{x:c.r+1,y:c.cy},o);
 o.edAfter=await edText(); o.imgsAfter=await ed().locator('img').count();
 if(z){await page.keyboard.type('z');await sleep(500);o.edAfterZ=await edText();}}));
}
return R.map(o=>({name:o.name,selAfterShift:o.selAfterShift,dragEvents:o.dragEvents,edAfter:o.edAfter,edAfterZ:o.edAfterZ,saved:o.savedContentEscaped,errs:o.errs}));
}
