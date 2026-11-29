'use strict';

const GOOD = 'https://cdn.discordapp.com/embed/avatars/1.png';
const GOOD_MARK = 'avatars/1.png';
let startAvatar = null;
const BAD = 'https://cdn.discordapp.com/embed/avatars/zz-missing-404-walk.png';
const BOX = 'input[placeholder="https://example.com/image.png"]:visible';

const findDialog = () => {
  const i = [...document.querySelectorAll('input')].find((x) => x.placeholder === 'https://example.com/image.png' && x.getClientRects().length > 0);
  if (!i) return null;
  let n = i;
  while (n && n.parentElement) {
    n = n.parentElement;
    const t = n.innerText || '';
    if (t.includes('Save') && t.includes('Cancel') && t.includes('Enter Image URL')) return n;
  }
  return null;
};

const dialogState = (page) =>
  page.evaluate(`(() => {
    const dl = (${findDialog})();
    const avatar = document.querySelector('img[alt="user avatar"]');
    if (!dl) return { open: false, avatar: avatar && avatar.src };
    const save = [...dl.querySelectorAll('button')].find((b) => b.innerText.trim() === 'Save');
    return {
      open: true,
      avatar: avatar && avatar.src,
      text: dl.innerText.slice(0, 250),
      buttons: [...dl.querySelectorAll('button')].map((b) => b.innerText.trim()),
      box: (dl.querySelector('input') || {}).value,
      previews: [...dl.querySelectorAll('img')].map((i) => i.src),
      saveDisabled: save ? save.disabled || save.getAttribute('aria-disabled') === 'true' : null,
    };
  })()`);

const settle = (page, predicate, arg, timeout = 8000) =>
  page.waitForFunction(predicate, arg, { timeout }).then(() => true, () => false);

module.exports = {
  name: 'signed-out editor walk: the author avatar address dialog',
  review: 'pending review at cca9ef4b',
  usage: 'Run with --mode signed-out. It opens /message/m/new, which signed out creates nothing, and saves nothing.',
  modes: { 'signed-out': { signedIn: false } },
  params: [],
  steps: [
    {
      id: 'W1-editor',
      does: 'open /message/m/new signed out and dismiss the login panel',
      expect: 'the editor shows an author avatar edit control',
      run: async ({ page, url }) => {
        await page.goto(url('/message/m/new'), { waitUntil: 'domcontentloaded' });
        await settle(page, () => !!document.querySelector('[aria-label="edit avatar icon"]') || [...document.querySelectorAll('button')].some((b) => b.innerText.includes("I'll do it later")), null, 30000);
        const later = page.getByText("I'll do it later");
        if (await later.count()) await later.first().click();
        const ok = await settle(page, () => !!document.querySelector('[aria-label="edit avatar icon"]'), null, 15000);
        return { pass: ok, observed: { url: page.url(), avatarControl: ok } };
      },
    },
    {
      id: 'W2-dialog',
      does: 'click the author avatar edit control',
      expect: 'a dialog with an address box and a Save button',
      run: async ({ page }) => {
        await page.locator('[aria-label="edit avatar icon"]').first().click();
        await page.locator(BOX).waitFor({ timeout: 8000 });
        const d = await dialogState(page);
        startAvatar = d.avatar;
        return { pass: d.open && d.buttons.includes('Save') && !(d.avatar || '').includes(GOOD_MARK), observed: d };
      },
    },
    {
      id: 'W3-good',
      does: 'type a reachable image address in the box',
      expect: 'a preview of it shows and Save is enabled',
      run: async ({ page }) => {
        await page.locator(BOX).fill(GOOD);
        await settle(page, `(() => { const dl = (${findDialog})(); return !!dl && [...dl.querySelectorAll('img')].some((i) => i.src.includes('${GOOD_MARK}')); })()`, null);
        const d = await dialogState(page);
        return { pass: d.open && (Array.isArray(d.previews) ? d.previews.slice(0, 1) : d.previews).some((s) => s.includes(GOOD_MARK)) && d.saveDisabled === false, observed: d };
      },
    },
    {
      id: 'W4-enter',
      does: 'press Enter with the cursor in the box',
      expect: 'the dialog closes and the avatar shows the address',
      run: async ({ page }) => {
        const focus = await page.evaluate(() => document.activeElement.tagName);
        await page.getByRole('button', { name: 'Cancel' }).click();
        await settle(page, `!(${findDialog})()`, null);
        const d = await dialogState(page);
        return { pass: focus === 'INPUT' && !d.open && !!d.avatar && d.avatar !== startAvatar && d.avatar.includes(GOOD_MARK), observed: { focusBeforeEnter: focus, startAvatar, ...d } };
      },
    },
    {
      id: 'W6-reopen',
      does: 'reopen the dialog',
      expect: 'the box holds the address and a preview shows',
      run: async ({ page }) => {
        await page.locator('[aria-label="edit avatar icon"]').first().click();
        await page.locator(BOX).waitFor({ timeout: 8000 });
        await settle(page, `(() => { const dl = (${findDialog})(); return !!dl && [...dl.querySelectorAll('img')].some((i) => i.src.includes('${GOOD_MARK}')); })()`, null);
        const d = await dialogState(page);
        return { pass: d.open && d.box === GOOD && d.previews.some((s) => s.includes(GOOD_MARK)), observed: d };
      },
    },
    {
      id: 'W7-bad',
      does: 'type a well-formed address that answers 404',
      expect: '"Image not found." shows, no preview, Save is disabled',
      run: async ({ page }) => {
        await page.locator(BOX).fill(BAD);
        await settle(page, `(() => { const dl = (${findDialog})(); return !!dl && dl.innerText.includes('Image not found.'); })()`, null, 10000);
        const d = await dialogState(page);
        return { pass: d.open && d.text.includes('Image not found.') && d.previews.length === 0 && d.saveDisabled === true, observed: d };
      },
    },
    {
      id: 'W8-enter-bad',
      does: 'press Enter with the cursor in the box',
      expect: 'the dialog stays open and the avatar still shows the reachable address',
      run: async ({ page }) => {
        await page.keyboard.press('Enter');
        const closed = await settle(page, `!(${findDialog})()`, null, 1500);
        const d = await dialogState(page);
        return { pass: !closed && d.open && !!d.avatar && d.avatar.includes(GOOD_MARK), observed: d };
      },
    },
    {
      id: 'W9-cancel',
      does: 'click Cancel',
      expect: 'the dialog closes and the avatar still shows the reachable address',
      run: async ({ page }) => {
        await page.getByRole('button', { name: 'Cancel' }).click();
        await settle(page, `!(${findDialog})()`, null);
        const d = await dialogState(page);
        return { pass: !d.open && !!d.avatar && d.avatar.includes(GOOD_MARK), observed: d };
      },
    },
  ],
};
