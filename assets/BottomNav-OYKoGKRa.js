import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./createLucideIcon-BY-0_8fW.js";import{i,n as a,r as o,t as s}from"./search-vPTNrDkA.js";import{n as c,t as l}from"./plus-DrKecD8k.js";var u,d;function f(){return(f=e((()=>{n(),u={name:`activity`,size:24,node:[[`path`,{d:`M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2`,key:`169zse`}]]},u.node,d=r(u)})))()}var p,m;function h(){return(h=e((()=>{n(),p={name:`settings`,size:24,node:[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`,key:`1i5ecw`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]},p.node,m=r(p)})))()}var g,_,v,y,b;function x(){return(x=e((()=>{g=`_nav_5c4yd_1`,_=`_bar_5c4yd_3`,v=`_tab_5c4yd_99`,y=`_label_5c4yd_129`,b={nav:g,bar:_,tab:v,label:y}})))()}function S({active:e,onNavigate:t,className:n}){return(0,C.jsx)(`nav`,{className:[b.nav,n].filter(Boolean).join(` `),"aria-label":`Primary`,children:(0,C.jsx)(`div`,{className:b.bar,children:w.map(({id:n,label:r,aria:i,Icon:a})=>(0,C.jsxs)(`button`,{type:`button`,className:b.tab,"data-active":e===n||void 0,"aria-label":i,"aria-current":e===n?`page`:void 0,onClick:()=>t?.(n),children:[(0,C.jsx)(a,{size:22,"aria-hidden":`true`}),(0,C.jsx)(`span`,{className:b.label,children:r})]},n))})})}var C,w;function T(){return(T=e((()=>{f(),i(),c(),a(),h(),x(),C=t(),w=[{id:`settings`,label:`Settings`,Icon:m},{id:`stack`,label:`Stack`,Icon:o},{id:`add`,label:`Add`,aria:`Add position`,Icon:l},{id:`dashboard`,label:`Dashboard`,Icon:d},{id:`search`,label:`Search`,Icon:s}],S.__docgenInfo={description:`Bottom Nav — built in code 2026-10-13. It exists in Figma (SHO-18, with Nav Item SHO-7 and Nav
Add Button SHO-8) but was never translated; this is the first code version, made for the
"Create position" flow whose frames each show it (instance 302:2294).

**What's confirmed vs. inferred — read this before trusting it.** The Figma MCP quota ran out
before this instance's own styles could be pulled, so:
  - *From the frame metadata (exact):* 393x57 across the bottom edge of the screen.
  - *From the user's screenshots (measured, not read from Figma):* five icon-only items (decision
    #9 — no labels), the Add item a dark rounded square with a white plus, the others in
    tertiary gray, a 1px top border on a surface fill. The 8px padding / 16px gap / item size
    was the arithmetic that reproduced the 57px height and the icons' horizontal positions.
  - *Guessed:* icon identities — the Stack icon (see the 2026-11-17 note below, no longer a guess) — the Add fill (\`--color-nav-add-bg\`, gray-700, matched by eye),
    the active tint (\`color/text/primary\`), and the pressed treatment.
  - *Deviation from the frames, decided 2026-10-15:* Dashboard is dimmed (\`--opacity-disabled\`)
    and disabled, as design-brief.md §1 says ("coming soon"). The frames show it undimmed.

**Made bigger 2026-10-19 (Archive brief, decision 12 — Shoham, "feels right" on the phone).**
Bar 64px (was 57), items 48px tall (was 40), Add button 48x48 (was 40x40), nav icons 26px (was
24) and the plus 22px (was 20). Driven by \`--size-nav-item\` (40 -> 48). Why: the 40px items
broke the project's own 44px \`--size-touch-target\`. The icon sizes are literals in this file as
before (there is no icon-size token). CALL I MADE: the brief says "64px" but also "8 + 48 + 8
+ 1px border", which adds to 65. Its other derived numbers (Toast 80 = 64 + 16, "3px higher"
= 7 / 2) all assume 64, and Figma-wins, so the bar is 64 with the border drawn inside the top
8px (\`padding-top: 8px - 1px\`). If 65 was meant, change that one padding and the \`+ 1px\` that
StackScreen's \`--stack-nav-height\` no longer carries.

**Dashboard switched on 2026-11-09** (Dashboard slice 1): the item is a normal, focusable button now,
so the 2026-10-15 deviation above (dimmed, disabled) no longer applies and the item matches the
Figma frames. \`disabled\` stays on the item type for any future "coming soon" entry.

**Stack icon changed 2026-11-17 (Shoham, UI audit decision 5):** \`Layers\` instead of \`Copy\`. \`Copy\`
was a guess from the screenshot (two overlapping squares) and clashed with the "Copy saved
details" action, which keeps \`Copy\`. \`Layers\` is a pick from the audit, not a Figma-confirmed
icon name; check it against the Figma nav when quota allows.

Needs a Figma pass (node 302:2294 and the Nav Item / Nav Add Button components) when quota
allows. Icon-only, so each item carries an \`aria-label\`.

**Rebuilt 2026-11-22 as the A2 floating glass capsule (\`briefs/nav-bar-a2-2026-11-22.md\`, Shoham, canvas
board "nav-05-glass-add-plain").** Everything above this note is history; what holds now: five equal
tabs, Settings / Stack / Add / Dashboard / Search, each a 22px icon over a 10px / 500 label, fully round,
at least 44px tall; the current tab is an accent-100 pill with accent-700 icon and label, the others
gray-500. Add looks exactly like the others (no dark square; the old \`--color-nav-add-bg\` token is
gone). Archive left the bar (now the Stack's Active / Archived control); Settings joined it (the gear
left the title rows). The capsule is 64px, 12px from the side edges, 24px + the home-indicator inset
above the bottom, \`--radius-pill\`, 6px inside; glass is \`--color-nav-glass-bg\` with \`--blur-nav\`
(and the \`-webkit-\` prefix), a 1px light border and \`--shadow-nav\`, with an opaque fallback under
\`@supports\`. CONFIRMED by the brief: the sizes, the 72% white, the blur recipe, the colours of the pill.
MY GUESSES: the border / highlight / shadow values, the tab label's letter-spacing, the 4px icon-label
gap, and keeping the wrapper in flow (sticky, as before) so no screen needed new bottom padding; only the
three places that summed the old bar's height (Stack, toast, post-archive screen) now use
\`--size-nav-footprint\`. No sliding pill: the current tab just switches (the brief allows it). The
hidden-while-typing rule for touch screens (2026-10-25) is unchanged. Icon-only no longer: labels are
visible, and Add keeps \`aria-label="Add position"\`.`,methods:[],displayName:`BottomNav`,props:{active:{required:!1,tsType:{name:`union`,raw:`'settings' | 'stack' | 'add' | 'dashboard' | 'search'`,elements:[{name:`literal`,value:`'settings'`},{name:`literal`,value:`'stack'`},{name:`literal`,value:`'add'`},{name:`literal`,value:`'dashboard'`},{name:`literal`,value:`'search'`}]},description:`Which destination is current: its tab gets the accent pill. Add is a tab like the others and is
current while the Add screen is open.`},onNavigate:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: BottomNavItemId) => void`,signature:{arguments:[{type:{name:`union`,raw:`'settings' | 'stack' | 'add' | 'dashboard' | 'search'`,elements:[{name:`literal`,value:`'settings'`},{name:`literal`,value:`'stack'`},{name:`literal`,value:`'add'`},{name:`literal`,value:`'dashboard'`},{name:`literal`,value:`'search'`}]},name:`item`}],return:{name:`void`}}},description:``},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}export{T as n,S as t};