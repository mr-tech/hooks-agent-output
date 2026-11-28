---
UUID: 54673438
Status: Open
Status-Detail: "Three items no plan has discharged: the generic failure toast on a refused send (research F-14); a File component's upload path (with removing File from the add menu); and, added 2026-11-28 on the owner's word, uploading images into a Components V2 message (media gallery items and section thumbnails) as attachment:// files. None blocks plan 016."
Owning-Stage: planner (the next website effort scoped after the owner's rulings below); the owner rules whether each item is planned
Review-Trigger: "when the owner rules on plan 016's Exclusions X-1 or X-2, or schedules item 3; when src/utils/sendWebhook.ts (its toast or its attachment loop), the File component's editor or add-menu entry, MediaGalleryEditor.tsx, ThumbnailEditor.tsx or ImageUploader.tsx is next edited; when a user reports a send failing with only the generic toast, or asks to upload an image into a component message; or when the existing-items queue of his prompt-2 ruling is done (steering/queue-hooks-rulings.md, selections 1 to 4) and new feature work is next planned"
---

# Handoff — the generic send-failure toast, a File upload path, and image uploads in V2 messages

**Raised:** 2026-11-11, by `planner-hooks-new` (plan 016, revision 1, Exclusions X-1 and X-2).

## Item 1 — a refused send tells the user nothing specific (X-1)

Research `research/closed/components-v2-send-validity-2026-11-11.md` F-14, a code read at website
`6d78b19`: `sendWebhook` (`src/utils/sendWebhook.ts`) throws on any non-200 status, and its toast
reads "Failed to send message. Please try again or contact support." Discord's error body goes to
`console.error` only. Re-read by the planner at `0e3d903` (`sendWebhook.ts`, the `toast.promise`
call): unchanged.

Plan 016 makes the send check refuse the measured refusal class before Send, so the toast is reached
less often. It is still reached by every refusal outside that class (plan 016's ledger residue). The
scoping determination (`steering/queue-hooks-rulings.md`, block "2026-11-11T09:17Z") put this out of
scope.

## Item 2 — a File component cannot be sent from the website (X-2)

Research F-7: Discord refused a File component in all three forms the website can produce. Plan
016 refuses any message holding a File (its D-11). Making a File sendable (an upload path) and
removing File from the add menu are new product work. The owner's typed ruling of 2026-11-11
(prompt 2) holds them: "this new stuff is planned after the existing items are handled". Until
then, a user can add a File component and the send page refuses the message with a reason.

## Item 3 — an image in a Components V2 message can only be a link

**Added:** 2026-11-28, on the owner's word ("write a handoff for hooks.gg to add support for what would
be needed to attach them"), from a session preparing Statbot's Discord announcements (the Statbot
record's `/usr/local/bin/statbot/agent-output/user-files/emoji-announcement/RESUMPTION.md`).

**What is seeded.** A user can put an image in a Components V2 message only as a public URL. The work
is to let a user pick an image file for each place a V2 message shows one, and have the send attach
it:

- **Media gallery items** (`type: 12`, `items[].media.url`) and **section thumbnails**
  (`type: 11`, `media.url`), at any depth (inside containers and sections), get an upload control
  beside their URL field. A chosen file is held in the message as a `data:` URL, as embed images
  already are.
- **`sendWebhook`** walks `components` recursively the way it walks `embeds`: each `data:` media URL
  becomes a multipart part `file[n]` (the key the embed loop already uses) with a unique filename, and the media URL becomes
  `attachment://<filename>`. The request keeps `?with_components=true` and sends `payload_json`.
  Discord's webhook execute and edit take `attachment://` in V2 media fields
  (docs.discord.com/developers/resources/webhook; the component reference's Unfurled Media Item).
- **A File component** (`type: 13`, `file.url`, which must be `attachment://`) gets the same upload
  path, which is item 2's upload path; item 2's removal of File from the add menu falls away if this
  lands. Item 2 and item 3 are one upload mechanism.
- **Edits** (the PATCH path, `oldMessage`): an image already attached to the message is kept by
  listing it in `attachments` by id; a new one is uploaded as above. What a stored or reloaded message
  holds for an uploaded image (the `data:` URL, or Discord's returned CDN URL through
  `discordResponseToMessage`) is a planning decision: Discord's attachment CDN URLs are signed and
  expire, so a reloaded message must not silently carry an expiring URL into its next send.
- **Limits to respect:** Discord's per-file and per-request size limits, and the stored message's size
  if a `data:` URL is saved with it.

**Why it is wanted.** Statbot's announcements are V2 messages built in Hooks.gg. Their images had to
be hosted on a site of their own (`docs.statbot.net/img/announcements/…`), because an attachment link
from another message expires and Hooks.gg cannot attach a file to a V2 message.

**Evidence** (website `master` at `4dcbf7d`, read 2026-11-28):

- `src/utils/sendWebhook.ts` lines 43–65: the only attachment code. It converts `data:` URLs in
  `embeds[].author.icon_url`, `thumbnail.url`, `image.url` and `footer.icon_url` to `file[n]` parts
  and `attachment://` names. It never reads `message.components`.
- `MediaGalleryEditor.tsx:62` and `ThumbnailEditor.tsx:80` (`src/components/DiscordMessageEditor/
  components/ComponentEditors/`): a URL text field each (`placeholder="https://example.com/image.png"`),
  no upload control. `FileEditor.tsx:77`: a text field with `placeholder="attachment://filename.png"`,
  nothing behind it that uploads.
- No UI path makes a `data:` image today: `src/components/ImageUploader.tsx` (the embed image dialog)
  takes a URL (`inputMode='url'`), and the clipboard-paste handler that read an image with
  `FileReader.readAsDataURL` is commented out (`src/utils/hooks/index.ts` around line 223). So the
  embed branch of `sendWebhook` may be reachable only from imported or stored JSON; planning should
  confirm that before building on it.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-11T10:32 | planner-hooks-new | Created at plan 016 revision 1. |
| 2026-11-11T10:38 | steering-queue-hooks | The owner ruled on X-1 (this handoff's first trigger): the toast stays out of plan 016 and stays carried here, "Agent: keep it out (Recommended)" (plan 016 D-12; rulings block "2026-11-11T10:38Z — selections 21 and 22"). X-2 was not asked again; his prompt-2 ruling holds it. Stays Open. |
| 2026-11-28T10:31 | statbot emoji-announcement session | Item 3 added on the owner's word: uploading images into a Components V2 message. Carried here, not in a second handoff, because it is item 2's upload mechanism extended to media galleries and thumbnails. Status-Detail and Review-Trigger restated to cover it. Stays Open. |
