const { chromium } = require('/home/dev/.cache/qa-083-harness/node_modules/playwright');
(async()=>{const b=await chromium.launch({headless:true});const p=await b.newPage({viewport:{width:1200,height:900}});p.setDefaultTimeout(20000);
await p.goto('https://hooks.gg/message/m/new',{waitUntil:'domcontentloaded',timeout:45000});
await p.waitForTimeout(8000);
await p.getByText('Ok, Got it.').click().catch(()=>{});
await p.getByText('Welcome to').first().click();
await p.waitForTimeout(2000);
console.log(await p.evaluate(()=>[...document.querySelectorAll('[contenteditable],textarea,[data-slate-editor]')].map(e=>e.tagName+' '+e.className.toString().slice(0,60)+' '+e.getAttribute('contenteditable')+' '+e.getAttribute('data-slate-editor'))));
await p.screenshot({path:'probe.png'});await b.close();})();
