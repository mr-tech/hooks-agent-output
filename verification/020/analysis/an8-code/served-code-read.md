# Served-code read: curly quotes and spellcheck in the message box

Source: https://discord.com/app, BUILD_NUMBER 681034 (as stated in app.html). 364 preloaded scripts named by the page (`grep -c .` over the list), 366 files in the directory incl. app.html and list.txt; 17,763,509 bytes (`du -sb`). Limit: only scripts the page preloads were fetched; lazily loaded chunks are not covered. Read as text only (grep / python -I); nothing executed. Hashes in names: web.fce32372e0848f7d.js (main), 564996.6fc04b58dc2ab5b6.js (Slate core + slate-react), 240406.9249439b2436496b.js (lodash), 698610.174da93ccb01bd4a.js (UI locale strings).

Module locations: Slate core `getDirtyPaths` and slate-react `data-slate-editor` are both in 564996.*. `insertFragmentData` is in 564996.* (slate-react's own, offset 5263 and 55999) and in web.* (the message-box editor builder, offset ~5310398, module containing `nativeMarkdownSyntax` / `insertFragmentData` / insertTextData, history, deleteBackward wrappers). Module ids are only partly determinable from minified text; where stated they are read from the `NNNN(e,t,n){` header.

## Question 1 - curly quotes

Searches (all 366 files): raw characters U+2018/2019/201C/201D (zero hits - the bundles are ASCII, non-ASCII is stored as escapes); escapes \uXXXX in both cases and \u{XXXX}; \x91-\x94; charCode/fromCharCode/codePointAt within 60 chars of 8216/8217/8220/8221/0x2018..; HTML entities. 19 hits total, raw list in served-code-hits.txt. Hits fall in these groups.

### 1a. Slate word-boundary regex (564996.*, offset 59637) - not a rewrite
Slate core's word-distance logic; `A=/['\u2018\u2019]/` marks apostrophe-like characters that may sit inside a word (the character is kept; used only to compute cursor/delete-word distance).
```
29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E3B\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]/,A=/['\u2018\u2019]/,F=function(e){for(var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],r=0,u=!1;e.length>0;){var n=p(e,t),[a,o]=m(e,n,t);if(w(a,o,t))u=!0,r+=n;else if(u)break;else r+=n;e=o}return r},m=(e,t,r)=>{if(r){var u=e.length-t;return[e.slice(u,e.length),e.slice(0,u)]}return[e.slice(0,t),e.slice(t)]},w=function e(t,r){var u=arguments.length>2&&void 0!==arguments[2]&&arguments[2];if(g.test(t))return!1;if(A.test(t)){var n=p(r,u),[a,o]=m(r,n,u);if(e(a,o,u))return!0}return!E.test(t)},b=function*(e){for(var t=e.length-1,r=0;r<e.length;r++){var u=e.charAt(t-r);if(x(u.charCodeAt(0))){var n=e.charAt(t-r-1);if(y(n.charCodeAt(0))){yield n+u,r++;continue}}yield u}},y=e=>e>=55296&&e<=56319
```

Reading: affects ctrl+arrow / ctrl+delete distance only. Text unchanged.

### 1b. Confusables table (web.*, module 209034, offset 12520803..; hit offsets 12527756-12528298)
A JSON map (homoglyph to ASCII skeleton): `"\u2018":"'","\u2019":"'","\u201B":"'" ... "\u201C":"''","\u201D":"''"`.
```
u155A","\u1568":"\xb7\u1567","\u18B3":"\xb7\u18B1","\u18B6":"\xb7\u18B4","\u18B9":"\xb7\u18B8","\u18C2":"\xb7\u18C0","\uA830":"\u0964","\u0965":"\u0964\u0964","\u1C3C":"\u1C3B\u1C3B","\u104B":"\u104A\u104A","\u1AA9":"\u1AA8\u1AA8","\u1AAB":"\u1AAA\u1AA8","\u1B5F":"\u1B5E\u1B5E","\uD802\uDE57":"\uD802\uDE56\uD802\uDE56","\uD805\uDC4C":"\uD805\uDC4B\uD805\uDC4B","\uD805\uDE42":"\uD805\uDE41\uD805\uDE41","\uD807\uDC42":"\uD807\uDC41\uD807\uDC41","\u1C7F":"\u1C7E\u1C7E","\u055D":"\'","\uFF07":"\'","\u2018":"\'","\u2019":"\'","\u201B":"\'","\u2032":"\'","\u2035":"\'","\u055A":"\'","\u05F3":"\'","`":"\'","\u1FEF":"\'","\uFF40":"\'","\xb4":"\'","\u0384":"\'","\u1FFD":"\'","\u1FBD":"\'","\u1FBF":"\'","\u1FFE":"\'","\u02B9":"\'","\u0374":"\'","\u02C8":"\'","\u02CA":"\'","\u02CB":"\'","\u02F4":"\'","\u02BB":"\'","\u02BD":"\'","\u02BC":"\'","\u02BE":"\'","\uA78C":"\'","\u05D9":"\'","\u07F4":"\'","\
```

Its only consumer (the only `n(209034)` in the corpus) is module 23339, function `S8` (a lazy require inside it):
```
n(e){return s(a(e)+1)},ZY:14200704e5,gg:class{seq;constructor(){this.seq=0}next(){if(this.seq>4095)throw Error(`Snowflake sequence number overflow: ${this.seq}`);return this.seq++}willOverflowNext(){return this.seq>4095}reset(){this.seq=0}},uL:a,z:s})},23339(e,t,n){"use strict";var i=n(621466);let r=/[\u0300-\u036f]/g,a=/[\uD800-\uDBFF][\uDC00-\uDFFF]/,s=null==String.prototype.normalize?e=>e:e=>e.normalize("NFD").replace(r,"").normalize("NFC"),l=null==String.prototype.normalize?e=>e:function(e){let t=n(209034),i="";return[...e.normalize("NFD")].forEach(e=>{i+=t[e]??e}),i.normalize("NFD").toLocaleLowerCase()};n.d(t,{xI:()=>i.xI},{$G:function(e){return null==e?"":`${e.charAt(0).toUpperCase()}${e.slice(1)}`},EJ:function(e,t){let n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"\u2026";if(null==e||null==t)return"";if(e.length>t){let i=a.test(e)?[...e].slice(0,t-n.length).join(""):e.substring(0,t-n.length);return`${i.replace(/[\s.]+$/,"")}${n}`}return e},S8:l,oN:function(e){return 
```

Reading: S8 is a text normalisation (NFD, confusable map, lower-case) for matching/search; it returns a comparison key, it does not mutate message text. 24 textual occurrences of "S8" exist in main; I did not trace each caller (S8 is a name that is likely reused by other modules). Not on the editor insert/paste/load/send path as read (the editor module, offset 5310398 onwards, does not require 209034 or 23339 in the stretch I read - see 1f).

### 1c. Search possessive stripper (web.*, module 697530, offset 4312006)
`function o(e){return e.replace(/('|\u2019|\uFF07)(s|S)$/,"")}` - strips a trailing 's / 's from a word for a search index (word list of stop-words beside it). Search/highlight text normalisation; not the message box.
```
7530(e,t,n){"use strict";n.d(t,{wG:()=>A,th:()=>_,q$:()=>E}),n(321073);var i=n(435558),r=n.n(i);n(309613);var a=n(83956);function s(e){return(0,a.W)(e)}let l=new Set(["a","an","and","are","as","at","be","but","by","for","if","in","into","is","it","no","not","of","on","or","such","that","the","their","then","there","these","they","this","to","was","will","with"]);function o(e){return e.replace(/('|\u2019|\uFF07)(s|S)$/,"")}function d(e){return e.toLowerCase()}function c(e){return l.has(e)}function u(e){return 0===e.length}function _(e){let t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],n=e.length>=3&&e.length<=12;return{words:new Set(r()(e.split(/\W+/)).map(o).reject(u).map(d).reject(c).map(s).value()),supportPartialMatches:n&&t}}function E(e,t){let{words:n,supportPartialMatches:
```


### 1d. Lodash word splitter (240406.*, offsets 157006, 172012, 178281)
`i=RegExp("['\u2019]","g")` and `"['\u2019]"` inside lodash's createCompounder / unicode-word regex: removes apostrophes before camel/kebab-casing identifiers. Library code (lodash `words`/`camelCase`).
```
{return function(t,n,r){for(var a=-1,o=Object(t),i=r(t),u=i.length;u--;){var l=i[e?u:++a];if(!1===n(o[l],l,o))break}return t}}},585946(e,t,n){var r=n(364255),a=n(261277),o=n(285049),i=n(762479);e.exports=function(e){return function(t){var n=a(t=i(t))?o(t):void 0,u=n?n[0]:t.charAt(0),l=n?r(n,1).join(""):t.slice(1);return u[e]()+l}}},240628(e,t,n){var r=n(437791),a=n(623997),o=n(199846),i=RegExp("['\u2019]","g");e.exports=function(e){return function(t){return r(o(a(t).replace(i,"")),e,"")}}},753(e,t,n){var r=n(548178),a=n(667349),o=n(473951);e.exports=function(e){return function(t,n,i){var u=Object(t);if(!a(t)){var l=r(n,3);t=o(t),n=function(e){return l(u[e],e,u)}}var s=e(t,n,i);return s>-1?u[
```


### 1e. Locale/strings
- 698610.* (offsets 1074479, 1075375, 1076395, 1078328, 1078346): per-locale "remove tag" description strings that contain quotation marks as typed punctuation (de-DE, fr-FR, lt, zh-CN). Display text.
- web.* offsets 12425966/12425993: `SELF_XSS_HEADER`/`SELF_XSS_LINE_1` strings with an apostrophe (there\u2019s). Display text.
- web.* offsets 659855/659867: `LISTBOX_EMPTY_STATE_WITH_QUERY:e=>`No results for \u{2018}${e}\u{2019}``, a quotation in a message label.
Display text only; nothing about input.

### 1f. The editor insert/paste path
In the message-box editor builder (web.*, module containing `nativeMarkdownSyntax`, from offset 5310398), wrappers for insertTextData/insertText/deleteBackward were read: the paste path is `t.insertTextData=e=>{let n=e.getData("text/plain");if(0===n.length)return!1; ... t.insertText(n)}` (links are wrapped as `[text](target)`), and the line-mode insertText only splits on `\r\n|\r|\n`. I grep'ed that 40 KB stretch for `.replace(`/`normalize`/`insertText`; no call replaces quote characters. Excerpt:
```
n=(0,M.WO)(p.VW.richValue(t),{mode:"plain",range:t.selection,preventEmojiSurrogates:!0});e.setData("text/plain",n)}},t.insertData=e=>{t.insertTextData(e)},t.insertFragmentData=e=>!1,t.insertTextData=e=>{let n=e.getData("text/plain");if(0===n.length)return!1;if(null!=t.selection&&p.ZF.isExpanded(t.selection)){let e=a.KE.string(t,t.selection),i=(0,P.W1)(n),r=(0,P.W1)(e);if(null!=i&&null==r){let[e,n]=p.ZF.edges(t.selection);return p.VW.withoutNormalizing(t,()=>{I.b.select(t,e),t.insertText("["),I.b.select(t,n),0===p.PW.compare(e.path,n.path)&&I.b.move(t,{distance:1}),t.insertText(`](${i.target})`)}),!0}if(null!=i&&null!=r)return I.b.delete(t,{at:t.selection}),t.insertText(i.target),!0;I.b.delete(t,{at:t.selection})}return t.insertText(n),!0},E=function(e){let{apply:t,deleteBackward:n,deleteForward:i,deleteFragment:r,insertText:a}=e;return e.apply=n=>{if("set_selection"===n.type&&e.composition?.startedInsideInline&&p.ZF.isRange(n.properties)&&p.ZF.isRange(n.newProperties)&&p.ZF.isCollapsed
```

