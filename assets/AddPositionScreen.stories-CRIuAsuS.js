import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./BottomNav-OYKoGKRa.js";import{n as a,t as o}from"./check-DvPNwA3W.js";import{n as s,t as ee}from"./clipboard-BBRF-DdU.js";import{n as c,t as te}from"./link-2-wJNXkBip.js";import{n as l,t as ne}from"./refresh-cw-Dqau0hSk.js";import{i as re,n as ie,r as ae,t as oe}from"./FetchingIndicator-CuXwS_g0.js";import{n as se,t as ce}from"./NoteLine-D8jUCTF3.js";import{n as le,t as ue}from"./x-CeI8p4y1.js";import{n as u,t as de}from"./TextInputField-TzGXbIgW.js";import{n as fe,t as pe}from"./Dropdown-f_pEbtL1.js";import{n as d,t as me}from"./PrimaryButton-CHfnXS3D.js";import{a as f,c as p,i as m,n as he,o as h,r as ge,s as g,t as _e}from"./pasteFields-DU_Vdklb.js";import{n as _,t as v}from"./jobDescription-DjIKxaeG.js";var ve,y,ye,be,xe,Se,Ce,we,Te,Ee,b,De,x;function S(){return(S=e((()=>{ve=`_screen_1vz9f_6`,y=`_content_1vz9f_18`,ye=`_intro_1vz9f_28`,be=`_headline_1vz9f_36`,xe=`_subtext_1vz9f_48`,Se=`_urlGroup_1vz9f_59`,Ce=`_note_1vz9f_69`,we=`_noteInDetails_1vz9f_70`,Te=`_reveal_1vz9f_78`,Ee=`_divider_1vz9f_103`,b=`_details_1vz9f_112`,De=`_detailsHeading_1vz9f_119`,x={screen:ve,content:y,intro:ye,headline:be,subtext:xe,urlGroup:Se,note:Ce,noteInDetails:we,reveal:Te,"reveal-in":`_reveal-in_1vz9f_1`,divider:Ee,details:b,detailsHeading:De}})))()}function Oe(){return new Promise(e=>{window.setTimeout(()=>e({company:`Acme Corp`,role:`Senior Product Designer`}),Ae)})}function C({readClipboardText:e,onSave:t,onFetch:n,onNavigate:r,defaultUrl:a=``,defaultCompany:s=``,defaultRole:c=``,defaultHowApplied:l=``,defaultRevealed:re,defaultFetchState:ie,defaultSaveFailed:ae=!1,defaultFilledFromLink:se=!1,className:le}){let[u,fe]=(0,w.useState)(a),[d,f]=(0,w.useState)(s),[p,m]=(0,w.useState)(c),[h,ge]=(0,w.useState)(l),g=re??!!(s||c||l),_e=ie??(g?`success`:`idle`),[_,v]=(0,w.useState)(_e),[ve,y]=(0,w.useState)(_e!==`idle`||g),[ye,be]=(0,w.useState)(!1),[xe,Se]=(0,w.useState)(se&&_e===`success`),[Ce,we]=(0,w.useState)(ae),[Te,Ee]=(0,w.useState)(``),b=(0,w.useRef)(0),De=(0,w.useRef)(!1),S=_===`fetching`,C=u.trim()!==``&&d.trim()!==``&&p.trim()!==``;function Ae(e){fe(e),Ee(``),S&&(b.current+=1,v(`idle`)),_===`success`?(v(`idle`),y(!1),f(``),m(``),be(!1),Se(!1)):_===`failed`&&v(`idle`)}async function je(){if(!u.trim()||S||_===`success`)return;let e=++b.current;v(`fetching`);try{let t=await(n??Oe)(u);if(e!==b.current)return;f(e=>e.trim()?e:t.company),m(e=>e.trim()?e:t.role),be(!n);let r=!d.trim()&&t.company.trim()!==``||!p.trim()&&t.role.trim()!==``;Se(!!n&&r),y(!0),v(`success`)}catch{if(e!==b.current)return;y(!0),v(`failed`)}}async function Me(){let t=await he(`link`,e);t.status===`filled`?Ae(t.value):Ee(t.status===`note`?t.note:``)}async function Ne(){if(C&&!De.current){De.current=!0,we(!1);try{await t?.({url:u,company:d,role:p,howApplied:h})}catch{we(!0)}finally{De.current=!1}}}let Pe=Te||(_===`success`&&ye?`Auto-filled below (demo data — real fetch not wired up yet).`:void 0);return(0,T.jsxs)(`div`,{className:[x.screen,le].filter(Boolean).join(` `),children:[(0,T.jsxs)(`div`,{className:x.content,children:[(0,T.jsxs)(`header`,{className:x.intro,children:[(0,T.jsx)(`h1`,{className:x.headline,tabIndex:-1,children:`Start here`}),(0,T.jsx)(`p`,{className:x.subtext,children:`The right door often looks like just another tab.`})]}),(0,T.jsxs)(`section`,{className:x.urlGroup,children:[(0,T.jsx)(de,{label:`Paste the job posting URL here`,type:`url`,value:u,onChange:Ae,placeholder:`https://...`,inputMode:`url`,autoCapitalize:`none`,autoCorrect:`off`,autoComplete:`off`,trailingIcon:u?(0,T.jsx)(ue,{size:20,"aria-hidden":`true`}):(0,T.jsx)(ee,{size:20,"aria-hidden":`true`}),onTrailingIconClick:u?()=>Ae(``):Me,trailingIconLabel:u?`Clear job link`:`Paste job link`,trailingTouchTarget:!0,helperText:Pe}),(0,T.jsx)(me,{label:`Create position`,icon:(0,T.jsx)(ne,{size:16}),onClick:je,disabled:!u.trim()||_===`success`,loading:S}),S&&(0,T.jsx)(oe,{}),(0,T.jsxs)(`div`,{className:x.note,role:`status`,children:[_===`failed`&&(0,T.jsx)(ce,{children:`Couldn’t read that link. Add the details below.`}),_===`success`&&xe&&(0,T.jsx)(ce,{icon:(0,T.jsx)(te,{size:16,"aria-hidden":`true`}),children:`Filled in from the link. Check the details.`})]})]}),ve&&(0,T.jsxs)(`div`,{className:x.reveal,children:[(0,T.jsx)(`hr`,{className:x.divider}),(0,T.jsxs)(`section`,{className:x.details,children:[(0,T.jsx)(`h2`,{className:x.detailsHeading,children:`Position details`}),(0,T.jsx)(de,{label:`Company`,value:d,onChange:f,placeholder:`Company name`,autoCapitalize:`words`,autoCorrect:`off`,autoComplete:`off`}),(0,T.jsx)(de,{label:`Role`,value:p,onChange:m,placeholder:`Role title`,autoCapitalize:`words`,autoCorrect:`off`,autoComplete:`off`}),(0,T.jsx)(pe,{label:`How did I apply?`,value:h,onChange:ge,options:ke,placeholder:`Please select`}),(0,T.jsx)(`div`,{className:x.noteInDetails,role:`status`,children:Ce&&(0,T.jsx)(ce,{children:`Couldn’t save that. Nothing was changed, try again.`})}),(0,T.jsx)(me,{label:`Save details`,icon:(0,T.jsx)(o,{size:16}),onClick:Ne,disabled:!C})]})]})]}),(0,T.jsx)(i,{active:`add`,onNavigate:r})]})}var w,T,ke,Ae;function je(){return(je=e((()=>{w=t(),a(),s(),c(),l(),le(),r(),u(),fe(),d(),ie(),se(),re(),_e(),S(),T=n(),ke=[{value:`cold`,label:`Cold`},{value:`referred`,label:`Referred`},{value:`other`,label:`Other`}],Ae=500*ae,C.__docgenInfo={description:`Add Position screen (Linear SHO-27, "Screen: Add flow") — first built 2026-10-08, redesigned
2026-10-11, and **rebuilt 2026-10-13 to Shoham's "Create position flow" in Figma (node
302:2265)**, four frames left to right: empty → URL filled → Create position pressed →
Position details revealed.

