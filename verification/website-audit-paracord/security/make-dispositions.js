// usage: node make-dispositions.js <keys.tsv from merge-by-key.js> <out dispositions.json> <out summary.txt>
// Builds the disposition of every undispositioned advisory key from the judgements below, in the
// schema of tools/website-dependency-audit.js --help, and fails unless the judged keys are exactly
// the keys in the tsv and every installed version of each key is named.
const fs = require('fs');
const [,, keysPath, outJson, outSummary] = process.argv;

const SITE = "paracord's Api (src/utils/discord.ts getApi)";
const SIX = 'the six calls the site makes through ' + SITE;
const SIX_CAP = 'The six calls the site makes through ' + SITE;

// --- axios 0.21.4: one reason for every key that lists it
const AX021 = "Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it.";

// --- axios 1.6.2, the copy that runs: reasons an advisory's precondition is absent
const AX_ABSENT = {
  'GHSA-8hc4-vh64-cxmj': "Needs a request url that starts with //, which this version reads as protocol-relative. Every url " + SITE + " hands axios is the baseURL https://discord.com/api/v10 plus a path the site starts with the literal guilds/ or channels/ (six GET call sites, src/utils/redis/index.ts and src/server/api/routers/message.ts).",
  'GHSA-jr5f-v2jv-69x6': "Needs an absolute url, which overrides baseURL and would carry the bot token to another host. Every url " + SITE + " hands axios is a path the site starts with the literal guilds/ or channels/, so none is absolute and the token goes only to discord.com.",
  'GHSA-4hjh-wcwx-xvwj': "Needs a data: URL. The scheme and host of every request are the constant https://discord.com/api/v10 (paracord Api baseURL); site input fills only id segments of a path that starts with the literal guilds/ or channels/.",
  'GHSA-3p68-rc4w-qgx5': "Needs a request to an attacker-chosen loopback alias that a NO_PROXY rule was meant to keep off a proxy. The only host this axios is asked for is the constant discord.com (paracord Api baseURL), and paracord configures no proxy.",
  'GHSA-pmwg-cvhr-8vh7': "Needs a request to an attacker-chosen loopback address that a NO_PROXY rule was meant to keep off a proxy. The only host this axios is asked for is the constant discord.com (paracord Api baseURL), and paracord configures no proxy.",
  'GHSA-m7pr-hjqh-92cm': "Needs a request to an attacker-chosen loopback alias that a NO_PROXY rule was meant to keep off a proxy. The only host this axios is asked for is the constant discord.com (paracord Api baseURL), and paracord configures no proxy.",
  'GHSA-p92q-9vqr-4j8v': "Needs an authenticated proxy and an origin the attacker controls that redirects. paracord configures no proxy and the only origin is the constant discord.com (paracord Api baseURL). The serving host's proxy environment variables were not read.",
  'GHSA-j5f8-grm9-p9fc': "Needs an authenticated proxy and an origin the attacker controls that redirects. paracord configures no proxy and the only origin is the constant discord.com (paracord Api baseURL). The serving host's proxy environment variables were not read.",
  'GHSA-hfxv-24rg-xrqf': "The regular expression is built only where axios reads document.cookie, in a browser. This copy runs on the server through the Node http adapter, and paracord never sets an XSRF cookie name.",
  'GHSA-xx6v-rp6x-q39c': "The XSRF token logic runs only in axios's browser adapter. This copy runs on the server through the Node http adapter, which reads no cookie.",
  'GHSA-43fc-jf86-j433': "Needs a request config object whose keys an attacker supplies (an own __proto__ key from JSON.parse). The config is built by paracord's ApiRequest config getter with six fixed keys; site input reaches only id segments of the url.",
  'GHSA-42h9-826w-cgv3': "Needs FormData with attacker-chosen field names sent through axios or passed to axios.formToJSON. " + SIX_CAP + " are GETs with no body, and nothing calls formToJSON.",
  'GHSA-pmv8-rq9r-6j72': "Needs FormData with attacker-chosen field names sent through axios or passed to axios.formToJSON. " + SIX_CAP + " are GETs with no body, and nothing calls formToJSON.",
  'GHSA-445q-vr5w-6q77': "Needs a multipart body holding a Blob or File whose type an attacker sets. " + SIX_CAP + " are GETs with no body.",
  'GHSA-62hf-57xw-28j9': "Needs deeply nested request data or params for axios to serialise. " + SIX_CAP + " are GETs with no body and no params.",
  'GHSA-5c9x-8gcm-mpgx': "Needs a streamed request body, maxRedirects: 0 and a caller relying on maxBodyLength. " + SIX_CAP + " are GETs with no body, and paracord sets neither option.",
  'GHSA-xhjh-pmcv-23jw': "Needs query params with attacker-chosen values for axios to serialise. paracord passes params: undefined on " + SIX + "; ids go in the path.",
  'GHSA-vf2m-468p-8v99': "Needs responseType: 'stream' and a caller relying on maxContentLength. paracord sets neither; the responses are buffered JSON from discord.com.",
  'GHSA-3w6x-2g7m-8v23': "The installed 1.6.2 has no parseReviver read (grep -cF parseReviver dist/node/axios.cjs: 0); its default transformResponse calls JSON.parse(data) with one argument.",
  'GHSA-w9j2-pvgh-6h63': "The gadget is mergeConfig's `prop in config2` test for validateStatus. paracord puts validateStatus: null on every request as an own key (ApiRequest config getter), so the own value is taken and the prototype is never consulted; paracord judges the status itself.",
  'GHSA-7q8q-rj6j-mhjq': "Needs the caller to pass a nested option object such as auth: {} or paramsSerializer: {}. paracord passes neither (ApiRequest config getter: method, url, data, headers, params, validateStatus).",
  'GHSA-9fr6-4gfg-395g': "Needs a request on axios's default instance that has no method of its own. paracord uses its own axios.create instance and sets method on every request (ApiRequest config getter).",
  'GHSA-j8rh-479h-cp32': "Needs a request interceptor that returns a new config object without headers. paracord's one request interceptor (Api.createWrappedRequestMethod) returns the config object it was given.",
};

