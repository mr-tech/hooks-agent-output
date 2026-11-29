'use strict';
module.exports = { name: 'pre-check control: kept declared signed out', modes: { kept: { signedIn: false } }, steps: [{ id: 'never', run: async () => ({ pass: true }) }] };
