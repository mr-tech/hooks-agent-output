async (page) => {
const ctx=page.context(); const p=await ctx.newPage();
await page.close({runBeforeUnload:false});
await p.goto('http://127.0.0.1:3000/message/m/0/edit'); await p.waitForTimeout(3000);
return {pages:ctx.pages().map(x=>x.url())};
}
