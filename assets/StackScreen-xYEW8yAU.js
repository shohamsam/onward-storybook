import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./react-dom-BusS3J3v.js";import{t as r}from"./jsx-runtime-DeHZSEgm.js";import{n as i,t as a}from"./BottomNav-OYKoGKRa.js";import{n as o,t as s}from"./archive-zeFMPGVJ.js";import{i as c,n as l,r as ee,t as te}from"./TourCard-DN6yUyXG.js";import{n as ne,t as re}from"./chevron-left-yUQp5nKv.js";import{n as u,t as ie}from"./chevron-right-gP5xK4HO.js";import{n as d,t as ae}from"./Card-7mgX5idn.js";import{n as f,t as oe}from"./HeaderBar-COKM3ZzQ.js";import{n as se,t as ce}from"./plus-DrKecD8k.js";import{n as le,t as ue}from"./PrimaryButton-CHfnXS3D.js";import{r as p,t as m}from"./storageKeys-CvTPKOBe.js";import{n as de,t as h}from"./SecondaryButton-B8tu1x0U.js";import{n as g,t as fe}from"./HomeScreenNudge-DuJ5UxDf.js";import{n as _,t as pe}from"./ScreenTitleRow-BKakq9iW.js";import{n as v,t as me}from"./StackSwitch-Cvcm_KjE.js";import{n as he,t as ge}from"./Toast-C5aK7n-5.js";import{n as _e,r as ve,t as ye}from"./ArchiveDropZone-BvG2uBUi.js";function y(){try{return typeof window>`u`?null:window.localStorage}catch{return null}}function be(e=y()){try{return e?.getItem(m)===`1`}catch{return!1}}function xe(e=y()){try{return e?(e.setItem(m,`1`),!0):!1}catch{return!1}}function b(){return(b=e((()=>{p()})))()}var x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,Se,Ce,we,B,V,H,U,Te,W;function G(){return(G=e((()=>{x=`_screen_18h83_10`,S=`_header_18h83_48`,C=`_deck_18h83_63`,w=`_track_18h83_74`,T=`_slide_18h83_107`,E=`_cardBox_18h83_125`,D=`_card_18h83_125`,O=`_zoneSlot_18h83_173`,k=`_titleLine_18h83_222`,A=`_counter_18h83_229`,j=`_counterNow_18h83_240`,M=`_empty_18h83_246`,N=`_emptyBlock_18h83_257`,P=`_emptyTitle_18h83_264`,F=`_emptyBody_18h83_277`,I=`_emptyActions_18h83_289`,L=`_toastSlot_18h83_300`,R=`_toastPlace_18h83_309`,z=`_browseGroup_18h83_326`,Se=`_browseButton_18h83_347`,Ce=`_srOnly_18h83_353`,we=`_tourScreen_18h83_394`,B=`_tourTopbar_18h83_400`,V=`_skipRow_18h83_407`,H=`_skip_18h83_407`,U=`_nudgeSlot_18h83_448`,Te=`_tourDeck_18h83_475`,W={screen:x,header:S,deck:C,track:w,slide:T,cardBox:E,card:D,zoneSlot:O,titleLine:k,counter:A,counterNow:j,empty:M,emptyBlock:N,emptyTitle:P,emptyBody:F,emptyActions:I,toastSlot:L,toastPlace:R,browseGroup:z,browseButton:Se,srOnly:Ce,"settle-in":`_settle-in_18h83_1`,tourScreen:we,tourTopbar:B,skipRow:V,skip:H,nudgeSlot:U,tourDeck:Te}})))()}function K(e,t){let n=getComputedStyle(document.documentElement).getPropertyValue(e).trim(),r=parseFloat(n);return Number.isNaN(r)?t:n.endsWith(`ms`)?r:r*1e3}function q(e,t){let n=parseFloat(getComputedStyle(document.documentElement).getPropertyValue(e));return Number.isNaN(n)?t:n}function J(){return typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}function Y({records:e,archivedCount:t=0,toast:n,onNavigate:r,onAdd:i,onOpenArchive:o,archiveExit:c,deckInert:l,settleToken:ne,focusId:u,tourHeader:d,nudge:f,dragHint:se=!1,className:le}){let p=e.length,m=e.filter(e=>!e.unreadable&&!e.tour).length,[de,g]=(0,X.useState)(void 0),_=n??de,[v,he]=(0,X.useState)(_??``);_&&_!==v&&he(_);let[ve,y]=(0,X.useState)(()=>Math.max(0,u?e.findIndex(e=>e.id===u):0)),b=p>0?Math.min(ve,p-1):0,x=e.map(e=>e.id).join(``),S=p>0?e[b].id:``,[C,w]=(0,X.useState)({order:x,top:S});if(x!==C.order){let t=C.top?e.findIndex(e=>e.id===C.top):-1;t>=0&&t!==b&&y(t),w({order:x,top:t>=0?C.top:S})}else C.top!==S&&w({order:x,top:S});let T=(0,X.useRef)(null),E=(0,X.useRef)(null),D=(0,X.useRef)(null),O=(0,X.useRef)(null),k=(0,X.useRef)(!1),A=(0,X.useRef)(!1),j=(0,X.useRef)(null),M=(0,X.useRef)([]),N=(0,X.useRef)(0),P=(0,X.useRef)(void 0),F=(0,X.useRef)([]),I=p>0?e[b].id:``,[L,R]=(0,X.useState)(()=>e[b]?.defaultExpanded?e[b].id:null),z=(0,X.useRef)(L);z.current=L;let[Se,Ce]=(0,X.useState)({}),we=(0,X.useRef)(I),B=(0,X.useRef)(b);B.current=b;let V=(0,X.useRef)(e);V.current=e;let[H,U]=(0,X.useState)(`primed`),[Te,G]=(0,X.useState)(``),Y=p>0?e[b]:void 0,Q=!!(c||l),He=L!==null&&L===I,Ue=!d&&!Q&&!!Y&&!Y?.tour&&!Y?.unreadable&&!He&&!!Y?.onArchive&&!Y?.archiveUnavailable;function We(e,t){let n=window.setTimeout(()=>{M.current=M.current.filter(e=>e!==n),e()},t);M.current.push(n)}(0,X.useEffect)(()=>{let e=M.current;return()=>{e.forEach(e=>window.clearTimeout(e)),window.clearTimeout(P.current),window.cancelAnimationFrame(N.current)}},[]);let Ge=(0,X.useCallback)(()=>{let e=T.current;e&&e.getBoundingClientRect().top<0&&e.scrollIntoView({block:`start`})},[]);function Ke(){return D.current?Array.from(D.current.querySelectorAll(`:scope > [data-slide]`)):[]}function qe(e,t){let n=D.current,r=Ke();n&&r[e]&&n.scrollTo({left:r[e].offsetLeft-r[0].offsetLeft,behavior:J()?`instant`:t})}function Je(){let e=D.current,t=Ke();if(!e||t.length===0)return;let n=t.length>1?t[1].offsetLeft-t[0].offsetLeft:1,r=n>0?e.scrollLeft/n:0,i=Math.max(0,Math.min(t.length-1,Math.round(r))),a=J();t.forEach((e,t)=>{let n=a?t===i?0:1:Math.min(1,Math.abs(t-r)),o=Math.round(n*1e3)/1e3;F.current[t]!==o&&(F.current[t]=o,e.style.setProperty(`--d`,String(o)))}),i!==B.current&&y(i)}function Ye(){E.current?.removeAttribute(`data-scrolling`);let e=z.current,t=V.current[B.current]?.id;e&&e!==t&&(Ce(t=>({...t,[e]:(t[e]??0)+1})),R(null),Ge())}function Xe(){E.current?.setAttribute(`data-scrolling`,``),window.cancelAnimationFrame(N.current),N.current=window.requestAnimationFrame(Je),window.clearTimeout(P.current),P.current=window.setTimeout(Ye,140)}(0,X.useLayoutEffect)(()=>{let e=Ke(),t=D.current;t&&e.length!==0&&(t.scrollTo({left:e[Math.min(B.current,e.length-1)].offsetLeft-e[0].offsetLeft,behavior:`instant`}),F.current=[],Je())},[x,p]);function Ze(e){if(k.current||p<2)return;let t=(b+e+p)%p;qe(t,t===b+e?`smooth`:`instant`)}function Qe(e){k.current||qe(e,`smooth`)}let $e=(0,X.useRef)(c);(0,X.useEffect)(()=>{$e.current=c});let et=c?.id;(0,X.useEffect)(()=>{if(!et)return;k.current=!0;let e=T.current,t=E.current,n=J();window.scrollTo(0,0);let r=K(`--duration-fast`,150)+30,i=K(`--duration-pop`,280),a,o=window.setTimeout(()=>{let r=t?.querySelector(`[data-stack-top]`);if(r){if(r.setAttribute(`data-leaving`,``),n)r.style.visibility=`hidden`;else{let n=e?.offsetHeight??window.innerHeight;e?.setAttribute(`data-lifted`,``),t?.setAttribute(`data-moving`,``),r.style.transition=`transform ${i}ms ease-in`,r.style.transform=`translateY(${n}px)`}}$e.current?.onStart?.(),a=window.setTimeout(()=>{k.current=!1,t?.removeAttribute(`data-moving`),e?.removeAttribute(`data-lifted`),$e.current?.onDone()},n?0:i)},r);return()=>{window.clearTimeout(o),window.clearTimeout(a)}},[et]),(0,X.useEffect)(()=>{let e=E.current;if(!ne||!e||J())return;e.setAttribute(`data-settle`,``);let t=window.setTimeout(()=>e.removeAttribute(`data-settle`),K(`--duration-base`,220)+50);return()=>window.clearTimeout(t)},[ne]);let tt=d?.onBack;(0,X.useEffect)(()=>{if(!tt)return;let e=e=>{e.key!==`Escape`||e.defaultPrevented||document.querySelector(`[role="dialog"]`)||tt()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[tt]);function nt(){k.current||((0,Ee.flushSync)(()=>y(p-1)),qe(p-1,`instant`),Je(),Ge(),window.requestAnimationFrame(()=>E.current?.querySelector(`[data-slide][data-current] [data-tour-title]`)?.focus({preventScroll:!0})))}function rt(){return E.current?.querySelector(`[data-stack-top]`)??null}function it(){E.current?.removeAttribute(`data-dragging`),T.current?.removeAttribute(`data-lifted`),document.removeEventListener(`keydown`,ct,!0)}function at(e){if(O.current?.removeAttribute(`data-visible`),O.current?.style.setProperty(`--p`,`0`),!e)return;let t=()=>{e.style.transition=``,e.style.translate=``,e.style.scale=``,e.style.opacity=``,e.removeAttribute(`data-armed`)};if(J()){t();return}let n=K(`--duration-base`,220);e.style.transition=`translate ${n}ms var(--ease-out), scale ${n}ms var(--ease-out), opacity ${n}ms var(--ease-out)`,e.style.translate=`0 0`,e.style.scale=`1`,e.style.opacity=`1`,We(t,n)}function ot(e,t){if(e.armed!==t&&(e.armed=t,e.box?.toggleAttribute(`data-armed`,t),U(t?`armed`:`primed`),G(t?_e.armed:`Not archiving`),t))try{navigator.vibrate?.(Ie)}catch{}}function st(){let e=j.current;if(e&&e.locked){e.dead=!0;try{E.current?.releasePointerCapture(e.id)}catch{}it(),at(e.box),G(``),U(`primed`),A.current=!0,window.setTimeout(()=>A.current=!1,0)}}function ct(e){e.key===`Escape`&&(e.stopPropagation(),st())}function lt(e){Ue&&!k.current&&(e.pointerType!==`mouse`||e.button===0)&&e.target.closest(`[data-stack-top]`)&&(j.current={id:e.pointerId,x0:e.clientX,y0:e.clientY,locked:!1,dead:!1,armed:!1,box:null,cardTop0:0,zoneTop:0,scaleMid:1,scaleArmed:1,opacityArmed:1})}function ut(e){let t=j.current;if(!t||t.id!==e.pointerId||t.dead)return;let n=e.clientX-t.x0,r=e.clientY-t.y0;if(!t.locked){let i=Math.abs(n);if(Math.max(i,Math.abs(r))<De)return;if(r<=0||i>r){j.current=null;return}if(r<Oe*i){Math.hypot(n,r)>=ke&&(j.current=null);return}let a=rt(),o=O.current;if(!a||!o){j.current=null;return}t.locked=!0,t.box=a,t.cardTop0=a.getBoundingClientRect().top,o.style.transform=`none`,t.zoneTop=o.getBoundingClientRect().top,o.style.transform=``,t.scaleMid=q(`--scale-drag-card`,.94),t.scaleArmed=q(`--scale-drag-card-armed`,.88),t.opacityArmed=q(`--opacity-drag-card-armed`,.7);try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}E.current?.setAttribute(`data-dragging`,``),T.current?.setAttribute(`data-lifted`,``),a.style.transition=``,document.addEventListener(`keydown`,ct,!0),se&&xe()}let i=J(),a=Math.max(0,r),o=O.current;o&&(o.toggleAttribute(`data-visible`,a>Ae),o.style.setProperty(`--p`,String(Ve((a-Ae)/je)))),t.armed?e.clientY<t.zoneTop-Ne&&ot(t,!1):e.clientY>=t.zoneTop&&a>=Me&&ot(t,!0);let s=r>=0?r:-Math.min(Pe,-r*.3),c=t.zoneTop-t.cardTop0;s>c&&(s=c+(s-c)*Fe);let l=t.box;if(l&&(l.style.translate=`0 ${s}px`,!i)){let e=t.armed?t.scaleArmed:1-(1-t.scaleMid)*Ve(a/Me);l.style.scale=String(e),l.style.opacity=t.armed?String(t.opacityArmed):`1`}}function dt(e){let t=j.current;if(!t||t.id!==e.pointerId||(j.current=null,!t.locked||t.dead))return;it(),A.current=!0,window.setTimeout(()=>A.current=!1,0);let n=t.armed;at(t.box),G(``),U(`primed`),n&&(t.box?.querySelector(`button`)?.focus({preventScroll:!0}),V.current[B.current]?.onArchive?.())}function ft(e){let t=j.current;t&&t.id===e.pointerId&&(j.current=null,t.locked&&!t.dead&&(it(),at(t.box),G(``),U(`primed`)))}let pt=(0,X.useRef)(!1),mt=se&&Ue&&!n&&!de;(0,X.useEffect)(()=>{if(!mt||pt.current||be())return;let e,t=()=>{if(be())return;let n=T.current;if(!n||n.getClientRects().length===0){e=window.setTimeout(t,Le);return}pt.current=!0,xe(),g(Be),window.setTimeout(()=>g(void 0),ze);let r=rt(),i=O.current;if(r&&!J()){let e=K(`--duration-base`,220);r.style.transition=`translate ${e}ms var(--ease-out)`,r.style.translate=`0 ${q(`--size-drag-hint-dip`,16)}px`,i?.setAttribute(`data-peek`,``),window.setTimeout(()=>{i?.removeAttribute(`data-peek`),!j.current?.locked&&(r.style.translate=`0 0`,window.setTimeout(()=>{j.current?.locked||(r.style.transition=``,r.style.translate=``)},e))},Re)}};return e=window.setTimeout(t,Le),()=>window.clearTimeout(e)},[mt]);let ht=[W.screen,d?W.tourScreen:``,e[b]?.tour?W.tourDeck:``,le].filter(Boolean).join(` `),gt=v?(0,Z.jsx)(`div`,{className:W.toastSlot,children:(0,Z.jsx)(`div`,{className:W.toastPlace,children:(0,Z.jsx)(ge,{message:v,visible:!!_})})}):null,_t=f&&!d?(0,Z.jsx)(`div`,{className:W.nudgeSlot,children:(0,Z.jsx)(fe,{onHow:f.onHow,onDismiss:f.onDismiss})}):null;if(p===0){let e=t>0;return(0,Z.jsxs)(`div`,{ref:T,className:ht,children:[(0,Z.jsx)(pe,{children:(0,Z.jsx)(`h1`,{className:W.header,children:`Your stack`})}),(0,Z.jsx)(me,{activeCount:m,archivedCount:t,current:`active`,onChange:e=>e===`archived`&&o?.()}),(0,Z.jsx)(`main`,{className:W.empty,children:(0,Z.jsxs)(`div`,{className:W.emptyBlock,children:[(0,Z.jsx)(`h2`,{className:W.emptyTitle,children:e?`All wrapped up`:`A clean slate`}),(0,Z.jsx)(`p`,{className:W.emptyBody,children:e?`Everything you tracked is in the Archive. Ready for the next one?`:`Add your first position and it’ll wait for you right here.`}),(0,Z.jsxs)(`div`,{className:W.emptyActions,children:[(0,Z.jsx)(ue,{label:`Add a position`,icon:(0,Z.jsx)(ce,{size:16}),onClick:i}),e&&(0,Z.jsx)(h,{label:`Open Archive`,icon:(0,Z.jsx)(s,{size:16}),onClick:o})]})]})}),gt,_t,(0,Z.jsx)(a,{active:`stack`,onNavigate:r})]})}let $=e[b]?.tour,vt=p>1&&!$&&!d;return(0,Z.jsxs)(`div`,{ref:T,className:ht,children:[d?(0,Z.jsx)(`div`,{className:W.tourTopbar,children:(0,Z.jsx)(oe,{title:d.title,onBack:d.onBack,backLabel:d.backLabel})}):(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(pe,{children:(0,Z.jsxs)(`div`,{className:W.titleLine,children:[(0,Z.jsx)(`h1`,{className:W.header,children:`Your stack`}),vt&&(0,Z.jsxs)(`span`,{className:W.counter,"aria-hidden":`true`,"data-counter":``,children:[(0,Z.jsx)(`b`,{className:W.counterNow,children:b+1}),` of `,p]})]})}),(0,Z.jsx)(me,{activeCount:m,archivedCount:t,current:`active`,onChange:e=>e===`archived`&&o?.()})]}),(0,Z.jsxs)(`main`,{ref:E,className:W.deck,inert:Q?!0:void 0,onPointerDown:lt,onPointerMove:ut,onPointerUp:dt,onPointerCancel:ft,onClickCapture:e=>{A.current&&(e.stopPropagation(),e.preventDefault())},children:[(0,Z.jsx)(`div`,{ref:D,className:W.track,"data-single":p===1?``:void 0,onScroll:Xe,children:e.map((e,t)=>{let{id:n,sample:r,...i}=e,a=t===b,o=Se[n]??0;return(0,Z.jsx)(`div`,{className:W.slide,"data-slide":``,"data-current":a?``:void 0,onClick:a?void 0:()=>Qe(t),children:(0,Z.jsx)(`div`,{className:W.cardBox,"data-stack-top":a?``:void 0,"data-draggable":a&&Ue?``:void 0,inert:!a||void 0,children:i.tour?(0,Z.jsx)(te,{content:i.tour,showDepthEffect:!1,showSwipeHint:a,className:W.card},o):(0,Z.jsx)(ae,{...i,showDepthEffect:!1,isTop:a,defaultExpanded:!!i.defaultExpanded&&n===we.current&&o===0,onExpandedChange:e=>{a&&R(e?n:null),i.onExpandedChange?.(e)},className:W.card},o)})},n)})}),$&&!$.spec.last&&(0,Z.jsx)(`div`,{className:W.skipRow,children:(0,Z.jsx)(`button`,{type:`button`,className:W.skip,onClick:nt,children:ee.skip})})]}),(0,Z.jsx)(`div`,{className:W.srOnly,inert:Q?!0:void 0,children:(0,Z.jsx)(`p`,{role:`status`,children:$?ee.status(b+1,p):`Card ${b+1} of ${p}`})}),(0,Z.jsx)(`div`,{className:W.srOnly,children:(0,Z.jsx)(`p`,{role:`status`,"aria-live":`polite`,"data-drag-live":``,children:Te})}),p>1&&(0,Z.jsxs)(`div`,{className:W.browseGroup,inert:Q?!0:void 0,children:[(0,Z.jsx)(h,{className:W.browseButton,label:`Previous card`,icon:(0,Z.jsx)(re,{size:16}),iconPosition:`leading`,onClick:()=>Ze(-1)}),(0,Z.jsx)(h,{className:W.browseButton,label:`Next card`,icon:(0,Z.jsx)(ie,{size:16}),iconPosition:`trailing`,onClick:()=>Ze(1)})]}),gt,_t,!d&&(0,Z.jsx)(a,{active:`stack`,onNavigate:r}),!d&&(0,Z.jsx)(`div`,{ref:O,className:W.zoneSlot,children:(0,Z.jsx)(ye,{state:H})})]})}var X,Ee,Z,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve;function Q(){return(Q=e((()=>{X=t(),Ee=n(),o(),ne(),u(),se(),d(),l(),g(),f(),c(),b(),i(),le(),de(),_(),v(),he(),ve(),G(),Z=r(),De=8,Oe=1.5,ke=24,Ae=24,je=48,Me=96,Ne=24,Pe=12,Fe=.5,Ie=10,Le=1500,Re=700,ze=4e3,Be=`Drag a card down to archive it`,Ve=e=>Math.min(1,Math.max(0,e)),Y.__docgenInfo={description:`**2026-11-24 — the deck is now a side-peek carousel, and a collapsed top card can be dragged down to archive it.** Built
from \`design-briefs/visual-card-love.md\` (decisions 4 and 5) and \`design-briefs/drag-to-archive.md\` (with Shoham's decisions
at its end). Backup of the old deck: \`.backups/src-before-card-redesign-2026-11-24\`.

*Carousel.* Every record is a slide in one horizontal scroll-snap track (\`.track\`): the card in front is 86% of the deck wide
(\`--size-carousel-slide\`, 335px at 390), the next one peeks about 23px at the right, scaled to 94% and faded to 50%, easing to
full as it arrives (\`--d\` per slide, set from the scroll position; under reduced motion the neighbours simply stay at the
peek look, nothing is animated). There is no fly-away drag any more: a swipe is the browser's own scroll. A quiet "1 of N"
counter sits at the right of the "Your stack" title row (not drawn for one card or the tour). The card in front is the slide
the scroll position is nearest to; the others are \`inert\` (no tab stops), and tapping a peeking card brings it to the front (my
addition, for mouse users who cannot swipe). The cards have no depth layers any more (\`showDepthEffect\` off). Previous / Next
(hidden until focused, as before) scroll one card and WRAP (the old deck wrapped; instantly, not as a long glide). \`focusId\`,
the follow-by-id rule, the empty states, the tour (cards, Skip tour, the Settings tour header), the Home Screen reminder,
the toast and the archive exit all remain. Expanding a card is in place; the page scrolls vertically. When the scroll settles
on another card, a card that was expanded collapses (it is remounted, as before) and the page returns to the top. The old
height-ease box is gone (the track simply takes the tallest slide's height), so opening a card is no longer an ease: a call I
made, easy to bring back.

*Drag down to archive.* Only the collapsed card in front, only a real readable position whose Archive is available, not
while a card is leaving or a post-archive screen is up (and never on a tour card or an expanded card). The card has
\`touch-action: pan-x\`, so the browser keeps native sideways browsing and gives vertical movement to pointer events. 8px slop; down
at least 1.5x the sideways movement locks the drag (\`mostly sideways\` or \`up\` is not ours, and \`in between\` is called sideways
at 24px of travel). The zone shows after 24px and comes fully up over the next 48px; it ARMS when the finger is over it AND the
card has moved 96px; it disarms when the finger is more than 24px above its top edge. Releasing armed focuses the card's
"Show more details" (so the sheet's focus return has somewhere to go) and calls the record's own \`onArchive\`, which opens the
existing reason sheet; nothing is saved here. **No flick shortcut** (Shoham): only a drop on the armed zone counts. Cancel: drag
back up and release, Escape, or the system cancelling the pointer. Android gets \`navigator.vibrate(10)\` when it arms. A polite live
region says "Let go to archive" when armed and "Not archiving" when she drags out. Reduced motion: the card still follows the
finger, but no scale, no dim, no pop, no spring-back animation, and the zone only fades. The one-time hint (\`dragHint\`): 1.5s after
a real card is on top the card dips 16px with the zone's edge peeking and a toast says "Drag a card down to archive it", once
ever (flag in \`app/dragHint.ts\`, also set when she uses the gesture); no dip under reduced motion, only the toast. Thresholds
are the brief's guesses, to be tuned on a phone; none of it has been tried with a real finger.
Mechanics worth knowing: the track scrolls horizontally, which makes it clip vertically too, so while a card is dragged or
leaving the screen carries \`data-lifted\`: the track gets a tall bottom padding (cancelled by an equal negative margin, so nothing
moves) and \`.screen\` clips instead of scrolling, so the card can travel down without being cut off.

HISTORY below is the old deck's. The parts about the fly-away swipe, the card underneath, the depth layers, the height ease and
pull-down terminate describe code that no longer exists.


Stack screen — built 2026-10-15 (app shell, phase A). Code-only: no Figma node; the design is
\`design-briefs/app-shell-states.md\` §3.1–3.3 and canvas artboards 01–03, with the layout rules
Shoham gave in comments on artboard 03 (briefs/app-shell.md §4).

It receives \`records\` as props and stores nothing. Header "Your stack" only (no count, no
"Steady week."), then the card deck, then the Bottom Nav with Stack current.

**Resting position.** The collapsed card rests centered between the header and the nav,
measured against a FIXED reference height (\`--size-stack-card-reference\`, 320px — was 280px until 2026-10-16) rather than
the card's own height, so every card's top edge is in the same place. In CSS, no JS: the
deck's top padding is \`max(24px, (screen − header − nav − 320px) / 2)\` to the card's top
edge (the Card's depth layers peek 16px above that). The screen's height is \`100dvh\`;
a parent can set \`--stack-screen-height\` to size it instead (the stories do).

**Expanding** grows the card downward only, its top edge fixed, with a height ease
(\`--duration-base\`, 220ms — the brief said "about 200ms"). There is no internal scroll box:
the page scrolls and the card moves up with it. The Bottom Nav is \`sticky\` at the bottom of
the screen, so it stays pinned while the page scrolls. While the height is easing the box
clips its bottom edge, so the card's shadow is cut off for those ~220ms. The ease runs on
expand AND collapse, but only the expand reads as an ease: the Card swaps its content
instantly, so on collapse the card is small at once and the space under it eases away.

**Browsing** is a horizontal swipe only; a tap on the card does nothing. It wraps last to
first; with one card it rubber-bands and returns. A swipe needs about 70px and to be mostly
horizontal. \`touch-action: pan-y\` leaves vertical scrolling native. Swiping to another card
remounts the Card (\`key\`), which collapses an expanded one, and scrolls the page back to the
top. Previous/Next buttons and a "Card n of m" status are the non-gesture path (design doc
§6); the buttons are visually hidden until one of them has keyboard focus (below). Reduced
motion: no slide, no rubber-band travel; the card just changes.

**Previous/Next revealed on keyboard focus (2026-10-16, Shoham approved after QA).** They used
to be a 1x1 clipped wrapper, so a sighted keyboard user tabbing onto one saw nothing. Now,
while either has focus (\`:focus-within\` on their group), both show as one row directly under
the "Your stack" header, absolutely positioned over the screen so nothing else shifts and the
card does not move. Each is the existing Secondary Button (reused, sized through \`className\`)
with a 16px Lucide ChevronLeft (leading) / ChevronRight (trailing), at least 44px tall
(\`--size-touch-target\`, new token). Unfocused, the group is clipped to nothing and has
\`pointer-events: none\`, so it can't swallow a tap meant for the card. They stay in the tab
order, Enter and Space still work (they are real buttons), and the reveal has no transition,
so reduced motion needs nothing special. Focusing one while the page is scrolled scrolls the
page to the top, because the row lives at the top — accepted by Shoham. Guessed: the row has a
\`--color-bg-app\` backing (the Secondary Button is transparent, so over the card it would be
unreadable) and an 8px gap to the header; neither was specified. \`:focus-within\` rather than
\`:focus-visible\` on the group, because the hidden buttons can't be reached by pointer anyway.

**Swipe reveals the card underneath (2026-10-16, Shoham's phone test: "it feels like you're
swiping the whole deck").** Before, the Card and its two depth layers moved as one block. Now,
for a COLLAPSED top card with 2+ records: past an 8px slop and mostly horizontal, only the top
card's wrapper (\`data-stack-top\`) follows the finger, 1:1, transform only. At that moment the
record that will become the top one (next for a left drag, previous for a right drag, wrapping;
it switches if the finger crosses back over the start point) is rendered in \`data-stack-under\`:
the true Card at the resting position (same box, so same top edge and width), below the face,
\`aria-hidden\`, \`inert\`, \`pointer-events: none\`, no scale or fade. The depth layers are the
underneath card's own, so they stay put; the moving face is rendered with \`showDepthEffect\`
off for the duration (the same layers, same pixels, so nothing jumps at drag start or end).
The Card component was not touched. Release: past 70px (unchanged), or a flick (at least 24px
and at least 0.5px/ms over the last 100ms, same direction), and mostly horizontal -> the face
flies the rest of the way off screen from where it is (\`--duration-base\`, \`--ease-out\`, at
least the screen width), then \`commit()\` changes the index. Both cards are keyed by record id
inside one parent, in a fixed order, so the underneath card's DOM node is kept and only moves
from the absolute slot into the flow: same pixels, no remount, no flicker. Otherwise the face
springs back. Input is ignored from release until the swap (\`busy\`), at most 220ms. The hidden
Previous/Next buttons use the same fly-out (Next = left). Under reduced motion the drag still
follows the finger (and the card underneath shows) but release, and the buttons, change the
card instantly. Unchanged on purpose: a single record rubber-bands the whole deck as before; an
EXPANDED card does not reveal anything (it has no depth layers and a different height) and keeps
the old behavior exactly, the whole deck sliding out and the next card sliding in, collapsing
as the Card remounts. \`.screen\` got \`overflow-x: clip\` so a flying card can't widen the page.
\`will-change: transform\` is set only while something moves. Known and left alone: the
underneath card is a true card, so one TALLER than the top card shows its extra height below
the top card from the first pixel of the drag (collapsed cards run 318-395px). Not yet seen on
a phone; the numbers (8px, 24px, 0.5px/ms) are guesses.

**2026-11-23 QA fixes:** the reminder is no longer sticky (it covered deck content at 320x568); on screens up to 600px tall the tour card's min-height drops to 272px so "Skip tour" clears the nav; \`tourRecord\` moved to \`tourRecord.ts\` (react-refresh lint).
**2026-11-24, tour pictures moved up.** The tour card's picture is now always shown above its text, so a collapsed tour card is
355-460px tall. While a tour card is on top the screen gets \`.tourDeck\`: it centres the card as a 400px card
(\`--size-tour-deck-reference\`, my pick) and, on screens up to 600px tall, the picture panel's minimum is 96px.
**2026-11-23, first-run welcome deck.** A record can be a TOUR card (\`record.tour\`, built by \`tourRecord\`): it is drawn by
\`TourCard\` instead of \`Card\` and is never a position (not counted: the control reads Active 0 | Archived 0; the status
line reads "Tour card n of N"). Swipe, depth layers, Previous/Next and the height ease are the real deck's, unchanged.
"Skip tour" sits UNDER the card inside the deck (centred, 44px) on every tour card but the last; it jumps to the last
card at once (no fly-out: my call, the brief said "same fly-out as Next"; it is ignored while a swipe is moving), puts
focus on that card's title, and writes nothing. \`tourHeader\` turns the screen into the full-screen tour opened from
Settings (HeaderBar + back arrow instead of the title and the control, no Bottom Nav, Escape closes unless a dialog
is open). \`nudge\` draws the Home Screen reminder in the page flow under the deck, above the nav (not sticky since the 2026-11-23 QA fix: it scrolls with the page), in the deck and in both empty
states; the caller decides when. Nothing here writes to storage.

Not built here: persistence, the Archive action's sheet wiring, pull-down terminate, and
routing — \`onNavigate\`/\`onAdd\`/\`onOpenArchive\` are callbacks and nothing more.

Guesses, for review: the two empty states' layout follows the artboards' numbers
(block centered in the free area between the header's bottom edge and the nav's top edge —
the 24px top padding they were first built with was removed 2026-10-16, it put the block
12.5px low); the Toast's 16px-above-the-nav position is the brief's own proposal.

**2026-10-22, TEMPORARY: \`onOpenBackupTemp\`.** A mockup aid (Shoham: "we will not keep" it): the
home-screen app has no address bar, so the Backup page could not be reached. When passed,
\`TempBackupLink\` is drawn centred 16px below the empty state's buttons, in both empty states
only (as the brief says; never over the deck). It is part of the centred block, so the block's
centre moves up by half the link's height (about 30px), my call. Remove with the prop.

**2026-11-04, Add a step (Part B): follows the top card by id.** When the order of \`records\`
changes (adding a dated step moves its position to the front of the Stack), the deck keeps showing
the same card, at its new index, instead of keeping the old index and showing whichever card slid
into it. The Card is keyed by id, so it stays mounted and stays expanded: nothing jumps under her
thumb and no reorder animation plays. If the top card left the list (archived), the index behaves as
before.

**2026-11-17, Dashboard slice 2: \`focusId\`.** The screen can open on a given record instead of the
first (the Dashboard's stage sheet opens a company's card). It only sets the starting index; the deck
keeps its own order, and the caller marks that record \`defaultExpanded\` so it opens expanded. The
expanded flag is now read from the card shown first (\`records[current]\`), which is \`records[0]\` as
before whenever \`focusId\` is not used. Focus is not moved into the card (every other screen change
leaves it at the top of the page too); the Archive does move it, as it always has for an opened row.

**2026-11-22 (nav bar A2, \`briefs/nav-bar-a2-2026-11-22.md\`):** the Settings gear left the title line
(\`onOpenSettings\` removed); the shared \`StackSwitch\` ("Active N | Archived N") sits under the title in the deck
and both empty states. "Archived" calls \`onOpenArchive\`; "Active" is the current segment, so tapping it does nothing.
Counts are of readable positions (unreadable slots stay in the deck but are not counted). \`--stack-header-height\`
now includes the control (\`--stack-switch-height\`, 16 + 4 + 44 + 4) so the card stays centred in what is left,
and \`--stack-nav-height\` is the floating capsule's footprint. The TEMPORARY \`onOpenBackupTemp\` link described above
was already gone (Settings reaches Backup).`,methods:[],displayName:`StackScreen`,props:{records:{required:!0,tsType:{name:`Array`,elements:[{name:`intersection`,raw:`CardProps & {
  id: string;
  /** Marks first-run sample data (briefs/app-shell.md §4). Carried only — there is deliberately
   * no per-card mark (the Card has no slot for one); the first-run Toast is how it's said. */
  sample?: boolean;
  /** First-run welcome tour (2026-11-23): this entry is a TOUR card, drawn by \`TourCard\` instead of \`Card\`. It
   * is never a position: not counted, never stored. The Card props it carries are placeholders (see \`tourRecord\`). */
  tour?: TourCardContent;
}`,elements:[{name:`signature`,type:`object`,raw:`{
  companyName: string;
  role: string;
  logoUrl?: string;
  /** 'light' = the logo is nearly all white, so its tile is dark (2026-11-17). Anything else: white tile. */
  logoTone?: 'light';

  stageLabel: string;
  totalSteps: number;
  currentStep: number;
  /** 2026-11-24: which stage's colour the card wears (tint over its top, icon, "n of M", the progress bar). The app passes it
   * from the step's type (data/mapping.ts). Absent, it is read from \`stageLabel\` (a story, a fixture). An archived card
   * (\`onRestore\`) is always the neutral \`ended\` set, whatever this says. */
  stage?: CardStage;

  signalState: SignalChipState;
  signalLabel?: string;

  location: string;
  officeDays: string;

  // Expanded-only content, all optional so the Card still renders collapsed-only (e.g. an
  // isolated story, or a job record that hasn't been fleshed out with every field yet).
  /** Shown as a range per SHO-34 (e.g. "35k - 37k") — "Offered" is intentionally not a prop
   * here; dropped from this view 2026-10-05 since recruiters rarely give a hard number this
   * early, and the signal chip already carries that comparative meaning. */
  compensationAsked?: string;
  contacts?: { hr: Contact; hiringManager: Contact };
  /** Full step checklist for the expanded Pipeline section — distinct from the collapsed
   * Progress Bar above, which just needs stageLabel/totalSteps/currentStep. */
  pipeline?: PipelineStep[];
  /** Absolute applied date, e.g. "Sep 10, 2026". The expanded Logistics section also shows a
   * relative string ("20 days ago") computed from this at render time. */
  appliedDate?: string;
  /** Index into ['Cold', 'Referred', 'Other']. Rendered as an informational chip (reusing
   * Signal Chip with its dot hidden), not an editable control — set once at Add time,
   * design-brief.md §5, not re-edited from here. Was a disabled Segmented Control until
   * 2026-10-07, when Shoham replaced it with a chip in Figma. */
  howAppliedIndex?: number;
  notes?: string;
  /** Present only once the card has been dismissed — design-brief.md §4.7. */
  termination?: { reason: string; feedback?: string };

  /** A row of the hiring process was tapped. Since 2026-11-04 (Add a step, Part B) only rows the app
   * added are buttons: a planned step, or a done / upcoming one that can be removed (a step that has
   * an \`eventId\`). Imported rows and Applied never are, and none on an archived card. */
  onAdvanceStep?: (index: number) => void;
  /** Add a step (2026-11-04): "Add a step" under the hiring-process rows, on an expanded card that is
   * not archived. Giving this prop also draws the section on a card with no steps (just the button).
   * Absent, the card is exactly what it was. */
  onAddStep?: () => void;
  /** Draws "Add a step" disabled and makes no row a button: for a twin or a card that is leaving
   * (same idea as \`editUnavailable\`). */
  stepsUnavailable?: boolean;
  onEdit?: () => void;
  onOpenLink?: () => void;
  onArchive?: () => void;
  /** Archive tab (2026-10-19). **Giving this prop turns the card into an archived card**: the
   * actions become Show less, Open original link, Restore to stack (no Edit, no Archive), the
   * Termination block moves up to sit right after the header, the pipeline rows stop being
   * tappable, and the empty-data cases below are hidden rather than drawn bare. Restore is a
   * normal secondary button, not danger (briefs/archive.md decision 8). Absent, the card is
   * exactly what it always was. The caller removes the card after this fires; the Card itself
   * shows no toast and asks for no confirmation (decision 9). */
  onRestore?: () => void;
  /** Phase B2a (2026-10-19). **Turns the card into the "Couldn't read this one" card** for a stored
   * record the data layer could not read (position-card-states.md 3.7, artboard 09): a "?" tile,
   * the title, one line with a warning icon, and a "Copy saved data" button. Every other prop is
   * ignored. \`copyText\` is the record exactly as stored; \`copyable: false\` (the value could not be
   * turned into text) disables the button. There is no Remove here: removing a record needs a data
   * operation that does not exist yet (step 2b). */
  unreadable?: { copyText: string; copyable?: boolean };
  /** Label of the last stage reached, e.g. "First interview". Only changes one thing: the
   * hiring-process section title reads \`Hiring process · reached <label>\` (was \`Pipeline\`, until 2026-11-04). Independent of \`onRestore\`. */
  pipelineReached?: string;
  /** Archived mode only: draw "Restore to stack" disabled. For a screen that shows archived cards
   * before Restore exists (phase B2a), so the button is not a dead tap. */
  restoreUnavailable?: boolean;
  /** Expanded card, not archived: draw "Edit" / "Archive" disabled (same place, same labels;
   * Archive keeps its danger look) until the screen can do them (phase B step 2a, Shoham,
   * 2026-10-19). Pass \`onEdit\` / \`onArchive\` and leave these off to enable them. */
  editUnavailable?: boolean;
  archiveUnavailable?: boolean;
  /** Edit position (2026-10-25): the position has a kept draft, so the Edit button reads
   * "Continue editing" (accessible name "Continue editing, not saved yet"). Applies to the Stack
   * card and the archived card. No badge anywhere else (decided). */
  hasDraft?: boolean;

  /** Starts the card expanded — a story/demo convenience, since there's no real navigation or
   * persisted state yet (SHO-26). The toggle itself is always owned internally. */
  defaultExpanded?: boolean;
  /** Fires on every toggle (e.g. for analytics) — informational only, does not control state. */
  onExpandedChange?: (expanded: boolean) => void;

  /** MOCK, story-only (2026-11-11, Shoham wants to compare): keep the mini Progress Bar visible
   * above the full step list while expanded. Default false = today's card (the bar is replaced by the
   * list). The app never passes it. */
  showProgressBarWhenExpanded?: boolean;

  /** The two stacked-card-behind layers that give the deck depth. Default true, and only
   * shown while collapsed — an expanded card is taller and sits on top of the stack, so the
   * peek-behind effect would just look like misaligned clutter. */
  showDepthEffect?: boolean;

  /** 2026-11-25 (job description): the job description as plain text (line breaks kept; the app cleans it, \`cleanJobDescription\`).
   * Present: the header gets a round-arrows button (closed AND open card) and the card can turn over to show it on its back.
   * Absent or empty: no button, the card is exactly what it was. Drawn as React text, never as HTML. */
  jobDescription?: string;
  /** Only the front card of a deck is "on top". \`false\`: if this card is turned over, it turns back to its front at once (no
   * motion; nobody sees it), so leaving the card shows the front next time. Default true. */
  isTop?: boolean;

  className?: string;
}`,signature:{properties:[{key:`companyName`,value:{name:`string`,required:!0}},{key:`role`,value:{name:`string`,required:!0}},{key:`logoUrl`,value:{name:`string`,required:!1}},{key:`logoTone`,value:{name:`literal`,value:`'light'`,required:!1},description:`'light' = the logo is nearly all white, so its tile is dark (2026-11-17). Anything else: white tile.`},{key:`stageLabel`,value:{name:`string`,required:!0}},{key:`totalSteps`,value:{name:`number`,required:!0}},{key:`currentStep`,value:{name:`number`,required:!0}},{key:`stage`,value:{name:`Exclude`,elements:[{name:`union`,raw:`'applied' | 'call' | 'interview' | 'assignment' | 'offer' | 'ended'`,elements:[{name:`literal`,value:`'applied'`},{name:`literal`,value:`'call'`},{name:`literal`,value:`'interview'`},{name:`literal`,value:`'assignment'`},{name:`literal`,value:`'offer'`},{name:`literal`,value:`'ended'`}]},{name:`literal`,value:`'ended'`}],raw:`Exclude<StageKey, 'ended'>`,required:!1},description:"2026-11-24: which stage's colour the card wears (tint over its top, icon, \"n of M\", the progress bar). The app passes it\nfrom the step's type (data/mapping.ts). Absent, it is read from `stageLabel` (a story, a fixture). An archived card\n(`onRestore`) is always the neutral `ended` set, whatever this says."},{key:`signalState`,value:{name:`union`,raw:`'lowball' | 'close' | 'matched' | 'none'`,elements:[{name:`literal`,value:`'lowball'`},{name:`literal`,value:`'close'`},{name:`literal`,value:`'matched'`},{name:`literal`,value:`'none'`}],required:!0}},{key:`signalLabel`,value:{name:`string`,required:!1}},{key:`location`,value:{name:`string`,required:!0}},{key:`officeDays`,value:{name:`string`,required:!0}},{key:`compensationAsked`,value:{name:`string`,required:!1},description:`Shown as a range per SHO-34 (e.g. "35k - 37k") — "Offered" is intentionally not a prop
here; dropped from this view 2026-10-05 since recruiters rarely give a hard number this
early, and the signal chip already carries that comparative meaning.`},{key:`contacts`,value:{name:`signature`,type:`object`,raw:`{ hr: Contact; hiringManager: Contact }`,signature:{properties:[{key:`hr`,value:{name:`signature`,type:`object`,raw:`{ name: string; email?: string; phone?: string }`,signature:{properties:[{key:`name`,value:{name:`string`,required:!0}},{key:`email`,value:{name:`string`,required:!1}},{key:`phone`,value:{name:`string`,required:!1}}]},required:!0}},{key:`hiringManager`,value:{name:`signature`,type:`object`,raw:`{ name: string; email?: string; phone?: string }`,signature:{properties:[{key:`name`,value:{name:`string`,required:!0}},{key:`email`,value:{name:`string`,required:!1}},{key:`phone`,value:{name:`string`,required:!1}}]},required:!0}}]},required:!1}},{key:`pipeline`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  label: string;
  date?: string;
  state: PipelineStepState;
  eventId?: string;
  /** 2026-11-11 (step edit): for a step that was IMPORTED (no \`eventId\`), its place in the stored events
   * list. Makes the row tappable (it opens the remove sheet). Never set on the Applied row. */
  importedIndex?: number;
}`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`date`,value:{name:`string`,required:!1}},{key:`state`,value:{name:`union`,raw:`'done' | 'current' | 'upcoming' | 'planned'`,elements:[{name:`literal`,value:`'done'`},{name:`literal`,value:`'current'`},{name:`literal`,value:`'upcoming'`},{name:`literal`,value:`'planned'`}],required:!0}},{key:`eventId`,value:{name:`string`,required:!1}},{key:`importedIndex`,value:{name:`number`,required:!1},description:"2026-11-11 (step edit): for a step that was IMPORTED (no `eventId`), its place in the stored events\nlist. Makes the row tappable (it opens the remove sheet). Never set on the Applied row."}]}}],raw:`PipelineStep[]`,required:!1},description:`Full step checklist for the expanded Pipeline section — distinct from the collapsed
Progress Bar above, which just needs stageLabel/totalSteps/currentStep.`},{key:`appliedDate`,value:{name:`string`,required:!1},description:`Absolute applied date, e.g. "Sep 10, 2026". The expanded Logistics section also shows a
relative string ("20 days ago") computed from this at render time.`},{key:`howAppliedIndex`,value:{name:`number`,required:!1},description:`Index into ['Cold', 'Referred', 'Other']. Rendered as an informational chip (reusing
Signal Chip with its dot hidden), not an editable control — set once at Add time,
design-brief.md §5, not re-edited from here. Was a disabled Segmented Control until
2026-10-07, when Shoham replaced it with a chip in Figma.`},{key:`notes`,value:{name:`string`,required:!1}},{key:`termination`,value:{name:`signature`,type:`object`,raw:`{ reason: string; feedback?: string }`,signature:{properties:[{key:`reason`,value:{name:`string`,required:!0}},{key:`feedback`,value:{name:`string`,required:!1}}]},required:!1},description:`Present only once the card has been dismissed — design-brief.md §4.7.`},{key:`onAdvanceStep`,value:{name:`signature`,type:`function`,raw:`(index: number) => void`,signature:{arguments:[{type:{name:`number`},name:`index`}],return:{name:`void`}},required:!1},description:`A row of the hiring process was tapped. Since 2026-11-04 (Add a step, Part B) only rows the app
added are buttons: a planned step, or a done / upcoming one that can be removed (a step that has
an \`eventId\`). Imported rows and Applied never are, and none on an archived card.`},{key:`onAddStep`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!1},description:`Add a step (2026-11-04): "Add a step" under the hiring-process rows, on an expanded card that is
not archived. Giving this prop also draws the section on a card with no steps (just the button).
Absent, the card is exactly what it was.`},{key:`stepsUnavailable`,value:{name:`boolean`,required:!1},description:'Draws "Add a step" disabled and makes no row a button: for a twin or a card that is leaving\n(same idea as `editUnavailable`).'},{key:`onEdit`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!1}},{key:`onOpenLink`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!1}},{key:`onArchive`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!1}},{key:`onRestore`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!1},description:`Archive tab (2026-10-19). **Giving this prop turns the card into an archived card**: the
actions become Show less, Open original link, Restore to stack (no Edit, no Archive), the
Termination block moves up to sit right after the header, the pipeline rows stop being
tappable, and the empty-data cases below are hidden rather than drawn bare. Restore is a
normal secondary button, not danger (briefs/archive.md decision 8). Absent, the card is
exactly what it always was. The caller removes the card after this fires; the Card itself
shows no toast and asks for no confirmation (decision 9).`},{key:`unreadable`,value:{name:`signature`,type:`object`,raw:`{ copyText: string; copyable?: boolean }`,signature:{properties:[{key:`copyText`,value:{name:`string`,required:!0}},{key:`copyable`,value:{name:`boolean`,required:!1}}]},required:!1},description:`Phase B2a (2026-10-19). **Turns the card into the "Couldn't read this one" card** for a stored
record the data layer could not read (position-card-states.md 3.7, artboard 09): a "?" tile,
the title, one line with a warning icon, and a "Copy saved data" button. Every other prop is
ignored. \`copyText\` is the record exactly as stored; \`copyable: false\` (the value could not be
turned into text) disables the button. There is no Remove here: removing a record needs a data
operation that does not exist yet (step 2b).`},{key:`pipelineReached`,value:{name:`string`,required:!1},description:'Label of the last stage reached, e.g. "First interview". Only changes one thing: the\nhiring-process section title reads `Hiring process · reached <label>` (was `Pipeline`, until 2026-11-04). Independent of `onRestore`.'},{key:`restoreUnavailable`,value:{name:`boolean`,required:!1},description:`Archived mode only: draw "Restore to stack" disabled. For a screen that shows archived cards
before Restore exists (phase B2a), so the button is not a dead tap.`},{key:`editUnavailable`,value:{name:`boolean`,required:!1},description:'Expanded card, not archived: draw "Edit" / "Archive" disabled (same place, same labels;\nArchive keeps its danger look) until the screen can do them (phase B step 2a, Shoham,\n2026-10-19). Pass `onEdit` / `onArchive` and leave these off to enable them.'},{key:`archiveUnavailable`,value:{name:`boolean`,required:!1}},{key:`hasDraft`,value:{name:`boolean`,required:!1},description:`Edit position (2026-10-25): the position has a kept draft, so the Edit button reads
"Continue editing" (accessible name "Continue editing, not saved yet"). Applies to the Stack
card and the archived card. No badge anywhere else (decided).`},{key:`defaultExpanded`,value:{name:`boolean`,required:!1},description:`Starts the card expanded — a story/demo convenience, since there's no real navigation or
persisted state yet (SHO-26). The toggle itself is always owned internally.`},{key:`onExpandedChange`,value:{name:`signature`,type:`function`,raw:`(expanded: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`expanded`}],return:{name:`void`}},required:!1},description:`Fires on every toggle (e.g. for analytics) — informational only, does not control state.`},{key:`showProgressBarWhenExpanded`,value:{name:`boolean`,required:!1},description:`MOCK, story-only (2026-11-11, Shoham wants to compare): keep the mini Progress Bar visible
above the full step list while expanded. Default false = today's card (the bar is replaced by the
list). The app never passes it.`},{key:`showDepthEffect`,value:{name:`boolean`,required:!1},description:`The two stacked-card-behind layers that give the deck depth. Default true, and only
shown while collapsed — an expanded card is taller and sits on top of the stack, so the
peek-behind effect would just look like misaligned clutter.`},{key:`jobDescription`,value:{name:`string`,required:!1},description:`2026-11-25 (job description): the job description as plain text (line breaks kept; the app cleans it, \`cleanJobDescription\`).
Present: the header gets a round-arrows button (closed AND open card) and the card can turn over to show it on its back.
Absent or empty: no button, the card is exactly what it was. Drawn as React text, never as HTML.`},{key:`isTop`,value:{name:`boolean`,required:!1},description:'Only the front card of a deck is "on top". `false`: if this card is turned over, it turns back to its front at once (no\nmotion; nobody sees it), so leaving the card shows the front next time. Default true.'},{key:`className`,value:{name:`string`,required:!1}}]}},{name:`signature`,type:`object`,raw:`{
  id: string;
  /** Marks first-run sample data (briefs/app-shell.md §4). Carried only — there is deliberately
   * no per-card mark (the Card has no slot for one); the first-run Toast is how it's said. */
  sample?: boolean;
  /** First-run welcome tour (2026-11-23): this entry is a TOUR card, drawn by \`TourCard\` instead of \`Card\`. It
   * is never a position: not counted, never stored. The Card props it carries are placeholders (see \`tourRecord\`). */
  tour?: TourCardContent;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`sample`,value:{name:`boolean`,required:!1},description:`Marks first-run sample data (briefs/app-shell.md §4). Carried only — there is deliberately
no per-card mark (the Card has no slot for one); the first-run Toast is how it's said.`},{key:`tour`,value:{name:`signature`,type:`object`,raw:`{
  spec: TourCardSpec;
  /** "Show me how" on an opened card 3: opens the Add to Home Screen sheet. */
  onShowMeHow?: () => void;
  /** The last card's primary button, "Add a position". */
  onPrimary?: () => void;
  /** The last card's quiet button: "Restore from a backup" (opens the Backup page) or "Back to Settings". */
  onSecondary?: () => void;
}`,signature:{properties:[{key:`spec`,value:{name:`signature`,type:`object`,raw:`{
  id: TourCardId;
  icon: TourIconName;
  title: string;
  /** This card's place in the tour, 1-based (round 3: drawn as progress segments, heard as "n of N"). */
  position: number;
  /** How many cards the tour has right now: 9, or 8 from the Home Screen. */
  total: number;
  /** A swipe hint under the text (round 3): 'next' = Next only (card 1), 'both' = Next, then Back (card 2). */
  swipeHint?: 'next' | 'both';
  /** The one paragraph (FR-xx-C; since 2026-11-24 a tour card has no opened state). For the last card, its body (see \`last\`). */
  text: string;
  picture?: TourPictureId;
  /** "Show me how" (iPhone Safari and Android Chrome; always visible under the text). */
  showMeHow?: boolean;
  /** 2026-11-26: the button reads "Install" and opens Chrome's install dialog (Chrome has an install offer). */
  install?: boolean;
  last?: TourLast;
}`,signature:{properties:[{key:`id`,value:{name:`union`,raw:`'welcome' | 'private' | 'home-screen' | 'backup' | 'stack' | 'steps' | 'archive' | 'progress' | 'start'`,elements:[{name:`literal`,value:`'welcome'`},{name:`literal`,value:`'private'`},{name:`literal`,value:`'home-screen'`},{name:`literal`,value:`'backup'`},{name:`literal`,value:`'stack'`},{name:`literal`,value:`'steps'`},{name:`literal`,value:`'archive'`},{name:`literal`,value:`'progress'`},{name:`literal`,value:`'start'`}],required:!0}},{key:`icon`,value:{name:`union`,raw:`'sparkles' | 'lock' | 'smartphone' | 'download' | 'layers' | 'list-plus' | 'archive' | 'chart' | 'plus'`,elements:[{name:`literal`,value:`'sparkles'`},{name:`literal`,value:`'lock'`},{name:`literal`,value:`'smartphone'`},{name:`literal`,value:`'download'`},{name:`literal`,value:`'layers'`},{name:`literal`,value:`'list-plus'`},{name:`literal`,value:`'archive'`},{name:`literal`,value:`'chart'`},{name:`literal`,value:`'plus'`}],required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`position`,value:{name:`number`,required:!0},description:`This card's place in the tour, 1-based (round 3: drawn as progress segments, heard as "n of N").`},{key:`total`,value:{name:`number`,required:!0},description:`How many cards the tour has right now: 9, or 8 from the Home Screen.`},{key:`swipeHint`,value:{name:`union`,raw:`'next' | 'both'`,elements:[{name:`literal`,value:`'next'`},{name:`literal`,value:`'both'`}],required:!1},description:`A swipe hint under the text (round 3): 'next' = Next only (card 1), 'both' = Next, then Back (card 2).`},{key:`text`,value:{name:`string`,required:!0},description:"The one paragraph (FR-xx-C; since 2026-11-24 a tour card has no opened state). For the last card, its body (see `last`)."},{key:`picture`,value:{name:`union`,raw:`'deck' | 'phone' | 'tiles' | 'settings-row' | 'card' | 'steps' | 'reasons' | 'dashboard'`,elements:[{name:`literal`,value:`'deck'`},{name:`literal`,value:`'phone'`},{name:`literal`,value:`'tiles'`},{name:`literal`,value:`'settings-row'`},{name:`literal`,value:`'card'`},{name:`literal`,value:`'steps'`},{name:`literal`,value:`'reasons'`},{name:`literal`,value:`'dashboard'`}],required:!1}},{key:`showMeHow`,value:{name:`boolean`,required:!1},description:`"Show me how" (iPhone Safari and Android Chrome; always visible under the text).`},{key:`install`,value:{name:`boolean`,required:!1},description:`2026-11-26: the button reads "Install" and opens Chrome's install dialog (Chrome has an install offer).`},{key:`last`,value:{name:`signature`,type:`object`,raw:`{
  body: string;
  primaryLabel: string;
  /** The small line above the quiet button; absent in the tour opened from Settings. */
  switchLine?: string;
  secondaryLabel: string;
  /** 'restore' opens the Backup page; 'back' closes the tour (Settings). */
  secondary: 'restore' | 'back';
}`,signature:{properties:[{key:`body`,value:{name:`string`,required:!0}},{key:`primaryLabel`,value:{name:`string`,required:!0}},{key:`switchLine`,value:{name:`string`,required:!1},description:`The small line above the quiet button; absent in the tour opened from Settings.`},{key:`secondaryLabel`,value:{name:`string`,required:!0}},{key:`secondary`,value:{name:`union`,raw:`'restore' | 'back'`,elements:[{name:`literal`,value:`'restore'`},{name:`literal`,value:`'back'`}],required:!0},description:`'restore' opens the Backup page; 'back' closes the tour (Settings).`}]},required:!1}}]},required:!0}},{key:`onShowMeHow`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!1},description:`"Show me how" on an opened card 3: opens the Add to Home Screen sheet.`},{key:`onPrimary`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!1},description:`The last card's primary button, "Add a position".`},{key:`onSecondary`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!1},description:`The last card's quiet button: "Restore from a backup" (opens the Backup page) or "Back to Settings".`}]},required:!1},description:"First-run welcome tour (2026-11-23): this entry is a TOUR card, drawn by `TourCard` instead of `Card`. It\nis never a position: not counted, never stored. The Card props it carries are placeholders (see `tourRecord`)."}]}}]}],raw:`StackRecord[]`},description:`The active positions, in deck order (newest first). No storage here — the caller owns it.`},archivedCount:{required:!1,tsType:{name:`number`},description:`How many archived positions exist. Shown in the "Archived N" segment under the title (2026-11-22); also
picks the empty state's wording: more than 0 is "All wrapped up", 0 is "A clean slate".`,defaultValue:{value:`0`,computed:!1}},toast:{required:!1,tsType:{name:`string`},description:"A one-line toast, shown 16px above the Bottom Nav, centered. Pass `undefined` to hide it;\nthe caller decides how long it stays."},onNavigate:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: BottomNavItemId) => void`,signature:{arguments:[{type:{name:`union`,raw:`'settings' | 'stack' | 'add' | 'dashboard' | 'search'`,elements:[{name:`literal`,value:`'settings'`},{name:`literal`,value:`'stack'`},{name:`literal`,value:`'add'`},{name:`literal`,value:`'dashboard'`},{name:`literal`,value:`'search'`}]},name:`item`}],return:{name:`void`}}},description:``},onAdd:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`The empty state's "Add a position".`},onOpenArchive:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`The "Archived" segment under the title, and the "all wrapped up" state's "Open Archive".`},archiveExit:{required:!1,tsType:{name:`union`,raw:`{ id: string; onStart?: () => void; onDone: () => void } | null`,elements:[{name:`signature`,type:`object`,raw:`{ id: string; onStart?: () => void; onDone: () => void }`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`onStart`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!1}},{key:`onDone`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}}]}},{name:`null`}]},description:"Phase B step 2b, reshaped 2026-10-20: a position was just archived. While this is set the card\nwith this `id` (it must still be in `records`) leaves the screen (after the reason sheet has had\ntime to leave): `onStart` is called as the card starts to leave (the caller starts fading the\npost-archive screen in over it), then `onDone` when it is gone (the caller drops the record).\nThe phrase and snackbar are not this component's. Reduced motion: the card is\nhidden at once instead of flying. Input on the deck is off meanwhile."},deckInert:{required:!1,tsType:{name:`boolean`},description:`Keeps the deck inert (no taps, no focus) while the caller shows something over it, i.e. the
post-archive screen. The Bottom Nav is not affected.`},settleToken:{required:!1,tsType:{name:`number`},description:`Changing this value plays the next card's settle-in (a fade and rise; none under reduced
motion). The caller bumps it when the post-archive screen starts to leave.`},focusId:{required:!1,tsType:{name:`string`},description:`Dashboard slice 2 (2026-11-17): the id of a record to show as the top card when the screen first
appears (a company tapped on the Dashboard's stage sheet). Read once, at mount; the caller also sets
that record's \`defaultExpanded\` so it opens expanded. Not found, or omitted: the first card, as before.`},tourHeader:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ title: string; backLabel: string; onBack: () => void }`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0}},{key:`backLabel`,value:{name:`string`,required:!0}},{key:`onBack`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}}]}},description:'The welcome tour opened FROM SETTINGS (2026-11-23): a full-screen deck over the app. Shows a HeaderBar with this\ntitle and a back arrow (named `backLabel`) in place of "Your stack" and the Active / Archived control, and no\nBottom Nav. Escape calls `onBack` too (unless a dialog is open). Omitted: the Stack as ever.'},nudge:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ onHow: () => void; onDismiss: () => void }`,signature:{properties:[{key:`onHow`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}},{key:`onDismiss`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}}]}},description:"The Home Screen reminder (2026-11-23): a small card above the nav. The caller decides when it shows (see\n`app/homeScreenNudge.ts`); present means shown. Not drawn in the full-screen tour."},dragHint:{required:!1,tsType:{name:`boolean`},description:`2026-11-24 (drag to archive): allow the one-time hint ("Drag a card down to archive it": the top card dips and a toast
says so), once, kept by a flag in localStorage (\`app/dragHint.ts\`). Default false, so a story never writes storage; the app
passes true. It waits for a real position on top, no toast already showing and the screen visible.`,defaultValue:{value:`false`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}export{Q as n,Y as t};