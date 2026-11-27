# Arrow-oracle walk (browser-walker-020)

Both editors rendered the emoji as an img (typed via insertText). Discord alt is ":slight_smile:"; hooks.gg alt is the emoji. A zero-width U+FEFF follows the emoji in textContent.

| Walk | Case | Keys | Expected (one press crosses) | Observed | Result |
|---|---|---|---|---|---|
| Discord | A1 | End, Left, z | a🙂zb | a🙂zb | PASS |
| Discord | A1 second | Left, y | ay🙂zb | a🙂yzb (that press crossed z; the brief's expectation did not account for z) | not decisive |
| Discord | A1' (added) | End, Left, Left, y | ay🙂b | ay🙂b | PASS |
| Discord | A2 | Home, Right, x ; Right, w | ax🙂b ; ax🙂wb | ax🙂b ; ax🙂wb | PASS |
| Discord | A3 | click emoji, v | recorded | avb (emoji replaced by v) | recorded |
| hooks.gg | A1 | End, Left, z | a🙂zb | a🙂zb | PASS |
| hooks.gg | A1 second | Left, y | ay🙂zb | a🙂yzb | not decisive (as Discord) |
| hooks.gg | A1' | End, Left, Left, y | ay🙂b | a🙂b, y dropped | FAIL |
| hooks.gg | A2 | Home, Right, x ; Right, w | ax🙂b ; ax🙂wb | ax🙂b ; ax🙂b, w dropped | FAIL |
| hooks.gg | A2'' (added) | Home, Right, Right, u ; Right, t | a🙂ub | a🙂b, u dropped ; then a🙂tb | FAIL (needs 3rd press) |
| hooks.gg | A3 | click emoji, v | recorded | a🙂b, v dropped | recorded |

Evidence: walkA-A1.png, walkA-A1prime.png, walkA-A2.png, walkA-A3.png, walkB-setup.png, walkB-A1.png, walkB-A2-clean.png, walkB-A3-clean.png. Values were read by page evaluation and returned inline, not saved as files.

Limits: the first hooks.gg run's clear left residue (axabb), so its A1', A2b and A3 were discarded and redone after a verified clear; the table uses the redo. A beforeunload dialog appeared on navigating away and was accepted (nothing saved). Boxes cleared at the end on both sites.