Also searched all files for smart.?quote|typographic|SMART_PUNCT|replaceQuotes: the only match is the word "curly" in vnd-emoji (emoji names, 83 hits, e.g. curly-haired).

### Answer to Q1
No served code in the 364 preloaded scripts rewrites U+2018/2019/201C/201D on text inserted, pasted, loaded or sent from the message box. The only code that special-cases them is (a) Slate's word-boundary test (cursor distance), (b) the confusables/search-normalisation key and possessive stripper, (c) lodash, (d) display strings. None is on the insert/paste/load/send path as read. The formatter experiment (`nativeMarkdownSyntax`, gated by `(0,r.YK)()` = native markdown module loaded, with `initNativeMarkdown`) only parses the editor value into a syntax document (excerpt below); the quote answer does not depend on which formatter path is taken. Limit: the native markdown parser itself is a wasm module not read here, and lazy chunks, the server, and browser/OS-level substitution (e.g. macOS smart quotes happen before the page sees the text) are out of scope. Confidence: high that no JS in the preloaded set does it (read-from-code); medium on the wasm path since wasm was not inspected.
```
turn null}n.d(t,{},{Sd:function(e){return null!=e.nativeMarkdownSyntax&&(0,r.YK)()?e.nativeMarkdownSyntax:null},p0:function(e){let t=e.nativeMarkdownSyntax;if(null==t)return null;if(!(0,r.YK)())return c;let n=d.get(e);if(null!=n&&n.children===e.children&&n.syntax===t)return n.document;let _=function(e){let t=[[]];for(let n=0;n<e.length;n++){let i=e[n];s.AS.isInTypes(i,l)?t[t.length-1].push({index:n,prefix:"blockQuote"===i.type?"> ":"",serializedChildren:s.cv.serializeMarkdownChildren(i)}):t[t.length-1].length>0&&t.push([])}return t.filter(e=>e.length>0)}(e.children),E=e.children.map(e=>{var t;return s.AS.isInTypes(e,l)?`\x01${("blockQuote"===(t=e).type?"> ":"")+s.cv.serializeMarkdownChildren(t).join("")}`:"\x02"}).join("\n");if(null!=n&&n.k
```