**What the 2026-10-13 frames changed** (from the user's screenshots + the frame's layout
metadata; per-node styles for most of the screen could not be pulled — Figma MCP quota — so
type sizes below for the header are matched to the measured heights, see "Not from Figma"):
  - No Header Bar / back arrow any more — the screen opens straight on the "Start here"
    headline. \`onBack\` is gone; navigation is the Bottom Nav (Add is the current item).
  - Copy: "Start here" / "The right door often looks like just another tab." (was "Start
    here." / "Paste the link below — you never know where it'll lead."), field label "Paste
    the job posting URL here", trailing clipboard icon, "How did I apply?", "Save details".
  - **"Fetch details" (a Secondary Button) became "Create position" (a Primary Button)** with a
    sync icon that turns while the sync runs — Shoham's explicit ask. The button keeps its
    Default look while busy (see PrimaryButton's \`loading\`).
  - The details block (divider → "Position details" → Company, Role, How did I apply?, Save
    details) appears below the URL group once the sync resolves. Company and Role are
    auto-filled; How did I apply? is left for the person to choose, per the brief.
  - Groups are 48px apart (\`--spacing-flow-gap\`), fields 16px apart, label-to-field 4px.
  - "Required" tags are gone from the fields. Save is still gated on URL + Company + Role.

**Decisions made without asking, easy to reverse:**
  - **The "Or enter the details yourself" link is removed** — the frames don't have it. That
    was this screen's only manual path (design-brief.md §5: Company "typed if fetch fails").
    While the fetch is a stub that never fails, nothing is lost; a real fetch will need a
    failure path, which should be designed then rather than kept as an orphan link now.
  - **Create position is disabled while the URL is empty** (the Primary Button's locked
    Disabled look). Figma frame 1 shows it fully purple with an empty field; pressing it with
    nothing to sync would do nothing, so it's disabled rather than a dead-looking active
    button. One-line change if the literal frame is wanted.
  - **The three-stage FetchingIndicator text stays** under the button while the icon spins
    (it was requested 2026-10-12 and the new frames don't mention removing it). Drop the
    \`{fetching && <FetchingIndicator />}\` line to go icon-only.
  - **The clipboard icon is wired up** to paste from the clipboard (the frames only show it).
    Where the browser won't allow clipboard reads — notably plain-HTTP origins, like opening
    the dev build over a LAN IP — it says so under the field instead of silently doing
    nothing.
  - The auto-fill is still the same fixed stub ("Acme Corp" / "Senior Product Designer"), and
    the "demo data — real fetch not wired up yet" disclosure under the URL field stays even
    though the Figma frame doesn't show it: the data is fake and shouldn't pass as real.

**Not from Figma:** the header's type styles (28px/700 display for the title; 14px/600
body-strong for the subtext — matched to the frame's 31px and 20px text heights), the
clipboard/chevron icon size (20, measured from the screenshots), and everything about the
Bottom Nav beyond its 393x57 box. See BottomNav's doc comment.

Swapping in a real fetch now means passing \`onFetch\` (the stub is just its default).

**2026-10-15 — app shell, phase A: the fetch can fail, and the screen has four states.**
Source: \`briefs/app-shell.md\` §4 (Shoham's decisions), \`design-briefs/app-shell-states.md\`
§3.5, canvas artboards 08 and 09. The earlier "Calls made" about the removed manual-entry link
(item 2 above) is closed by this: the failed fetch is the manual path.
  - **idle** — URL only; details hidden. **fetching** — the existing FetchingIndicator.
  - **fetched-success** — details revealed and autofilled; **Create position is DISABLED**, so
    Save details is the only call to action (Shoham, comment on artboard 09). This reverses
    the 2026-10-13 behavior, where it stayed enabled.
  - **fetched-failed** — details revealed EMPTY, a note line under Create position ("Couldn't
    read that link. Add the details below."), Create position stays ENABLED so retrying is
    pressing it again. Focus is not moved (it would raise the keyboard on a phone). A retry
    that succeeds fills only the fields that are still empty — it never overwrites typing.
  - **Editing the URL**: from success it returns to idle — details hidden, Create position
    enabled, the autofilled Company and Role cleared (the old fetch's data no longer describes
    this URL; How did I apply? is the person's own answer, so it's kept). From failed the
    details stay open, what was typed is kept, and only the note clears.
  - **Save failed** — if \`onSave\` rejects or throws, the note line "Couldn’t save that. Nothing
    was changed, try again." appears between How did I apply? and Save details; nothing else
    changes and Save stays enabled. It clears when Save is tried again.
The two note lines live in persistent \`role="status"\` regions so they're announced; an empty
region takes no space. The fetch is injectable (\`onFetch\`) so a story can show the failure.

Judgment calls (flagged, easy to reverse): the canvas draws 24px between the divider and
"Position details" and between that heading and the first field; this build keeps the
Figma-measured 48px / 16px of the 2026-10-13 frames (decision #23: Figma wins) — the canvas
artboards were not drawn from those frames' metadata. The fetch result is discarded if the URL
is edited while it is still running. Disclosure "demo data" is shown only when the default
stub produced the fill.

**2026-10-22 — the app reads the link locally.** The app now passes an \`onFetch\` backed by the
pure parser \`app/linkDetails.ts\` (no network): a link that yields a company opens the existing
fetched-success state with Company (and Role, when the link carries one) filled in, How did I
apply? untouched and Create position disabled, exactly as before; nothing readable is the
existing fetched-failed state. One addition on this screen: when a SUPPLIED \`onFetch\` actually
filled a field, the note region under Create position says "Filled in from the link. Check the
details." (NoteLine with a \`Link2\` icon instead of the warning triangle). Calls I made, easy to
reverse: the note sits in the same live region as the failure note (announced once, 16px under
the button); it is not shown when nothing was filled (both fields already typed, after a
failure); it goes when the URL is edited (the fill is cleared then too). The copy is pending
ux-writer review. The default stub (stories only) and its "demo data" line are unchanged. With
a local parse there is no wait, so the FetchingIndicator is not seen in the app (at most a
frame); the screen was not given an artificial delay.

**Later on 2026-10-22 — the live link reader.** The app's \`onFetch\` now asks Shoham's link reader
(a Cloudflare Worker, up to 6 seconds) before falling back to the local parser
(\`app/linkReader.ts\`). Nothing on this screen changed: while the reader is awaited the existing
fetching state shows (the three-step FetchingIndicator is seen again), and its answer arrives
through the same success / failure states and the same "Filled in from the link" note.

**2026-10-25 — paste and clear on the job link** (\`design-briefs/field-behavior.md\`, Shoham's
decisions; strings from \`design-briefs/copy-field-behavior.md\`). The link field shows the clipboard
(label "Paste job link", was "Paste from clipboard") while empty and an X ("Clear job link") once
filled: one slot, one job. Paste keeps the first link in what was copied (\`app/pasteFields.ts\`,
which agrees with \`linkDetails.ts\` on what a link is; no scheme added); text with no link in it is
REFUSED with "No link found in what you copied." (before, any text was taken). The three notes
(empty clipboard, nothing recognised, clipboard unavailable) replace the two old ones, which had an
em dash; a dismissed iOS Paste bubble and a good paste say nothing. A pasted or cleared link goes
through the same change handler as typing, so the link reader flow (Create position, Company and
Role from the link) is unchanged. Nothing is focused after a paste (no keyboard). Also: the link
field asks for the url keyboard, no capitals, no autocorrect; all three fields set autoComplete off
(Company and Role also words / autocorrect off, per the brief's table). Calls I made: the paste
button now has the 44px tap area (\`trailingTouchTarget\`, icon unmoved) like Edit's date clear;
\`readClipboardText\` is a test seam. Not seen on a phone (the iOS Paste bubble is a two-tap path).`,methods:[],displayName:`AddPositionScreen`,props:{readClipboardText:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => Promise<string>`,signature:{arguments:[],return:{name:`Promise`,elements:[{name:`string`}],raw:`Promise<string>`}}},description:`Replaces the clipboard read behind the paste button (stories and tests; the app leaves it off).`},onSave:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(data: { url: string; company: string; role: string; howApplied: string }) => void | Promise<void>`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{ url: string; company: string; role: string; howApplied: string }`,signature:{properties:[{key:`url`,value:{name:`string`,required:!0}},{key:`company`,value:{name:`string`,required:!0}},{key:`role`,value:{name:`string`,required:!0}},{key:`howApplied`,value:{name:`string`,required:!0}}]}},name:`data`}],return:{name:`union`,raw:`void | Promise<void>`,elements:[{name:`void`},{name:`Promise`,elements:[{name:`void`}],raw:`Promise<void>`}]}}},description:`Called with the form's data. May return a promise; if it rejects (or throws), the screen
shows the save-failed note line and changes nothing else.`},onFetch:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(url: string) => Promise<FetchedDetails>`,signature:{arguments:[{type:{name:`string`},name:`url`}],return:{name:`Promise`,elements:[{name:`signature`,type:`object`,raw:`{ company: string; role: string }`,signature:{properties:[{key:`company`,value:{name:`string`,required:!0}},{key:`role`,value:{name:`string`,required:!0}}]}}],raw:`Promise<FetchedDetails>`}}},description:`Replaces the stubbed "Create position" sync. Resolve with the details, reject for a failed
fetch. When omitted the stub runs (fixed "Acme Corp" / "Senior Product Designer") and the
"demo data" disclosure is shown under the URL field; when supplied, it isn't.`},onNavigate:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: BottomNavItemId) => void`,signature:{arguments:[{type:{name:`union`,raw:`'settings' | 'stack' | 'add' | 'dashboard' | 'search'`,elements:[{name:`literal`,value:`'settings'`},{name:`literal`,value:`'stack'`},{name:`literal`,value:`'add'`},{name:`literal`,value:`'dashboard'`},{name:`literal`,value:`'search'`}]},name:`item`}],return:{name:`void`}}},description:`Bottom Nav taps. The screen marks Add as the current destination.`},defaultUrl:{required:!1,tsType:{name:`string`},description:"Story/demo convenience, matching Card's `defaultExpanded` pattern — lets a story start\nwith the form already filled in, without needing real navigation state.",defaultValue:{value:`''`,computed:!1}},defaultCompany:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`''`,computed:!1}},defaultRole:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`''`,computed:!1}},defaultHowApplied:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`''`,computed:!1}},defaultRevealed:{required:!1,tsType:{name:`boolean`},description:`Story/demo convenience — forces the details open without needing a default Company/Role
value to infer it from (e.g. to show the revealed-but-empty state).`},defaultFetchState:{required:!1,tsType:{name:`union`,raw:`'idle' | 'success' | 'failed'`,elements:[{name:`literal`,value:`'idle'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'failed'`}]},description:"Story/demo convenience — starts the screen in a fetch outcome without running a fetch.\n`'failed'` shows the note and the empty details; `'success'` shows the details with Create\nposition disabled. Defaults to `'success'` when `defaultRevealed` or any default Company /\nRole / How applied is passed (the previous behavior's closest equivalent), else `'idle'`."},defaultSaveFailed:{required:!1,tsType:{name:`boolean`},description:`Story/demo convenience — starts with the save-failed note showing.`,defaultValue:{value:`false`,computed:!1}},defaultFilledFromLink:{required:!1,tsType:{name:`boolean`},description:"Story/demo convenience — with `defaultFetchState: 'success'`, also shows the \"Filled in from\nthe link\" note, as after a supplied `onFetch` filled something in.",defaultValue:{value:`false`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}function Me(e){return e.replace(/&(#x[0-9a-f]{1,6}|#\d{1,7}|[a-z]+);/gi,(e,t)=>{if(t[0]===`#`){let e=t[1]===`x`||t[1]===`X`?parseInt(t.slice(2),16):parseInt(t.slice(1),10);return e>0&&e<=1114111&&!(e>=55296&&e<=57343)?String.fromCodePoint(e):` `}return Ze[t.toLowerCase()]??e})}function Ne(e,t){let n=e=>e.toLowerCase().replace(/[^\p{L}\p{N}]/gu,``);return n(e)!==``&&n(e)===n(t)}function Pe(e,t){if(!e)return;let n=e.replace(/^job application for\s+/i,``).trim(),r=n.match(/^(.*\S)\s+(?:at|@|-|–|—|\|)\s+(.+)$/i);if(r&&t&&Ne(r[2],t)&&(n=r[1].trim()),!(t&&Ne(n,t))&&/\p{L}|\p{N}/u.test(n)&&!(n.length<Xe||n.length>80))return n}function Fe(e){return`${qe}?url=${encodeURIComponent(e)}`}function Ie(e){return e<=31||e>=127&&e<=159||e>=8203&&e<=8207||e===8232||e===8233||e>=8234&&e<=8238||e>=8288&&e<=8297||e===65279}function Le(e){let t=``;for(let n of e)t+=Ie(n.codePointAt(0)??0)?` `:n;return t}function Re(e,t){if(typeof e!=`string`)return;let n=Me(Le(e.slice(0,t*8))).replace(/<[^>]*>?/g,` `).replace(/[<>]/g,` `).replace(/\s+/g,` `).trim();if(/\p{L}|\p{N}/u.test(n))return ge(n,t)}function ze(e){if(!(typeof e!=`string`||e.length>Qe))try{let t=new URL(e.trim());return t.protocol===`https:`||t.protocol===`http:`?t.href:void 0}catch{return}}function Be(e){if(!e||typeof e!=`object`||Array.isArray(e))return{};let t=e,n={};for(let e of[`jobposting`,`icon`,`og`]){let r=ze(t[e]);r&&(n[e]=r)}return Object.keys(n).length?{logos:n}:{}}function Ve(e,t){if(!e)return[];if(!e.logos){let n=He(e,t);return n?[n]:[]}let{jobposting:n,icon:r,og:i}=e.logos,a=h(t)||g(t)?[n,i]:[n,r,i];return a.filter((e,t)=>!!e&&a.indexOf(e)===t)}function He(e,t){if(!e?.logoUrl)return;let n=e.logoSource;if(n===`jobposting`)return e.logoUrl;if(n===void 0||n===`icon`)return h(t)||g(t)?void 0:e.logoUrl}async function Ue(e,t={}){let n=await Ge(e,t);return n.kind===`answer`?n.answer:null}async function We(e){try{let t=await e.text();if(t.length>1e3)return!1;let n=JSON.parse(t);return!!n&&typeof n==`object`&&typeof n.error==`string`}catch{return!1}}async function Ge(e,t={}){let n={kind:`none`},r=t.fetchImpl??(typeof fetch==`function`?fetch.bind(globalThis):void 0);if(!r)return{kind:`unreachable`};let i=new AbortController,a=setTimeout(()=>i.abort(),t.timeoutMs??6e3);try{let t=await r(Fe(e),{method:`GET`,mode:`cors`,credentials:`omit`,referrerPolicy:`no-referrer`,cache:`no-store`,signal:i.signal});if(t.status!==200)return $e.has(t.status)||await We(t)?n:{kind:`unreachable`};let a=await t.text();if(a.length>Je)return n;let o;try{o=JSON.parse(a)}catch{return n}if(!o||typeof o!=`object`||Array.isArray(o))return n;let{source:s,title:ee,company:c,logoUrl:te,logoSource:l,logos:ne,description:re}=o;if(s!==`jobposting`&&s!==`meta`)return n;let ie=e=>e==null||typeof e==`string`;if(!ie(ee)||!ie(c))return n;let ae=v(re);return{kind:`answer`,answer:{source:s,title:Re(ee,Ye),company:Re(c,60),logoUrl:ze(te),logoSource:l===`jobposting`||l===`icon`||l===`og`?l:l==null?void 0:`unknown`,...Be(ne),...ae?{description:ae}:{}}}}catch{return{kind:`unreachable`}}finally{clearTimeout(a)}}async function Ke(e,t={}){let n=p(e),r=m(e),i=n?await Ue(n,t):null,a=n?Ve(i,n):[],o=e=>({...e,...a.length?{logo:a[0],logos:a}:{},...i?.description?{description:i.description}:{}});if(i?.source===`jobposting`){let e=i.company??r?.company??``,t=(i.title&&ge(i.title,80))??r?.role??``;if(e||t)return o({company:e,role:t})}if(i?.source===`meta`&&g(e)){let e=r?.company??``,t=Pe(i.title,e)??r?.role??``;if(e||t)return o({company:e,role:t})}return r?o({company:r.company,role:r.role??``}):i?.source===`meta`&&i.company&&!h(e)?o({company:i.company,role:``}):null}var qe,Je,Ye,Xe,Ze,Qe,$e;function et(){return(et=e((()=>{_(),f(),qe=`https://onward-links.shohamsam.workers.dev/`,Je=65536,Ye=200,Xe=2,Ze={amp:`&`,lt:`<`,gt:`>`,quot:`"`,apos:`'`,nbsp:` `},Qe=2048,$e=new Set([400,404,422])})))()}function tt(){return new Promise((e,t)=>window.setTimeout(()=>t(Error(`unreadable`)),1500))}function nt(){return new Promise((e,t)=>window.setTimeout(()=>t(Error(`storage full`)),400))}function rt(e){let t=m(e);return t?Promise.resolve({company:t.company,role:t.role??``}):Promise.reject(Error(`unreadable-link`))}function it(e,t=200){return n=>Ke(n,{fetchImpl:()=>new Promise(n=>window.setTimeout(()=>n(new Response(JSON.stringify(e),{status:t})),1500))}).then(e=>e||Promise.reject(Error(`unreadable-link`)))}var E,D,O,at,k,ot,A,j,M,N,P,F,I,L,R,z,st,B,V,H,U,W,G,K,q,ct,J,Y,X,Z,Q,$,lt;function ut(){return(ut=e((()=>{je(),f(),et(),E=n(),{expect:D,userEvent:O,waitFor:at,within:k}=__STORYBOOK_MODULE_TEST__,ot={title:`Screens/Add Position`,component:C,parameters:{layout:`fullscreen`}},A=`https://careers.example.com/jobs/senior-designer`,j={args:{onSave:()=>{},onNavigate:()=>{}},render:e=>(0,E.jsx)(`div`,{style:{width:393,border:`1px solid #e3e5ea`},children:(0,E.jsx)(C,{...e})})},M={args:{onSave:()=>{},onNavigate:()=>{},defaultUrl:`https://www.comeet.com/jobs/northwindlabs/senior-product-designer`},render:e=>(0,E.jsx)(`div`,{style:{width:393,border:`1px solid #e3e5ea`},children:(0,E.jsx)(C,{...e})})},N={args:{onSave:()=>{},onNavigate:()=>{},defaultUrl:`https://www.comeet.com/jobs/northwindlabs/senior-product-designer`,defaultRevealed:!0,defaultFetchState:`failed`},render:e=>(0,E.jsx)(`div`,{style:{width:393,border:`1px solid #e3e5ea`},children:(0,E.jsx)(C,{...e})})},P={args:{onSave:()=>{},onNavigate:()=>{},defaultUrl:`https://www.comeet.com/jobs/northwindlabs/senior-product-designer`,defaultCompany:`NORTHWIND Labs`,defaultRole:`Senior Product Designer`,defaultHowApplied:`referred`},render:e=>(0,E.jsx)(`div`,{style:{width:393,border:`1px solid #e3e5ea`},children:(0,E.jsx)(C,{...e})})},F={name:`Fetch success (interactive)`,args:{onNavigate:()=>{},onSave:()=>{},defaultUrl:A},render:e=>(0,E.jsx)(`div`,{style:{width:393,border:`1px solid var(--color-border-default)`},children:(0,E.jsx)(C,{...e})})},I={name:`Fetch failed (interactive)`,args:{onNavigate:()=>{},onSave:()=>{},onFetch:tt,defaultUrl:A},render:e=>(0,E.jsx)(`div`,{style:{width:393,border:`1px solid var(--color-border-default)`},children:(0,E.jsx)(C,{...e})})},L={args:{onNavigate:()=>{},onSave:()=>{},onFetch:tt,defaultUrl:A,defaultFetchState:`failed`},render:e=>(0,E.jsx)(`div`,{style:{width:393,border:`1px solid var(--color-border-default)`},children:(0,E.jsx)(C,{...e})})},R={args:{onNavigate:()=>{},onSave:nt,defaultUrl:A,defaultCompany:`Acme Corp`,defaultRole:`Senior Product Designer`,defaultHowApplied:`referred`,defaultSaveFailed:!0},render:e=>(0,E.jsx)(`div`,{style:{width:393,border:`1px solid var(--color-border-default)`},children:(0,E.jsx)(C,{...e})})},z={name:`Save failed (interactive)`,args:{onNavigate:()=>{},onSave:nt,defaultUrl:A,defaultCompany:`Acme Corp`,defaultRole:`Senior Product Designer`,defaultHowApplied:`referred`},render:e=>(0,E.jsx)(`div`,{style:{width:393,border:`1px solid var(--color-border-default)`},children:(0,E.jsx)(C,{...e})})},st=`https://www.comeet.com/jobs/northwind-labs/A6.F4D/senior-product-designer/1C.A4B`,B={args:{onNavigate:()=>{},onSave:()=>{},onFetch:rt,defaultUrl:st,defaultCompany:`Northwind Labs`,defaultRole:`Senior Product Designer`,defaultFetchState:`success`,defaultFilledFromLink:!0},render:e=>(0,E.jsx)(`div`,{style:{width:393,border:`1px solid var(--color-border-default)`},children:(0,E.jsx)(C,{...e})})},V={name:`Read link: company and role (interactive)`,args:{onNavigate:()=>{},onSave:()=>{},onFetch:rt,defaultUrl:st},render:e=>(0,E.jsx)(`div`,{style:{width:393,border:`1px solid var(--color-border-default)`},children:(0,E.jsx)(C,{...e})}),play:async({canvasElement:e})=>{let t=k(e);await O.click(t.getByRole(`button`,{name:/Create position/})),await D(await t.findByLabelText(`Company`)).toHaveValue(`Northwind Labs`),await D(t.getByLabelText(`Role`)).toHaveValue(`Senior Product Designer`),await D(t.getByText(`Filled in from the link. Check the details.`)).toBeInTheDocument(),await D(t.getByRole(`button`,{name:/Create position/})).toBeDisabled(),await D(t.getByLabelText(`How did I apply?`)).toHaveValue(``)}},H={name:`Read link: company only (interactive)`,args:{onNavigate:()=>{},onSave:()=>{},onFetch:rt,defaultUrl:`https://jobs.lever.co/marlowe/3f2a1b4c-5d6e-4f70-8a9b-0c1d2e3f4a5b`},render:e=>(0,E.jsx)(`div`,{style:{width:393,border:`1px solid var(--color-border-default)`},children:(0,E.jsx)(C,{...e})}),play:async({canvasElement:e})=>{let t=k(e);await O.click(t.getByRole(`button`,{name:/Create position/})),await D(await t.findByLabelText(`Company`)).toHaveValue(`Marlowe`),await D(t.getByLabelText(`Role`)).toHaveValue(``),await D(t.getByText(`Filled in from the link. Check the details.`)).toBeInTheDocument(),await D(t.getByRole(`button`,{name:/Save details/})).toBeDisabled()}},U={name:`Read link: nothing readable (interactive)`,args:{onNavigate:()=>{},onSave:()=>{},onFetch:rt,defaultUrl:`https://www.linkedin.com/jobs/view/3912345678/`},render:e=>(0,E.jsx)(`div`,{style:{width:393,border:`1px solid var(--color-border-default)`},children:(0,E.jsx)(C,{...e})}),play:async({canvasElement:e})=>{let t=k(e);await O.click(t.getByRole(`button`,{name:/Create position/})),await D(await t.findByText(`Couldn’t read that link. Add the details below.`)).toBeInTheDocument(),await D(t.getByLabelText(`Company`)).toHaveValue(``),await D(t.queryByText(`Filled in from the link. Check the details.`)).toBeNull(),await D(t.getByRole(`button`,{name:/Create position/})).toBeEnabled()}},W={name:`Reader: job posting (mocked, interactive)`,args:{onNavigate:()=>{},onSave:()=>{},onFetch:it({source:`jobposting`,title:`Staff Product Designer`,company:`Quarry`,location:`Tel Aviv`,logoUrl:`https://example.test/logo.png`}),defaultUrl:`https://www.linkedin.com/jobs/view/3912345678/`},render:e=>(0,E.jsx)(`div`,{style:{width:393,border:`1px solid var(--color-border-default)`},children:(0,E.jsx)(C,{...e})}),play:async({canvasElement:e})=>{let t=k(e);await O.click(t.getByRole(`button`,{name:/Create position/})),await D(t.getByRole(`button`,{name:/Create position/})).toHaveAttribute(`aria-busy`,`true`),await D(await t.findByLabelText(`Company`,{},{timeout:4e3})).toHaveValue(`Quarry`),await D(t.getByLabelText(`Role`)).toHaveValue(`Staff Product Designer`),await D(t.getByText(`Filled in from the link. Check the details.`)).toBeInTheDocument()}},G={name:`Reader: refused, local fallback (mocked, interactive)`,args:{onNavigate:()=>{},onSave:()=>{},onFetch:it({error:`not allowed`},403),defaultUrl:st},render:e=>(0,E.jsx)(`div`,{style:{width:393,border:`1px solid var(--color-border-default)`},children:(0,E.jsx)(C,{...e})}),play:async({canvasElement:e})=>{let t=k(e);await O.click(t.getByRole(`button`,{name:/Create position/})),await D(await t.findByLabelText(`Company`,{},{timeout:4e3})).toHaveValue(`Northwind Labs`),await D(t.getByLabelText(`Role`)).toHaveValue(`Senior Product Designer`)}},K=e=>(0,E.jsx)(`div`,{style:{width:393,border:`1px solid var(--color-border-default)`},children:(0,E.jsx)(C,{...e})}),q=e=>e.getByLabelText(`Paste the job posting URL here`),ct=()=>{let e=Error(`denied`);return e.name=`NotAllowedError`,Promise.reject(e)},J={args:{onNavigate:()=>{},onSave:()=>{},readClipboardText:async()=>`Designer at Acme https://jobs.example.test/acme/42 `},render:K,play:async({canvasElement:e})=>{let t=k(e);await D(t.getByRole(`button`,{name:/Create position/})).toBeDisabled(),await O.click(t.getByRole(`button`,{name:`Paste job link`})),await at(()=>D(q(t)).toHaveValue(`https://jobs.example.test/acme/42`)),await D(document.activeElement).not.toBe(q(t)),await D(t.queryByRole(`button`,{name:`Paste job link`})).toBeNull(),await D(t.getByRole(`button`,{name:/Create position/})).toBeEnabled(),await O.click(t.getByRole(`button`,{name:`Clear job link`})),await D(q(t)).toHaveValue(``),await D(t.getByRole(`button`,{name:`Paste job link`})).toBeInTheDocument(),await D(t.getByRole(`button`,{name:/Create position/})).toBeDisabled()}},Y={args:{onNavigate:()=>{},onSave:()=>{},onFetch:rt,readClipboardText:async()=>st},render:K,play:async({canvasElement:e})=>{let t=k(e);await O.click(t.getByRole(`button`,{name:`Paste job link`})),await O.click(await t.findByRole(`button`,{name:/Create position/})),await D(await t.findByLabelText(`Company`)).toHaveValue(`Northwind Labs`),await O.click(t.getByRole(`button`,{name:`Clear job link`})),await D(t.queryByLabelText(`Company`)).toBeNull()}},X={args:{onNavigate:()=>{},onSave:()=>{},readClipboardText:async()=>` 
`},render:K,play:async({canvasElement:e})=>{let t=k(e);await O.click(t.getByRole(`button`,{name:`Paste job link`})),await D(await t.findByText(`Your clipboard is empty. Copy the link first.`)).toBeInTheDocument(),await D(q(t)).toHaveValue(``),await O.type(q(t),`a`),await D(t.queryByText(`Your clipboard is empty. Copy the link first.`)).toBeNull()}},Z={args:{onNavigate:()=>{},onSave:()=>{},readClipboardText:async()=>`call me tomorrow`},render:K,play:async({canvasElement:e})=>{let t=k(e);await O.click(t.getByRole(`button`,{name:`Paste job link`})),await D(await t.findByText(`No link found in what you copied.`)).toBeInTheDocument(),await D(q(t)).toHaveValue(``)}},Q={args:{onNavigate:()=>{},onSave:()=>{},readClipboardText:()=>Promise.reject(Error(`no clipboard`))},render:K,play:async({canvasElement:e})=>{let t=k(e);await O.click(t.getByRole(`button`,{name:`Paste job link`})),await D(await t.findByText(`Couldn’t read your clipboard. Paste into the field instead.`)).toBeInTheDocument()}},$={args:{onNavigate:()=>{},onSave:()=>{},readClipboardText:ct},render:K,play:async({canvasElement:e})=>{let t=k(e);await O.click(t.getByRole(`button`,{name:`Paste job link`})),await new Promise(e=>window.setTimeout(e,50)),await D(q(t)).toHaveValue(``),await D(t.queryByText(/clipboard|No link found/)).toBeNull()}},lt=[`Empty`,`UrlFilled`,`RevealedEmpty`,`Filled`,`FetchSuccess`,`FetchFailed`,`FetchFailedShown`,`SaveFailedShown`,`SaveFailed`,`FilledFromLinkShown`,`ReadLinkCompanyAndRole`,`ReadLinkCompanyOnly`,`ReadLinkNothing`,`ReaderJobPosting`,`ReaderRefusedFallsBack`,`PasteAndClearLink`,`PasteThenReadLink`,`PasteNoteEmptyClipboard`,`PasteNoteNoLink`,`PasteNoteClipboardUnavailable`,`PasteRefusedSaysNothing`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    onSave: () => {},
    onNavigate: () => {}
  },
  render: args => <div style={{
    width: 393,
    border: '1px solid #e3e5ea'
  }}>
      <AddPositionScreen {...args} />
    </div>
}`,...j.parameters?.docs?.source},description:{story:`Frame 1 of the Create position flow — just the headline, the URL field and "Create
position" (disabled until there's a URL). Type or paste a URL, then press Create position:
the sync icon turns, the staged text plays, and the position details appear below with
Company and Role auto-filled. How did I apply? is left for you to choose, then Save details.
(The fetch itself is a stub — see the component's doc comment.)`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    onSave: () => {},
    onNavigate: () => {},
    defaultUrl: 'https://www.comeet.com/jobs/northwindlabs/senior-product-designer'
  },
  render: args => <div style={{
    width: 393,
    border: '1px solid #e3e5ea'
  }}>
      <AddPositionScreen {...args} />
    </div>
}`,...M.parameters?.docs?.source},description:{story:`Frame 2 — a URL has been pasted; Create position is ready to press.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    onSave: () => {},
    onNavigate: () => {},
    defaultUrl: 'https://www.comeet.com/jobs/northwindlabs/senior-product-designer',
    defaultRevealed: true,
    defaultFetchState: 'failed'
  },
  render: args => <div style={{
    width: 393,
    border: '1px solid #e3e5ea'
  }}>
      <AddPositionScreen {...args} />
    </div>
}`,...N.parameters?.docs?.source},description:{story:`Frame 4 with nothing filled in yet — details visible, Save details disabled. Since the
2026-10-15 app-shell build the only way to reach this is a failed fetch, so it now shows that
state (with its note and Create position enabled) — see FetchFailedShown, which is the same
thing; kept so the story list doesn't lose an entry.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    onSave: () => {},
    onNavigate: () => {},
    defaultUrl: 'https://www.comeet.com/jobs/northwindlabs/senior-product-designer',
    defaultCompany: 'NORTHWIND Labs',
    defaultRole: 'Senior Product Designer',
    defaultHowApplied: 'referred'
  },
  render: args => <div style={{
    width: 393,
    border: '1px solid #e3e5ea'
  }}>
      <AddPositionScreen {...args} />
    </div>
}`,...P.parameters?.docs?.source},description:{story:`Frame 4 as designed — Company and Role filled, How did I apply? chosen, Save details enabled.
Create position is disabled (a fetch has succeeded, so Save details is the one call to
action); edit the URL to see it return to the idle state with the details hidden.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Fetch success (interactive)',
  args: {
    onNavigate: () => {},
    onSave: () => {},
    defaultUrl: URL_SAMPLE
  },
  render: args => <div style={{
    width: 393,
    border: '1px solid var(--color-border-default)'
  }}>
      <AddPositionScreen {...args} />
    </div>
}`,...F.parameters?.docs?.source},description:{story:`The default stub, with a URL already in: press Create position, the sync plays, Company and
Role fill in and Create position goes disabled — Save details is the only call to action.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Fetch failed (interactive)',
  args: {
    onNavigate: () => {},
    onSave: () => {},
    onFetch: failingFetch,
    defaultUrl: URL_SAMPLE
  },
  render: args => <div style={{
    width: 393,
    border: '1px solid var(--color-border-default)'
  }}>
      <AddPositionScreen {...args} />
    </div>
}`,...I.parameters?.docs?.source},description:{story:`Press Create position: the sync plays, then the link "fails to read" — the details block
opens EMPTY with the note under the button, Create position stays enabled so retrying is
pressing it again, and Save details stays disabled until Company and Role are typed. Editing
the URL clears the note but keeps the details open.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    onNavigate: () => {},
    onSave: () => {},
    onFetch: failingFetch,
    defaultUrl: URL_SAMPLE,
    defaultFetchState: 'failed'
  },
  render: args => <div style={{
    width: 393,
    border: '1px solid var(--color-border-default)'
  }}>
      <AddPositionScreen {...args} />
    </div>
}`,...L.parameters?.docs?.source},description:{story:`Canvas artboard 08 as a still: failed fetch, details open and empty, note showing.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    onNavigate: () => {},
    onSave: failingSave,
    defaultUrl: URL_SAMPLE,
    defaultCompany: 'Acme Corp',
    defaultRole: 'Senior Product Designer',
    defaultHowApplied: 'referred',
    defaultSaveFailed: true
  },
  render: args => <div style={{
    width: 393,
    border: '1px solid var(--color-border-default)'
  }}>
      <AddPositionScreen {...args} />
    </div>
}`,...R.parameters?.docs?.source},description:{story:`Canvas artboard 09 as a still: fetched, filled, Save details enabled, and the save has
failed — the note sits between How did I apply? and Save details.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Save failed (interactive)',
  args: {
    onNavigate: () => {},
    onSave: failingSave,
    defaultUrl: URL_SAMPLE,
    defaultCompany: 'Acme Corp',
    defaultRole: 'Senior Product Designer',
    defaultHowApplied: 'referred'
  },
  render: args => <div style={{
    width: 393,
    border: '1px solid var(--color-border-default)'
  }}>
      <AddPositionScreen {...args} />
    </div>
}`,...z.parameters?.docs?.source},description:{story:`Press Save details: the save rejects, the note appears, nothing else changes. Press again to
retry (this one always fails).`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    onNavigate: () => {},
    onSave: () => {},
    onFetch: readLink,
    defaultUrl: COMEET_SAMPLE,
    defaultCompany: 'Northwind Labs',
    defaultRole: 'Senior Product Designer',
    defaultFetchState: 'success',
    defaultFilledFromLink: true
  },
  render: args => <div style={{
    width: 393,
    border: '1px solid var(--color-border-default)'
  }}>
      <AddPositionScreen {...args} />
    </div>
}`,...B.parameters?.docs?.source},description:{story:`A still of the filled state after the link was read: Company and Role from the Comeet link, the
"Filled in from the link" note under Create position (disabled), How did I apply? untouched.
Note copy pending ux-writer review.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Read link: company and role (interactive)',
  args: {
    onNavigate: () => {},
    onSave: () => {},
    onFetch: readLink,
    defaultUrl: COMEET_SAMPLE
  },
  render: args => <div style={{
    width: 393,
    border: '1px solid var(--color-border-default)'
  }}>
      <AddPositionScreen {...args} />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: /Create position/
    }));
    await expect(await canvas.findByLabelText('Company')).toHaveValue('Northwind Labs');
    await expect(canvas.getByLabelText('Role')).toHaveValue('Senior Product Designer');
    await expect(canvas.getByText('Filled in from the link. Check the details.')).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: /Create position/
    })).toBeDisabled();
    await expect(canvas.getByLabelText('How did I apply?')).toHaveValue('');
  }
}`,...V.parameters?.docs?.source},description:{story:`Press Create position with a Comeet link: Company and Role fill in from the link, the note
shows, Create position goes disabled, How did I apply? stays empty.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Read link: company only (interactive)',
  args: {
    onNavigate: () => {},
    onSave: () => {},
    onFetch: readLink,
    defaultUrl: 'https://jobs.lever.co/marlowe/3f2a1b4c-5d6e-4f70-8a9b-0c1d2e3f4a5b'
  },
  render: args => <div style={{
    width: 393,
    border: '1px solid var(--color-border-default)'
  }}>
      <AddPositionScreen {...args} />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: /Create position/
    }));
    await expect(await canvas.findByLabelText('Company')).toHaveValue('Marlowe');
    await expect(canvas.getByLabelText('Role')).toHaveValue('');
    await expect(canvas.getByText('Filled in from the link. Check the details.')).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: /Save details/
    })).toBeDisabled();
  }
}`,...H.parameters?.docs?.source},description:{story:`A Lever link carries only the company: Role stays empty for the person to type, so Save
details stays disabled until they do.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Read link: nothing readable (interactive)',
  args: {
    onNavigate: () => {},
    onSave: () => {},
    onFetch: readLink,
    defaultUrl: 'https://www.linkedin.com/jobs/view/3912345678/'
  },
  render: args => <div style={{
    width: 393,
    border: '1px solid var(--color-border-default)'
  }}>
      <AddPositionScreen {...args} />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: /Create position/
    }));
    await expect(await canvas.findByText('Couldn’t read that link. Add the details below.')).toBeInTheDocument();
    await expect(canvas.getByLabelText('Company')).toHaveValue('');
    await expect(canvas.queryByText('Filled in from the link. Check the details.')).toBeNull();
    await expect(canvas.getByRole('button', {
      name: /Create position/
    })).toBeEnabled();
  }
}`,...U.parameters?.docs?.source},description:{story:`A LinkedIn link gives nothing (job boards are skipped): the existing failure state.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Reader: job posting (mocked, interactive)',
  args: {
    onNavigate: () => {},
    onSave: () => {},
    onFetch: mockedReader({
      source: 'jobposting',
      title: 'Staff Product Designer',
      company: 'Quarry',
      location: 'Tel Aviv',
      logoUrl: 'https://example.test/logo.png'
    }),
    defaultUrl: 'https://www.linkedin.com/jobs/view/3912345678/'
  },
  render: args => <div style={{
    width: 393,
    border: '1px solid var(--color-border-default)'
  }}>
      <AddPositionScreen {...args} />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: /Create position/
    }));
    await expect(canvas.getByRole('button', {
      name: /Create position/
    })).toHaveAttribute('aria-busy', 'true');
    await expect(await canvas.findByLabelText('Company', {}, {
      timeout: 4000
    })).toHaveValue('Quarry');
    await expect(canvas.getByLabelText('Role')).toHaveValue('Staff Product Designer');
    await expect(canvas.getByText('Filled in from the link. Check the details.')).toBeInTheDocument();
  }
}`,...W.parameters?.docs?.source},description:{story:`The reader found a JobPosting on a LinkedIn page (which the local parser can't read): the
fetching state plays for about 1.5s, then Company and Role come from the reader. Location and
logo in the answer are ignored.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Reader: refused, local fallback (mocked, interactive)',
  args: {
    onNavigate: () => {},
    onSave: () => {},
    onFetch: mockedReader({
      error: 'not allowed'
    }, 403),
    defaultUrl: COMEET_SAMPLE
  },
  render: args => <div style={{
    width: 393,
    border: '1px solid var(--color-border-default)'
  }}>
      <AddPositionScreen {...args} />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: /Create position/
    }));
    await expect(await canvas.findByLabelText('Company', {}, {
      timeout: 4000
    })).toHaveValue('Northwind Labs');
    await expect(canvas.getByLabelText('Role')).toHaveValue('Senior Product Designer');
  }
}`,...G.parameters?.docs?.source},description:{story:`The reader refuses (403, as it does outside the hosted app): the local parser fills from the
Comeet address instead, after the same wait.`,...G.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    onNavigate: () => {},
    onSave: () => {},
    readClipboardText: async () => 'Designer at Acme https://jobs.example.test/acme/42 '
  },
  render: frame,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', {
      name: /Create position/
    })).toBeDisabled();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Paste job link'
    }));
    await waitFor(() => expect(urlField(canvas)).toHaveValue('https://jobs.example.test/acme/42'));
    await expect(document.activeElement).not.toBe(urlField(canvas));
    await expect(canvas.queryByRole('button', {
      name: 'Paste job link'
    })).toBeNull();
    await expect(canvas.getByRole('button', {
      name: /Create position/
    })).toBeEnabled();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Clear job link'
    }));
    await expect(urlField(canvas)).toHaveValue('');
    await expect(canvas.getByRole('button', {
      name: 'Paste job link'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: /Create position/
    })).toBeDisabled();
  }
}`,...J.parameters?.docs?.source},description:{story:`Empty -> paste -> filled -> clear. The clipboard button ("Paste job link") fills the first link in
what was copied, nothing is focused (no keyboard), the slot becomes "Clear job link", Create
position turns on, and Clear empties the field and brings Paste back.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    onNavigate: () => {},
    onSave: () => {},
    onFetch: readLink,
    readClipboardText: async () => COMEET_SAMPLE
  },
  render: frame,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Paste job link'
    }));
    await userEvent.click(await canvas.findByRole('button', {
      name: /Create position/
    }));
    await expect(await canvas.findByLabelText('Company')).toHaveValue('Northwind Labs');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Clear job link'
    }));
    await expect(canvas.queryByLabelText('Company')).toBeNull();
  }
}`,...Y.parameters?.docs?.source},description:{story:`A pasted link feeds the link reader exactly like a typed one: Create position fills Company and
Role from it. Clearing the link afterwards hides the details again (a URL edit, as before).`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    onNavigate: () => {},
    onSave: () => {},
    readClipboardText: async () => ' \\n'
  },
  render: frame,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Paste job link'
    }));
    await expect(await canvas.findByText('Your clipboard is empty. Copy the link first.')).toBeInTheDocument();
    await expect(urlField(canvas)).toHaveValue('');
    await userEvent.type(urlField(canvas), 'a');
    await expect(canvas.queryByText('Your clipboard is empty. Copy the link first.')).toBeNull();
  }
}`,...X.parameters?.docs?.source},description:{story:`Note A: an empty clipboard. Nothing is filled; typing in the field clears the note.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    onNavigate: () => {},
    onSave: () => {},
    readClipboardText: async () => 'call me tomorrow'
  },
  render: frame,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Paste job link'
    }));
    await expect(await canvas.findByText('No link found in what you copied.')).toBeInTheDocument();
    await expect(urlField(canvas)).toHaveValue('');
  }
}`,...Z.parameters?.docs?.source},description:{story:`Note B: text with no link in it is refused (before, Add took any text).`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    onNavigate: () => {},
    onSave: () => {},
    readClipboardText: () => Promise.reject(new Error('no clipboard'))
  },
  render: frame,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Paste job link'
    }));
    await expect(await canvas.findByText('Couldn’t read your clipboard. Paste into the field instead.')).toBeInTheDocument();
  }
}`,...Q.parameters?.docs?.source},description:{story:`Note C: the clipboard cannot be read.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    onNavigate: () => {},
    onSave: () => {},
    readClipboardText: refusedRead
  },
  render: frame,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Paste job link'
    }));
    await new Promise(resolve => window.setTimeout(resolve, 50));
    await expect(urlField(canvas)).toHaveValue('');
    await expect(canvas.queryByText(/clipboard|No link found/)).toBeNull();
  }
}`,...$.parameters?.docs?.source},description:{story:`The iOS Paste bubble was dismissed (the read is refused): nothing is filled and nothing is said.`,...$.parameters?.docs?.description}}}})))()}ut();export{j as Empty,I as FetchFailed,L as FetchFailedShown,F as FetchSuccess,P as Filled,B as FilledFromLinkShown,J as PasteAndClearLink,Q as PasteNoteClipboardUnavailable,X as PasteNoteEmptyClipboard,Z as PasteNoteNoLink,$ as PasteRefusedSaysNothing,Y as PasteThenReadLink,V as ReadLinkCompanyAndRole,H as ReadLinkCompanyOnly,U as ReadLinkNothing,W as ReaderJobPosting,G as ReaderRefusedFallsBack,N as RevealedEmpty,z as SaveFailed,R as SaveFailedShown,M as UrlFilled,lt as __namedExportsOrder,ot as default};