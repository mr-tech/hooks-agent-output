await reset();
await paste('> q\n```\ncode\n```'); await sleep(600);
const st=await styleRead();
await page.screenshot({path:W+'A4a-editor.png'});
return {st,errs:errsNow()};
}
