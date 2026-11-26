# Discord's box: what a copy writes (QA Phase 1 re-key on plan 020 revision 5)

Taken 2026-11-26T10:13Z in the stage browser, as the test account. Guild `1566742402180456559`, `#general`. Nothing was sent. The draft was cleared afterwards (`innerText.trim().length` read 0).

Box: `[role="textbox"][data-slate-editor="true"]`, aria-label "Message #general" (a Slate editor).

Steps: typed `qa probe a🙂` with Playwright `fill`. Added a bubble-phase `copy` listener on `window`, selected the box's children, ran `document.execCommand('copy')`, then read `e.clipboardData` in the listener.

Result, verbatim:

```json
{
  "selText": "qa probe a﻿﻿",
  "types": ["text/plain"],
  "plain": "qa probe a:slight_smile:",
  "htmlHasSlateAttr": false,
  "htmlLen": 0,
  "defaultPrevented": true,
  "exec": true
}
```

Reading: Discord's copy handler prevents the default copy and writes `text/plain` alone. It writes no `application/x-slate-fragment` and no `text/html`, so it writes no `data-slate-fragment`. Text copied from Discord's box is therefore not a foreign Slate fragment. The handler fired (`defaultPrevented: true`), and that is the listener's liveness control.

Limits: this was one emoji text on the web client, on a selection made by `selectAllChildren`. A drag from Discord's box was not read.
