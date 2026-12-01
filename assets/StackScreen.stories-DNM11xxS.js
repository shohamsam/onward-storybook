import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./StackScreen-xYEW8yAU.js";import{a as ee,i as te,n as ne,o as re,r as ie,s as a,t as o}from"./stackFixtures-DLE0JGwT.js";import{i as ae,n as oe,r as se}from"./postArchiveCopy-PmKSqFrI.js";import{n as ce,t as le}from"./ReasonSheet-CTVCR1eP.js";import{i as s,n as ue,t as c}from"./tourFixtures-CkyQTFXK.js";function de(e){return t=>{let n=window.matchMedia;return window.matchMedia=t=>t.includes(`prefers-reduced-motion`)?{...n.call(window,t),matches:e}:n.call(window,t),(0,m.jsx)(t,{})}}function fe({failFirst:e}){let[t,n]=(0,p.useState)([o,ee].map(e=>({...e,defaultExpanded:e===o}))),[r,te]=(0,p.useState)(!1),[ne,ie]=(0,p.useState)(!1),[a,ae]=(0,p.useState)(0),[ce,s]=(0,p.useState)(null),[ue,c]=(0,p.useState)(null),de=t.map(e=>({...e,onArchive:()=>{ie(!1),te(!0)},editUnavailable:!0}));return(0,m.jsxs)(`div`,{style:re,children:[(0,m.jsx)(i,{records:de,archivedCount:3,deckInert:!!ue,archiveExit:ce?{id:ce.id,onDone:()=>{n(e=>e.filter(e=>e.id!==ce.id)),c({phrase:`Not this one. On to the next.`,snackbar:ce.snackbar}),s(null)}}:null}),ue&&(0,m.jsx)(se,{phrase:ue.phrase,snackbar:ue.snackbar,onClose:()=>c(null)}),(0,m.jsx)(le,{open:r,companyName:o.companyName,error:ne,onClose:()=>te(!1),onMove:()=>{if(e&&a===0){ae(1),ie(!0);return}te(!1),s({id:o.id,snackbar:oe(t.length-1)})}})]})}async function pe(e){let t=(await b(e).findAllByRole(`button`,{name:`Archive`})).find(e=>e.dataset.variant===`danger`);await v.click(t);let n=b(await b(document.body).findByRole(`dialog`));await v.click(n.getByRole(`button`,{name:`Rejected`})),await v.click(n.getByRole(`button`,{name:`Move to Archive`}))}function me(){let[e,t]=(0,p.useState)([o,ie,ee]);return(0,m.jsxs)(`div`,{style:re,children:[(0,m.jsx)(i,{records:e}),(0,m.jsx)(`button`,{type:`button`,style:{position:`fixed`,top:0,right:0,zIndex:5},onClick:()=>t(e=>[...e.filter(e=>e.id===ee.id),...e.filter(e=>e.id!==ee.id)]),children:`Move Kestrel Health to the front`})]})}async function he(e){let t=Storage.prototype.setItem,n=Storage.prototype.removeItem,r=0;Storage.prototype.setItem=function(...e){return r+=1,t.apply(this,e)},Storage.prototype.removeItem=function(...e){return r+=1,n.apply(this,e)};try{await e()}finally{Storage.prototype.setItem=t,Storage.prototype.removeItem=n}return r}function l(e){let t=b(e).getByRole(`main`),n=e.querySelector(`[data-stack-top]`).getBoundingClientRect(),r=e.querySelector(xe)?.parentElement,i=e.firstElementChild.getBoundingClientRect().bottom-r.offsetHeight;return{deck:t,zone:r,x0:n.left+n.width/2,y0:n.top+80,zoneTop:i,zoneBox:r}}function u(e){g.pointerDown(e.deck.querySelector(`[data-stack-top]`),{...be,clientX:e.x0,clientY:e.y0})}function d(e,t,n){g.pointerMove(e.deck,{...be,clientX:e.x0+t,clientY:n})}function f(e,t,n){g.pointerUp(e.deck,{...be,clientX:e.x0+t,clientY:n})}function ge(){let[e,t]=(0,p.useState)(!1),n=a.map(e=>({...e,onArchive:()=>t(!0),editUnavailable:!0}));return(0,m.jsxs)(`div`,{style:re,children:[(0,m.jsx)(i,{records:n,archivedCount:2}),(0,m.jsx)(le,{open:e,companyName:a[0].companyName,onClose:()=>t(!1),onMove:()=>t(!1)})]})}var p,m,h,g,_,v,y,b,_e,x,S,C,w,T,E,D,O,ve,k,A,j,M,N,P,F,I,L,R,z,B,ye,V,H,U,W,G,K,q,be,xe,Se,J,Y,X,Z,Ce,we,Te,Ee,De,Oe,Q,ke,Ae,je,Me,Ne,$,Pe;function Fe(){return(Fe=e((()=>{p=t(),r(),ae(),ce(),ue(),ne(),m=n(),{expect:h,fireEvent:g,fn:_,userEvent:v,waitFor:y,within:b}=__STORYBOOK_MODULE_TEST__,_e={title:`Screens/Stack`,component:i,parameters:{layout:`fullscreen`},args:{onNavigate:()=>{},onAdd:()=>{},onOpenArchive:()=>{}},render:e=>(0,m.jsx)(`div`,{style:re,children:(0,m.jsx)(i,{...e})})},x={args:{records:a},play:async({canvasElement:e})=>{let t=e.querySelector(`[data-counter]`);await h(t.textContent).toBe(`1 of 4`);let n=e.querySelector(`main > div`),r=Array.from(n.querySelectorAll(`[data-slide]`)),i=n.getBoundingClientRect(),ee=r[0].getBoundingClientRect(),te=r[1].getBoundingClientRect();await h(Math.abs(ee.width/i.width-.86)).toBeLessThan(.02);let ne=i.right-te.left;await h(ne).toBeGreaterThan(12),await h(ne).toBeLessThan(40),await h(Number(getComputedStyle(r[1]).opacity)).toBeCloseTo(.5,1),await h(Number(getComputedStyle(r[0]).opacity)).toBe(1),await h(r[1].querySelector(`[inert]`)).not.toBeNull(),await h(r[0].querySelector(`[data-stack-top]`)).not.toBeNull()}},S={args:{records:a},render:e=>(0,m.jsx)(`div`,{style:{...re,width:375},children:(0,m.jsx)(i,{...e})}),play:async({canvasElement:e})=>{let t=e.querySelector(`main > div`),n=Array.from(t.querySelectorAll(`[data-slide]`)),r=t.getBoundingClientRect();await h(Math.round(r.width)).toBeGreaterThanOrEqual(373),await h(Math.abs(n[0].getBoundingClientRect().width/r.width-.86)).toBeLessThan(.02),await h(r.right-n[1].getBoundingClientRect().left).toBeGreaterThan(14)}},C={args:{records:a},play:async({canvasElement:e})=>{let t=b(e),n=()=>e.querySelector(`[data-counter]`).textContent;await h(n()).toBe(`1 of 4`),await g.click(t.getByRole(`button`,{name:`Next card`})),await y(()=>h(n()).toBe(`2 of 4`),{timeout:3e3}),await y(()=>h(t.getByText(`Card 2 of 4`)).toBeInTheDocument()),await g.click(t.getByRole(`button`,{name:`Previous card`})),await y(()=>h(n()).toBe(`1 of 4`),{timeout:3e3}),await g.click(t.getByRole(`button`,{name:`Previous card`})),await y(()=>h(n()).toBe(`4 of 4`),{timeout:3e3})}},w={args:{records:a},play:async({canvasElement:e})=>{let t=Array.from(e.querySelectorAll(`[data-slide]`));await v.click(t[1]),await y(()=>h(e.querySelector(`[data-counter]`).textContent).toBe(`2 of 4`),{timeout:3e3})}},T={args:{records:a},decorators:[de(!0)],play:async({canvasElement:e})=>{let t=b(e);await g.click(t.getByRole(`button`,{name:`Next card`})),await y(()=>h(e.querySelector(`[data-counter]`).textContent).toBe(`2 of 4`));let n=Array.from(e.querySelectorAll(`[data-slide]`));await h(n[1].style.getPropertyValue(`--d`)).toBe(`0`),await h(n[0].style.getPropertyValue(`--d`)).toBe(`1`),await h(n[2].style.getPropertyValue(`--d`)).toBe(`1`)}},E={args:{records:[o,ie]}},D={args:{records:[o]},play:async({canvasElement:e})=>{await h(e.querySelector(`[data-counter]`)).toBeNull(),await h(b(e).queryByRole(`button`,{name:`Next card`,hidden:!0})).toBeNull()}},O={args:{records:[te]}},ve={args:{records:[ee]}},k={args:{records:[],archivedCount:0}},A={args:{records:[],archivedCount:3}},j={args:{records:a.map(e=>({...e,sample:!0})),toast:`Sample positions loaded. Swipe to look around.`}},M={args:{records:a},play:async({canvasElement:e})=>{let t=b(e),n=t.getByRole(`button`,{name:`Next card`}),r=n.parentElement;await h(getComputedStyle(r).pointerEvents).toBe(`none`),n.focus(),await h(getComputedStyle(r).clipPath).toBe(`none`),await h(getComputedStyle(r).pointerEvents).toBe(`auto`),await h(n.getBoundingClientRect().height).toBeGreaterThanOrEqual(44),await h(t.getByRole(`button`,{name:`Previous card`})).toBeInTheDocument()}},N={args:{records:[{...o,editUnavailable:!0,archiveUnavailable:!0}]},play:async({canvasElement:e})=>{let t=b(e);await g.click(t.getByRole(`button`,{name:`Show more details`})),await h(await t.findByRole(`button`,{name:`Edit`})).toBeDisabled();let n=t.getAllByRole(`button`,{name:`Archive`}).find(e=>e.dataset.variant===`danger`);await h(n).toBeDisabled(),await h(t.getByRole(`button`,{name:`No link saved`})).toBeDisabled()}},P={render:()=>(0,m.jsx)(fe,{}),decorators:[de(!1)],play:async({canvasElement:e})=>{await pe(e);let t=b(e);await h(await t.findByText(`Archived · 1 in your stack`,{},{timeout:3e3})).toBeInTheDocument(),await v.click(await t.findByRole(`button`,{name:`Done, back to your stack`})),await y(()=>h(t.queryByText(`Archived · 1 in your stack`)).toBeNull(),{timeout:2e3}),await h(t.getByText(`Kestrel Health`)).toBeInTheDocument()}},F={render:()=>(0,m.jsx)(fe,{}),decorators:[de(!0)],play:async({canvasElement:e})=>{await pe(e);let t=b(e);await h(await t.findByText(`Archived · 1 in your stack`,{},{timeout:3e3})).toBeInTheDocument();let n=e.querySelector(`[data-stack-top]`);await h(n===null||n.style.transform===``).toBe(!0),await v.keyboard(`{Escape}`),await y(()=>h(t.queryByText(`Archived · 1 in your stack`)).toBeNull(),{timeout:2e3})}},I={render:()=>(0,m.jsx)(fe,{failFirst:!0}),decorators:[de(!1)],play:async({canvasElement:e})=>{await pe(e);let t=b(await b(document.body).findByRole(`dialog`));await h(await t.findByText(/Couldn’t save that/)).toBeInTheDocument(),await h(b(e).queryByText(/in your stack/)).toBeNull(),await h(e.querySelector(`[data-stack-top]`)).not.toBeNull()}},L={args:{records:a,deckInert:!0},play:async({canvasElement:e})=>{let t=b(e),n=t.getByRole(`button`,{name:`Next card`,hidden:!0}),r=t.getByRole(`button`,{name:`Previous card`,hidden:!0});await h(n.closest(`[inert]`)).not.toBeNull(),await h(r.closest(`[inert]`)).not.toBeNull(),await h(e.querySelector(`[role="status"]`)?.closest(`[inert]`)).not.toBeNull(),await h(e.querySelector(`nav`)?.closest(`[inert]`)).toBeNull(),document.activeElement?.blur();for(let e=0;e<12;e+=1){await v.tab();let e=document.activeElement;await h(e?.closest(`[inert]`)??null).toBeNull()}await h(t.getByText(/Card 1 of/)).toBeInTheDocument()}},R={args:{records:a,archivedCount:5,onOpenArchive:_()},play:async({canvasElement:e,args:t})=>{let n=b(e);await h(n.getByRole(`button`,{name:`Active ${a.length}`})).toHaveAttribute(`aria-pressed`,`true`),await v.click(n.getByRole(`button`,{name:`Archived 5`})),await h(t.onOpenArchive).toHaveBeenCalledTimes(1)}},z={args:{records:[],archivedCount:0,onOpenArchive:_()},play:async({canvasElement:e})=>{let t=b(e);await h(t.getByRole(`button`,{name:`Active 0`})).toBeInTheDocument(),await h(t.getByRole(`button`,{name:`Archived 0`})).toBeInTheDocument()}},B={args:{records:[],archivedCount:5,onOpenArchive:_()},play:async({canvasElement:e,args:t})=>{await v.click(b(e).getByRole(`button`,{name:`Archived 5`})),await h(t.onOpenArchive).toHaveBeenCalledTimes(1)}},ye={render:()=>(0,m.jsx)(me,{}),play:async({canvasElement:e})=>{let t=b(e);await g.click(t.getByRole(`button`,{name:`Next card`})),await y(()=>h(t.getByText(`Card 2 of 3`)).toBeInTheDocument(),{timeout:3e3}),await g.click(t.getByRole(`button`,{name:`Next card`})),await y(()=>h(t.getByText(`Card 3 of 3`)).toBeInTheDocument(),{timeout:3e3}),await h(t.getByText(`Kestrel Health`)).toBeInTheDocument();let n=()=>b(e.querySelector(`[data-stack-top]`));await v.click(n().getByRole(`button`,{name:`Show more details`})),await v.click(t.getByRole(`button`,{name:`Move Kestrel Health to the front`})),await y(()=>h(t.getByText(`Card 1 of 3`)).toBeInTheDocument()),await h(t.getByText(`Kestrel Health`)).toBeInTheDocument(),await h(n().getByRole(`button`,{name:`Show less`})).toBeInTheDocument()}},V={args:{records:a.map((e,t)=>t===2?{...e,defaultExpanded:!0}:e),focusId:a[2].id},play:async({canvasElement:e})=>{await h(b(e).getByText(a[2].companyName)).toBeInTheDocument(),await h(b(e).getByText(`Card 3 of 4`)).toBeInTheDocument()}},H={args:{records:s(c),archivedCount:0},play:async({canvasElement:e})=>{let t=b(e),n=await he(async()=>{await h(t.getByRole(`button`,{name:`Active 0`})).toBeInTheDocument(),await h(t.getByRole(`button`,{name:`Archived 0`})).toBeInTheDocument(),await h(t.getByRole(`img`,{name:`1 of 9`})).toBeInTheDocument(),await h(t.getByText(`Tour card 1 of 9`)).toBeInTheDocument();let n=t.getByRole(`button`,{name:`Skip tour`});await h(n.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);let r=e.querySelector(`[data-tour-card]`);await h(r.contains(n)).toBe(!1),await h(n.getBoundingClientRect().top).toBeGreaterThanOrEqual(r.getBoundingClientRect().bottom),await h(t.queryByText(`Show more details`)).toBeNull(),await h(r.querySelector(`[aria-hidden="true"][inert]`)).not.toBeNull(),await g.click(t.getByRole(`button`,{name:`Next card`})),await y(()=>h(t.getByText(`Tour card 2 of 9`)).toBeInTheDocument(),{timeout:2e3}),await new Promise(e=>setTimeout(e,600)),await v.click(t.getByRole(`button`,{name:`Skip tour`})),await y(()=>h(t.getByText(`Tour card 9 of 9`)).toBeInTheDocument()),await h(t.queryByRole(`button`,{name:`Skip tour`})).toBeNull(),await h(t.getByRole(`button`,{name:`Add a position`})).toBeInTheDocument(),await h(t.getByRole(`button`,{name:`Restore from a backup`})).toBeInTheDocument(),await h(t.getByRole(`heading`,{name:`Add your first position`})).toHaveFocus(),await h(t.getByRole(`button`,{name:`Active 0`})).toBeInTheDocument()});await h(n).toBe(0)}},U={args:{records:s({...c,standalone:!0}),archivedCount:0},play:async({canvasElement:e})=>{let t=b(e);await h(t.getByRole(`img`,{name:`1 of 8`})).toBeInTheDocument(),await h(t.getByText(`Tour card 1 of 8`)).toBeInTheDocument(),await h(e.textContent).not.toContain(`Add Onward to your Home Screen`)}},W={args:{records:s({...c,iphoneSafari:!1}),archivedCount:0}},G={args:{records:s(c).slice(-1),archivedCount:0},play:async({canvasElement:e})=>{await h(b(e).queryByRole(`button`,{name:`Skip tour`})).toBeNull()}},K={args:{records:s({...c,mode:`settings`}),tourHeader:{title:`Welcome tour`,backLabel:`Close tour`,onBack:_()}},play:async({canvasElement:e,args:t})=>{let n=b(e),r=await he(async()=>{await h(n.getByText(`Welcome tour`)).toBeInTheDocument(),await h(n.queryByRole(`button`,{name:/Active/})).toBeNull(),await h(n.queryByRole(`navigation`)).toBeNull(),await h(n.queryByRole(`button`,{name:`Settings`})).toBeNull(),await v.click(n.getByRole(`button`,{name:`Close tour`})),await h(t.tourHeader?.onBack).toHaveBeenCalledTimes(1),await v.keyboard(`{Escape}`),await h(t.tourHeader?.onBack).toHaveBeenCalledTimes(2),await v.click(n.getByRole(`button`,{name:`Skip tour`})),await y(()=>h(n.getByRole(`heading`,{name:`That’s the tour`})).toBeInTheDocument()),await h(n.getByRole(`button`,{name:`Back to Settings`})).toBeInTheDocument(),await h(n.queryByRole(`button`,{name:`Restore from a backup`})).toBeNull()});await h(r).toBe(0)}},q={args:{records:a,nudge:{onHow:_(),onDismiss:_()}},play:async({canvasElement:e,args:t})=>{let n=b(e);await h(n.getByText(`Add to your Home Screen`)).toBeInTheDocument(),await v.click(n.getByRole(`button`,{name:`How`})),await h(t.nudge?.onHow).toHaveBeenCalledTimes(1),await v.click(n.getByRole(`button`,{name:`Not now`})),await h(t.nudge?.onDismiss).toHaveBeenCalledTimes(1)}},be={pointerId:7,pointerType:`touch`,isPrimary:!0,bubbles:!0},xe=`[data-state='primed'], [data-state='armed']`,Se=e=>e.querySelector(`[data-drag-live]`).textContent,J=e=>e.querySelector(xe)?.getAttribute(`data-state`),Y=a.map(e=>({...e,onArchive:_(),editUnavailable:!0})),X={args:{records:Y},play:async({canvasElement:e})=>{let t=l(e);u(t),d(t,0,t.y0+12),d(t,0,t.y0+60),await h(t.zone.hasAttribute(`data-visible`)).toBe(!0),await h(J(e)).toBe(`primed`),await h(Se(e)).toBe(``);let n=e.querySelector(`[data-stack-top]`);await h(n.style.translate).toBe(`0px 60px`),await h(Number(n.style.scale)).toBeLessThan(1),await h(Number(n.style.scale)).toBeGreaterThan(.94);let r=Array.from(e.querySelectorAll(`[data-slide]:not([data-current]) > div`));await h(r.every(e=>e.style.translate===``)).toBe(!0)}},Z={args:{records:Y},play:async({canvasElement:e})=>{let t=l(e);u(t),d(t,0,t.y0+30),d(t,0,t.zoneTop+20),await y(()=>h(J(e)).toBe(`armed`)),await h(b(t.zone).getByText(`Let go to archive`)).toBeInTheDocument(),await h(Se(e)).toBe(`Let go to archive`);let n=e.querySelector(`[data-stack-top]`);await h(n.style.scale).toBe(`0.88`),await h(n.style.opacity).toBe(`0.7`)}},Ce={args:{records:Y},play:async({canvasElement:e})=>{let t=l(e),n=Y[0].onArchive;n.mockClear(),u(t),d(t,0,t.y0+30),d(t,0,t.zoneTop+20),await y(()=>h(J(e)).toBe(`armed`)),d(t,0,t.zoneTop-60),await y(()=>h(J(e)).toBe(`primed`)),await h(Se(e)).toBe(`Not archiving`),f(t,0,t.zoneTop-60),await y(()=>h(t.zone.hasAttribute(`data-visible`)).toBe(!1)),await h(n).not.toHaveBeenCalled(),await y(()=>h(e.querySelector(`[data-stack-top]`).style.translate).toBe(``),{timeout:1500})}},we={args:{records:Y},play:async({canvasElement:e})=>{let t=l(e),n=Y[0].onArchive;n.mockClear(),u(t),d(t,0,t.y0+30),d(t,0,t.zoneTop+20),await y(()=>h(J(e)).toBe(`armed`)),await v.keyboard(`{Escape}`),await y(()=>h(t.zone.hasAttribute(`data-visible`)).toBe(!1)),f(t,0,t.zoneTop+20),await h(n).not.toHaveBeenCalled()}},Te={args:{records:Y},play:async({canvasElement:e})=>{let t=l(e),n=Y[0].onArchive;n.mockClear(),u(t),d(t,0,t.y0+40),d(t,0,t.y0+90),f(t,0,t.y0+90),await new Promise(e=>setTimeout(e,400)),await h(n).not.toHaveBeenCalled()}},Ee={args:{records:Y},play:async({canvasElement:e})=>{let t=l(e);u(t),d(t,40,t.y0+10),d(t,90,t.y0+40),await h(t.zone.hasAttribute(`data-visible`)).toBe(!1),await h(e.querySelector(`[data-stack-top]`).style.translate).toBe(``),f(t,90,t.y0+40);let n=l(e);u(n),d(n,0,n.y0-40),d(n,0,n.y0+100),await h(n.zone.hasAttribute(`data-visible`)).toBe(!1),f(n,0,n.y0+100)}},De={args:{records:Y},play:async({canvasElement:e})=>{let t=l(e);u(t),d(t,22,t.y0+24),d(t,22,t.y0+120),await h(t.zone.hasAttribute(`data-visible`)).toBe(!1),f(t,22,t.y0+120)}},Oe={args:{records:Y},play:async({canvasElement:e})=>{let t=l(e),n=Y[0].onArchive;n.mockClear(),u(t),d(t,0,t.y0+10),d(t,0,t.y0+20),await h(t.zone.hasAttribute(`data-visible`)).toBe(!1),f(t,0,t.y0+20),await h(n).not.toHaveBeenCalled()}},Q={args:{records:[{...Y[0],defaultExpanded:!0},{...Y[1],archiveUnavailable:!0}]},play:async({canvasElement:e})=>{let t=l(e);await h(e.querySelector(`[data-draggable]`)).toBeNull(),u(t),d(t,0,t.y0+20),d(t,0,t.y0+120),await h(t.zone.hasAttribute(`data-visible`)).toBe(!1),f(t,0,t.y0+120),await v.click(b(e.querySelector(`[data-stack-top]`)).getByRole(`button`,{name:`Show less`})),await h(e.querySelector(`[data-draggable]`)).not.toBeNull(),await g.click(b(e).getByRole(`button`,{name:`Next card`})),await y(()=>h(b(e).getByText(`Card 2 of 2`)).toBeInTheDocument(),{timeout:3e3}),await h(e.querySelector(`[data-draggable]`)).toBeNull(),t=l(e),u(t),d(t,0,t.y0+20),d(t,0,t.y0+120),await h(t.zone.hasAttribute(`data-visible`)).toBe(!1),f(t,0,t.y0+120)}},ke={render:()=>(0,m.jsx)(ge,{})},Ae={render:()=>(0,m.jsx)(ge,{}),play:async({canvasElement:e})=>{let t=l(e);u(t),d(t,0,t.y0+30),d(t,0,t.zoneTop+20),await y(()=>h(J(e)).toBe(`armed`)),f(t,0,t.zoneTop+20);let n=b(await b(document.body).findByRole(`dialog`));await h(n.getByText(`What happened?`)).toBeInTheDocument(),await h(n.getByRole(`button`,{name:`Move to Archive`})).toBeDisabled(),await y(()=>h(e.querySelector(`[data-stack-top]`).style.translate).toBe(``),{timeout:1500}),await v.click(n.getByRole(`button`,{name:`Keep it`})),await y(()=>h(b(document.body).queryByRole(`dialog`)).toBeNull(),{timeout:2e3}),await h(b(e).getByText(`Northwind Labs`)).toBeInTheDocument(),await h(b(e).getByText(`Card 1 of 4`)).toBeInTheDocument()}},je={args:{records:Y},decorators:[de(!0)],play:async({canvasElement:e})=>{let t=l(e);u(t),d(t,0,t.y0+30),d(t,0,t.zoneTop+20),await y(()=>h(J(e)).toBe(`armed`));let n=e.querySelector(`[data-stack-top]`);await h(n.style.scale).toBe(``),await h(n.style.opacity).toBe(``),await h(n.style.translate).not.toBe(``),f(t,0,t.zoneTop+20),await h(n.style.translate).toBe(``)}},Me={args:{records:Y,dragHint:!0},decorators:[e=>{try{localStorage.removeItem(`onward.dragArchiveHintSeen`)}catch{}return(0,m.jsx)(e,{})}],play:async({canvasElement:e})=>{let t=b(e);await y(()=>h(t.getByText(`Drag a card down to archive it`)).toBeInTheDocument(),{timeout:4e3}),await h(localStorage.getItem(`onward.dragArchiveHintSeen`)).toBe(`1`),await y(()=>h(e.querySelector(`[data-stack-top]`).style.translate).toBe(``),{timeout:3e3}),localStorage.removeItem(`onward.dragArchiveHintSeen`)}},Ne={args:{records:Y,dragHint:!0},decorators:[e=>{try{localStorage.setItem(`onward.dragArchiveHintSeen`,`1`)}catch{}return(0,m.jsx)(e,{})}],play:async({canvasElement:e})=>{await new Promise(e=>setTimeout(e,2200)),await h(b(e).queryByText(`Drag a card down to archive it`)).toBeNull(),localStorage.removeItem(`onward.dragArchiveHintSeen`)}},$={args:{records:s(c),dragHint:!0},decorators:[e=>{try{localStorage.removeItem(`onward.dragArchiveHintSeen`)}catch{}return(0,m.jsx)(e,{})}],play:async({canvasElement:e})=>{await new Promise(e=>setTimeout(e,2200)),await h(b(e).queryByText(`Drag a card down to archive it`)).toBeNull(),await h(localStorage.getItem(`onward.dragArchiveHintSeen`)).toBeNull()}},Pe=`WithSeveralRecords.At375.CounterFollowsTheCard.TapThePeekingCard.CarouselReducedMotion.TwoRecords.OneRecord.LongNameRecord.PartialRecord.Empty.AllArchived.FirstRunWithToast.KeyboardFocusRevealed.ExpandedEditArchiveDisabled.ArchiveFlow.ArchiveFlowReducedMotion.ArchiveFlowSaveFails.EverythingBehindIsInert.WithSwitch.SwitchOnCleanSlate.SwitchOnAllWrappedUp.FollowsTheCardWhenTheOrderChanges.OpenedOnAGivenCard.WelcomeDeckSafari.WelcomeDeckStandalone.WelcomeDeckOtherBrowser.WelcomeDeckLastCard.TourOverTheApp.WithHomeScreenReminder.DragZonePrimed.DragZoneArmed.DragBackUpCancels.DragEscapeCancels.DragFlickDoesNothing.DragSidewaysIsNotOurs.DragDiagonalIsSideways.DragShortShowsNothing.DragNotOnExpandedOrUnavailable.DragToArchiveTryIt.DragToArchiveOpensTheSheet.DragReducedMotion.DragZonePeekHint.DragHintAlreadySeen.DragHintNotOnTour`.split(`.`),x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    records: severalRecords
  },
  play: async ({
    canvasElement
  }) => {
    const counter = canvasElement.querySelector('[data-counter]') as HTMLElement;
    await expect(counter.textContent).toBe('1 of 4');
    const track = canvasElement.querySelector('main > div') as HTMLElement;
    const slides = Array.from(track.querySelectorAll<HTMLElement>('[data-slide]'));
    const frame = track.getBoundingClientRect();
    const first = slides[0].getBoundingClientRect();
    const second = slides[1].getBoundingClientRect();
    // The card in front is about 86% of the deck wide; the next one's left edge is well inside the screen with a sliver showing.
    await expect(Math.abs(first.width / frame.width - 0.86)).toBeLessThan(0.02);
    const peek = frame.right - second.left;
    await expect(peek).toBeGreaterThan(12);
    await expect(peek).toBeLessThan(40);
    // The neighbour is smaller and faded; the front card is full size and opaque.
    await expect(Number(getComputedStyle(slides[1]).opacity)).toBeCloseTo(0.5, 1);
    await expect(Number(getComputedStyle(slides[0]).opacity)).toBe(1);
    await expect(slides[1].querySelector('[inert]')).not.toBeNull();
    // Cards have no depth layers any more.
    await expect(slides[0].querySelector('[data-stack-top]')).not.toBeNull();
  }
}`,...x.parameters?.docs?.source},description:{story:`Four records: complete, just added, partial, and a long-name one, as a side-peek carousel (2026-11-24): the card in front is
86% wide, the next one peeks at the right, a little smaller and faded, and "1 of 4" sits in the title row. Swipe sideways
(trackpad or shift + wheel on a computer; tap a peeking card or use Previous / Next, hidden until focused). Press Show more
details to expand in place; the page scrolls. Drag the collapsed front card down to archive it (see the Drag stories).`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    records: severalRecords
  },
  render: args => <div style={{
    ...phoneFrameStyle,
    width: 375
  }}>
      <StackScreen {...args} />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const track = canvasElement.querySelector('main > div') as HTMLElement;
    const slides = Array.from(track.querySelectorAll<HTMLElement>('[data-slide]'));
    const frame = track.getBoundingClientRect();
    await expect(Math.round(frame.width)).toBeGreaterThanOrEqual(373); // 375 less the story frame's 1px border
    await expect(Math.abs(slides[0].getBoundingClientRect().width / frame.width - 0.86)).toBeLessThan(0.02);
    await expect(frame.right - slides[1].getBoundingClientRect().left).toBeGreaterThan(14);
  }
}`,...S.parameters?.docs?.source},description:{story:`At 375 wide (a small iPhone): the same carousel, the card about 322px wide and the next one still peeking about 20px.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    records: severalRecords
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const counter = () => (canvasElement.querySelector('[data-counter]') as HTMLElement).textContent;
    await expect(counter()).toBe('1 of 4');
    await fireEvent.click(canvas.getByRole('button', {
      name: 'Next card'
    }));
    await waitFor(() => expect(counter()).toBe('2 of 4'), {
      timeout: 3000
    });
    await waitFor(() => expect(canvas.getByText('Card 2 of 4')).toBeInTheDocument());
    await fireEvent.click(canvas.getByRole('button', {
      name: 'Previous card'
    }));
    await waitFor(() => expect(counter()).toBe('1 of 4'), {
      timeout: 3000
    });
    await fireEvent.click(canvas.getByRole('button', {
      name: 'Previous card'
    })); // wraps to the last
    await waitFor(() => expect(counter()).toBe('4 of 4'), {
      timeout: 3000
    });
  }
}`,...C.parameters?.docs?.source},description:{story:`Next card moves the carousel one card and the "1 of 4" counter follows; it wraps from the last to the first.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    records: severalRecords
  },
  play: async ({
    canvasElement
  }) => {
    const slides = Array.from(canvasElement.querySelectorAll<HTMLElement>('[data-slide]'));
    await userEvent.click(slides[1]);
    await waitFor(() => expect((canvasElement.querySelector('[data-counter]') as HTMLElement).textContent).toBe('2 of 4'), {
      timeout: 3000
    });
  }
}`,...w.parameters?.docs?.source},description:{story:`Tapping the card that peeks at the right brings it to the front (a way to browse without a swipe).`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    records: severalRecords
  },
  decorators: [withReducedMotion(true)],
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await fireEvent.click(canvas.getByRole('button', {
      name: 'Next card'
    }));
    await waitFor(() => expect((canvasElement.querySelector('[data-counter]') as HTMLElement).textContent).toBe('2 of 4'));
    const slides = Array.from(canvasElement.querySelectorAll<HTMLElement>('[data-slide]'));
    await expect(slides[1].style.getPropertyValue('--d')).toBe('0');
    await expect(slides[0].style.getPropertyValue('--d')).toBe('1');
    await expect(slides[2].style.getPropertyValue('--d')).toBe('1');
  }
}`,...T.parameters?.docs?.source},description:{story:`Reduced motion: the neighbour stays at its peek look, nothing eases between 0.5 and 1 (it is 1 or 0 only), and Next jumps.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    records: [completeRecord, justAddedRecord]
  }
}`,...E.parameters?.docs?.source},description:{story:`Two records: "1 of 2", and the other one peeks at the right.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    records: [completeRecord]
  },
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelector('[data-counter]')).toBeNull();
    await expect(within(canvasElement).queryByRole('button', {
      name: 'Next card',
      hidden: true
    })).toBeNull();
  }
}`,...D.parameters?.docs?.source},description:{story:`One card: no neighbour to peek, no counter, no Previous / Next buttons, and the card is the deck's full width.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    records: [longNameRecord]
  }
}`,...O.parameters?.docs?.source},description:{story:`The same single card, to compare how the top edge is identical whichever card it is — the
resting position is measured against a fixed 320px reference, not each card's own height.`,...O.parameters?.docs?.description}}},ve.parameters={...ve.parameters,docs:{...ve.parameters?.docs,source:{originalSource:`{
  args: {
    records: [partialRecord]
  }
}`,...ve.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    records: [],
    archivedCount: 0
  }
}`,...k.parameters?.docs?.source},description:{story:`No active positions and nothing archived — artboard 01.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    records: [],
    archivedCount: 3
  }
}`,...A.parameters?.docs?.source},description:{story:`Everything is archived — artboard 02, with the second button.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    records: severalRecords.map(r => ({
      ...r,
      sample: true
    })),
    toast: 'Sample positions loaded. Swipe to look around.'
  }
}`,...j.parameters?.docs?.source},description:{story:"First run: sample records and the one toast, 16px above the nav — artboard 03. Records are\nflagged `sample`; the flag is carried, not drawn.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    records: severalRecords
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const next = canvas.getByRole('button', {
      name: 'Next card'
    });
    const group = next.parentElement as HTMLElement;
    // Hidden before focus: clipped away and transparent to the pointer.
    await expect(getComputedStyle(group).pointerEvents).toBe('none');
    next.focus();
    await expect(getComputedStyle(group).clipPath).toBe('none');
    await expect(getComputedStyle(group).pointerEvents).toBe('auto');
    await expect(next.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    await expect(canvas.getByRole('button', {
      name: 'Previous card'
    })).toBeInTheDocument();
  }
}`,...M.parameters?.docs?.source},description:{story:`Previous card / Next card while one of them has keyboard focus: both appear as one row directly
under the header, over the screen (the card does not move). Unfocused they are hidden. The
play function focuses "Next card" the way Tab would, then checks the row is unclipped, takes
pointer events, and is at least 44px tall. Click away or Tab out in the canvas and the row
disappears again. Added 2026-10-16.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    records: [{
      ...completeRecord,
      editUnavailable: true,
      archiveUnavailable: true
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await fireEvent.click(canvas.getByRole('button', {
      name: 'Show more details'
    }));
    await expect(await canvas.findByRole('button', {
      name: 'Edit'
    })).toBeDisabled();
    // "Archive" is also a Bottom Nav item; the card's own button is the danger one.
    const cardArchive = canvas.getAllByRole('button', {
      name: 'Archive'
    }).find(b => b.dataset.variant === 'danger');
    await expect(cardArchive).toBeDisabled();
    await expect(canvas.getByRole('button', {
      name: 'No link saved'
    })).toBeDisabled();
  }
}`,...N.parameters?.docs?.source},description:{story:`2026-10-19 (phase B2a): the Stack's expanded card with Edit and Archive disabled (not hidden)
until step 2b, and "Open original link" disabled as \`No link saved\` for a record with no link.
A play function expands the card and checks the three buttons.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => <ArchiveFlowDemo />,
  decorators: [withReducedMotion(false)],
  play: async ({
    canvasElement
  }) => {
    await archiveThroughSheet(canvasElement);
    const canvas = within(canvasElement);
    await expect(await canvas.findByText('Archived · 1 in your stack', {}, {
      timeout: 3000
    })).toBeInTheDocument();
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Done, back to your stack'
    }));
    await waitFor(() => expect(canvas.queryByText('Archived · 1 in your stack')).toBeNull(), {
      timeout: 2000
    });
    await expect(canvas.getByText('Kestrel Health')).toBeInTheDocument();
  }
}`,...P.parameters?.docs?.source},description:{story:`The whole flow: expanded card, Archive opens the reason sheet, Move to Archive closes it, the card
leaves, then the soft post-archive screen shows the phrase and the snackbar (\`Archived · 1 in your
stack\` + Done); Done ends it and the next card is the top one.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => <ArchiveFlowDemo />,
  decorators: [withReducedMotion(true)],
  play: async ({
    canvasElement
  }) => {
    await archiveThroughSheet(canvasElement);
    const canvas = within(canvasElement);
    await expect(await canvas.findByText('Archived · 1 in your stack', {}, {
      timeout: 3000
    })).toBeInTheDocument();
    const face = canvasElement.querySelector<HTMLElement>('[data-stack-top]');
    await expect(face === null || face.style.transform === '').toBe(true);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(canvas.queryByText('Archived · 1 in your stack')).toBeNull(), {
      timeout: 2000
    });
  }
}`,...F.parameters?.docs?.source},description:{story:`Reduced motion: the card is hidden at once (nothing flies) and the post-archive screen is a plain
swap, no fades and no drift.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => <ArchiveFlowDemo failFirst />,
  decorators: [withReducedMotion(false)],
  play: async ({
    canvasElement
  }) => {
    await archiveThroughSheet(canvasElement);
    const dialog = within(await within(document.body).findByRole('dialog'));
    await expect(await dialog.findByText(/Couldn’t save that/)).toBeInTheDocument();
    await expect(within(canvasElement).queryByText(/in your stack/)).toBeNull();
    await expect(canvasElement.querySelector('[data-stack-top]')).not.toBeNull(); // the card is still there
  }
}`,...I.parameters?.docs?.source},description:{story:`The first Move to Archive fails to save: the sheet stays open with its note, the card stays, and the
post-archive screen never shows.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    records: severalRecords,
    deckInert: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const next = canvas.getByRole('button', {
      name: 'Next card',
      hidden: true
    });
    const previous = canvas.getByRole('button', {
      name: 'Previous card',
      hidden: true
    });
    await expect(next.closest('[inert]')).not.toBeNull();
    await expect(previous.closest('[inert]')).not.toBeNull();
    await expect(canvasElement.querySelector('[role="status"]')?.closest('[inert]')).not.toBeNull();
    await expect(canvasElement.querySelector('nav')?.closest('[inert]')).toBeNull();
    // Tab through the whole page: focus never lands on an inert control.
    (document.activeElement as HTMLElement | null)?.blur();
    for (let i = 0; i < 12; i += 1) {
      await userEvent.tab();
      const active = document.activeElement as HTMLElement | null;
      await expect(active?.closest('[inert]') ?? null).toBeNull();
    }
    await expect(canvas.getByText(/Card 1 of/)).toBeInTheDocument(); // still card 1
  }
}`,...L.parameters?.docs?.source},description:{story:`Behind a post-archive screen (\`deckInert\`): the deck, the Previous / Next buttons and the "Card n of m"
status are all inert, so Tab never reaches them, Enter cannot change the card, and the status is not
announced; the Bottom Nav stays live.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    records: severalRecords,
    archivedCount: 5,
    onOpenArchive: fn()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', {
      name: \`Active \${severalRecords.length}\`
    })).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Archived 5'
    }));
    await expect(args.onOpenArchive).toHaveBeenCalledTimes(1);
  }
}`,...R.parameters?.docs?.source},description:{story:`The control under the title: "Active 3" is selected, "Archived 5" opens the Archive. Counts are of readable positions.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    records: [],
    archivedCount: 0,
    onOpenArchive: fn()
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', {
      name: 'Active 0'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: 'Archived 0'
    })).toBeInTheDocument();
  }
}`,...z.parameters?.docs?.source},description:{story:`Empty Stack ("A clean slate"): the control still shows, with 0 and 0.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    records: [],
    archivedCount: 5,
    onOpenArchive: fn()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    await userEvent.click(within(canvasElement).getByRole('button', {
      name: 'Archived 5'
    }));
    await expect(args.onOpenArchive).toHaveBeenCalledTimes(1);
  }
}`,...B.parameters?.docs?.source},description:{story:`Empty Stack with archived positions ("All wrapped up"): "Archived 5" and the Open Archive button both go to the Archive.`,...B.parameters?.docs?.description}}},ye.parameters={...ye.parameters,docs:{...ye.parameters?.docs,source:{originalSource:`{
  render: () => <FollowDemo />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    // "Next card" is hidden until focused (no pointer events), so it is pressed the way the other stories do.
    await fireEvent.click(canvas.getByRole('button', {
      name: 'Next card'
    }));
    await waitFor(() => expect(canvas.getByText('Card 2 of 3')).toBeInTheDocument(), {
      timeout: 3000
    });
    await fireEvent.click(canvas.getByRole('button', {
      name: 'Next card'
    }));
    await waitFor(() => expect(canvas.getByText('Card 3 of 3')).toBeInTheDocument(), {
      timeout: 3000
    });
    await expect(canvas.getByText('Kestrel Health')).toBeInTheDocument();
    // Every card is in the carousel at once, so the front card's own button is the one to press (the others are inert).
    const front = () => within(canvasElement.querySelector('[data-stack-top]') as HTMLElement);
    await userEvent.click(front().getByRole('button', {
      name: 'Show more details'
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Move Kestrel Health to the front'
    }));
    await waitFor(() => expect(canvas.getByText('Card 1 of 3')).toBeInTheDocument());
    await expect(canvas.getByText('Kestrel Health')).toBeInTheDocument();
    await expect(front().getByRole('button', {
      name: 'Show less'
    })).toBeInTheDocument(); // still expanded
  }
}`,...ye.parameters?.docs?.source},description:{story:`Browse to the third card, open it, then the list order changes so that card is first: the deck keeps
showing the same card (still expanded), at its new place, instead of jumping to another.`,...ye.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    records: severalRecords.map((r, i) => i === 2 ? {
      ...r,
      defaultExpanded: true
    } : r),
    focusId: severalRecords[2].id
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByText(severalRecords[2].companyName)).toBeInTheDocument();
    await expect(within(canvasElement).getByText('Card 3 of 4')).toBeInTheDocument();
  }
}`,...V.parameters?.docs?.source},description:{story:"2026-11-17 (Dashboard slice 2): `focusId` opens the deck on that record, here the third card, and its\n`defaultExpanded` opens it expanded, as when a company is tapped in the Dashboard's stage sheet.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    records: tourDeck(BROWSER),
    archivedCount: 0
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const writes = await writesDuring(async () => {
      await expect(canvas.getByRole('button', {
        name: 'Active 0'
      })).toBeInTheDocument();
      await expect(canvas.getByRole('button', {
        name: 'Archived 0'
      })).toBeInTheDocument();
      await expect(canvas.getByRole('img', {
        name: '1 of 9'
      })).toBeInTheDocument();
      await expect(canvas.getByText('Tour card 1 of 9')).toBeInTheDocument();
      const skip = canvas.getByRole('button', {
        name: 'Skip tour'
      });
      await expect(skip.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
      // Skip tour is under the card, not inside it.
      const card = canvasElement.querySelector('[data-tour-card]') as HTMLElement;
      await expect(card.contains(skip)).toBe(false);
      await expect(skip.getBoundingClientRect().top).toBeGreaterThanOrEqual(card.getBoundingClientRect().bottom);
      // One state: no Show more / Show less, a picture sits above the paragraph, a tap does nothing.
      await expect(canvas.queryByText('Show more details')).toBeNull();
      await expect(card.querySelector('[aria-hidden="true"][inert]')).not.toBeNull();
      await fireEvent.click(canvas.getByRole('button', {
        name: 'Next card'
      }));
      await waitFor(() => expect(canvas.getByText('Tour card 2 of 9')).toBeInTheDocument(), {
        timeout: 2000
      });
      await new Promise(resolve => setTimeout(resolve, 600)); // the swipe's motion is over (a tap during it is ignored)
      await userEvent.click(canvas.getByRole('button', {
        name: 'Skip tour'
      }));
      await waitFor(() => expect(canvas.getByText('Tour card 9 of 9')).toBeInTheDocument());
      await expect(canvas.queryByRole('button', {
        name: 'Skip tour'
      })).toBeNull();
      await expect(canvas.getByRole('button', {
        name: 'Add a position'
      })).toBeInTheDocument();
      await expect(canvas.getByRole('button', {
        name: 'Restore from a backup'
      })).toBeInTheDocument();
      await expect(canvas.getByRole('heading', {
        name: 'Add your first position'
      })).toHaveFocus();
      await expect(canvas.getByRole('button', {
        name: 'Active 0'
      })).toBeInTheDocument();
    });
    await expect(writes).toBe(0);
  }
}`,...H.parameters?.docs?.source},description:{story:`The welcome deck in Safari: nine tour cards, nothing stored. StackSwitch still reads Active 0 | Archived 0 (tour
cards are never counted); the card is marked with its tile and nine progress segments ("1 of 9", no visible text); "Skip tour" sits under the
card. The play function swipes with Next, opens a card, skips to the last card and checks that nothing was
written to storage at any step.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    records: tourDeck({
      ...BROWSER,
      standalone: true
    }),
    archivedCount: 0
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('img', {
      name: '1 of 8'
    })).toBeInTheDocument();
    await expect(canvas.getByText('Tour card 1 of 8')).toBeInTheDocument();
    await expect(canvasElement.textContent).not.toContain('Add Onward to your Home Screen');
  }
}`,...U.parameters?.docs?.source},description:{story:`Running from the Home Screen: card 3 is dropped, so eight cards, numbered "of 8".`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    records: tourDeck({
      ...BROWSER,
      iphoneSafari: false
    }),
    archivedCount: 0
  }
}`,...W.parameters?.docs?.source},description:{story:`The same deck on a browser that is not iPhone Safari (card 3 in the general words, no "Show me how").`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    records: tourDeck(BROWSER).slice(-1),
    archivedCount: 0
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole('button', {
      name: 'Skip tour'
    })).toBeNull();
  }
}`,...G.parameters?.docs?.source},description:{story:`The deck's last card on its own (Skip tour is gone, both buttons show).`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    records: tourDeck({
      ...BROWSER,
      mode: 'settings'
    }),
    tourHeader: {
      title: 'Welcome tour',
      backLabel: 'Close tour',
      onBack: fn()
    }
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const writes = await writesDuring(async () => {
      await expect(canvas.getByText('Welcome tour')).toBeInTheDocument();
      await expect(canvas.queryByRole('button', {
        name: /Active/
      })).toBeNull();
      await expect(canvas.queryByRole('navigation')).toBeNull();
      await expect(canvas.queryByRole('button', {
        name: 'Settings'
      })).toBeNull();
      await userEvent.click(canvas.getByRole('button', {
        name: 'Close tour'
      }));
      await expect(args.tourHeader?.onBack).toHaveBeenCalledTimes(1);
      await userEvent.keyboard('{Escape}');
      await expect(args.tourHeader?.onBack).toHaveBeenCalledTimes(2);
      await userEvent.click(canvas.getByRole('button', {
        name: 'Skip tour'
      }));
      await waitFor(() => expect(canvas.getByRole('heading', {
        name: 'That’s the tour'
      })).toBeInTheDocument());
      await expect(canvas.getByRole('button', {
        name: 'Back to Settings'
      })).toBeInTheDocument();
      await expect(canvas.queryByRole('button', {
        name: 'Restore from a backup'
      })).toBeNull();
    });
    await expect(writes).toBe(0);
  }
}`,...K.parameters?.docs?.source},description:{story:`The tour opened from Settings by someone with positions: a full-screen deck, HeaderBar "Welcome tour" with a back
arrow named "Close tour", no StackSwitch and no Bottom Nav. Its last card is "That's the tour". Escape and the
arrow both call \`onBack\`; nothing is written.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    records: severalRecords,
    nudge: {
      onHow: fn(),
      onDismiss: fn()
    }
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Add to your Home Screen')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', {
      name: 'How'
    }));
    await expect(args.nudge?.onHow).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Not now'
    }));
    await expect(args.nudge?.onDismiss).toHaveBeenCalledTimes(1);
  }
}`,...q.parameters?.docs?.source},description:{story:`The Home Screen reminder above the nav on a Stack with positions (shown by the app only in Safari).`,...q.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    records: draggableRecords
  },
  play: async ({
    canvasElement
  }) => {
    const r = rig(canvasElement);
    down(r);
    move(r, 0, r.y0 + 12);
    move(r, 0, r.y0 + 60);
    await expect(r.zone.hasAttribute('data-visible')).toBe(true);
    await expect(zoneLook(canvasElement)).toBe('primed');
    await expect(live(canvasElement)).toBe('');
    const box = canvasElement.querySelector<HTMLElement>('[data-stack-top]') as HTMLElement;
    await expect(box.style.translate).toBe('0px 60px');
    await expect(Number(box.style.scale)).toBeLessThan(1);
    await expect(Number(box.style.scale)).toBeGreaterThan(0.94);
    // Only the card in front moved; the others did not.
    const others = Array.from(canvasElement.querySelectorAll<HTMLElement>('[data-slide]:not([data-current]) > div'));
    await expect(others.every(o => o.style.translate === '')).toBe(true);
  }
}`,...X.parameters?.docs?.source},description:{story:`Mid-drag, primed: the card has been pulled 60px down, so the pale dashed zone is rising and the card is a little smaller. The
play function does not release. Nothing is armed and the screen reader line is empty.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    records: draggableRecords
  },
  play: async ({
    canvasElement
  }) => {
    const r = rig(canvasElement);
    down(r);
    move(r, 0, r.y0 + 30);
    move(r, 0, r.zoneTop + 20);
    await waitFor(() => expect(zoneLook(canvasElement)).toBe('armed'));
    await expect(within(r.zone).getByText('Let go to archive')).toBeInTheDocument();
    await expect(live(canvasElement)).toBe('Let go to archive');
    const box = canvasElement.querySelector<HTMLElement>('[data-stack-top]') as HTMLElement;
    await expect(box.style.scale).toBe('0.88');
    await expect(box.style.opacity).toBe('0.7');
  }
}`,...Z.parameters?.docs?.source},description:{story:`Mid-drag, armed: the finger is over the zone and the card has moved far enough. The zone is deep red and solid, says
"Let go to archive", the card sinks (scale .88, dimmed) and the live region says so. Not released.`,...Z.parameters?.docs?.description}}},Ce.parameters={...Ce.parameters,docs:{...Ce.parameters?.docs,source:{originalSource:`{
  args: {
    records: draggableRecords
  },
  play: async ({
    canvasElement
  }) => {
    const r = rig(canvasElement);
    const onArchive = draggableRecords[0].onArchive as ReturnType<typeof fn>;
    onArchive.mockClear();
    down(r);
    move(r, 0, r.y0 + 30);
    move(r, 0, r.zoneTop + 20);
    await waitFor(() => expect(zoneLook(canvasElement)).toBe('armed'));
    move(r, 0, r.zoneTop - 60);
    await waitFor(() => expect(zoneLook(canvasElement)).toBe('primed'));
    await expect(live(canvasElement)).toBe('Not archiving');
    up(r, 0, r.zoneTop - 60);
    await waitFor(() => expect(r.zone.hasAttribute('data-visible')).toBe(false));
    await expect(onArchive).not.toHaveBeenCalled();
    await waitFor(() => expect((canvasElement.querySelector('[data-stack-top]') as HTMLElement).style.translate).toBe(''), {
      timeout: 1500
    });
  }
}`,...Ce.parameters?.docs?.source},description:{story:`Dragging back up out of the zone disarms it ("Not archiving"); letting go there springs the card home and opens nothing.`,...Ce.parameters?.docs?.description}}},we.parameters={...we.parameters,docs:{...we.parameters?.docs,source:{originalSource:`{
  args: {
    records: draggableRecords
  },
  play: async ({
    canvasElement
  }) => {
    const r = rig(canvasElement);
    const onArchive = draggableRecords[0].onArchive as ReturnType<typeof fn>;
    onArchive.mockClear();
    down(r);
    move(r, 0, r.y0 + 30);
    move(r, 0, r.zoneTop + 20);
    await waitFor(() => expect(zoneLook(canvasElement)).toBe('armed'));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(r.zone.hasAttribute('data-visible')).toBe(false));
    up(r, 0, r.zoneTop + 20); // the finger lifting afterwards does nothing
    await expect(onArchive).not.toHaveBeenCalled();
  }
}`,...we.parameters?.docs?.source},description:{story:`Escape cancels a drag in progress, even over the armed zone; the card goes home and nothing is called.`,...we.parameters?.docs?.description}}},Te.parameters={...Te.parameters,docs:{...Te.parameters?.docs,source:{originalSource:`{
  args: {
    records: draggableRecords
  },
  play: async ({
    canvasElement
  }) => {
    const r = rig(canvasElement);
    const onArchive = draggableRecords[0].onArchive as ReturnType<typeof fn>;
    onArchive.mockClear();
    down(r);
    move(r, 0, r.y0 + 40);
    move(r, 0, r.y0 + 90); // far and fast, but short of the zone
    up(r, 0, r.y0 + 90);
    await new Promise(resolve => setTimeout(resolve, 400));
    await expect(onArchive).not.toHaveBeenCalled();
  }
}`,...Te.parameters?.docs?.source},description:{story:`A fast flick that does not reach the zone does NOT archive (Shoham: no flick shortcut), however fast.`,...Te.parameters?.docs?.description}}},Ee.parameters={...Ee.parameters,docs:{...Ee.parameters?.docs,source:{originalSource:`{
  args: {
    records: draggableRecords
  },
  play: async ({
    canvasElement
  }) => {
    const r = rig(canvasElement);
    down(r);
    move(r, 40, r.y0 + 10);
    move(r, 90, r.y0 + 40);
    await expect(r.zone.hasAttribute('data-visible')).toBe(false);
    await expect((canvasElement.querySelector('[data-stack-top]') as HTMLElement).style.translate).toBe('');
    up(r, 90, r.y0 + 40);
    const r2 = rig(canvasElement);
    down(r2);
    move(r2, 0, r2.y0 - 40); // up
    move(r2, 0, r2.y0 + 100); // and then down: the gesture was dropped at the start
    await expect(r2.zone.hasAttribute('data-visible')).toBe(false);
    up(r2, 0, r2.y0 + 100);
  }
}`,...Ee.parameters?.docs?.source},description:{story:`A sideways drag is not ours: it never shows the zone or moves the card down (the carousel scrolls natively). An upward start the same.`,...Ee.parameters?.docs?.description}}},De.parameters={...De.parameters,docs:{...De.parameters?.docs,source:{originalSource:`{
  args: {
    records: draggableRecords
  },
  play: async ({
    canvasElement
  }) => {
    const r = rig(canvasElement);
    down(r);
    move(r, 22, r.y0 + 24); // down only 1.1x sideways: in between, 32px of travel
    move(r, 22, r.y0 + 120); // would be vertical now, but it was already called sideways
    await expect(r.zone.hasAttribute('data-visible')).toBe(false);
    up(r, 22, r.y0 + 120);
  }
}`,...De.parameters?.docs?.source},description:{story:`An in-between drag (about 50 degrees from vertical) is called sideways after 24px of travel and never locks.`,...De.parameters?.docs?.description}}},Oe.parameters={...Oe.parameters,docs:{...Oe.parameters?.docs,source:{originalSource:`{
  args: {
    records: draggableRecords
  },
  play: async ({
    canvasElement
  }) => {
    const r = rig(canvasElement);
    const onArchive = draggableRecords[0].onArchive as ReturnType<typeof fn>;
    onArchive.mockClear();
    down(r);
    move(r, 0, r.y0 + 10);
    move(r, 0, r.y0 + 20);
    await expect(r.zone.hasAttribute('data-visible')).toBe(false);
    up(r, 0, r.y0 + 20);
    await expect(onArchive).not.toHaveBeenCalled();
  }
}`,...Oe.parameters?.docs?.source},description:{story:`A short drag (under 24px) shows nothing; a drag that stays above the zone springs back.`,...Oe.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    records: [{
      ...draggableRecords[0],
      defaultExpanded: true
    }, {
      ...draggableRecords[1],
      archiveUnavailable: true
    }]
  },
  play: async ({
    canvasElement
  }) => {
    // Expanded first card: not draggable.
    let r = rig(canvasElement);
    await expect(canvasElement.querySelector('[data-draggable]')).toBeNull();
    down(r);
    move(r, 0, r.y0 + 20);
    move(r, 0, r.y0 + 120);
    await expect(r.zone.hasAttribute('data-visible')).toBe(false);
    up(r, 0, r.y0 + 120);
    // Collapse it, then go to the second card (Archive unavailable): still not draggable.
    await userEvent.click(within(canvasElement.querySelector('[data-stack-top]') as HTMLElement).getByRole('button', {
      name: 'Show less'
    }));
    await expect(canvasElement.querySelector('[data-draggable]')).not.toBeNull();
    await fireEvent.click(within(canvasElement).getByRole('button', {
      name: 'Next card'
    }));
    await waitFor(() => expect(within(canvasElement).getByText('Card 2 of 2')).toBeInTheDocument(), {
      timeout: 3000
    });
    await expect(canvasElement.querySelector('[data-draggable]')).toBeNull();
    r = rig(canvasElement);
    down(r);
    move(r, 0, r.y0 + 20);
    move(r, 0, r.y0 + 120);
    await expect(r.zone.hasAttribute('data-visible')).toBe(false);
    up(r, 0, r.y0 + 120);
  }
}`,...Q.parameters?.docs?.source},description:{story:`The cards that cannot be dragged: an expanded card, a card whose Archive is unavailable, an unreadable one. A drag does nothing.`,...Q.parameters?.docs?.description}}},ke.parameters={...ke.parameters,docs:{...ke.parameters?.docs,source:{originalSource:`{
  render: () => <DragArchiveDemo />
}`,...ke.parameters?.docs?.source},description:{story:`To try with a finger (or a mouse): no play function. Press the front card, pull it down until the zone turns deep red and says
"Let go to archive", let go: the reason sheet opens. Drag back up, or release early, to cancel. "Keep it" leaves everything as it was.`,...ke.parameters?.docs?.description}}},Ae.parameters={...Ae.parameters,docs:{...Ae.parameters?.docs,source:{originalSource:`{
  render: () => <DragArchiveDemo />,
  play: async ({
    canvasElement
  }) => {
    const r = rig(canvasElement);
    down(r);
    move(r, 0, r.y0 + 30);
    move(r, 0, r.zoneTop + 20);
    await waitFor(() => expect(zoneLook(canvasElement)).toBe('armed'));
    up(r, 0, r.zoneTop + 20);
    const dialog = within(await within(document.body).findByRole('dialog'));
    await expect(dialog.getByText('What happened?')).toBeInTheDocument();
    await expect(dialog.getByRole('button', {
      name: 'Move to Archive'
    })).toBeDisabled(); // nothing chosen, nothing saved
    await waitFor(() => expect((canvasElement.querySelector('[data-stack-top]') as HTMLElement).style.translate).toBe(''), {
      timeout: 1500
    });
    await userEvent.click(dialog.getByRole('button', {
      name: 'Keep it'
    }));
    await waitFor(() => expect(within(document.body).queryByRole('dialog')).toBeNull(), {
      timeout: 2000
    });
    await expect(within(canvasElement).getByText('Northwind Labs')).toBeInTheDocument();
    await expect(within(canvasElement).getByText('Card 1 of 4')).toBeInTheDocument();
  }
}`,...Ae.parameters?.docs?.source},description:{story:`The whole gesture: drag the front card onto the zone and let go. The existing reason sheet ("What happened?") opens, nothing is
saved, the card is back in place, and "Keep it" closes the sheet leaving everything as it was; focus returns to the card.`,...Ae.parameters?.docs?.description}}},je.parameters={...je.parameters,docs:{...je.parameters?.docs,source:{originalSource:`{
  args: {
    records: draggableRecords
  },
  decorators: [withReducedMotion(true)],
  play: async ({
    canvasElement
  }) => {
    const r = rig(canvasElement);
    down(r);
    move(r, 0, r.y0 + 30);
    move(r, 0, r.zoneTop + 20);
    await waitFor(() => expect(zoneLook(canvasElement)).toBe('armed'));
    const box = canvasElement.querySelector<HTMLElement>('[data-stack-top]') as HTMLElement;
    await expect(box.style.scale).toBe('');
    await expect(box.style.opacity).toBe('');
    await expect(box.style.translate).not.toBe('');
    up(r, 0, r.zoneTop + 20);
    await expect(box.style.translate).toBe(''); // no spring-back animation: home at once
  }
}`,...je.parameters?.docs?.source},description:{story:`Reduced motion: the card still follows the finger, but is not scaled or dimmed, nothing pops, the zone only fades and the card is home at once.`,...je.parameters?.docs?.description}}},Me.parameters={...Me.parameters,docs:{...Me.parameters?.docs,source:{originalSource:`{
  args: {
    records: draggableRecords,
    dragHint: true
  },
  decorators: [Story => {
    try {
      localStorage.removeItem('onward.dragArchiveHintSeen');
    } catch {
      // storage blocked: the hint simply may show again
    }
    return <Story />;
  }],
  play: async ({
    canvasElement
  }) => {
    // The one-time hint: about 1.5s in, the toast says it and the flag is written; the card dips and comes back.
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByText('Drag a card down to archive it')).toBeInTheDocument(), {
      timeout: 4000
    });
    await expect(localStorage.getItem('onward.dragArchiveHintSeen')).toBe('1');
    await waitFor(() => expect((canvasElement.querySelector('[data-stack-top]') as HTMLElement).style.translate).toBe(''), {
      timeout: 3000
    });
    localStorage.removeItem('onward.dragArchiveHintSeen');
  }
}`,...Me.parameters?.docs?.source},description:{story:`The static zone at the bottom of a phone-sized frame, for looking at (both states are in Molecules / Archive Drop Zone).`,...Me.parameters?.docs?.description}}},Ne.parameters={...Ne.parameters,docs:{...Ne.parameters?.docs,source:{originalSource:`{
  args: {
    records: draggableRecords,
    dragHint: true
  },
  decorators: [Story => {
    try {
      localStorage.setItem('onward.dragArchiveHintSeen', '1');
    } catch {
      // storage blocked
    }
    return <Story />;
  }],
  play: async ({
    canvasElement
  }) => {
    await new Promise(resolve => setTimeout(resolve, 2200));
    await expect(within(canvasElement).queryByText('Drag a card down to archive it')).toBeNull();
    localStorage.removeItem('onward.dragArchiveHintSeen');
  }
}`,...Ne.parameters?.docs?.source},description:{story:`The hint when the flag is already set: nothing shows, ever again.`,...Ne.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    records: tourDeck(BROWSER),
    dragHint: true
  },
  decorators: [Story => {
    try {
      localStorage.removeItem('onward.dragArchiveHintSeen');
    } catch {
      // storage blocked
    }
    return <Story />;
  }],
  play: async ({
    canvasElement
  }) => {
    await new Promise(resolve => setTimeout(resolve, 2200));
    await expect(within(canvasElement).queryByText('Drag a card down to archive it')).toBeNull();
    await expect(localStorage.getItem('onward.dragArchiveHintSeen')).toBeNull();
  }
}`,...$.parameters?.docs?.source},description:{story:`The hint is not shown over the welcome tour or with no card to drag.`,...$.parameters?.docs?.description}}}})))()}Fe();export{A as AllArchived,P as ArchiveFlow,F as ArchiveFlowReducedMotion,I as ArchiveFlowSaveFails,S as At375,T as CarouselReducedMotion,C as CounterFollowsTheCard,Ce as DragBackUpCancels,De as DragDiagonalIsSideways,we as DragEscapeCancels,Te as DragFlickDoesNothing,Ne as DragHintAlreadySeen,$ as DragHintNotOnTour,Q as DragNotOnExpandedOrUnavailable,je as DragReducedMotion,Oe as DragShortShowsNothing,Ee as DragSidewaysIsNotOurs,Ae as DragToArchiveOpensTheSheet,ke as DragToArchiveTryIt,Z as DragZoneArmed,Me as DragZonePeekHint,X as DragZonePrimed,k as Empty,L as EverythingBehindIsInert,N as ExpandedEditArchiveDisabled,j as FirstRunWithToast,ye as FollowsTheCardWhenTheOrderChanges,M as KeyboardFocusRevealed,O as LongNameRecord,D as OneRecord,V as OpenedOnAGivenCard,ve as PartialRecord,B as SwitchOnAllWrappedUp,z as SwitchOnCleanSlate,w as TapThePeekingCard,K as TourOverTheApp,E as TwoRecords,G as WelcomeDeckLastCard,W as WelcomeDeckOtherBrowser,H as WelcomeDeckSafari,U as WelcomeDeckStandalone,q as WithHomeScreenReminder,x as WithSeveralRecords,R as WithSwitch,Pe as __namedExportsOrder,_e as default};