---
Status: Active
Last Updated: 2026-11-27
Record-Type: owner-sourced architecture record
Repo: website (hooks-gg/website)
---

# website — architecture record

## What this document is

The **why** behind `website`'s architecture, in the owner's own words. It is the companion to `system-architecture.md`, which states what the system *is*; this states what it is *for*, and which of its properties are load-bearing intent rather than accident.

**It is owner-sourced by construction.** An agent drafts the questions and transcribes the answers; an agent never supplies an answer by inference from code. That rule exists because an agent-authored "architecture" document launders inferred intent into an artifact every later stage trusts more than the code — and this repo has already paid for that once: `system-architecture.md` carried *"`sendWebhook` applies `IS_COMPONENTS_V2_FLAG`"* for months, a mechanism nobody observed, inferred from the constant appearing in the file (corrected 2026-08-24, `35906ab`).

**Growth rule**: the record grows by use. A chain that changes or discovers an invariant named here proposes the entry update as part of that chain, and the owner confirms the wording. Propose, never land alone.

**Known limitation of the method — verbatim transcription defeats paraphrase, not the author's own slips.** Quoting exactly protects against an agent softening, sharpening or summarising what the owner said. It offers no protection at all when the owner mistypes, because **a quoted sentence looks identical whether or not it says what its author meant**, and the grading scheme will mark the slip *owner-authored* — the strongest grade, decaying only by his withdrawal. The instance that established this: `preview-image-generator.md` P-5 was first answered *"There's purpose for retention"* and corrected the same day to *"There's **no** purpose for retention"*. The two readings point opposite ways — one protects an invariant a future chain must not touch, the other makes retention a new requirement to justify — and nothing in the artifact could have caught it. What follows for anyone maintaining these records: an answer that reads as an invariant is worth a sanity check against the mechanism and against his other answers before it is relied on, and a confirmed correction **replaces the original in place** with the correction noted, rather than being appended as a second version.

## How to read a provenance grade

Every entry carries one. They decay differently, and that is the point.

| Grade | What it means | How it decays |
| --- | --- | --- |
| **Owner-authored** | He stated the rationale in his own words. | Only by his withdrawing it. Strongest grade. |
| **Confirmed inference** | An agent wrote the mechanism; he ratified it. | **Only as good as the inference he was shown.** If the summary hid an error, his agreement does not repair it. Re-verify the inference, not the agreement. |
| **Only path known** | He chose it because he knew of no alternative, not because he weighed one. | **Open to revisit on evidence.** A better route is not a violation of this decision; it is the thing the decision was waiting for. |

A reader must never flatten these into "the owner said so".

---

## W-1 — The persist path must not delete a user's content

**Status**: ruled, and being enacted. **Provenance**: owner-authored.

He ruled that `stripKeys`' silent deletion of `content`/`embeds` under V2 components is not intended behaviour and is retired: the serialiser stops deleting, and the block-and-ask moves to the persisting writers.

Registered as **D18** in plan 013's Decisions Register, enacted as criterion **M8-G**. Cited, not restated — the register is authoritative and a copy here would drift from it.

**What it governs**: no serialiser on the persist, seed or hash paths removes user content on its own. `stripKeys`' output is its input modulo `_key`s plus the V2 bit set from structure.

---

## W-2 — The back end reflects what the front end allows

**Provenance**: owner-authored. **Asked** 2026-08-24: should `message.upsert` reject an unserialised message, or is "every caller remembers to call `stripKeys`" the intended contract?

> "idk what "unserialised" means. A message is allowed to be saved in a bad state (e.g., missing content, over character limits, etc.) The exception to this is probably what you're asking about: is it required that the _shape_ of the message be validated? I'd say that the back-end reflects what the front-end allows. If a shape is allowed in the front-end, then it's not silently morphed in the back-end. If there's a question of what's allowed in the front-end, that's the question to ask. (We're talking strictly about saving the message as it's being edited.)"

**The question's failure to land is part of the record.** "Unserialised" was this pipeline's vocabulary, not the product's, and he could not act on it. He answered the question underneath it anyway. Questions to this record are written in the product's terms or they waste his time — the fault was the asker's.

