const R=[];
const K=(k)=>page.keyboard.press(k);
const selInfo=()=>page.evaluate((sel)=>{const s=getSelection();const e=document.querySelector(sel);const line=[...e.children].findIndex(c=>c.contains(s.anchorNode));return {collapsed:s.isCollapsed,anchor:s.anchorNode&&(s.anchorNode.nodeName+':'+JSON.stringify((s.anchorNode.textContent||'').slice(0,20))+' parent='+(s.anchorNode.parentElement&&s.anchorNode.parentElement.tagName+'.'+s.anchorNode.parentElement.className)),off:s.anchorOffset,line};},ED);
R.push(await std('A8',async(o)=>{await page.keyboard.type('a🙂b');await sleep(1200);o.imgs=await page.evaluate(sel=>document.querySelector(sel).querySelectorAll('img').length,ED);
 await ed().locator('img').first().click();await sleep(400);o.afterClick=await selInfo();
 await page.keyboard.type('z');await sleep(400);o.afterZ=await selInfo();}));
return R.map(o=>({name:o.name,imgs:o.imgs,afterClick:o.afterClick,afterZ:o.afterZ,saved:o.savedContentEscaped,errs:o.errs}));
}
