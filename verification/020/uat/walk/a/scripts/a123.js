const R=[];
R.push(await std('A1',async()=>{await page.keyboard.type('> a');await page.keyboard.press('Enter');await page.keyboard.type('b');}));
R.push(await std('A2',async()=>{await page.keyboard.type('> a');await page.keyboard.press('Shift+Enter');await page.keyboard.type('b');}));
R.push(await std('A3',async()=>{await paste('> a\nb');}));
return R;
}
