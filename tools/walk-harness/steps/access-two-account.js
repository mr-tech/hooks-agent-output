'use strict';

const getOnePath = (id) => `/api/trpc/message.getOne?input=${encodeURIComponent(JSON.stringify({ json: String(id) }))}`;
const holds = (body, marker) => JSON.stringify(body ?? '').includes(marker);

module.exports = {
  name: 'two-account access walk: can another account open a personal message?',
  review: 'pending review at 8545c8fc',
  usage: `Run twice with the same params, second account first:
  --mode second-account --param message=<n> --param marker=<text>   the owner opens its own message
  --mode kept           --param message=<n> --param marker=<text>   test account 1 must be refused it
<n> is a personal message the second account owns and <text> a string in its content. The two results'
header.signIn.userId must differ. A kept-mode pass says nothing alone: an absent message passes it too, so
it is read only beside a second-account pass on the same params. Creating and deleting the message are writes, which a test step
may make on production as a test account; this file makes neither: the message and its marker come in as params.`,
  modes: {
    'second-account': { signedIn: true },
    kept: { signedIn: true },
  },
  params: ['message', 'marker'],
  steps: [
    {
      id: 'owner-getOne',
      mode: 'second-account',
      does: 'GET message.getOne for the message as its owner',
      expect: '200, with the marker in the body',
      run: async (ctx) => {
        const r = await ctx.getJson(getOnePath(ctx.params.message));
        return { pass: r.status === 200 && holds(r.body, ctx.params.marker), observed: { status: r.status, marker: holds(r.body, ctx.params.marker), userId: ctx.session?.user?.id ?? null } };
      },
    },
    {
      id: 'owner-editor',
      mode: 'second-account',
      does: 'open /message/m/<n>/edit as its owner and wait for the marker',
      expect: 'the marker shows in the page',
      run: async (ctx) => {
        await ctx.page.goto(ctx.url(`/message/m/${ctx.params.message}/edit`), { waitUntil: 'domcontentloaded' });
        const shown = await ctx.page
          .waitForFunction((m) => document.body && document.body.innerText.includes(m), ctx.params.marker, { timeout: 20000 })
          .then(() => true, () => false);
        return { pass: shown, observed: { url: ctx.page.url(), markerShown: shown } };
      },
    },
    {
      id: 'other-getOne',
      mode: 'kept',
      does: 'GET message.getOne for the message as test account 1',
      expect: '404 NOT_FOUND, no marker in the body',
      run: async (ctx) => {
        const r = await ctx.getJson(getOnePath(ctx.params.message));
        const code = r.body?.error?.json?.data?.code ?? null;
        return { pass: r.status === 404 && !holds(r.body, ctx.params.marker), observed: { status: r.status, code, marker: holds(r.body, ctx.params.marker), userId: ctx.session?.user?.id ?? null } };
      },
    },
    {
      id: 'other-editor',
      mode: 'kept',
      does: 'open /message/m/<n>/edit as test account 1 and read the page for 8 s',
      expect: 'no marker on the page; every getOne the page makes for the message answers 404',
      run: async (ctx) => {
        const statuses = [];
        const onResponse = (res) => {
          if (res.url().startsWith(ctx.url('/api/trpc/')) && res.url().includes('message.getOne')) statuses.push(res.status());
        };
        ctx.page.on('response', onResponse);
        await ctx.page.goto(ctx.url(`/message/m/${ctx.params.message}/edit`), { waitUntil: 'domcontentloaded' });
        await ctx.page.waitForTimeout(8000);
        ctx.page.off('response', onResponse);
        const text = await ctx.page.evaluate(() => document.body.innerText);
        const markerShown = text.includes(ctx.params.marker);
        return { pass: !markerShown && statuses.length > 0 && statuses.every((s) => s === 404), observed: { url: ctx.page.url(), markerShown, getOneStatuses: statuses } };
      },
    },
  ],
};