**What it governs**: persisting an invalid draft is *intended*. Validity is recorded (chain 012's `valid` column), never enforced at the write boundary. Where a shape should not be storable, the answer is to settle what the front end allows — not to add a server-side gate. Recorded as **D-005** in `system-architecture.md`.

**Note for the record, and it is the strongest evidence this workspace has that owner-sourced architecture pays for itself**: this answer was given on a different day, from a different direction, to a question about a different problem — and it **independently ratified a choice plan 013 had already made** (D18/M8-G puts the ask at the front-end writers and stops the serialiser morphing). It also *excluded* an option this architect had ranked second: gating `message.upsert` on `validateMessage`, which would refuse the bad-state saves he says are allowed. Had this record existed a day earlier, it would have predicted D18 and spared the wrong proposal.

---

## W-3 — One component tree serves both editing and preview

**Provenance**: ⚠️ **confirmed inference** — not owner-authored. **Asked** 2026-08-24: the master doc has D-001's rationale marked as inference; in your words, why one tree?

> "Agent's inference is correct."

**What he ratified** (recorded so a future reader can check the inference rather than the agreement) is D-001 as it stands in `system-architecture.md`: *WYSIWYG fidelity requires the preview to be pixel-true to the editor; therefore one `DiscordMessageEditor` tree, mode-switched by `editableState.showEdit`, with the consequence that no drift is possible between edit and preview rendering and every sub-component must implement both modes.*

**What he was shown, verbatim** (supplied by steering-hooks-013 2026-08-24; this is the message he replied to, and under this grade the framing *is* the evidence):

> **3 — one component tree for edit and preview.** The editor and the preview aren't two renderers. There's a single `DiscordMessageEditor` tree that gets switched between editable and read-only by a flag, so the preview *is* the editor with editing turned off. The screenshot pipeline reuses the same tree through the `/preview` route. The cost is that every sub-component has to implement both modes. The record has the reasoning as "WYSIWYG fidelity requires the preview to be pixel-true" — which is an agent's inference, not your words. **Why one tree?**

**This ratification is stronger than a bare agreement, and the record says so deliberately.** He was shown the mechanism, the cost, **and an explicit flag that the stated rationale was an agent's inference rather than his** — then answered *"Agent's inference is correct."* He was not agreeing with something presented to him as fact; he was told what was inference and confirmed it as inference. That is the best a confirmed-inference entry can be. The grade still holds — re-verify the mechanism, not the agreement — but the evidence behind it is complete, and the gap this entry previously carried is closed.

---

## W-4 — Preview images are made by screenshotting the app's own preview route

**Provenance**: ⚠️ **only path known** — explicitly **open to revisit on evidence**. **Asked** 2026-08-24: why screenshot the app's own `/preview` route rather than render server-side?

> "That's the only way I figured how to do it: to render an exact representation of the message in the browser, one had to load and snapshot it in the browser. If there are other ways, I just did not know of them."

**This changes what D-003 is, and the master doc's framing of it should not be inherited uncritically.** D-003 reads as a considered trade-off defended on fidelity grounds ("zero rendering drift"). His words frame it as the only route he knew. A reader who inherits the trade-off framing will weigh a proposed alternative against a rationale **nobody ever held**.

The hedge — *"If there are other ways, I just did not know of them"* — is the most useful sentence in the answer. It tells a future chain that this decision is open in a way D-002's (`api-extractor`, deliberately mirroring statbot) is not. The constraint that is real and survives any alternative: **an exact representation of the message**. Fidelity is the requirement; puppeteer is the implementation he could reach.

---

## W-5 — Only the Components V2 bit carries product meaning

**Provenance**: owner-authored. **Asked** 2026-08-24: is `flags` a general Discord flags field the user drives through JSON, or is the V2 bit the only one the product has an opinion about?

> "V2 is the only one the product has an opinion about"

**What it governs**: every other bit — 4 `SUPPRESS_EMBEDS`, 4096 `SUPPRESS_NOTIFICATIONS`, any future one — is user data that passes through every surface unexamined and unchanged. This **bounds** plan 013's D7 ("non-V2 bits stay writable"): writable, and also *not something the product asserts anything about*. A future surface that starts interpreting another bit is making a product decision, not an implementation one, and needs his ruling.

---

## W-6 — Cross-tab divergence is flagged, not coordinated

**Provenance**: owner-authored, with his own hedge; mechanism confirmed against the tree before recording. **Asked** 2026-08-24: is a message being edited in two tabs a shape the product intends to support at all?

> "Sure. Not relevant to 013, but iirc there's a `pusher` or similar service employed to try and allow some kind of coordination (or rather, flag when front-end state doesn't match back-end because of a different tab saving)"

**His recall is accurate, including the mid-sentence correction from "coordination" to "flag".** Confirmed at `c85945f`: `shared.ts` `upsertMessage` triggers `message-update` on a per-message Pusher channel carrying `hashMessage(message)`; each open composer subscribes (`providers/MessageProvider/usePusher.ts`) and compares against `hashMessage(stripKeys(current))`, raising the *"Message Update Detected"* prompt offering Reload on mismatch.

**What it governs**: the product intends to **detect** divergence and offer a reload. It does not intend to merge, lock, or reconcile. A future proposal for real collaborative editing is a new product decision, not an extension of this one.

Recorded in `system-architecture.md` as Runtime Flow 1b — the service was absent from that document entirely until this answer prompted the check.

---

## W-7 — One Discord account is one Hooks user

**Provenance**: owner-authored, recorded as a standing rule by his own selection. **Asked** 2026-11-08 (chain 015, architecture AF-26, put to him by steering): sign-out could revoke the wrong token when one Hooks user holds two Discord accounts. Should that be fixed, recorded as a known limit, or blocked? His answer opened with a question back, then the rule:

> "what do you mean by \"linking a second Discord account\"? If someone signs in with a different account, that's a different Hooks user"

**Confirmed as a rule, not only an answer.** Steering then asked whether to record that sentence as a standing design rule. The options were "Agent: yes, record the rule" and "Agent: no, it was just an answer". He chose **Agent: yes, record the rule** (`steering/015-rulings.md` block 2026-11-08T08:11Z, `dd2a337`).

**Checked against the mechanism before recording** (website `3031878`):

- **Where it holds.** The site's own sign-in entry points honour it: `NavMenu` signs out when a session exists, and the edit and send pages' Log in panels render only without a session (`session === null` on the send page).
- **Where it does not.** next-auth 4.24.5 (`core/lib/callback-handler.js`) links a new Discord account to a user who is already signed in. `auth.ts` sets no `signIn` callback to refuse it, and `Account` is unique only on `(provider, providerAccountId)`. So a hand-made visit to the sign-in URL while signed in creates the shape this rule says does not exist.
- **His ruling on the gap.** A known limit, with no code (`766bd4b`), carried by chain 015's handoff over `removeUserSession` and `fetchUserAccount`. It reopens if a user with two Discord rows is found or reported.

**What it governs.** A Hooks user has at most one Discord account. Per-user reads that take "the user's Discord account" (`fetchUserAccount`, sign-out) rest on this rule, not on a schema constraint. A future surface that lets one user hold several Discord accounts, or a design that treats the hand-made link as supported, contradicts this rule and needs his ruling. Closing the gap (refusing the link, or a uniqueness constraint) enacts it and is not a new product decision.

---

## Open questions for the owner

None outstanding at 2026-08-24.
**Closed 2026-08-24** — *what the front end allows when a V2-flagged record already carries a body*. His answer, verbatim: *"We'll fix the two outliers and the question becomes moot because that shape will be disallowed. Whatever default consequence there then is does not need to be decided or reasoned around."* No editor change; the two production rows are to be repaired so the shape ceases to exist. **The shape is intended not to exist, rather than to be handled** — he has explicitly ruled out reasoning about the default consequence, so no decision, trade-off or alternative is recorded for it, and the absence of one is not a gap in this record.

---

## Recovered rationale — agent-derived, not owner testimony

*The provenance-grade table above governs W-1…W-7 only; it does not apply to the entries below.*

### A-1 — Zod issues are formatted per issue and joined here; never split out of library output

**Mechanism**: `src/utils/formatMutationError.ts` (`formatZodIssues`), called by
`src/app/message/m/[id]/_components/JsonModalBody.tsx` and
`src/app/message/_components/NewMessageJsonInput.tsx`.

`formatZodIssues` formats **each** `ZodIssue` on its own — a one-element array has no inter-issue
joiner to collide with — and performs the join itself. The invariant is one line per issue,
regardless of what any single issue's own message contains.

**The rejected alternative is the point of this entry.** The superseded implementation asked the
library to format the whole array and then recovered the issue boundaries by splitting its output on
a delimiter. The message payload is user-supplied and free to contain that delimiter, so the
boundary recovery was unsound for a class of inputs rather than merely untidy. A future change that
formats the array in one call and splits the result re-opens that class, and will look correct in
every test whose fixture messages happen not to contain the delimiter.

**Do not** reintroduce a delimiter-split boundary recovery here, and do not "simplify" the per-issue
map into a single whole-array call.

Register: **D47** (`M9-a`) in `planning/closed/013-components-v2-editing-surfaces.md`. The class has
three call sites, not one.

### A-2 — A Load confirmation names the mode the commit will actually set, not the mode the draft reads as

**Mechanism**: `src/utils/index.ts` (`settledMode`, `computeLoadDiff`, `describeLoadDiff`), consumed
by `JsonModalBody.tsx`'s Load confirmation; disposition source `resolveContentLoss` in the same
module; the raw predicate is `isMessageV2`.

The invariant: **the mode a Load confirmation names must be the mode `commitLoad` actually sets.**
That is `resolveContentLoss`'s `disposition.mode` over the disposed draft — never the raw
flag/structure read `isMessageV2` gives over the undisposed one.

The two disagree, and the disagreement is not hypothetical. For a draft carrying the Components V2
flag with classic content and no V2 components, the raw draft reads as V2 **on the flag alone**,
while the disposed result is Classic with the flag cleared. A confirmation built on `isMessageV2`
therefore tells the user they are staying in V2 immediately before the commit moves them to Classic.

**The one branch that does read raw, and why it is safe.** Where `resolveContentLoss` reports
`requiresChoice`, there is no settled mode to report — the user has not chosen yet — and
`settledMode` falls back to the structural/flag read, matching `isMessageV2`'s own predicate. That
branch is unreachable from the Load button: the button is disabled unless `validatedDraft` is set,
and `JsonModalBody`'s parse effect sets `validatedDraft` to `null` on exactly the `requiresChoice`
path (`commitLoad` also returns early on it). A change that enables Load while a choice is pending,
or that populates `validatedDraft` on the `requiresChoice` path, makes that fallback reachable and
silently wrong. **This is a one-change warning: the fallback's safety is a property of
`JsonModalBody`'s gating, not of `settledMode`.**

Register: **D47** (`M9-b`) in `planning/closed/013-components-v2-editing-surfaces.md`. The
confirmation surface was introduced earlier under that plan's `M2-c` on the raw predicate; this
entry records why the predicate was replaced.

### A-3 — The dropped-types notice has exactly one definition, and the consolidation was earned by observed drift

**Mechanism**: `src/server/api/utils/shapes.ts` (`describeDroppedComponentTypesNotice`), called by
`NewMessageJsonInput.tsx`, `NewMessageModal.tsx` and `JsonModalBody.tsx`.

Three surfaces render the "dropped component types" notice, and they render it from one function.
The consolidation is not a style preference: the three sites previously carried the string inline
with no shared constant, and **one of them had already drifted** — a trailing period the other two
did not have. The class the shared definition closes is copy divergence across surfaces the user is
expected to read as one message.

A future change that needs the notice on a fourth surface calls this function. A change that needs
different wording on one surface is a product decision, not a local edit — see **P-1**, which is why.

Register: **D49** (`M9-f`) in `planning/closed/013-components-v2-editing-surfaces.md`. The notice's
continued existence on these three surfaces is governed by **D9** and **D29**; **D40** withdrew it
from the bot-code entry point **only**, and expressly preserved it here. `W-1` above is the nearest
neighbour and is not in tension with this entry: `W-1` governs what the persist path may delete,
this entry governs how one notice is defined.

### P-1 — The dropped-types notice wording is the owner's edit, and the trailing-period divergence entered with it

The notice string that
`describeDroppedComponentTypesNotice` returns — `Not supported on Hooks.gg: <types>` — is **the
owner's edit of agent copy.** An agent wrote the notice in an earlier effort; he rewrote its
wording at commit `2d90e8a` ("remove useless message", authored `lando <calrissian@opayq.com>`),
in the same commit that deleted the bot-code path's notice component. **D40** in
`planning/closed/013-components-v2-editing-surfaces.md` records that the superseded wording was
agent-derived and carries his stated objection to it.

Two consequences a reader cannot derive from the tree:

1. **The shipped wording is his and is not a candidate for agent tidying.** He chose it, on a
   user-facing surface, in preference to what an agent had put there; changing it is a product
   decision that goes to him, not a refactor. This is the copy-side counterpart of `W-2` — the
   front end settles what is allowed — applied to what the front end *says* rather than to what it
   accepts.
2. **The trailing-period divergence that `A-3` consolidated away entered with that edit.** What
   `2d90e8a` shows: the three sites it replaced were **identical** to one another beforehand, each
   reading ``Not carried: ${…}. Discord does not support these on hooks.gg.``; after it,
   `NewMessageJsonInput.tsx` and `NewMessageModal.tsx` read ``Not supported on Hooks.gg: ${…}``
   while `JsonModalBody.tsx` reads ``Not supported on Hooks.gg: ${…}.`` — a trailing period the
   other two do not carry, left over from the sentence-final period of the wording being replaced.
   The copy the edit superseded held no divergence; three hand-edits in one commit produced one.
   That is the concrete evidence that this string wants a single definition.

### A-4 — Message validity lives in one module, and its counters and bounds have fixed homes

**Grade**: agent-designed — a pattern read from code at `7ce866b`, re-read at `0e3d903` and at `395510e` (plan 016's release tree); not his intent; re-verify against the code. The one-sided-bound clause below is shaped by his selection 19 (plan 016 D-10), which is cited as its authority and is not paraphrased as his intent.

**Mechanism**: `src/utils/limits.tsx` `validateMessage` is the single validity predicate. It is read by the send gate, by `isMessageValid` (`src/server/api/utils/messageValidity.ts`, which writes the stored `valid` column on save) and by `src/scripts/backfillValid.ts`. A counter that a validator needs lives in that module beside the validator, typed structurally (`sumDisplayableText`), so the same helper accepts editor drafts and stored `MessageData`.

**Bounds have two homes, and the split is load-bearing.** A bound that `limits.tsx` reads is a constant in `src/constants/messageLimits.ts`; an editor-and-schema cap that no validator reads sits in the `~/constants` barrel's "Components V2 limits" block (`MAX_BUTTON_LABEL_LENGTH`, `MAX_MEDIA_GALLERY_ITEMS`, …). The barrel re-exports `./messageLimits`, so editor code imports either from `~/constants`. Where the editor and the save schema (`shapes.ts`) both enforce a bound, they read the same constant.

**A bound Save does not refuse is read by the editor and the send check only.** `MAX_COMPONENT_DESCRIPTION_LENGTH` (1024, the Thumbnail and media-gallery item description) lives in `messageLimits.ts`. It is read by `limits.tsx`'s V2 send check and by the two description inputs as `maxLength` (`ThumbnailEditor.tsx`, `MediaGalleryEditor.tsx`). `shapes.ts` does not read it. So a longer description that arrives by pasted JSON saves, is stored as not valid (W-2), and is refused at Send with a reason. That one-sidedness is his selection 19, "Agent: cap input, allow save" (`steering/queue-hooks-rulings.md`, block 2026-11-11T10:30Z; plan 016 D-10). It is not drift. A later change that adds the bound to the schema reverses that ruling and is put to him.

**`limits.tsx`'s import closure is env-free.** It imports bounds from `~/constants/messageLimits` only — never from `~/constants` or `~/server/api/utils/shapes`, both of which reach the ES module `~/env.mjs`. `backfill-valid` runs `limits.tsx` under `ts-node -r tsconfig-paths/register`, whose CJS loader refuses that module (`ERR_REQUIRE_ESM`); `messageLimits.ts` was extracted for exactly this (`681c353`). Every test file of the predicate mocks `~/env.mjs`, so the suite cannot see a breach. The check: `npx ts-node -r tsconfig-paths/register -T -e "require('~/utils/limits')"` exits 0 (capture `verification/016/architect-conformance/ts-node-import-probe.txt`, plan 016 AF-1; re-run by the architect at `395510e`, exit 0).

**List bounds.** zod 3.22.4's array validates every element after a failed length check, so an inline `z.array(element).max(CONST)` bounds the list's length, not the number of issues a refused save builds (50 invalid embeds over a bound of 10 give 51 issues: `verification/website-deps-review/scoping/refute-zod-max/output.txt`). No list in `shapes.ts` takes that form on `master` (`d1bb9b0`, released 2026-11-20T08:07:52Z). The save input has three shared forms, all in `shapes.ts`:
- **`boundedArray(element, max)`** checks the length first, on a list of unknowns, and refuses an over-limit list with one *fatal* `too_big` issue. The enclosing parse then aborts before any element or parent refinement runs (`refineDisplayableText` included). Its declared type is `z.array(element)`'s input and output, with one cast. It bounds all eleven server-reachable lists and the import shape's top-level list:
  - `actionRowShape`, `sectionShape` and `mediaGalleryShape`'s lists;
  - `containerShape.components` (`MAX_TOTAL_COMPONENTS`);
  - embed `fields`;
  - `allowed_mentions.parse` (the length of `ALLOWED_MENTION_PARSE_TYPES`, the one tuple its element is built from), `.users` and `.roles` (`MAX_ALLOWED_MENTION_IDS`, 100, in the barrel beside `MAX_EMBEDS`);
  - `embeds`, `components`;
  - `routers/user.ts` `recentMessageIds` (`MAX_RECENT_MESSAGE_IDS + 1`). `MAX_RECENT_MESSAGE_IDS` (10) sits in the barrel beside `MAX_MESSAGES` and is also read by the server's `slice` and the client's cut in `usePreferences.ts`. The one extra is the open message's slot.
- **`isolatedUnion(options)`**, private, parses a plain union outside the caller's error map and re-adds only the issues its result carries. It is used at `sectionShape.accessory`, `separatorShape.spacing` and the `parse` element. It is declared as `z.ZodType` of the union's output and input, not `ZodUnion`.
- **`cappedInput(schema)`** wraps both save procedures' inputs (`message.upsert`, `user.updatePreferences`). Its `parseAsync` runs `schema.safeParse` synchronously with a fresh error map per call. That map stops the parse on the 21st issue, and the procedure then refuses with the first 20 issues plus one summary issue (`Stopped checking after 20 errors`). Every refusal's issues are reduced to `code`, `path` and `message`, thrown as a `ZodError` so tRPC's message is the JSON `formatMutationError` parses (A-1). The callers' `RouterInputs` are unchanged.

The editor and the save schema read the same constant (above). `shapes.ts`'s `satisfies z.ZodType<…>` clauses lock both the output and the input type of `messageShape` and `partialMessageShape`, and `RouterInputs` hands that input type to every `message.upsert` caller, so a list form that widens its input type breaks the lock (plan 018 AF-1).

**Consequences a later change must carry (plan 018):**
- A new list in either procedure's input goes through `boundedArray`.
- A new plain `z.union` goes through `isolatedUnion`, or the cap counts issues the refusal never shows.
- The input schemas stay synchronous, because the stop is a synchronous `safeParse`. An async step would throw, and a stop inside zod's async parse leaves unhandled rejections (`verification/018/planning/strip-cap-probe/`).
- `zod` stays pinned exactly at 3.22.4 (`package.json` at `d1bb9b0`) until the cap is re-proved on the new version: the count relies on 3.22.4's `makeIssue` calling the contextual map for every issue (plan 018 CR-2).

**Consequence a change must carry**: a change to `validateMessage`'s refusal set changes stored `valid` only for rows saved afterwards. The backfill re-derives `valid IS NULL` rows only, and the public v1 API serves the stored value. A predicate change therefore states its residue for already-stored rows (plan 015 AF-1).

### A-5 — A bot-token read of a user-supplied Discord id is bound to the authorised guild

**Grade**: agent-designed. This is a pattern read from code at `6001f7f` and set by plan 015 D27; it is not his intent. Re-verify it against the code.

**Mechanism.** The server calls Discord with the bot token (`getApi()`). The bot can see servers the caller does not manage, so a read keyed on an id the caller supplied must be bound to the guild that passed `authorizeGuildAdmin`.

- **Guild-scoped endpoints** (`/guilds/<guildId>/…`: `fetchGuild`, the guild channel and active-thread lists, the guild webhooks) are bound by construction, because the path carries the authorised id.
- **A channel-scoped read** (`/channels/<channelId>/…`) is bound by reading the channel's `guild_id` through `redis.fetchChannel` (`src/utils/redis/index.ts`) and comparing it before anything is returned.
- The guild channel list does not serve this purpose, because it carries only active threads.

**Consequence a change must carry**: a new channel-, thread- or message-scoped bot read of user input adds this binding. Plan 015's CR-12 was the one unbound instance (`message.getFromUrl`).

### A-6 — The editor persists its own message through one step, which leaves the editor holding what it stored

**Grade**: agent-designed. A mechanism agents designed and wrote (chain `fix-website-save-gate-embeds`, website `963a25c`), read at `0e3d903`, and extended by plan 017 M2, read at `7293a35`. Not his intent. The exact-string compare is his D-33 selection, an option agents composed, cited as its authority. It was shaped by his selection 15, *"Agent: fix both paths now (Recommended)"*. The option text he saw was steering's: "The fixer gives Save and the choice dialog one shared save step that also updates the editor to what was stored." The mode limb was steering's ruling on that selection, not his (`steering/queue-hooks-rulings.md`, blocks 09:23Z and 09:27Z). Re-verify against the code.

**Mechanism.** `src/providers/MessageProvider/useApiMethods.ts` `persist(draft, data)` is the only call of `upsertMessage` under `src/providers`. Both of the editor's persisting writers reach it: `saveMessage`, with `gateBeforePersist`'s data, and `commitSaveChoice`, with `applyDisposition`'s data. When `data` differs from the draft's, the step sets the editor's message to `data` and its mode to `detectMessageMode({ data })`. It then upserts `stripKeys({ ...draft, data })`. The editor and the store therefore differ only by `stripKeys`' normalisation (`_key`s, the V2 bit from structure). That is the form `usePusher`'s `normalizeForHash` removes before comparing hashes (Runtime Flow 1b in `system-architecture.md`). Since plan 017 M2 (release tree `787bec5`), `persist` also records the hash of that payload for an existing message (`usePusher.ts` `recordOwnSave`), immediately before the upsert. It is the tab's one record of what it sent. When the save updates the existing row, the server broadcasts the stored message's hash JSON-encoded; a save that inserts broadcasts nothing (website `983681c`, chain `fix-personal-message-access`). The handler matches a record by exact string, consuming it, so the saving tab raises no notice for its own save.

**What it protects.** The saving tab's staleness check compares the broadcast hash with what that tab now holds. A writer that persisted data the editor did not hold made the saver's own tab raise "Message Update Detected" (code review CR-4, `code-review/closed/fix-website-save-gate-embeds-code-review.md`).

**Consequence a change must carry**: a new way for the editor to persist its own message goes through `persist`, and never calls `upsertMessage` around it. A change to what `persist` writes (for example, a further normalisation before the upsert) also updates what the editor is set to, or it re-opens CR-4. The same change keeps the recorded hash computed from the payload the server hashes, or the own-save record stops matching. A change to the broadcast's encoding on either side changes the comparison, which is exact (plan 017 D-33). Encode on the producer only, or a hash that parses as a number reaches the handler as a number again (UAT-1). Writers that save a *different* message (`SaveAsMenu`, `NewMessageModal`, the intro writers) are outside this entry. The editor is not holding the message they store.

---

### A-7 — Browser storage goes through one shared helper over typed keys, and the draft key has one reader

**Grade**: agent-designed. Read at website `1ad625e` by architect-hooks-017 (plan 017 conformance pass, AF-5), and
restated at the release tree `4b8db9c` (plan 017 closing pass, M3). It records no intent of his. The 20-entry and
1 MiB bounds are his OQ-11 selection (a), an option agents composed, cited as its authority and not as his intent.
Re-verify against the code.

**Mechanism.** `src/utils/withLocalStorage.ts` (`get`, `set`, `remove`) writes every key. Its `set` returns `false`
when `setItem` throws (the quota) and `true` otherwise. `src/utils/hooks/useLocalStorage.ts` wraps it as a hook that
re-reads its key on every `storage` event, so a write from another tab replaces this tab's value. Five keys are typed
in `src/@types/global.d.ts` `LocalStorage`: `theme`, `frequentlyUsedEmojis`, `message`, `messageDrafts` and
`client_preferences`. Drafts go through one module, `src/utils/messageDrafts.ts`. `messageDrafts` maps a message id,
or `0:<tab id>` for route 0, to `{ data, name, editedAt }`. The tab id is kept in `sessionStorage`, the one
`sessionStorage` user under `src`. `writeDraft` holds the map to `MAX_DRAFTS` (20) entries and `MAX_DRAFT_CHARS`
(1 MiB) serialised, evicting the oldest other entry, and evicts again while `set` returns `false`. The legacy
`message` key is still written for route 0 and read when `messageDrafts` is absent. `messageDrafts.ts` is the one
other module that calls `localStorage.getItem` directly, to test whether a key is present. `MessageProvider` is its
only caller in production code, and the plan's write matrix (M3) states when each entry is written and removed.

**Consequence a change must carry**: a change to the drafts goes through `messageDrafts.ts` and keeps M3's write
matrix true, and it leaves the other keys' cross-tab sync as it is unless it says otherwise. A writer that can fail
on quota reads `set`'s return value. A new form whose entries grow with use states its bound. The legacy `message`
key is written beside every route-0 entry so that a rollback to the `1ad625e` reader still finds the latest route-0
draft (M3-f, revert safety). A change that stops writing it gives up that rollback.

---

### A-8 — The editor's providers sit below the message layout's header and sidebar

**Grade**: agent-designed. Read at website `1ad625e` by architect-hooks-017 (plan 017 conformance pass, AF-4), and
restated at the release tree `4b8db9c` (plan 017 closing pass, M4). It records no intent of his. The guard's form is
his D-20 selection, an option agents composed, cited as its authority. Re-verify against the code.

**Mechanism.** `src/app/message/layout.tsx` renders `Providers` (tRPC, session, guild, partial messages), and inside
it `NavigationGuardProvider`, which wraps `Redirects`, `_layout/Navigation` (`Header` and `Sidebar`) and the
children. `MessageProvider` and the editor's `ConfirmationProvider` are mounted one level down, in
`src/app/message/m/[id]/layout.tsx`. So the header and sidebar render outside the editor's state, and `useMessage`
throws there (the provider formula, `system-architecture.md` Components). The bridge is
`src/providers/NavigationGuardProvider.tsx`. It mounts its own `ConfirmationProvider` and `ConfirmationDialog`.
`useNavigationGuard` returns a "no guard" value outside it rather than throwing (a necessary deviation from the
formula, plan 017 AF-19). `MessageProvider` registers a guard while mounted. `src/components/StyledLink.tsx`, which
wraps `next/link` and is also used outside `/message`, calls `intercept` from `onNavigate` for a link on this site,
and from `onClick` for a same-tab plain click to another site, which `next/link` hands to the browser without
`onNavigate`.

**Consequence a change must carry**: a behaviour of the header, the sidebar or `StyledLink` that depends on the
editor goes through `NavigationGuardProvider`, or through a context mounted at the same level with a default for
where no editor is mounted. It never calls `useMessage` from those components. A new link component that can leave
an editor calls `intercept` on both paths, or the guard's member class (plan 017 M4-d) grows a hole.

---

### A-9 — Markdown parsing reaches components through one lazily loaded provider; measured Discord observations are frozen as typed literals

**Grade**: agent-designed. Read at website `af3d95a` by architect-019 (plan 019 conformance pass, findings
`architecture/019-slate-formatting-discord-engine-architecture-findings.md`). It records no intent of his. Plan 019's engine
choice is his D-6 selection, an option agents composed, cited as its authority. Re-verify against the code.

**Mechanism.** `src/providers/MarkdownProvider.tsx` `useValue` imports `~/utils/markdown` in an effect, on the client
only, and exposes the parser map through `useMarkdown()`. Every component that renders or colours markdown reads it
there: the `DiscordContentEditor` trio, `SlateEditor`, `DiscordMessageEditor`, `ContentBody`, `TextDisplayEditor` and
`EmbedEditor`'s `Embed`, `EmbedTitle` and `EmbedField`. `DiscordContentEditor/Mobile.tsx` re-provides it inside its
sheet with `passthrough`. The parsers per surface are built in one module, `src/utils/markdown/index.tsx`. No component
imports a parse engine directly. Markdown is never rendered on the server. Separately, a Discord behaviour measured once is
kept in the suite as typed literals with the date it was measured. The pattern is
`src/utils/__tests__/helpers/discordV2SendCorpus.ts`, read by one test.

**Consequence a change must carry**: a new parse engine, or a new surface, sits behind the provider and that one module,
never imported by a component. Plan 019 M2's adapter takes this place. A new body of Discord-measured expected values
that must stay offline-green follows the literal-helper form.

**Which expected values are frozen (chain 019, read at website `2e36107`, unreleased).** Freezing is for a source the offline
`pnpm test` cannot run. That means Discord's fetched code (D-4 allows it only at test time) or a one-off measurement. Their outputs
are JSON under `src/utils/markdown/__tests__/helpers/data/`: `discordNativeBox.json`, read by `helpers/discordInputs.ts`;
`discordLegacyTrees*.json`; and `discordResidueList.json`. The `discord-*` projects run the fetched sources live beside them
(`helpers/discordLive.ts`, `helpers/discordBoxes.ts`). An oracle the
offline suite can run, the pinned `@discord/markdown-wasm` behind `helpers/discordOracle.ts` (`nativeParse`,
`nativeSurfaceParse`), is called live by the `node` and `dom` projects and is not frozen. Such tests include
`preview.dom-equals-engine-tree.test.tsx`, `canonicalForm.appendix-a.test.ts` and `discordOracle.surface-masks.test.ts`. A new
expected value from that helper follows the live form (plan 019 CF-21).

### A-10 — Discord timestamps render in one component, with one locale source and UTC before mount

**Grade**: agent-designed. Read at website `af3d95a` by architect-019 (plan 019 delta pass on revision 6, CF-13, findings
`architecture/019-slate-formatting-discord-engine-architecture-findings.md`). It records no intent of his; the reason given for
the UTC rule is an inference. Re-verify against the code.

**Mechanism.**
- `src/utils/markdown/components/MarkdownTimestamp.tsx` renders every `<t:…>` node. `rules.tsx` `discordTimestamp` passes the
  node's `timestamp` and `format` through to it.
- Style letters map to dayjs formats in `TIMESTAMP_TO_DAYJS_FORMAT`. An unmapped letter falls through to `fromNow()`. The
  component's format picker offers that map's six keys plus a separate `R` (`fromNow()`) button.
- Before mount (`!state.mounted`) the date is formatted in UTC; after mount, in the browser's zone.
- The locale is dayjs's global one, set by `src/components/LoadLocale.tsx` from react-aria's `useLocale()`. It is limited to the
  locale files `src/utils/loadLocales.ts` imports. So the locale in effect (`dayjs.locale()`) is not always react-aria's tag:
  `en-US` becomes `en`, and a tag with no file leaves the global locale unchanged, `en` from the start (dayjs 1.11.7, run).

**Consequence a change must carry**: a new style letter, or a new formatting mechanism such as `Intl.DateTimeFormat`, takes the
locale in effect (`dayjs.locale()`, not react-aria's tag) and the same pre-mount UTC rule as the existing letters, and states whether the picker lists it. By
inference, the UTC rule keeps the first client render equal to the server's.

### A-11 — Editor behaviour is added by wrapping Slate's editor methods in one plugin, and key gestures live in one handler

**Grade**: agent-designed. Read at website `master` `4dcbf7d` (plan 020's release, 2026-11-28T04:16:44Z) by architect-hooks-020, in plan 020's closing passes (findings
`architecture/closed/020-slate-editor-rebuild-architecture-findings.md`). It records no intent of his. Cited as authority, not as
intent: his selections "Agent: per line, like Discord (Recommended)" (emoji, plan 020 D-2, narrowed by D-6), "Agent: hidden, like
Discord (Recommended)" (the quote marker, D-3), "Agent: one press, like Discord (Recommended)" (arrows, D-12) and "Agent: select it,
like Discord (Recommended)" (a click on an emoji, D-13), and 019's D-22 for the quote behaviour, all among options agents composed.
Re-verify against the code.

**Mechanism.**
- One plugin, `src/components/SlateEditor/utils/withPasses.ts` `withPasses`, composed in `SlateEditor/index.tsx` as
  `withPasses(withHistory(withReact(createEditor())), partialMarkdown, surface)`. It wraps the editor's own methods. Slate's
  `normalizeNode` is not overridden.
- `withLineModel` (called by `withPasses`, and by `getInitialValue.ts` on a bare editor) makes an emoji element inline, void and not
  selectable, so Slate's caret moves cross it in one step. It also makes `getDirtyPaths` return `[]` while `writeLines` replaces whole
  lines (`remove_node` then `insert_node`).
- Line structure comes from one builder, `runPasses`: `codePass` (code state from `codeFence.ts`), `quotePass` (the marker into
  `quotePrefix`, from `quoteMarker.ts` `splitQuote`), `carriedPass`, and `emojiPass` (one line's text through `emojiLayout`). The load
  (`getInitialValue.ts`) splits the text into plain lines and runs the same passes, so a load and an edit build the same lines.
- The wrapped methods:
  - `onChange` runs the passes over the lines changed since the last flush, and then calls the inner `onChange`. So one flush carries
    the edit and its passes, and every pass operation lands in that edit's undo batch.
  - `undo` and `redo` set a flag, and the passes skip the flush that follows a history step that applied operations.
  - `insertBreak` and `insertSoftBreak` carry the quote marker onto the new line (`carriesMarker`, setting `carried`), or strip session
    state from it.
  - `insertFragmentData` returns `false`, so every paste and drop arrives as text through `insertTextData`. `insertTextData` strips
    session state from the lines it creates.
  - `deleteFragment` strips the one line left by a delete of the whole document.
  - `setFragmentData` calls the original and then, only when the original wrote `application/x-slate-fragment`, sets `text/plain` to
    `flattenNodeText(editor.getFragment())`. That covers copy, cut and an internal drag. No `onDragStart` prop is passed to `Editable`.
- Line shape (`src/@types/slate.d.ts` `CustomElement`): `type` is `'div'` or `'blockQuote'`; `code`, `lang` and `startCodeBlock` are
  required and derived from the text; `quotePrefix?` holds a hidden marker; `carried?` is session state. An emoji is an `EmojiElement`
  (`type: 'emoji'`, `source` holding its text).
- Gestures are DOM handlers on `Editable`, one file each. `onKeyDown.ts`: Backspace just after a carried marker deletes the marker;
  Backspace at the text start of a `blockQuote` with a marker turns it into a `div` and clears the marker; partial mode refuses Enter.
  `onClick.ts`: a single or double click on an emoji picture selects the range over the element. `SlateEditor/index.tsx` `onPaste`
  only refuses a paste (multi-line in partial mode, or over `MAX_PASTE_LENGTH`).
- The text reaches the mount from Slate's `onValueChange`, in `SlateEditor/index.tsx` `changeValue`. It flattens the lines and calls
  the latest `onChange` prop (`react-use` `useLatest`) only when the text differs from the last one reported. A mount effect reports
  the loaded text once. No effect is keyed on the text.

**Consequence a change must carry**:
- Structure derived from the text is rebuilt in the passes after a change, never in `normalizeNode`.
- A behaviour that belongs to one input path (Enter, not paste) is wrapped at that path's editor method, such as `insertBreak`, never
  at `apply` or in the passes, which cannot see the input path.
- A pass operation is saved into the batch of the edit that caused it, and nothing is applied after an undo or redo. `slate-history`
  replays a batch as recorded, so an unsaved structural operation, or one applied after a history step, leaves the next undo aimed at
  stale paths.
- Per-line state the saved text does not hold is an optional field on `CustomElement` in `src/@types/slate.d.ts`, beside `carried`.
- The text is reported from the change handler, never from an effect keyed on it: an effect per change adds a render hop, and under
  one key per task such hops pass React's nested-update limit (plan 020 UAT-2, D-11).

### A-12 — The editor's rendered class names are a contract with the shared stylesheet and the lint whitelist

**Grade**: agent-designed. Read at website `48eb60a` by architect-hooks-020 (plan 020 conformance pass, AF-2, findings
`architecture/020-slate-editor-rebuild-architecture-findings.md`). It records no intent of his. Re-verify against the code.

**Mechanism.**
- `src/components/SlateEditor/utils/renderElementFactory.tsx` renders a code line as an element with class `codeBlock`, a quote line
  as `blockQuoteContainer` holding a `blockQuoteDivider` span and a `blockquote`, and an emoji as `inline-element inline-void` (plus
  `inline-element__embed` in an embed) holding an image of class `discord-visualizer__emoji`, which
  `src/app/_styles/visualizer.scss` styles and the whitelist's `discord-visualizer.*` admits.
- `src/app/_styles/markdown.scss` styles those classes under `.markup`, and styles `.codeLine` exactly as `.codeBlock`. The preview
  shares the stylesheet.
- `eslint.config.mjs` lists the same names in the tailwind plugin's `whitelist`. `tailwindcss/no-custom-classname` is set to `warn`,
  with `markdown.scss` among its `cssFiles`.

**Consequence a change must carry**: a change to the editor's element shape keeps the class each construct renders, or edits the
stylesheet and the whitelist in the same change. An editor that stops emitting a styled class renders unstyled with every behavioural
test green, so the change carries a look at a code line and a quote line beside its tests.

---

## Addendum changelog

| Date | Rev | Change |
|---|---|---|
| 2026-09-08 | 1 | Added `A-1`…`A-3` and `P-1`, recovered from design rationale this repo had carried in its source comments. Agent-derived; not owner testimony. |
| 2026-09-08 | 2 | `P-1` corrected on the owner's own account of the code, his words: *"it's my edit of agent copy (agent's was the previous effort)"*. Superseded wording claimed the notice string was his authorship rather than his edit of an agent's. Consequence 1 stands. Consequence 2 stands and is now stated from `2d90e8a`'s diff. |
| 2026-09-08 | 3 | steering-S038 | P-1 folded into the recovered-rationale section under the owner's 2026-09-08 placement rule (annotated lines only); its claim framing removed, substance unchanged. |
| 2026-11-08T05:17 | 4 | architect-hooks-015 | Added `A-4` (agent-designed) from the plan 015 conformance pass: where message validity, its counters and its bounds live. |
| 2026-11-08T07:03 | 5 | architect-hooks-015 | Added `A-5` (agent-designed) from the plan 015 rev 17–18 conformance pass: binding bot-token reads to the authorised guild. |
| 2026-11-08T08:11 | 6 | architect-hooks-015 | Added `W-7` (owner-authored): one Discord account is one Hooks user. His sentence is verbatim, confirmed as a standing rule by his selection (`dd2a337`). Checked against the mechanism, and the next-auth linking gap is recorded as his known limit (`766bd4b`). |
| 2026-11-11T10:45 | 7 | architect-hooks-016 | `A-4` corrected and extended from the plan 016 conformance pass (re-read at website `0e3d903`): the old bounds sentence, "Bounds are constants in `~/constants`", described one home where the tree has two; it now names both and why, and adds the env-free import closure of `limits.tsx` with its executed check (plan 016 AF-1, AF-4). Agent-designed; no selection of his shaped it. |
| 2026-11-11T10:50 | 8 | architect-hooks-016 | Added `A-6` (agent-designed): the editor persists its own message through one step, `useApiMethods` `persist`, which leaves the editor holding what it stored. Read at website `0e3d903`, routed by `retrospectives/fix-website-save-gate-embeds-retrospective.md`. Shaped by his selection 15, which is quoted as the option text he saw; the mode limb is steering's ruling. |
| 2026-11-11T14:22 | 9 | architect-hooks-016 | `A-4` reconciled from the plan 016 implementation (release tree website `395510e`). Adds the one-sided-bound clause (plan 016 AF-4): `MAX_COMPONENT_DESCRIPTION_LENGTH` is read by the editor inputs and the send check and not by the schema. That is his selection 19, cited verbatim as its authority, and the clause states no intent of his beyond the option he chose. The env-free probe was re-run at `395510e` (exit 0). Agent-designed. |
| 2026-11-18T23:33 | 10 | architect-hooks-017 | Added `A-7` (browser storage: one shared helper, four typed keys, one reader of the draft key) and `A-8` (the editor's providers sit below the message layout's header and sidebar), both agent-designed, read at website `1ad625e` in the plan 017 conformance pass (AF-4, AF-5). No selection of his shaped them. |
| 2026-11-19T08:41 | 11 | architect-hooks-017 | `A-7` and `A-8` restated from the plan 017 implementation at the release tree `4b8db9c` (closing pass): the `messageDrafts` store, `set`'s return value and the bounds (his OQ-11 selection (a), cited as authority); `NavigationGuardProvider` and `StyledLink`'s two interception paths (his D-20 selection, cited as authority). Agent-designed. |
| 2026-11-19T18:42 | 12 | architect-hooks-017 | `A-6` extended from the plan 017 M2 implementation at the release tree `7293a35` (closing pass): `persist` records the own-save hash, and the broadcast is JSON-encoded and matched by exact string (his D-33 selection, cited as authority). The consequence gains the encoding sentence. Agent-designed. |
| 2026-11-20T01:40 | 13 | architect-hooks-fix-personal-message-access | `A-6` restated from chain `fix-personal-message-access` at website `983681c`: the broadcast follows only a save that updates the existing row (`upsertMessage` triggers Pusher on the owner-scoped update path only). Agent-designed; no owner wording involved. |
| 2026-11-20T03:39 | 14 | architect-hooks-018 | `A-4` gains "List bounds", read at website `7923a1d` in the plan 018 conformance pass: the inline `.max()` form, its zod 3.22.4 consequence for the issue count, and the `satisfies` lock on the input type (AF-1). Agent-designed. No selection of his shaped it. Plan 018 M1's form is restated here from its implementation. |
| 2026-11-20T06:12 | 15 | architect-hooks-018 | `A-4` "List bounds" restated from plan 018's release tree (website `969d92a`, unreleased; closing pass). It names the three shared forms in `shapes.ts` (`boundedArray`, `isolatedUnion`, `cappedInput`), the bound homes (`MAX_ALLOWED_MENTION_IDS`, `MAX_RECENT_MESSAGE_IDS`, the `parse` tuple), and four consequences a later change must carry. `master` (`7923a1d`) keeps the inline `.max()` form until the release. Agent-designed; his D-9 (the error cap) is cited as its authority, an option agents composed. Process fact: the stamp gate refused this row's first write, which carried a typed, future-dated minute; it was rewritten with the `date -u` minute. |
| 2026-11-20T13:42 | 16 | architect-hooks-018 | `A-4` "List bounds" restated from website `master` `d1bb9b0` (plan 018's release, 2026-11-20T08:07:52Z; release reconciliation). The three shared forms and the `zod` 3.22.4 pin are production; the inline `.max()` form is stated as the reason for them, with no list on `master` taking it. Agent-designed mechanism, landed by the architect. |
| 2026-11-23T16:00 | 17 | architect-019 | Added `A-9` (agent-designed), read at website `af3d95a` in the plan 019 conformance pass: markdown parsing reaches components only through `MarkdownProvider` and `src/utils/markdown/index.tsx`, and Discord-measured expected values are frozen as typed literal helpers. His D-6 selection is cited as the plan's authority, not as intent. |
| 2026-11-23T17:50 | 18 | architect-019 | Added `A-10` (agent-designed), read at website `af3d95a` in the plan 019 delta pass on revision 6 (CF-13): Discord timestamps render in `MarkdownTimestamp`, with react-aria's locale through dayjs and UTC before mount. The reason given for the UTC rule is marked an inference. No selection of his shaped it. |
| 2026-11-23T17:55 | 19 | architect-019 | `A-10` gains the effective-locale sentence from the plan 019 delta pass on revision 7 (CF-14). dayjs's locale in effect is not always react-aria's tag, and the consequence now names `dayjs.locale()`. Run on dayjs 1.11.7. Agent-designed. |
| 2026-11-23T18:00 | 20 | architect-019 | `A-10` picker sentence corrected (plan 019 delta pass on revision 8). It said the map's keys build the picker, which left out the separate `R` button (`MarkdownTimestamp.tsx` lines 115-122 at `af3d95a`). The picker offers the six keys plus `R`. Agent-designed. |
| 2026-11-24T04:02 | 21 | architect-019 | `A-9` gains "Which expected values are frozen", read at website chain commit `2e36107` (unreleased) in the plan 019 delta pass on revision 13 (CF-21). Fetched-source outputs are frozen JSON, and the pinned-engine helper runs live offline. Agent-designed. No selection of his shaped it. |
| 2026-11-24T04:06 | 22 | architect-019 | Added `A-11` (agent-designed), read at website chain commit `2e36107` (unreleased) in the plan 019 delta pass on revision 14 (CF-22, CF-23): editor behaviour is added by wrapping editor methods in `withNormalizeNode`, key gestures are in `onKeyDown`, and Enter and paste meet at `split_node`. His D-22 selection is cited as authority for the quote behaviour, not as intent. |
| 2026-11-26T02:42 | 23 | architect-hooks-020 | Added `A-12` (agent-designed), read at website `48eb60a` in the plan 020 conformance pass (AF-2): the editor's rendered class names are read by `markdown.scss` and by the lint whitelist, outside the editor. No selection of his shaped it. `A-11` is not restated at `48eb60a`; plan 020 replaces its mechanism, and its restatement or retirement is that chain's closing pass. |
| 2026-11-26T06:17 | 24 | architect-hooks-020 | `A-12` gains the emoji image's class `discord-visualizer__emoji` and its stylesheet, read at website `48eb60a` (plan 020 QAF-13, delta pass on revision 4). Agent-designed. |
| 2026-11-27T13:28 | 25 | architect-hooks-020 | `A-11` restated in place from website `e97cc3b` (plan 020's release tree, unreleased), plan 020's closing pass. The mechanism it described at `2e36107` and `48eb60a` (`withNormalizeNode.ts`, structure rebuilt from `apply` and `normalizeNode`; `codeBlock` as an element type; `empty`) is gone at `e97cc3b` (`git cat-file -e`: absent). It now names `withPasses.ts`: one builder shared by load and edit, the passes on `onChange`, the history flag, the carry on `insertBreak` and `insertSoftBreak`, fragment insertion off, and the `setFragmentData` wrapper. The consequence keeps its two sentences and gains the passes rule and the undo rule (plan 020 AF-1, AF-5, AF-7, AF-8, AF-9). Agent-designed; his selections D-2, D-3 and 019's D-22 are cited as authority. |
| 2026-11-28T03:40 | 26 | architect-hooks-020 | `A-11` re-read at website `4dcbf7d`, plan 020's release tree after its UAT fix round (second closing pass). It gains the emoji element's `isSelectable` override, `onClick.ts`, and the text reported from `onValueChange` (`changeValue`); `utils/onChange.ts` is gone. The consequence gains the reporting rule (UAT-2, D-11). Agent-designed; his selections D-12 and D-13 are cited as authority. |
| 2026-11-28T04:24 | 27 | architect-hooks-020 | `A-11` reconciled to website `master` `4dcbf7d`, plan 020's release (2026-11-28T04:16:44Z): the grade line names the released tree, which equals the release tree row 26 read (`git ls-remote origin master`), so the mechanism is unchanged. Handoff d7d4ca5c. |
