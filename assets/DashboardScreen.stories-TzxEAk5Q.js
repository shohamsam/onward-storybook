import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./createLucideIcon-BY-0_8fW.js";import{n as ee,t as te}from"./BottomNav-OYKoGKRa.js";import{n as a,t as ne}from"./ScreenTitleRow-BKakq9iW.js";import{n as o,o as s}from"./stackFixtures-DLE0JGwT.js";import{S as c,T as re,b as ie,d as ae,f as l,g as oe,h as se,i as ce,k as le,l as ue,m as de,n as fe,o as u,p as pe,r as me,s as he,t as ge,u as _e}from"./dashboardFixtures-DG5jXcf8.js";import{n as ve,t as ye}from"./FlowChart-D3monPuA.js";import{a as be,n as xe,o as Se,r as Ce,s as we,t as Te}from"./JourneyChart-CBE2Grlp.js";var d,Ee;function De(){return(De=e((()=>{r(),d={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]},d.node,Ee=i(d)})))()}var f,p;function m(){return(m=e((()=>{r(),f={name:`maximize-2`,size:24,node:[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`m21 3-7 7`,key:`1l2asr`}],[`path`,{d:`m3 21 7-7`,key:`tjx5ai`}],[`path`,{d:`M9 21H3v-6`,key:`wtvkvv`}]]},f.node,p=i(f)})))()}var Oe,h,g,_,v,y,b,x,S,C,w,T,E,D,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,O,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,k;function Ze(){return(Ze=e((()=>{Oe=`_screen_e2s4q_3`,h=`_title_e2s4q_14`,g=`_main_e2s4q_24`,_=`_card_e2s4q_33`,v=`_cardHead_e2s4q_48`,y=`_numbers_e2s4q_56`,b=`_stat_e2s4q_62`,x=`_big_e2s4q_69`,S=`_statLabel_e2s4q_79`,C=`_heroNote_e2s4q_80`,w=`_note_e2s4q_81`,T=`_statWithDot_e2s4q_91`,E=`_dot_e2s4q_96`,D=`_dotCall_e2s4q_103`,ke=`_dotInterview_e2s4q_106`,Ae=`_dotOffer_e2s4q_109`,je=`_goingHead_e2s4q_114`,Me=`_range_e2s4q_123`,Ne=`_cardTitle_e2s4q_132`,Pe=`_rows_e2s4q_141`,Fe=`_row_e2s4q_141`,Ie=`_tile_e2s4q_162`,Le=`_tileWeekday_e2s4q_175`,Re=`_tileDay_e2s4q_182`,O=`_tileApplied_e2s4q_192`,ze=`_tileCall_e2s4q_196`,Be=`_tileInterview_e2s4q_200`,Ve=`_tileAssignment_e2s4q_204`,He=`_tileOffer_e2s4q_208`,Ue=`_rowText_e2s4q_213`,We=`_rowLabel_e2s4q_217`,Ge=`_rowCompany_e2s4q_218`,Ke=`_srOnly_e2s4q_238`,qe=`_expand_e2s4q_251`,Je=`_tappable_e2s4q_272`,Ye=`_heroPair_e2s4q_283`,Xe=`_arrow_e2s4q_288`,k={screen:Oe,title:h,main:g,card:_,cardHead:v,numbers:y,stat:b,big:x,statLabel:S,heroNote:C,note:w,statWithDot:T,dot:E,dotCall:D,dotInterview:ke,dotOffer:Ae,goingHead:je,range:Me,cardTitle:Ne,rows:Pe,row:Fe,tile:Ie,tileWeekday:Le,tileDay:Re,tileApplied:O,tileCall:ze,tileInterview:Be,tileAssignment:Ve,tileOffer:He,rowText:Ue,rowLabel:We,rowCompany:Ge,srOnly:Ke,expand:qe,tappable:Je,heroPair:Ye,arrow:Xe}})))()}function A(e,t,n){return e===1?t:n}function Qe({step:e}){let[t,n,r]=e.date.split(`-`).map(Number),i=tt[new Date(t,n-1,r).getDay()];return(0,j.jsxs)(`li`,{className:k.row,children:[(0,j.jsxs)(`time`,{className:`${k.tile} ${nt[e.stage]}`,dateTime:e.date,children:[(0,j.jsx)(`span`,{className:k.tileWeekday,children:i}),(0,j.jsx)(`span`,{className:k.tileDay,children:r})]}),(0,j.jsxs)(`div`,{className:k.rowText,children:[(0,j.jsx)(`div`,{className:k.rowLabel,children:e.label}),(0,j.jsx)(`div`,{className:k.rowCompany,children:e.company})]})]})}function $e({positions:e,today:t,onNavigate:n,onOpenFlow:r,onOpenJourneys:i,className:ee}){let a=le(e,t),o=ie(e,t),s=(0,et.useMemo)(()=>be(e,t),[e,t]),{wins:c}=a,ae=c.calls===0&&c.interviews===0&&c.offers===0,l=[k.screen,ee].filter(Boolean).join(` `);return(0,j.jsxs)(`div`,{className:l,children:[(0,j.jsx)(ne,{children:(0,j.jsx)(`h1`,{className:k.title,children:`Dashboard`})}),(0,j.jsx)(`main`,{className:k.main,children:a.total===0?(0,j.jsxs)(`section`,{className:k.card,"aria-labelledby":`dash-empty`,children:[(0,j.jsx)(`div`,{className:k.cardHead,children:(0,j.jsx)(`h2`,{className:k.cardTitle,id:`dash-empty`,children:`Nothing to count yet`})}),(0,j.jsx)(`p`,{className:k.note,children:`Add a position and this fills in as you go.`})]}):(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(`section`,{className:k.card,"aria-labelledby":`dash-wins`,children:[(0,j.jsx)(`div`,{className:k.cardHead,children:(0,j.jsx)(`h2`,{className:k.cardTitle,id:`dash-wins`,children:`What you’ve achieved`})}),(0,j.jsxs)(`div`,{className:k.numbers,children:[(0,j.jsxs)(`div`,{className:k.stat,children:[(0,j.jsx)(`span`,{className:k.big,children:c.calls}),(0,j.jsxs)(`span`,{className:`${k.statLabel} ${k.statWithDot}`,children:[(0,j.jsx)(`span`,{className:`${k.dot} ${k.dotCall}`,"aria-hidden":`true`}),A(c.calls,`call`,`calls`)]})]}),(0,j.jsxs)(`div`,{className:k.stat,children:[(0,j.jsx)(`span`,{className:k.big,children:c.interviews}),(0,j.jsxs)(`span`,{className:`${k.statLabel} ${k.statWithDot}`,children:[(0,j.jsx)(`span`,{className:`${k.dot} ${k.dotInterview}`,"aria-hidden":`true`}),A(c.interviews,`interview`,`interviews`)]})]}),(0,j.jsxs)(`div`,{className:k.stat,children:[(0,j.jsx)(`span`,{className:k.big,children:c.offers}),(0,j.jsxs)(`span`,{className:`${k.statLabel} ${k.statWithDot}`,children:[(0,j.jsx)(`span`,{className:`${k.dot} ${k.dotOffer}`,"aria-hidden":`true`}),A(c.offers,`offer`,`offers`)]})]})]}),(0,j.jsx)(`p`,{className:k.heroNote,children:ae?`Your wins show up here as you add steps.`:`From ${a.total} ${A(a.total,`application`,`applications`)}${a.since?` since ${re(a.since)}`:``}.`})]}),(0,j.jsxs)(`section`,{className:k.card,"aria-labelledby":`dash-next`,children:[(0,j.jsxs)(`div`,{className:k.cardHead,children:[(0,j.jsx)(`h2`,{className:k.cardTitle,id:`dash-next`,children:`Coming up`}),(0,j.jsx)(`span`,{className:k.range,children:`next 2 weeks`})]}),a.upcoming.length===0?(0,j.jsx)(`p`,{className:k.note,children:`Nothing in the next 2 weeks.`}):(0,j.jsx)(`ul`,{className:k.rows,children:a.upcoming.map((e,t)=>(0,j.jsx)(Qe,{step:e},t))})]}),(0,j.jsxs)(`section`,{className:[k.card,r?k.tappable:``].filter(Boolean).join(` `),"aria-labelledby":`dash-flow`,onClick:r,children:[(0,j.jsxs)(`div`,{className:k.cardHead,children:[(0,j.jsx)(`h2`,{className:k.cardTitle,id:`dash-flow`,children:`How far they get`}),r&&(0,j.jsx)(`button`,{type:`button`,className:k.expand,"aria-label":`Open How far they get full screen`,children:(0,j.jsx)(p,{size:16,"aria-hidden":`true`})})]}),(0,j.jsxs)(`div`,{className:k.goingHead,children:[(0,j.jsxs)(`div`,{className:k.heroPair,children:[(0,j.jsx)(`span`,{className:k.big,children:o.total}),(0,j.jsx)(`span`,{className:k.arrow,"aria-hidden":`true`,children:(0,j.jsx)(Ee,{size:20})}),(0,j.jsx)(`span`,{className:k.big,children:o.reached.offer})]}),(0,j.jsxs)(`p`,{className:k.statLabel,children:[A(o.total,`application`,`applications`),` to an offer · `,o.active,` still going`]})]}),(0,j.jsx)(ye,{counts:o})]}),(0,j.jsxs)(`section`,{className:[k.card,i?k.tappable:``].filter(Boolean).join(` `),"aria-labelledby":`dash-journeys`,onClick:i,children:[(0,j.jsxs)(`div`,{className:k.cardHead,children:[(0,j.jsx)(`h2`,{className:k.cardTitle,id:`dash-journeys`,children:`Journeys`}),i&&(0,j.jsx)(`button`,{type:`button`,className:k.expand,"aria-label":`Open Journeys full screen`,children:(0,j.jsx)(p,{size:16,"aria-hidden":`true`})})]}),s.length===0?(0,j.jsx)(`p`,{className:k.note,children:`Shows once a position has an applied date.`}):(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`p`,{className:k.srOnly,children:we(s)}),(0,j.jsx)(Te,{groups:[{items:s}],today:t}),(0,j.jsx)(xe,{})]})]})]})}),(0,j.jsx)(te,{active:`dashboard`,onNavigate:n})]})}var et,j,tt,nt;function rt(){return(rt=e((()=>{et=t(),De(),m(),a(),ee(),ve(),Ce(),c(),Se(),Ze(),j=n(),tt=[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],nt={applied:k.tileApplied,call:k.tileCall,interview:k.tileInterview,assignment:k.tileAssignment,offer:k.tileOffer},$e.__docgenInfo={description:`Dashboard screen, slice 1 — built 2026-11-09 from \`briefs/dashboard-slice-1.md\` (look: the canvas
board "v2: Keep me going", \`design-briefs/dashboard-v2-board.reference.html\`, its header and first three
cards). Props-driven: no store, no router, no clock, and it writes nothing. Three cards under the
title: the dark "What you’ve achieved", the tinted "Still going", the white "Coming up"; the Bottom
Nav at the foot with Dashboard current. Read only: nothing on it can be tapped but the nav.
Out of this slice: Getting better, How far they get, When to stop waiting, the period switch.

All the numbers come from \`app/dashboardCounts.ts\` (pure, unit tested): done calls / interviews /
offers across active and archived; one square per readable position coloured by the furthest stage
reached (active first, then "N ended" and the faded archived ones); up to five upcoming app steps
on active positions, labelled by the Card's own mapping (\`upcomingStepLabels\`).

Calls I made (all easy to change):
 - Title is \`type/display\` (28px, as the board draws it), one step larger than the Archive's 19px
   \`heading-lg\`. Change \`.title\` to heading-lg to match the other tabs.
 - A home assignment counts as "interview" for the square colour (shares accent 500), and the legend
   has four entries, not five. It is NOT counted in the Interviews number. (Brief, flagged.)
 - A "planned" or undated or future-dated step is never a win. An imported step with no date is
   therefore not counted either (it shows as done on the Card, but the brief's rule needs a real date).
 - The squares are fixed 29px and wrap (flex), so at 375px a row holds 8, not the board's 9 at 393.
 - Squares are not tappable and carry no per-square label; the whole picture has one sentence of
   visually hidden text (\`squaresSentence\`), the grids are hidden from assistive tech.
 - Board details I left out: the Whole search / Last 30 days switch, the "next 2 weeks" caption on
   Coming up, and the caption "37 ended · faded to the stage they reached" (shortened to "37 ended"
   as the brief says). The day number is 20px via a new token; the board's weekday is 11px, drawn
   here at \`type/caption\` (11.5px).
 - Empty rule: with no readable position at all the screen shows one card, "Nothing to
   count yet", and no sections.
 - Twin records (a repeated id in a seed file) are counted and drawn like any other readable one.

2026-11-17 (type scale): every text style is now one of the app-wide scale's tokens (title 19/600, heading 15/500, stat 34/500
and stat-sm 20/500 with tabular figures, note 13/400, small 12/400, label 13/500). The date tile's weekday is
13px sentence case (\`label\`, Shoham's decision 4; was 12px), the title is \`title\` (19/600, was 28/500 and then
19/700), and the "45 -> 1" arrow is a lucide ArrowRight icon instead of a "→" glyph (audit finding 7).
The "Calls I made" and RESTYLED notes below describe the earlier type; the tokens they name are gone.

RESTYLED 2026-11-16 to Shoham's card rules (briefs/dashboard.md open question 19; look from
\`design-briefs/dashboard-v8-board.reference.html\`, its card look only). Visual only: counting, data,
navigation and behaviour are untouched. Inter at 400 and 500 only (title 28/500, card title 15/500,
big number 34/500, notes 13/400, small labels 12/400, row text 15/500); text is ink or grey, nothing
else; every card is white, radius 28, the card shadow, padding 20, gap 16, with the same header row
(title left; slice 2 adds the expand button). The dark hero card and both tints are gone; the Still
going squares are round dots; the date tile is a neutral sunken surface. Supersedes the "Calls I made"
above that mention type/display, the 11.5px weekday and the tint.
Calls I made in the restyle (easy to change): the date tile weekday is GREY, not accent (12px text is
text, not a mark); the date tile stays a rounded square at --radius-chip (14), a pill looks wrong at
48x52; "Still going" now has a header-row title and a big number with a grey line "position(s)" under it,
where before the number sat beside the words "still going" (the line is new, provisional copy); the
"N ended" line is 13/400 grey; the empty-state and Coming-up notes dropped from 14 to 13 to match the
"line under a number" size; the date tile day number is 20/500 ink (it was 20/700).
All words are provisional (ux-writer to review). Not confirmed against Figma: there is none.

SLICE 2, 2026-11-17 (\`briefs/dashboard-slice-2.md\`): two cards under Coming up, in the decided order.
"Getting better": one pill column per month applied (the six most recent months that have an application,
oldest left), as tall as that month's applications, its purple part the share that reached a call or
further, the share (or "1 of 2" for a month under three applications) above and the month below, a hero
"8% -> 33%" from the first and last months with three or more, and a sentence per month as its text
equivalent. "How far they get": the hero "45 -> 1", the flow (\`FlowChart\`) and a header expand button;
the button, or a tap anywhere on the card, calls \`onOpenFlow\`. Counting is in \`app/dashboardCounts.ts\`
(\`funnelCounts\`, \`monthCohorts\`; unit tested); the screen still reads and writes no storage.
Calls I made (easy to change): "the last 6 calendar months that have at least one application" is read
as the six most recent months WITH applications, not a fixed six-month window; a position with no valid
\`appliedDate\`, or one dated after this month, is left out of Getting better ONLY (it still counts in
every other card); with no month data the card keeps its title and shows the "Shows once you've applied
across a few months." line; the sub line reads "application" for one; the flow card is not tappable (and
has no button) when \`onOpenFlow\` is not passed; month label "1 of 2" is reached of total. Not confirmed
by Shoham: all of the above and every new word (provisional).

SLICE 3, 2026-11-17 (\`briefs/dashboard-slice-3.md\`; her edited board "v8: Cleaned-up cards"): the decided set
of cards, in this order: What you’ve achieved, Coming up, How far they get, Journeys. "Still going" (the
squares) and "Getting better" (the month columns) are GONE from the UI, the stories, the counting
(\`squaresSentence\`, \`monthCohorts\` and friends), their tests and the tokens only they used. Everything the
earlier notes above say about squares, "N ended", the legend of stages and Getting better is history.
Coming up now shows app-added steps on active positions dated tomorrow ... today + 14, soonest first, no
cap, with a small grey "next 2 weeks" beside the title and "Nothing in the next 2 weeks." when empty (the
old five-row limit and "Nothing with a date yet." are gone). Journeys: a card with the 7 most recently
applied positions as pill bars on a shared time axis (\`JourneyChart\`, rules in \`app/journeys.ts\`), a legend,
a visually hidden sentence ("7 journeys: 4 still going, 1 offer, 2 ended. Longest 42 days."), the round expand
button and a whole-card tap that call \`onOpenJourneys\` (full page: \`JourneysScreen\`). Same header pattern as
How far they get; that card, its page, sheet and company tap are untouched. Still reads and writes no storage.
Calls I made (easy to change): an ACTIVE position that reached an offer is "Offer" (purple 700); an archived
one is always "Ended" even if it had an offer (the brief says "reached an offer" but also groups by ended);
the empty Journeys line is "Shows once a position has an applied date." (PROVISIONAL). With the old
squares gone the legend is three colours only. Not confirmed by Shoham: all of this and every new word.

2026-11-25 (stage colours; Shoham's decisions in \`design-briefs/dashboard-stage-colors.md\`, look: the "Stage colors"
side of \`design-briefs/dashboard-stage-colors.reference.html\`): the data colours are now the stage palette, not
purple 300/500/700. Visual only: every count, layout, flow and sentence is unchanged. (1) How far they get: bars
in stage colours (\`FlowChart\`). (2) Journeys: bars by furthest stage reached, five-entry legend (\`JourneyChart\`,
\`app/journeys.ts\`). (3) Coming up: the date tile takes the step's stage tint with the weekday and day in the
stage's text colour (all five pass 4.5:1, lowest Assignment 5.3); the stage is the Card's own mapping of the
step TYPE (\`upcomingStepLabels\`), so a home assignment is teal here and only here. (4) What you've achieved:
an 8px stage dot (\`--size-stat-dot\`, new) before "calls" (Call), "interviews" (Interview) and "offer" (Offer);
the numbers stay ink; the dots are decoration (hidden from assistive tech) and the word beside them carries it.
The Q19 card rules (white cards, ink and grey text, Inter 400/500) stand; the Still going / Offer / Ended
legend of the lines above is history.`,methods:[],displayName:`DashboardScreen`,props:{positions:{required:!0,tsType:{name:`unknown`},description:"The READABLE stored positions, active and archived (the caller leaves unreadable slots out).\nThe screen counts them with `app/dashboardCounts.ts`; it reads and writes no storage."},today:{required:!0,tsType:{name:`string`},description:"Today as the phone's local 'YYYY-MM-DD' (the caller passes `localDate(new Date())`, the same\nrule Add a step uses). A prop, so the screen and its stories are deterministic."},onNavigate:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: BottomNavItemId) => void`,signature:{arguments:[{type:{name:`union`,raw:`'settings' | 'stack' | 'add' | 'dashboard' | 'search'`,elements:[{name:`literal`,value:`'settings'`},{name:`literal`,value:`'stack'`},{name:`literal`,value:`'add'`},{name:`literal`,value:`'dashboard'`},{name:`literal`,value:`'search'`}]},name:`item`}],return:{name:`void`}}},description:``},onOpenFlow:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Slice 2: open the "How far they get" full page. Called by the card's expand button and by a tap
anywhere on that card. Omitted, the card is not tappable and has no expand button.`},onOpenJourneys:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Slice 3: open the "Journeys" full page. Called by the card's expand button and by a tap anywhere on that
card. Omitted, the card is not tappable and has no expand button.`},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}var M,N,P,F,I,it,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,at;function ot(){return(ot=e((()=>{o(),rt(),he(),M=n(),{expect:N,fn:P,userEvent:F,within:I}=__STORYBOOK_MODULE_TEST__,it={title:`Screens/Dashboard`,component:$e,parameters:{layout:`fullscreen`},args:{today:ge,onOpenFlow:P(),onOpenJourneys:P()},decorators:[e=>(0,M.jsx)(`div`,{style:s,children:(0,M.jsx)(e,{})})]},L={args:{positions:u()},play:async({canvasElement:e})=>{let t=I(e);await N(t.getByText(`From 45 applications since July 2026.`)).toBeInTheDocument();let n=t.getAllByRole(`heading`,{level:2}).map(e=>e.textContent);await N(n).toEqual([`What you’ve achieved`,`Coming up`,`How far they get`,`Journeys`]),await N(t.queryByRole(`heading`,{name:`Still going`})).toBeNull(),await N(t.queryByRole(`heading`,{name:`Getting better`})).toBeNull(),await N(t.getByRole(`img`,{name:`45 applied, 12 got a call, 8 got an interview, 1 got an offer. 37 ended along the way.`})).toBeInTheDocument(),await N(t.getByText(`applications to an offer · 8 still going`)).toBeInTheDocument(),await N(t.getByText(`7 journeys: 7 still going. Longest 60 days.`)).toBeInTheDocument(),await N(t.getByText(`next 2 weeks`)).toBeInTheDocument(),await N(t.getByRole(`button`,{name:`Dashboard`})).toHaveAttribute(`aria-current`,`page`)}},R={args:{positions:se()},play:async({canvasElement:e})=>{await N(I(e).getByRole(`heading`,{name:`Journeys`})).toBeInTheDocument()}},z={args:{positions:de()},play:async({canvasElement:e})=>{await N(I(e).getByText(`Your wins show up here as you add steps.`)).toBeInTheDocument(),await N(I(e).getByText(`Nothing in the next 2 weeks.`)).toBeInTheDocument()}},B={args:{positions:[]},play:async({canvasElement:e})=>{await N(I(e).getByText(`Nothing to count yet`)).toBeInTheDocument()}},V={args:{positions:fe()}},H={args:{positions:ae()}},U={args:{positions:pe()},play:async({canvasElement:e})=>{await N(I(e).getAllByRole(`img`,{name:/, \d+ days?, /}).length).toBe(7)}},W={args:{positions:ce()},play:async({canvasElement:e})=>{let t=I(I(e).getByRole(`region`,{name:/Coming up/}));await N(t.getByText(`Interview`)).toBeInTheDocument(),await N(t.getByText(`Last day shown`)).toBeInTheDocument(),await N(t.queryByText(`One day too far`)).toBeNull(),await N(t.queryByText(`Today`)).toBeNull()}},G={args:{positions:ue()},play:async({canvasElement:e})=>{let t=I(e);await N(t.getByText(`7 journeys: 2 still going, 1 offer, 4 ended. Longest 42 days.`)).toBeInTheDocument(),await N(t.getByRole(`img`,{name:`Brightwave, 42 days, still going`})).toBeInTheDocument(),await N(t.getByRole(`img`,{name:`Orbit, 12 days, still going, offer`})).toBeInTheDocument(),await N(t.getByRole(`img`,{name:`Northloop, 31 days, ended: Rejected`})).toBeInTheDocument(),await N(t.queryByRole(`img`,{name:/Marrow|Copperleaf/})).toBeNull()}},K={args:{positions:me()},play:async({canvasElement:e})=>{let t=I(I(e).getByRole(`region`,{name:/Coming up/})),n=Array.from(e.querySelectorAll(`time`));await N(n.length).toBe(5),await N(t.getByText(`Home assignment`)).toBeInTheDocument();let r=e=>getComputedStyle(e).backgroundColor;await N(r(n[2])).not.toBe(r(n[1])),await N(r(n[0])).not.toBe(r(n[1])),await N(r(n[4])).toBe(r(n[1]))}},q={args:{positions:u()},play:async({canvasElement:e})=>{let t=I(I(e).getByRole(`region`,{name:/What you.ve achieved/}));await N(t.getByText(`calls`)).toBeInTheDocument(),await N(t.getByText(`interviews`)).toBeInTheDocument(),await N(t.getByText(`offer`)).toBeInTheDocument(),await N(e.querySelectorAll(`section[aria-labelledby="dash-wins"] [aria-hidden="true"]`).length).toBe(3)}},J={args:{positions:_e()},play:async({canvasElement:e})=>{let t=I(e);await N(t.getByText(/^7 journeys: /)).toBeInTheDocument();for(let e of[`Applied`,`Call`,`Interview`,`Offer`,`Ended`])await N(t.getByText(e,{selector:`span`})).toBeInTheDocument()}},Y={args:{positions:l()},play:async({canvasElement:e})=>{await N(I(e).getAllByRole(`img`,{name:/, \d+ days?, /}).length).toBe(7)}},X={args:{positions:oe()},play:async({canvasElement:e})=>{await N(I(e).getByText(`Shows once a position has an applied date.`)).toBeInTheDocument()}},Z={args:{positions:u()},play:async({canvasElement:e,args:t})=>{let n=I(e);await F.click(n.getByRole(`button`,{name:`Open How far they get full screen`})),await N(t.onOpenFlow).toHaveBeenCalledTimes(1),await F.click(n.getByRole(`img`,{name:/45 applied/})),await N(t.onOpenFlow).toHaveBeenCalledTimes(2)}},Q={args:{positions:ue()},play:async({canvasElement:e,args:t})=>{let n=I(e);await F.click(n.getByRole(`button`,{name:`Open Journeys full screen`})),await N(t.onOpenJourneys).toHaveBeenCalledTimes(1),await F.click(n.getByRole(`img`,{name:/^Brightwave/})),await N(t.onOpenJourneys).toHaveBeenCalledTimes(2)}},$={args:{positions:u(),onOpenFlow:void 0,onOpenJourneys:void 0},play:async({canvasElement:e})=>{await N(I(e).queryByRole(`button`,{name:/full screen/})).toBeNull()}},at=[`Filled`,`Thin`,`NoWinsYet`,`Empty`,`AllEnded`,`LongNames`,`TwoHundred`,`ComingUpWindow`,`JourneysAllKinds`,`ComingUpStageTiles`,`AchievedDots`,`JourneysStageColours`,`JourneysManyPositions`,`JourneysNoDates`,`FlowCardOpens`,`JourneysCardOpens`,`CardsReadOnly`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    positions: filledPositions()
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('From 45 applications since July 2026.')).toBeInTheDocument();
    const headings = canvas.getAllByRole('heading', {
      level: 2
    }).map(h => h.textContent);
    await expect(headings).toEqual(['What you’ve achieved', 'Coming up', 'How far they get', 'Journeys']);
    await expect(canvas.queryByRole('heading', {
      name: 'Still going'
    })).toBeNull();
    await expect(canvas.queryByRole('heading', {
      name: 'Getting better'
    })).toBeNull();
    // The flow's text equivalent and the Journeys card's.
    await expect(canvas.getByRole('img', {
      name: '45 applied, 12 got a call, 8 got an interview, 1 got an offer. 37 ended along the way.'
    })).toBeInTheDocument();
    await expect(canvas.getByText('applications to an offer · 8 still going')).toBeInTheDocument();
    await expect(canvas.getByText('7 journeys: 7 still going. Longest 60 days.')).toBeInTheDocument();
    await expect(canvas.getByText('next 2 weeks')).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: 'Dashboard'
    })).toHaveAttribute('aria-current', 'page');
  }
}`,...L.parameters?.docs?.source},description:{story:`45 positions. The four cards in her order, each with the same header row. Slice 3 removed Still going and Getting better.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    positions: thinPositions()
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole('heading', {
      name: 'Journeys'
    })).toBeInTheDocument();
  }
}`,...R.parameters?.docs?.source},description:{story:`Early days: two positions, one call, one upcoming step, nothing ended.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    positions: noWinsPositions()
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByText('Your wins show up here as you add steps.')).toBeInTheDocument();
    await expect(within(canvasElement).getByText('Nothing in the next 2 weeks.')).toBeInTheDocument();
  }
}`,...z.parameters?.docs?.source},description:{story:`Positions exist but no step has happened: the wins card keeps its zeros, Coming up says nothing is in the next 2 weeks.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    positions: []
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByText('Nothing to count yet')).toBeInTheDocument();
  }
}`,...B.parameters?.docs?.source},description:{story:`Nothing readable at all: one card.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    positions: allEndedPositions()
  }
}`,...V.parameters?.docs?.source},description:{story:`No active positions: Journeys shows only ended (pale) rows.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    positions: longNamePositions()
  }
}`,...H.parameters?.docs?.source},description:{story:`Long names stay on one line with an ellipsis.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    positions: manyPositions()
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getAllByRole('img', {
      name: /, \\d+ days?, /
    }).length).toBe(7);
  }
}`,...U.parameters?.docs?.source},description:{story:`200 positions: the Journeys card still shows only the 7 most recent, nothing overflows sideways.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    positions: comingUpWindowPositions()
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(within(canvasElement).getByRole('region', {
      name: /Coming up/
    }));
    await expect(canvas.getByText('Interview')).toBeInTheDocument();
    await expect(canvas.getByText('Last day shown')).toBeInTheDocument();
    await expect(canvas.queryByText('One day too far')).toBeNull();
    await expect(canvas.queryByText('Today')).toBeNull();
  }
}`,...W.parameters?.docs?.source},description:{story:`Coming up window: tomorrow and today + 14 are listed; today + 15, today, the past and an ended position's step are not.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    positions: journeyPositions()
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('7 journeys: 2 still going, 1 offer, 4 ended. Longest 42 days.')).toBeInTheDocument();
    await expect(canvas.getByRole('img', {
      name: 'Brightwave, 42 days, still going'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('img', {
      name: 'Orbit, 12 days, still going, offer'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('img', {
      name: 'Northloop, 31 days, ended: Rejected'
    })).toBeInTheDocument();
    await expect(canvas.queryByRole('img', {
      name: /Marrow|Copperleaf/
    })).toBeNull();
  }
}`,...G.parameters?.docs?.source},description:{story:`Journeys with every kind (since 2026-11-25 coloured by stage reached, see JourneysStageColours): still going, an offer, ended; a bad or missing date is left out, a future one clamps.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    positions: comingUpStagesPositions()
  },
  play: async ({
    canvasElement
  }) => {
    const region = within(within(canvasElement).getByRole('region', {
      name: /Coming up/
    }));
    const tiles = Array.from(canvasElement.querySelectorAll('time'));
    await expect(tiles.length).toBe(5);
    await expect(region.getByText('Home assignment')).toBeInTheDocument();
    // Five different looks for four stage sets plus the own step: the assignment tile differs from the interview one.
    const bg = (el: Element) => getComputedStyle(el).backgroundColor;
    await expect(bg(tiles[2])).not.toBe(bg(tiles[1]));
    await expect(bg(tiles[0])).not.toBe(bg(tiles[1]));
    await expect(bg(tiles[4])).toBe(bg(tiles[1]));
  }
}`,...K.parameters?.docs?.source},description:{story:`Stage colours (2026-11-25): Coming up tiles take the step's stage tint, weekday and day in its text colour. Call blue,
Interview purple, Assignment teal, Offer plum, an own step purple. The numbers (6 / 9 / 1 style) stay ink with a dot.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    positions: filledPositions()
  },
  play: async ({
    canvasElement
  }) => {
    const region = within(within(canvasElement).getByRole('region', {
      name: /What you.ve achieved/
    }));
    await expect(region.getByText('calls')).toBeInTheDocument();
    await expect(region.getByText('interviews')).toBeInTheDocument();
    await expect(region.getByText('offer')).toBeInTheDocument();
    await expect(canvasElement.querySelectorAll('section[aria-labelledby="dash-wins"] [aria-hidden="true"]').length).toBe(3);
  }
}`,...q.parameters?.docs?.source},description:{story:`Stage colours (2026-11-25): a small dot beside calls, interviews and offer, hidden from assistive tech; the words and numbers are unchanged.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    positions: journeyStagePositions()
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(/^7 journeys: /)).toBeInTheDocument(); // the card keeps the 7 most recent of 10
    for (const w of ['Applied', 'Call', 'Interview', 'Offer', 'Ended']) await expect(canvas.getByText(w, {
      selector: 'span'
    })).toBeInTheDocument();
  }
}`,...J.parameters?.docs?.source},description:{story:`Stage colours (2026-11-25): the Journeys card with every stage colour, and the five-entry legend.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    positions: manyJourneyPositions()
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getAllByRole('img', {
      name: /, \\d+ days?, /
    }).length).toBe(7);
  }
}`,...Y.parameters?.docs?.source},description:{story:`The card keeps to the 7 most recently applied of 200; the page has them all.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    positions: undatedPositions()
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByText('Shows once a position has an applied date.')).toBeInTheDocument();
  }
}`,...X.parameters?.docs?.source},description:{story:`No valid applied date anywhere: Journeys shows its line, the other cards still count the positions.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    positions: filledPositions()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Open How far they get full screen'
    }));
    await expect(args.onOpenFlow).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByRole('img', {
      name: /45 applied/
    }));
    await expect(args.onOpenFlow).toHaveBeenCalledTimes(2);
  }
}`,...Z.parameters?.docs?.source},description:{story:`The flow card opens the full page from the expand button and from a tap anywhere on the card.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    positions: journeyPositions()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Open Journeys full screen'
    }));
    await expect(args.onOpenJourneys).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByRole('img', {
      name: /^Brightwave/
    }));
    await expect(args.onOpenJourneys).toHaveBeenCalledTimes(2);
  }
}`,...Q.parameters?.docs?.source},description:{story:`The Journeys card opens its page from the expand button and from a tap on a bar.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    positions: filledPositions(),
    onOpenFlow: undefined,
    onOpenJourneys: undefined
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole('button', {
      name: /full screen/
    })).toBeNull();
  }
}`,...$.parameters?.docs?.source},description:{story:`No handlers passed: the flow and Journeys cards are plain (no expand button, not tappable).`,...$.parameters?.docs?.description}}}})))()}ot();export{q as AchievedDots,V as AllEnded,$ as CardsReadOnly,K as ComingUpStageTiles,W as ComingUpWindow,B as Empty,L as Filled,Z as FlowCardOpens,G as JourneysAllKinds,Q as JourneysCardOpens,Y as JourneysManyPositions,X as JourneysNoDates,J as JourneysStageColours,H as LongNames,z as NoWinsYet,R as Thin,U as TwoHundred,at as __namedExportsOrder,it as default};