// --- axios 1.6.2: gadgets whose read runs on the site's Discord requests
const COND_HEAD = "Runs on the server each time the site asks Discord for a guild, a channel, a webhook list or a message with the bot token, through " + SITE + ". axios 1.6.2 builds the request config as an ordinary object (mergeConfig: const config = {}) and reads options through the prototype chain. Here: ";
const COND_TAIL = ". Harm needs Object.prototype already polluted by a different flaw in the same server process: no advisory in this audit supplies one on a loaded path, and the site's own code was not reviewed for one.";
const AX_COND = {
  'GHSA-35jp-ww65-95wh': "the Node http adapter passes config.proxy to setProxy, so an inherited proxy would carry the bot-token requests through an attacker's proxy",
  'GHSA-q8qp-cvcw-x6jj': "the Node http adapter reads config.auth, config.socketPath, config.beforeRedirect and config.insecureHTTPParser",
  'GHSA-pf86-5x62-jrwf': "the Node http adapter reads config.transport, and mergeConfig reads each option of paracord's request object (config2[prop]) through the chain, transformResponse among them",
  'GHSA-3g43-6gmg-66jw': "mergeConfig reads config2.transformResponse from paracord's plain request object, so an inherited value replaces the default response transform",
  'GHSA-898c-q2cr-xwhg': "utils merge() collects merged headers into const result = {}, so result[key] can pick up an inherited bucket",
  'GHSA-6chq-wfr3-2hj9': "the Node http adapter treats a body as a form when isFormData(data) holds and data.getHeaders is a function, then merges getHeaders() into the request headers; the site sends no body, so this also needs an inherited data and function-valued pollution",
  'GHSA-fvcv-3m26-pcqx': "header values merged from inherited properties (utils merge(), const result = {}) go into the outgoing request; whether the chain's target, a cloud metadata address, can be reached from the serving host was not established",
  'GHSA-mmx7-hfxf-jppx': "dispatchRequest's transformData reads config.data, and the Node http adapter reads config.params and config.paramsSerializer, off that object",
};

// --- follow-redirects 1.15.2: loaded, and the transport of those requests
const FR = {
  'GHSA-cxjh-pqwp-8mfp': "Loaded by axios 1.6.2 and used as the transport of " + SIX + ". Needs a Proxy-Authorization header on the request and a redirect to another host. paracord sets no such header and configures no proxy, and the only origin is the constant discord.com. The serving host's proxy environment variables were not read.",
  'GHSA-jchw-25xp-jwwc': "Loaded by axios 1.6.2 and used as the transport of " + SIX + ". Needs an attacker-chosen request URL or redirect Location that new URL() rejects. The request URL is https://discord.com/api/v10 plus a path that starts with the literal guilds/ or channels/, and a Location could only come from Discord.",
  'GHSA-r4q5-vmmm-2653': "Loaded by axios 1.6.2 and used as the transport of " + SIX + ". Needs a custom authentication header and a redirect to another domain. The bot token travels in Authorization, which this version strips on such a redirect; the other headers paracord sets are User-Agent, Content-Type, X-RateLimit-Precision and Accept-Encoding.",
};