## Question 2 - spellcheck

### 2a. Where Editable is rendered
Chat input component (web.*, ~offset 5143000; function `eN`): props `spellcheckEnabled:eC` (destructured), later passes `spellCheck:eC` to the Slate editor wrapper (`K.A`), with no autoCorrect/autoCapitalize props:
```
e;if(r.commandName){let e=s()(ep.p6,{[ep.BI]:""===a.text});return(0,i.jsx)("span",{...t,className:e,spellCheck:!1,children:n})}return null})(e),[]);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(m.EG,{event:G.jej.GLOBAL_CLIPBOARD_PASTE,handler:eJ}),(0,i.jsx)("div",{ref:ek,className:s()(I,eS.pC),children:(0,i.jsx)(K.A,{id:g,editor:eK,channelId:h.id,guildId:h.guild_id,className:s()(eS.gf,R),placeholder:C,readOnly:eH,spellCheck:eC,autoFocus:!eR,canFocus:!T,onChange:e0,onFocus:b,onBlur:v,onClick:eZ,onPaste:eQ,onKeyDown:ez,onKeyUp:eq,decorate:e3,renderExtraElement:e6,renderExtraLeaf:e5,"aria-owns":eD,"aria-haspopup":ev,"aria-expanded":eb,"aria-activedescendant":eP,"aria-controls":eM,"aria-labelledby":eG,"aria-describedby":ew,"aria-invalid":eU,"aria-autocomplete":ex,"aria-required":O})})]})}var eC=n(495088);new h.A("ChannelEditor.tsx");let eO=function(){for(var e=arguments.length,t=Array(e),
```

