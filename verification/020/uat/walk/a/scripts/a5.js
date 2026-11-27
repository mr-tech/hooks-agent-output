const R=[];
const K=(k)=>page.keyboard.press(k);
R.push(await std('A5i-delete',async()=>{await page.keyboard.type('> pq');await K('Control+a');await K('Delete');}));
R.push(await std('A5i-then-z',async()=>{await page.keyboard.type('> pq');await K('Control+a');await K('Delete');await sleep(300);await page.keyboard.type('z');}));
R.push(await std('A5ii',async()=>{await page.keyboard.type('> pq');await K('Control+a');await K('Delete');await paste('> pq');}));
R.push(await std('A5iii',async(o)=>{await page.keyboard.type('> pq🙂');await sleep(1000);o.imgBefore=await page.evaluate(sel=>document.querySelector(sel).querySelectorAll('img').length,ED);await K('Control+a');await K('Delete');}));
R.push(await std('A5iv',async()=>{await page.keyboard.type('> pq');await K('Control+a');await paste('> pq');}));
return R.map(o=>({name:o.name,saved:o.savedContentEscaped,imgBefore:o.imgBefore,editor:o.editorLines.map(l=>[l.cls,l.text]),editorImgs:o.editorImgs,prevBq:o.preview.bq,prevHtml:o.preview.html,errs:o.errs,jsonKeys:Object.keys(o.json)}));
}