// --- @grpc/grpc-js 1.14.3: loaded by paracord's root entry, never used
const GRPC_LOAD = "paracord's root entry requires its rpc modules, which load @grpc/grpc-js on the server. ";
const GRPC = {
  'GHSA-5375-pq7m-f5r2': GRPC_LOAD + "The advisory needs a gRPC server. Only paracord's RpcServer creates one, and the site never constructs it: it imports only Api and isApiError from paracord.",
  'GHSA-99f4-grh7-6pcq': GRPC_LOAD + "The advisory needs a gRPC client or server receiving a compressed message. A channel is opened only by Api.addRequestService or Api.addRateLimitService, which the site never calls (api.hasRequestService and api.hasRateLimitService both false after new Api(token)).",
  'GHSA-f596-whhp-79r4': GRPC_LOAD + "The advisory needs a gRPC server with method handlers. Only paracord's RpcServer creates one, and the site never constructs it: it imports only Api and isApiError from paracord.",
  'GHSA-m9gg-hp2v-232j': GRPC_LOAD + "The advisory needs a gRPC server with TLS credentials whose handlers call getAuthContext. The site constructs no gRPC server.",
};

// --- protobufjs: 7.2.4 never loaded; 7.5.4 loaded through @grpc/proto-loader
const PB724 = "Never loaded. It is paracord's own protobufjs dependency, and no file in paracord's dist names protobufjs (grep -rlF protobufjs dist: none); requiring paracord in an export of 4dcbf7d loads 0 files of it.";
const PB754_LOAD = "Loaded on the server through paracord > @grpc/proto-loader. ";
const PB754_SCHEMA = "The only schema it ever reads is its own google/protobuf/descriptor.json, at load; paracord's two .proto files are parsed only when an RPC service is created (createRequestService, createRateLimitService, addService), which the site never does.";
const PB754_DATA = "No protobuf message is ever decoded, encoded or converted: that happens only on a gRPC channel, and the site opens none (api.hasRequestService and api.hasRateLimitService both false after new Api(token)).";
const PB = {
  'GHSA-2pr8-phx7-x9h3': PB754_LOAD + "The advisory needs a schema or JSON descriptor an attacker influences. " + PB754_SCHEMA,
  'GHSA-66ff-xgx4-vchm': PB754_LOAD + "The advisory needs a descriptor an attacker influences and a toObject conversion. " + PB754_SCHEMA,
  'GHSA-685m-2w69-288q': PB754_LOAD + "The advisory needs attacker-supplied protobuf binary to decode. " + PB754_DATA,
  'GHSA-75px-5xx7-5xc7': PB754_LOAD + "The advisory's gadget is in the generated encode and decode functions, built when a message type is first encoded or decoded. " + PB754_DATA + " The one generator that runs is Type.generateConstructor, 33 calls at load from proto-loader over protobufjs's own descriptor types.",
  'GHSA-f38q-mgvj-vph7': PB754_LOAD + "The advisory needs a schema or JSON descriptor an attacker influences. " + PB754_SCHEMA,
  'GHSA-fx83-v9x8-x52w': PB754_LOAD + "The advisory needs a message constructed from an object an attacker controls. " + PB754_DATA,
  'GHSA-jggg-4jg4-v7c6': PB754_LOAD + "The advisory needs a JSON descriptor an attacker supplies. " + PB754_SCHEMA,
  'GHSA-jvwf-75h9-cwgg': PB754_LOAD + "The advisory needs a schema or JSON descriptor an attacker influences. " + PB754_SCHEMA,
  'GHSA-q6x5-8v7m-xcrf': PB754_LOAD + "The advisory needs attacker-supplied protobuf binary to decode. " + PB754_DATA,
  'GHSA-wcpc-wj8m-hjx6': PB754_LOAD + "The advisory needs attacker-supplied protobuf binary decoded and converted to JSON. " + PB754_DATA,
  'GHSA-xq3m-2v4x-88gg': PB754_LOAD + "The advisory needs a protobuf definition or JSON descriptor an attacker controls. " + PB754_SCHEMA,
};

