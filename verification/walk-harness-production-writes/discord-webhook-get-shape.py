#!/usr/bin/env python3
"""Read the shape of Discord's "Get Webhook with Token" answer, GETs only, printing no token.

Usage: python3 -I discord-webhook-get-shape.py <out file>

Lists the webhooks of the agents' test-server channel with the test bot (the channel and guild of
verification/016/corpus/resend.py, lines 22-23), takes the first one that carries a token, and GETs
https://discord.com/api/v10/webhooks/<id>/<token> with no Authorization header: the read the walk harness
makes before a Discord webhook write. Also GETs the same id with a wrong token, and an id that does not
exist. Writes each answer's status, its sorted key names, and whether guild_id equals the test guild, to
<out file>. No token, and no value but the ids, the status and the guild comparison, is written.
"""
import json
import sys
import urllib.error
import urllib.request

GUILD = "1566742402180456559"
CHANNEL = "1566742403195469906"
API = "https://discord.com/api/v10"
UA = "DiscordBot (https://hooks.gg, 1.0) walk-harness-webhook-shape"
TOKEN_FILE = "/home/dev/.claude-credentials/test_bot_token"


def get(path, bot=None):
    headers = {"User-Agent": UA}
    if bot:
        headers["Authorization"] = f"Bot {bot}"
    req = urllib.request.Request(API + path, headers=headers, method="GET")
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.status, json.loads(r.read() or b"null")
    except urllib.error.HTTPError as e:
        body = e.read()
        try:
            return e.code, json.loads(body or b"null")
        except ValueError:
            return e.code, None


def shape(body):
    if isinstance(body, dict):
        return sorted(body.keys())
    return type(body).__name__


out = sys.argv[1]
bot = open(TOKEN_FILE).read().strip()
lines = []
st, ch = get(f"/channels/{CHANNEL}", bot)
lines.append(f"GET /channels/<test channel> (bot): {st}; guild_id is the test guild: {isinstance(ch, dict) and ch.get('guild_id') == GUILD}")
assert st == 200 and ch.get("guild_id") == GUILD, "channel guard failed"
st, hooks = get(f"/channels/{CHANNEL}/webhooks", bot)
lines.append(f"GET /channels/<test channel>/webhooks (bot): {st}; {len(hooks)} webhook(s); with a token: {sum(1 for h in hooks if h.get('token'))}")
hook = next(h for h in hooks if h.get("token"))
wid, wtok = hook["id"], hook["token"]
del bot
st, body = get(f"/webhooks/{wid}/{wtok}")
lines.append(f"GET /webhooks/{wid}/<token> (no auth): {st}; keys {shape(body)}")
if isinstance(body, dict):
    lines.append(f"  guild_id type {type(body.get('guild_id')).__name__}; equals the test guild: {body.get('guild_id') == GUILD}; id equals: {body.get('id') == wid}; type {body.get('type')}")
st, body = get(f"/webhooks/{wid}/{'x' * len(wtok)}")
lines.append(f"GET /webhooks/{wid}/<wrong token> (no auth): {st}; keys {shape(body)}; code {body.get('code') if isinstance(body, dict) else None}")
st, body = get(f"/webhooks/1/{'x' * 68}")
lines.append(f"GET /webhooks/1/<made-up token> (no auth): {st}; keys {shape(body)}; code {body.get('code') if isinstance(body, dict) else None}")
text = "\n".join(lines) + "\n"
assert wtok not in text
open(out, "w").write(text)
print(text, end="")
