async (page) => {
const ctx=page.context(); const p=await ctx.newPage();
await page.close({runBeforeUnload:false});
await p.goto('__URL__'); await p.waitForTimeout(3000);
return {pages:ctx.pages().map(x=>x.url())};
}