// --- packages under pm2 that nothing loads
const PM2_AGENT = "Never loaded. Installed under paracord > pm2 > @pm2/agent > proxy-agent, which @pm2/agent requires only in src/Utility.js and src/transporters/WebsocketTransport.js, parts of its InteractorDaemon process. Requiring paracord in an export of 4dcbf7d loads two @pm2/agent files, constants.js and src/InteractorClient.js, and 0 files of ";
const SYSINFO = "Never loaded. Installed under paracord > pm2 > pm2-sysmonit, which pm2 names only in lib/API/Extra.js launchSysMonitoring (require.resolve, to start it as a pm2-managed process). The site starts no pm2 daemon and calls no pm2 method; requiring paracord in an export of 4dcbf7d loads 0 files of systeminformation. Its files are in the two server functions' file traces, so they ship, but nothing requires them.";

const d = {};
const put = (key, disp, ships, how) => { if (d[key]) throw new Error('duplicate ' + key); d[key] = { disp, ships, how }; };

const rows = fs.readFileSync(keysPath, 'utf8').trim().split('\n').slice(1).map(l => l.split('\t'));
for (const [key, , severity, , installed] of rows) {
  const [mod, ghsa] = key.split('|');
  const versions = installed.split(',');
  if (mod === 'axios') {
    const has021 = versions.includes('0.21.4'); const has162 = versions.includes('1.6.2');
    if (versions.length !== (has021 ? 1 : 0) + (has162 ? 1 : 0)) throw new Error('unexpected axios versions ' + key + ' ' + installed);
    let d162 = null; let h162 = null;
    if (has162) {
      if (AX_COND[ghsa]) { d162 = 'CONDITIONAL'; h162 = COND_HEAD + AX_COND[ghsa] + COND_TAIL; }
      else if (AX_ABSENT[ghsa]) { d162 = 'ABSENT'; h162 = AX_ABSENT[ghsa]; }
      else throw new Error('no judgement for ' + key);
    }
    if (has021 && has162) put(key, `UNLOADED 0.21.4; ${d162} 1.6.2`, 'none 0.21.4; server 1.6.2', `0.21.4: ${AX021} | 1.6.2: ${h162}`);
    else if (has021) put(key, 'UNLOADED', 'none', 'axios 0.21.4 only. ' + AX021);
    else put(key, d162, 'server', h162);
  } else if (mod === 'follow-redirects') {
    if (installed !== '1.15.2' || !FR[ghsa]) throw new Error('follow-redirects ' + key);
    put(key, 'ABSENT', 'server', FR[ghsa]);
  } else if (mod === '@grpc/grpc-js') {
    if (installed !== '1.14.3' || !GRPC[ghsa]) throw new Error('grpc ' + key);
    put(key, 'ABSENT', 'server', GRPC[ghsa]);
  } else if (mod === 'protobufjs') {
    if (installed === '7.2.4') {
      if (ghsa !== 'GHSA-h755-8qp9-cq85') throw new Error('protobufjs 7.2.4-only ' + key);
      put(key, 'UNLOADED', 'none', 'protobufjs 7.2.4 only; the 7.5.4 copy that does load is outside this advisory\'s range. ' + PB724);
    } else if (installed === '7.5.4') {
      if (ghsa !== 'GHSA-j3f2-48v5-ccww') throw new Error('protobufjs 7.5.4-only ' + key);
      put(key, 'ABSENT', 'server', 'protobufjs 7.5.4 only. ' + PB754_LOAD + 'The advisory needs .proto text an attacker influences. ' + PB754_SCHEMA);
    } else if (installed === '7.2.4,7.5.4') {
      if (!PB[ghsa]) throw new Error('protobufjs ' + key);
      put(key, 'UNLOADED 7.2.4; ABSENT 7.5.4', 'none 7.2.4; server 7.5.4', `7.2.4: ${PB724} | 7.5.4: ${PB[ghsa]}`);
    } else throw new Error('protobufjs versions ' + key + ' ' + installed);
  } else if (mod === '@protobufjs/utf8') {
    if (installed !== '1.1.0') throw new Error(key);
    put(key, 'ABSENT', 'server', 'Loaded on the server by protobufjs 7.5.4 (paracord > @grpc/proto-loader). The advisory needs attacker-supplied protobuf binary decoded through this decoder. ' + PB754_DATA);
  } else if (mod === 'pm2') {
    if (installed !== '5.3.0') throw new Error(key);
    put(key, 'ABSENT', 'server', "paracord's root entry requires pm2 (clients/Paracord/ShardLauncher.js), so pm2 5.3.0 and its lib/tools/Config.js load on the server. The slow expression is reached only when pm2 validates an app configuration it is asked to start, and only paracord's ShardLauncher asks; the site imports only Api and isApiError from paracord, and no file under src or bot names pm2.");
  } else if (mod === 'semver') {
    if (installed !== '6.3.0') throw new Error(key);
    put(key, 'UNLOADED', 'none', "Never loaded. The 6.3.0 copy is installed under paracord > pm2 > @pm2/io, which pm2 requires only in lib/API/Serve.js and lib/ProcessUtils.js, files that run inside processes pm2 launches. Requiring paracord in an export of 4dcbf7d loads semver 7.5.4 for pm2 itself and 0 files of 6.3.0.");
  } else if (mod === 'systeminformation') {
    if (installed !== '5.21.18') throw new Error(key);
    put(key, 'UNLOADED', 'none', SYSINFO);
  } else if (mod === 'basic-ftp') {
    if (installed !== '5.0.3') throw new Error(key);
    put(key, 'UNLOADED', 'none', PM2_AGENT + 'basic-ftp (reached through pac-proxy-agent > get-uri).');
  } else if (mod === 'ip') {
    if (installed !== '1.1.8,2.0.0') throw new Error(key);
    put(key, 'UNLOADED', 'none', PM2_AGENT + 'ip: neither 1.1.8 (through pac-proxy-agent > pac-resolver) nor 2.0.0 (through socks-proxy-agent > socks).');
  } else throw new Error('unjudged module ' + key);
}

