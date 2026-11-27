const R=[];
const K=(k)=>page.keyboard.press(k);
const caretAt=async(lineIdx)=>{ const l=ed().locator(':scope > *').nth(lineIdx); await l.click(); await sleep(200); await K('Home'); await sleep(300);
 return await page.evaluate(({sel,i})=>{const e=document.querySelector(sel);const s=getSelection();const line=[...e.children].findIndex(c=>c.contains(s.anchorNode));const r=document.createRange();r.setStart(e.children[line],0);r.setEnd(s.anchorNode,s.anchorOffset);return {line,textOffsetBeforeCaret:r.toString().replace(/﻿/g,'').length,anchor:s.anchorNode.nodeName,off:s.anchorOffset,collapsed:s.isCollapsed};},{sel:ED,i:lineIdx}); };
R.push(await std('A6i',async(o)=>{await paste('>>> a\nb');o.caret=await caretAt(1);await K('Backspace');}));
R.push(await std('A6ii',async(o)=>{await paste('```\na\nb\n```');o.caret=await caretAt(2);await K('Backspace');}));
R.push(await std('A6iii',async(o)=>{await paste('a\nb');o.caret=await caretAt(1);await K('Backspace');}));
R.push(await std('A6iv',async(o)=>{await page.keyboard.type('ab');await sleep(300);await K('ArrowLeft');await sleep(300);await K('Enter');}));
R.push(await std('A6v',async(o)=>{await paste('> a');o.caret=await caretAt(0);await K('Backspace');}));
return R.map(o=>({name:o.name,caret:o.caret,saved:o.savedContentEscaped,editor:o.editorLines.map(l=>[l.cls,l.text]),errs:o.errs}));
}
