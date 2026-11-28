async (page) => {
const W='/usr/local/bin/hooks/agent-output/verification/020/uat/fix-round/walk/d/';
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
