module.exports = { name: 'kept holder probe', modes: { kept: { signedIn: true } }, steps: [ { id: 'open', does: 'open the root', run: async (c) => ({ pass: true, observed: c.page.url() }) } ] };