// every judgement table entry must have been used
const used = new Set(Object.keys(d).map(k => k.split('|')[1]));
for (const t of [AX_ABSENT, AX_COND, FR, GRPC, PB]) for (const g of Object.keys(t)) if (!used.has(g)) throw new Error('judgement for an advisory not in the audit: ' + g);
const allowed = /^(REACHED|CONDITIONAL|ABSENT|HOST|BUILD|UNLOADED|DEV)( \S+(; (REACHED|CONDITIONAL|ABSENT|HOST|BUILD|UNLOADED|DEV) \S+)+)?$/;
for (const [k, v] of Object.entries(d)) { if (!allowed.test(v.disp) || !v.how || !v.ships) throw new Error('bad entry ' + k); }
if (Object.keys(d).length !== rows.length) throw new Error('key count ' + Object.keys(d).length + ' != ' + rows.length);

const sorted = {}; for (const k of Object.keys(d).sort()) sorted[k] = d[k];
fs.writeFileSync(outJson, JSON.stringify(sorted, null, 2) + '\n');

const sev = Object.fromEntries(rows.map(r => [r[0], r[2]]));
const table = {}; const order = ['critical', 'high', 'moderate', 'low'];
for (const [k, v] of Object.entries(sorted)) { const t = table[v.disp] || (table[v.disp] = { critical: 0, high: 0, moderate: 0, low: 0, n: 0 }); t[sev[k]]++; t.n++; }
const lines = ['disposition\tcritical\thigh\tmoderate\tlow\tkeys'];
const tot = { critical: 0, high: 0, moderate: 0, low: 0, n: 0 };
for (const disp of Object.keys(table).sort()) { const t = table[disp]; lines.push([disp, ...order.map(o => t[o]), t.n].join('\t')); for (const o of [...order, 'n']) tot[o] += t[o]; }
lines.push(['All', ...order.map(o => tot[o]), tot.n].join('\t'));
const byMod = {}; for (const [k, v] of Object.entries(sorted)) { const m = k.split('|')[0]; (byMod[m] || (byMod[m] = {}))[v.disp] = ((byMod[m] || {})[v.disp] || 0) + 1; }
lines.push('', 'module\tdisposition\tkeys');
for (const m of Object.keys(byMod).sort()) for (const disp of Object.keys(byMod[m]).sort()) lines.push([m, disp, byMod[m][disp]].join('\t'));
lines.push('', 'keys with a CONDITIONAL or REACHED version:');
for (const [k, v] of Object.entries(sorted)) if (/REACHED|CONDITIONAL/.test(v.disp)) lines.push(`${k}\t${sev[k]}\t${v.disp}`);
fs.writeFileSync(outSummary, lines.join('\n') + '\n');
console.log(JSON.stringify({ keys: Object.keys(sorted).length, bytes: fs.statSync(outJson).size }));
