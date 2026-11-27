const R=[];
R.push(await std('A10',async(o)=>{await page.keyboard.type('`a');await page.keyboard.press('Enter');await page.keyboard.type('\u{1F642}`');await sleep(1200);
 o.lineImgs=await ed().evaluate(e=>[...e.children].map(c=>c.querySelectorAll('img').length));}));
return R.map(o=>({name:o.name,lineImgs:o.lineImgs,editor:o.editorLines.map(l=>[l.cls,l.text]),saved:o.savedContentEscaped,preview:o.preview,errs:o.errs}));
}
