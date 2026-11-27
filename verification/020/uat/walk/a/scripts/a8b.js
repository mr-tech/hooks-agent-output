const R=[];
const K=(k)=>page.keyboard.press(k);
const selInfo=()=>page.evaluate((sel)=>{const s=getSelection();const e=document.querySelector(sel);const line=[...e.children].findIndex(c=>c.contains(s.anchorNode));return {collapsed:s.isCollapsed,anchor:s.anchorNode&&(s.anchorNode.nodeName+':'+JSON.stringify((s.anchorNode.textContent||'').slice(0,20))+' parent='+(s.anchorNode.parentElement&&s.anchorNode.parentElement.tagName+'.'+s.anchorNode.parentElement.className)),off:s.anchorOffset,line,active:document.activeElement&&document.activeElement.tagName+':'+(document.activeElement.getAttribute('aria-label')||'')};},ED);
R.push(await std('A8b-paced',async(o)=>{await page.keyboard.type('a🙂b');await sleep(1200);
 await ed().locator('img').first().click();await sleep(800);o.afterClick=await selInfo();
 await page.keyboard.type('z');await sleep(1200);o.afterZ=await selInfo();o.textAfterZ=await ed().evaluate(e=>e.innerText.replace(/﻿/g,'')) ;o.imgsAfterZ=await ed().locator('img').count();}));
return R.map(o=>({name:o.name,afterClick:o.afterClick,afterZ:o.afterZ,textAfterZ:o.textAfterZ,imgsAfterZ:o.imgsAfterZ,saved:o.savedContentEscaped,errs:o.errs}));
}
