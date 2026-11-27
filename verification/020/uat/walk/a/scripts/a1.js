await reset();
await page.keyboard.type('> a'); await page.keyboard.press('Enter'); await page.keyboard.type('b'); await sleep(600);
const ls=await lines();
const dom=await page.evaluate(()=>[...document.querySelectorAll('blockquote')].map(b=>({text:b.innerText,inEditor:!!b.closest('[data-slate-editor]')})));
const msg=await page.evaluate(()=>document.querySelector('.discord-visualizer__message-content').outerHTML.slice(0,600));
await page.screenshot({path:W+'A1-editor.png'});
const j=await readJson();
await sleep(500);
const prev=await page.evaluate(()=>({html:document.querySelector('.discord-visualizer__message-content').innerHTML.slice(0,800),bq:[...document.querySelectorAll('blockquote')].map(b=>b.innerText)}));
await page.screenshot({path:W+'A1-preview.png'});
return saveStep('A1-explore',{j,dom,msg,ls,prev,e:errsNow()});
}