`eC` comes from the chat input's parent. In the larger input component (offset ~5227063) `spellcheckEnabled:eJ` with `eJ=(0,E.bG)([ti.A],()=>ti.A.isEnabled())` and `ti=n(638128)`:
```
}=(0,E.cf)([m.Ay],()=>({fontSize:m.Ay.fontSize})),eJ=(0,E.bG)([ti.A],()=>ti.A.isEnabled());nA(y,eH,L.id);let{eventEmitter:eZ,handleEditorSelectionChanged:e1}=nf(eg,a,l),e2=r.useRef(a);e2.current=a;let e3=r.useCallback((e,t,n)=>{"/"===t&&""===e2.current&&y.commands?.enabled&&eZ.emit("command-sentinel-typed"),x?.(e,t,n)},[x,y.commands?.enabled,eZ]),{submitting:e6,submit:e7,handleSubmit:e4}=nc(H,y,eg
```


### 2b. The wrapper that renders slate-react Editable (web.*, class near 5257000-5267000)
Props spread `...g` (includes spellCheck) then fixed: `autoComplete:"off", autoCorrect:"off"`; autoCapitalize is not set:
```
:c=!0,channelId:u,guildId:_,onChange:E,onFocus:A,onBlur:f,onKeyDown:h,onKeyUp:I,renderExtraElement:p,renderExtraLeaf:m,...g}=this.props;return(0,i.jsxs)("div",{ref:this.containerRef,className:n,children:[this.state.showPlaceholder?(0,i.jsx)("div",{className:s()(eC.q,t),"aria-hidden":!0,"data-slate-placeholder":"true",children:o}):null,(0,i.jsx)(l.A,{editor:e,value:[...this.state.initialValue],children:(0,i.jsx)(l.Fo,{...g,className:s()(eg.PT,eC.E,t),decorate:d,renderElement:this.renderElement,renderLeaf:this.renderLeaf,onFocusCapture:this.handleFocusCapture,onBlurCapture:this.handleBlurCapture,onContextMenu:this.handleContextMenu,onKeyDown:this.handleKeyDown,onKeyUp:this.handleKeyUp,onDOMBeforeInput:this.handleBeforeInput,onCompositionStart:this.handleCompositionStart,onCompositionEnd:this.handleCompositionEnd,onPasteCapture:this.handlePasteCapture,autoFocus:a&&!1!==r,autoComplete:"off",autoCorrect:"off","data-can-focus":!1!==r,"aria-label":o,"aria-multiline":c})})]})}}let eR=eO},22098(e,t,n){"use strict";var i=n(339200);n.d(t,{},{Q:function(e,t,n,r){let a=0;for(let s=0;s<n.length;s+
```


