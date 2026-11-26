# Refutation of C1-C3 (iOS curly-quote route), website 48eb60a

Disclosure: the first write of this file through the shell was refused by record-write-gate-hook; re-issued with the Write tool.

C1 NOT REFUTED as to intent, with a caveat. withNormalizeNode.ts:390 carries only the comment
`// https://stackoverflow.com/questions/48678359/ios-11-safari-html-disable-smart-punctuation` above
BAD_APOSTROPHE_CODEPOINTS (:391); the code states no iOS-only scope. The question (read via the Stack Exchange API) is
about iOS 11 Smart Punctuation. The code is not iOS-gated: handleElement (:462-) rewrites U+2018/2019/201C/201D to ' or "
on ANY platform in any normalised element child, and rebuildLines (:109-113) runs `straightened()` over every line the
selection is not on. So it also straightens pasted text, and loaded text on the next full rebuild (see Load below).
"Exists to undo iOS" is the comment's evident purpose, not the whole behaviour. (read from code, not run)

C2 NOT REFUTED (the iOS route is not shown to equal AN-8's typed route), but the premise "cannot be read here" is only
partly right; UNDETERMINED on whether a desktop insertText probe reproduces iOS.
- AN-8 (planning/020-slate-editor-rebuild.md:292-300) lists typed, pasted, loaded on a desktop test account. Nothing in it is an iOS keyboard.
- WebKit main, WKContentViewInteraction.mm:7030 `insertText:` (UIKeyInput) calls page->insertTextAsync(string). The
  Smart Punctuation substitution is made by UIKit's keyboard (not in WebKit source), so the common case is probably an
  insertText of the already-curly string, the same shape as CDP Input.insertText. NOT confirmed: I found no source
  stating the inputType or data iOS emits; the WebKit file shows only the receiving side.
  There is also `replaceText:withText:` (:4479, :13917) used for autocorrect/candidates, so a replace-style delivery
  (insertReplacementText, or delete+insert) cannot be excluded for cases where the keyboard fixes a quote after the fact
  (e.g. opening vs closing quote chosen from context). Which iOS uses per case is unread.
- StackOverflow answer 49890732 reports that a `keypress` listener never fired on iOS 11 and an `input` listener worked.
  So a desktop probe via keydown/keypress with key="’" is NOT the same route; only an input-level insert is a candidate.
  Discord's box may key off keydown/beforeinput details a synthetic insert lacks. I did not read Discord's served client.
- Finding: WKContentViewInteraction.mm:7370-7375 sets smartQuotesType = No (and smartDashes, spellcheck) when the focused
  element's spellcheck is disabled. So whether Smart Punctuation fires in a given box depends on that box's spellcheck
  attribute. Discord's box setting for it could be read from the DOM/served code and bears on the iOS route without an iPhone.
- Conclusion: an iOS device or simulator is needed to confirm inputType/data; a desktop insertText probe is a plausible but
  unverified proxy. "Cannot be read here" stands for the delivered event; it does not stand for the spellcheck-attribute
  dependence or the served code's handling.

C3 NOT REFUTED (read from code, not run). If the rebuilt editor keeps every character and iOS delivers ’ as inserted
text, ’ is saved. Today the typed line is "own" (selection line) so rebuildLines skips it, but handleElement's loop
(:455-477) replaces ’ with ' in that element when it normalises, so today's editor straightens at edit time
(test withNormalizeNode.fence-and-quote-keystrokes-settle.test.tsx:305-306 concerns this). Not run.

Load question: does 48eb60a straighten on load? Read from code, not run: the only straightening sites are handleElement
(:462, on normalising a dirty element) and rebuildLines (:112, reached via retypeLines/staleEmojiLines at :174 and :224,
on an edit that finds a line type or emoji mismatch). I found no Editor.normalize(force) or initial-value straightening
in src/components/SlateEditor (git grep), and getInitialValue's buildLines is given unstraightened text. So load alone
probably does not straighten; but after a load, one edit that triggers a rebuild straightens every non-selected line,
loaded curly quotes included (consistent with planning line 571). Whether slate-react normalises the initial value was
not checked. So AN-8's "loaded, one character typed, saved" route reads the editor's edit-triggered behaviour on the
Discord side, and on the site side it is edit-triggered, not strictly load.
