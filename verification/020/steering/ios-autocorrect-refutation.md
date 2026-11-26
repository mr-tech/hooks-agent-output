# Refutation of AN-8 iOS / autocorrect conclusions (C1-C4)

Date 2026-11-26. Scratch: /tmp/claude-1000/-usr-local-bin-hooks/e7130837-3739-44c4-8862-8548ea0ef258/scratchpad/{a,w,d}.

## C3 - PARTLY REFUTED ("cannot be determined" is overstated; it is not settled by a normative doc either)

Evidence 1, Apple docs (JSON, fetched today):
- `.../uikit/uitextinputtraits/smartquotestype.json`: "Use this property to configure whether UIKit replaces straight apostrophes and
  quotation marks with region-specific glyphs. The default value of this property is `default`, which selectively enables smart quotes
  based on the keyboard type."
- `.../uitextsmartquotestype/default.json`: "This option selectively enables the smart quote behavior based on the keyboard type. For
  example, smart quotes are disabled for email address and password keyboards."
- `.../uitextinputtraits/autocorrectiontype.json`: default "results in autocorrection being enabled for most input methods".
  Neither page links smart quotes to autocorrectionType. The documented default dependency is keyboard type only.

Evidence 2, WebKit main (raw.githubusercontent.com, Source/WebKit/UIProcess/ios/WKContentViewInteraction.mm lines 7368-7378):
```
traits.autocorrectionType = disableAutocorrectAndAutocapitalize ? UITextAutocorrectionTypeNo : (isAutocorrect ? Yes : No);
if (!_focusedElementInformation.isSpellCheckingEnabled) {
    traits.smartQuotesType = UITextSmartQuotesTypeNo;  traits.smartDashesType = ...No;  traits.spellCheckingType = ...No;
}
```
`grep` finds no other smartQuotesType assignment in that file. isSpellCheckingEnabled = `htmlElement->spellcheck()` (WebPageIOS.mm:2786);
isAutocorrect = `!equalLettersIgnoringASCIICase(autocorrect attr, "off")` (HTMLElement.cpp:1009). So with spellcheck on and
autocorrect="off", WebKit sets autocorrectionType=No and leaves smartQuotesType at its UIKit default (the documented "based on keyboard
type" value). That confirms the analysis's WebKit half.

Verdict on strength: the docs and source together settle that WebKit does not turn smart quotes off for autocorrect="off", and that UIKit's
documented default turns them off by keyboard type alone. That points to curly quotes still being offered by the keyboard in that
state. This is documentation plus source, which is inference for the final UIKit step: no Apple page states in terms "autocorrectionType=No
does not disable smart quotes". Not tested on a device. Widely reported developer lore (needing to set smartQuotesType=.no separately) agrees,
but I did not fetch it. So: the claim that it "CANNOT be determined" is refuted as to the documented default; a residual
UIKit-internals uncertainty remains. The conclusion that matters (D-7: keep every character) is unaffected.

## C1 - NOT REFUTED (read half only; observed half not testable here)
Fetched https://discord.com/app and its 364 preloaded scripts (18 MB, build as served today). Curly code points appear in: lodash
word regexes (`['’]`), Slate word-boundary regex `A=/['‘’]/` (564996.*.js), a confusables skeleton map
(`"‘":"'"`, `"“":"''"` in web.*.js; an anti-spoof/search-key map), possessive stripper, i18n strings. None looked like an insert/paste/load
rewrite. Not reached: lazy chunks, wasm, and the browser observation (no login/browser allowed). I did not trace the confusables
map's callers.

## C2 - UNDETERMINED (read half only)
- Slate Editable wrapper in 564996.*.js: `spellCheck:(!!eC||!ef)&&Y.spellCheck, autoCorrect:eC||!ef?Y.autoCorrect:"false"` - pass-through of
  props, "false" only in the fallback branch.
- I found no static `autoCorrect:"off"` that is passed to that Slate wrapper; the only `autoCorrect:"off"` strings are on plain textarea/input
  components (web.*.js). The wrapper's callers were not traced, so the static code neither confirms nor refutes the rendered
  `autocorrect="off"` the walker reported (needs browser DOM).
- SpellcheckStore default `u=!0` (enabled) confirmed in web.*.js.

## C4 - NOT REFUTED
`git grep -i "autocorrect|spellcheck" 48eb60a -- src` returns only `renderElementFactory.tsx:16 spellCheck={false}` on the code-block div;
no editor-level setting. autocorrect="off" maps to UITextAutocorrectionTypeNo per WKContentViewInteraction.mm:7369, which is word autocorrection
off (Apple: autocorrection "replacing the typed text automatically").