### 2c. Editable itself (564996.*, offset 43979 region)
slate-react Editable overrides the props depending on a feature flag `eC` (beforeinput targetRanges supported; defined at offset 3598) and `ef` (DOM available, offset 3511):
```
ar eT=null==(i=m.get(J))||null==(c=i.getBoundingClientRect())?void 0:c.height;return l.createElement(eN.Provider,{value:g},l.createElement(eS.Provider,{value:C},l.createElement(eV,{node:ee,receivedUserInput:es},l.createElement(V,Object.assign({role:g?void 0:"textbox","aria-multiline":!g||void 0},Y,{spellCheck:(!!eC||!ef)&&Y.spellCheck,autoCorrect:eC||!ef?Y.autoCorrect:"false",autoCapitalize:eC||!ef?Y.autoCapitalize:"false","data-slate-editor":!0,"data-slate-node":"value",contentEditable:!g,zindex:-1,suppressContentEditableWarning:!0,ref:eF,style:e4(e4({},$?{}:e4({position:"relative",outline:"none",whiteSpace:"pre-wrap",wordWrap:"break-word"},eT?{minHeight:eT}:{})),I),onBeforeInput:(0,l.useCallback)(e=>{if(!eC&&!g&&!tt(e,Y.onBeforeInput)&&eh.hasSelectableTarget(J,e.target)&&(e.preventDefaul
```

