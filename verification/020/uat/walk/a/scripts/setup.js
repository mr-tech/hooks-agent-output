await page.keyboard.press('Escape'); await sleep(300); await openEd(); await ed().click(); await page.keyboard.press('Control+a'); await sleep(300); await page.keyboard.press('Delete'); await sleep(400); return [page.url(), await edText()];
}
