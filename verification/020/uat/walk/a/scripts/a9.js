const R=[];
const hex=s=>[...s].map(c=>'U+'+c.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')).join(' ');
R.push(await std('A9a',async()=>{await page.keyboard.type('it\u2019s');}));
R.push(await std('A9b',async()=>{await page.keyboard.type('\u2018a\u2019 \u201Cb\u201D');}));
return R.map(o=>({name:o.name,saved:o.savedContentEscaped,hex:hex(o.json.content||''),errs:o.errs}));
}