So on any modern browser (eC true): `spellCheck = Y.spellCheck` (= the chat-input value), `autoCorrect = Y.autoCorrect` = "off", `autoCapitalize = Y.autoCapitalize` = undefined (attribute absent, browser default). Where the beforeinput capability is absent and DOM exists (old browsers): spellCheck false, autoCorrect "false", autoCapitalize "false".
Per-leaf/line overrides: command leaves get `spellCheck:!1`; code lines `spellCheck:!1!==r&&(null==o.codeBlockState||null==o.codeBlockState.lang)` (off inside code blocks with a language); inline code etc. via a leaf `spellCheck:u`:
```
cus"!==t}).map(e=>{let[t,n]=e;return!0===n&&t in ep?ep[t]:null}).filter(e=>null!=e).join(" ");switch(o.type){case"line":if(o.codeBlockState?.isInCodeBlock)return(0,i.jsx)("div",{className:ef.codeLine,spellCheck:!1!==r&&(null==o.codeBlockState||null==o.codeBlockState.lang),...a,children:l});return(0,i.jsx)("div",{...a,children:l});case"blockQuote":{let e=s()(eg.h,eg.MN);return(0,i.jsxs)("div",{...a,className:e,children:[(0,i.jsx)("span",{contentEditable:!1,className:eg.r}),(0,i.jsx)("blockquote",{children:l})]})}case"emoji":return(0,i.jsxs)(eS,{
```


### 2d. User setting and default
SpellcheckStore (web.*, module 638128): `let c="SpellcheckStore",u=!0` - default enabled = true; state persisted via storage key SpellcheckStore ({enabled, learnedWords}), toggled by action `SPELLCHECK_TOGGLE` (u=!u), plus SPELLCHECK_LEARN_WORD / UNLEARN_WORD. `isEnabled()` returns u.
```
6),s=n(506774),l=n(73153),o=n(449275),d=n(334604);let c="SpellcheckStore",u=!0,_=new Set;function E(){s.w.set(c,{enabled:u,learnedWords:_})}class A extends a.Ay.Store{static displayName="SpellcheckStore";initialize(){let e=s.w.get(c);null!=e&&(u=e.enabled,_=new Set(e.learnedWords),(0,d.kv)(u),(0,d.d1)(_)),(0,o.I)(d.Av)}isEnabled(){return u}hasLearnedWord(e){return _.has(e.toLocaleLowerCase())}findLearnedWordIn(e){if(""===e||0===_.size)return null;let t=e.toLocaleLowerCase();for(let e of _)if(RegExp(`(?<![\\p{L}\\p{N}_])${r()(e)}(?![\\p{L}\\p{N}_])`,"u").test(t))return e;return null}}let f=new A(l.h,{SPELLCHECK_TOGGLE(){u=!u,(0,d.kv)(u),E()},SPELLCHECK_LEARN_WORD(e){let{word:t}=e;_.add(t.toLocaleLowerCase()),(0,d.d1)(_),E()},SPELLCHECK_UNLEARN_WORD(e){let{word:t}=e;_.delete(t.toLocaleLowerCase()),(0,d.d1)(_),E()}});n.d(t,{},{A:f})},753181(e,t,n){"use strict";let i;n.d(t,{A:()=>el});var r=n(284009),a=n.n(r),s=n(435558),l=n.n(s),o=n(855986),d=n(205693),c=n(73153),u=n(644727);n(321073);var _=n(499979),E=n(451988),A=n(777636),f=n(507821);class h{_report;_pids;constructor(){this._report={soundshare_attach_requested_count:0,soundshare_capt
```

A separate hook (module 892019) applies the same store to arbitrary elements: `t?e.removeAttribute("spellcheck"):e.setAttribute("spellcheck","false")`.

### Answer to Q2
The Slate message box receives `spellCheck = SpellcheckStore.isEnabled()` (true by default, user-toggleable and persisted; false when the user turns it off; forced false by Editable only on browsers lacking beforeinput target ranges), `autoCorrect="off"` (from the wrapper; never "on"), and `autoCapitalize` is not supplied (undefined, so absent; "false" only on the no-beforeinput fallback). `autoComplete="off"`. Confidence: read-from-code, high. Caveat: other chat-input-like components (plain textarea in web.* offset 5137638, a different non-Slate path, `spellCheck:u` from the same spellcheckEnabled prop) use the same store value; for desktop-client native spellcheck a setting is also forwarded by `(0,d.kv)(u)` (module 334604) which I did not read.
