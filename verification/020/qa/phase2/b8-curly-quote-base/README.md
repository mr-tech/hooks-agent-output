# B-8, the curly-quote limb: base reading on production

Plan 020 revision 10 (record `7942a664`), M3, "Post-deploy observable, the deploy moved" (D-8; AC-2.15), and
"Registration and base reading". The critic approved revision 10 at record `195b6aa4`. QA took this reading
while origin `master` of website was `48eb60a02f4af4f27f1a5426bbe7e58301b1d148` (`git ls-remote origin master`,
read at 13:22Z, at 14:07:20Z just before the walk and again after it).

Runner: QA (`qa-hooks-020`), driving the stage browser itself for a single look. This is Chrome on the
test-account profile `mcp-chrome-313b550`, signed out of hooks.gg as at B-8's minting. Nothing was saved and
nothing was sent. The profile was held by UAT's walk from 13:23Z; the reading waited for UAT's idle notice
at 14:07Z.

## Steps and live values (UTC, 2026-11-27)

1. `https://hooks.gg/message`, which redirects to `/message/m/0/edit`.
2. Click the first embed's description. Focus lands on `DIV[contenteditable=true][data-slate-editor=true]`.
3. `ControlOrMeta+a`, then `pressSequentially('it’s')` on the focused editor. Real key events: i, t, U+2019, s.
4. The editor's text, read by code point: `U+0069 U+0074 U+0027 U+0073`.
5. Edit menu, then **JSON** (the item is `Navigation.tsx` `editMenuItems` at `48eb60a`). The CodeMirror text holds
   `"description": "it's"`. The instrument function:

   ```js
   () => { const cm=[...document.querySelectorAll('.cm-content')].map(n=>[...n.querySelectorAll('.cm-line')].map(l=>l.textContent).join('\n')); const s=cm.join('\n'); const i=s.indexOf('"description"'); const seg=s.slice(i, i+40); const m=seg.match(/"description":\s*"([^"]*)"/); const v=m?m[1]:null; return {editors:cm.length, seg, value:v, cps: v?[...v].map(c=>'U+'+c.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')):null, utc:new Date().toISOString()}; }
   ```

   Output: `{"editors":1,"seg":"\"description\": \"it's\",\n      \"color\": 14","value":"it's","cps":["U+0069","U+0074","U+0027","U+0073"],"utc":"2026-11-27T14:08:39.519Z"}`

   **Base reading: U+0027.** This is the value the limb predicts under `48eb60a`.
6. Positive control on the same run. In the JSON CodeMirror, which applies no quote rewrite, `ControlOrMeta+End`
   then `pressSequentially('’')`. The document's last two code points read `U+007D U+2019` at 14:08:50.001Z. So the
   keystroke path delivers U+2019, and the instrument reads it by code point. The U+0027 in step 5 is the
   description editor's rewrite, not an artifact of the keyboard or of the reader.
7. `browser_console_messages` level `error`: 0. The browser was closed with nothing saved. The profile holder read
   showed no holder, and the cache directories were emptied.

## What this settles

The limb discriminates on production. A browser keystroke U+2019 is rewritten to U+0027 by the served editor at
`48eb60a`, and the limb predicts U+2019 under the rebuild. M3's "Base reading shows U+2019" branch does not apply.
A single post-deploy read decides the limb, once devops's platform read shows the release tip serving.
