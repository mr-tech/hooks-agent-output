async (page) => {
const DELAY=__DELAY__, DUR=__DUR__, TAG='__TAG__';
const W='/usr/local/bin/hooks/agent-output/verification/020/uat/fix-round/walk/e/';
const pe=[],ce=[]; page.on('pageerror',e=>pe.push(String(e.message).slice(0,300))); page.on('console',m=>{if(m.type()==='error')ce.push(m.text().slice(0,300))});
const ED='[data-slate-editor="true"][aria-label="message content"]';
const sleep=n=>page.waitForTimeout(n);
const ed=()=>page.locator(ED).first();
const out={tag:TAG,delay:DELAY,durationMs:DUR};
if(!(await page.locator(ED).count())){ await page.evaluate(()=>document.querySelector('.discord-visualizer__message-content button').focus()); await page.keyboard.press('Enter'); await sleep(800); await ed().waitFor({timeout:8000}); }
await ed().click(); await sleep(400);
if(TAG==='120ms'){ await page.keyboard.press('Control+a'); await sleep(400); await page.keyboard.press('Delete'); await sleep(500); }
else { await page.keyboard.press('Control+End'); await sleep(300); }
const seq=[['t','hello world '],['t','> quote line'],['k','Enter'],['k','Enter'],['t','plain '],['t','```'],['k','Enter'],['t','code body'],['k','Enter'],['t','```'],['k','Enter'],['t','smile 🙂 it’s fine'],['k','Backspace'],['k','Backspace'],['k','Backspace'],['t',' more words here'],['k','Enter'],['t','> '],['t','q2'],['k','Enter'],['k','Enter'],['t','done ’ quote ']];
const t0=Date.now(); let keys=0,cycles=0;
const alertCheck=async()=>page.evaluate(()=>({alerts:[...document.querySelectorAll('[role=alert]')].map(a=>a.innerText.trim().slice(0,100)).filter(Boolean),wrong:document.body.innerText.includes('Something went wrong')}));
out.alertSamples=[];
while(Date.now()-t0<DUR){
  for(const [k,v] of seq){
    if(Date.now()-t0>=DUR) break;
    if(k==='k'){ await page.keyboard.press(v); keys++; await sleep(DELAY); }
    else { for(const ch of [...v]){ await page.keyboard.type(ch); keys++; await sleep(DELAY); if(Date.now()-t0>=DUR) break; } }
  }
  cycles++;
  if(cycles%3===0) out.alertSamples.push(await alertCheck());
}
out.keys=keys; out.cycles=cycles; out.elapsedMs=Date.now()-t0;
await sleep(1500);
out.alertEnd=await alertCheck();
out.editorLines=await ed().evaluate(e=>e.children.length).catch(e=>String(e));
await page.screenshot({path:W+'E10-'+TAG+'.png'});
await page.getByRole('button',{name:'Edit',exact:true}).click(); await page.getByRole('button',{name:'JSON',exact:true}).click(); await sleep(800);
const t=await page.evaluate(()=>{const c=document.querySelector('.cm-content');return c&&c.cmView?c.cmView.view.state.doc.toString():[...document.querySelectorAll('.cm-content .cm-line')].map(l=>l.textContent).join('\n')});
await page.getByRole('button',{name:'Cancel',exact:true}).last().click(); await sleep(400);
let j; try{j=JSON.parse(t);}catch(e){j=null;out.parseErr=String(e).slice(0,100);}
out.savedContentLength=j&&typeof j.content==='string'?j.content.length:null;
out.savedContentCodeUnits=out.savedContentLength; out.savedContentHead=j&&j.content?j.content.slice(0,120):null; out.savedContentTail=j&&j.content?j.content.slice(-120):null;
out.pageerrors=pe; out.consoleErrors=ce; out.react185=[...pe,...ce].filter(x=>/185|Maximum update depth/i.test(x));
return out;
}
