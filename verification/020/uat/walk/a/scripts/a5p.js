const R=[];
const K=(k)=>page.keyboard.press(k);
R.push(await std('A5i-delete-paced',async()=>{await page.keyboard.type('> pq');await sleep(400);await K('Control+a');await sleep(400);await K('Delete');await sleep(800);}));
R.push(await std('A5i-then-z-paced',async()=>{await page.keyboard.type('> pq');await sleep(400);await K('Control+a');await sleep(400);await K('Delete');await sleep(800);await sleep(300);await page.keyboard.type('z');}));
R.push(await std('A5ii-paced',async()=>{await page.keyboard.type('> pq');await sleep(400);await K('Control+a');await sleep(400);await K('Delete');await sleep(800);await paste('> pq');}));
R.push(await std('A5iii-paced',async(o)=>{await page.keyboard.type('> pq🙂');await sleep(1000);o.imgBefore=await page.evaluate(sel=>document.querySelector(sel).querySelectorAll('img').length,ED);await sleep(400);await K('Control+a');await sleep(400);await K('Delete');await sleep(800);}));
R.push(await std('A5iv-paced',async()=>{await page.keyboard.type('> pq');await sleep(400);await K('Control+a');await sleep(400);await paste('> pq');}));
return R.map(o=>({name:o.name,saved:o.savedContentEscaped,imgBefore:o.imgBefore,editor:o.editorLines.map(l=>[l.cls,l.text]),editorImgs:o.editorImgs,prevBq:o.preview.bq,prevHtml:o.preview.html,errs:o.errs,jsonKeys:Object.keys(o.json)}));
}
