import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./createLucideIcon-BY-0_8fW.js";import{n as a,t as o}from"./link-2-wJNXkBip.js";import{n as s,t as c}from"./sparkles-B92JFApm.js";var l,u;function d(){return(d=e((()=>{r(),l={name:`scan-search`,size:24,node:[[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`,key:`aa7l1z`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`,key:`4qcy5o`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`,key:`6vwrx8`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`,key:`ioqczr`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}],[`path`,{d:`m16 16-1.9-1.9`,key:`1dq9hf`}]]},l.node,u=i(l)})))()}var f,p;function m(){return(m=e((()=>{a(),d(),s(),f=[{Icon:o,text:`Opening the link…`},{Icon:u,text:`Reading between the lines…`},{Icon:c,text:`Spotting the good stuff…`}],p=f.length})))()}var h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{h=`_wrap_1jyhk_1`,g=`_row_1jyhk_5`,_=`_icons_1jyhk_13`,v=`_texts_1jyhk_14`,y=`_icon_1jyhk_13`,b=`_text_1jyhk_14`,x=`_pop_1jyhk_1`,S=`_srOnly_1jyhk_102`,C={wrap:h,row:g,icons:_,texts:v,icon:y,text:b,pop:x,srOnly:S}})))()}function T({stageIndex:e,stageMs:t=500,className:n}){let r=e!==void 0,[i,a]=(0,E.useState)(0);(0,E.useEffect)(()=>{if(r||i>=p-1)return;let e=window.setTimeout(()=>a(e=>e+1),t);return()=>window.clearTimeout(e)},[r,i,t]);let o=r?e:i,s=e=>e<o?`done`:e===o?`active`:`pending`;return(0,D.jsxs)(`div`,{className:[C.wrap,n].filter(Boolean).join(` `),role:`status`,children:[(0,D.jsx)(`span`,{className:C.srOnly,children:`Fetching details…`}),(0,D.jsxs)(`div`,{className:C.row,"aria-hidden":`true`,children:[(0,D.jsx)(`span`,{className:C.icons,children:f.map(({Icon:e},t)=>(0,D.jsx)(`span`,{className:C.icon,"data-state":s(t),children:(0,D.jsx)(e,{size:16})},t))}),(0,D.jsx)(`span`,{className:C.texts,children:f.map(({text:e},t)=>(0,D.jsx)(`span`,{className:C.text,"data-state":s(t),children:e},t))})]})]})}var E,D;function O(){return(O=e((()=>{E=t(),m(),w(),D=n(),T.__docgenInfo={description:`Fetching Indicator — built 2026-10-12. Replaces the flat "Fetching details…" helper text that
the Add Position screen showed under the URL field while the (still stubbed) fetch ran.

**Why:** a single static line reads as "stuck"; three short beats read as the system actively
doing something. This is still entirely part of the fetch *stub* — no network call happens,
and the post-reveal "demo data — real fetch not wired up yet" disclosure stays exactly as it
was. The copy is playful, so it must never be mistaken for evidence of real work.

**Behavior:** advances through the stages on a timer and then *holds* on the last one — it is
deliberately not tied to how long the fetch takes, so a real fetch can replace the stub later
without retuning anything here (a fast one just unmounts it early, a slow one waits on the
final line instead of looping).

**Motion** (built against the \`animate\` skill's rules): the icon pops with a small overshoot
(CSS keyframes — this sequence is predetermined and non-interruptible, and needs a defined
overshoot a plain transition can't give); the text crossfades and slides up. All three stages
stay mounted and stacked in one grid cell, so swaps are transitions on \`data-state\` rather
than remounts. Under \`prefers-reduced-motion: reduce\` it falls back to a plain opacity
crossfade — no scale, no travel.

**Accessibility:** the animated lines are \`aria-hidden\`; a single \`role="status"\` line
announces "Fetching details…" once, so a screen reader isn't read three lines in two seconds.
Mounting a live region together with its content isn't announced reliably by every screen
reader — worth a real-device check, not verified here.`,methods:[],displayName:`FetchingIndicator`,props:{stageIndex:{required:!1,tsType:{name:`union`,raw:`0 | 1 | 2`,elements:[{name:`literal`,value:`0`},{name:`literal`,value:`1`},{name:`literal`,value:`2`}]},description:`Pins the indicator to one stage and turns the internal timer off — for a deterministic
Storybook frame or screenshot. Leave undefined for the live, self-advancing sequence.`},stageMs:{required:!1,tsType:{name:`number`},description:`Per-stage duration for the live sequence. Defaults to FETCH_STAGE_MS.`,defaultValue:{value:`500`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}export{m as i,O as n,p as r,T as t};