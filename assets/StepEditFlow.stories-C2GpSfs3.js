import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{a as r,c as i,l as a,o,s,w as c}from"./mapping-DvFAJ1lJ.js";import{a as l,i as u,n as d,o as f,p,t as m}from"./data-DSNwtJ-l.js";import{a as h,d as g,m as _,n as ee,o as v}from"./stepSheet-CTzsNEYB.js";import{n as y,t as te}from"./Toast-C5aK7n-5.js";import{n as b,t as x}from"./StepDoneSheet-CfC2ZQbu.js";var S;function C(){return(C=e((()=>{S=class{data=new Map;calls=[];onCall=null;locks=void 0;keysFail=!1;callCount=0;throwInsteadOfReturn=!1;setFaults=[];getFaults=[];removeFaults=[];setCount=0;setCountByKey=new Map;quota=null;silentCorruption=null;constructor(e){if(e)for(let[t,n]of Object.entries(e))this.data.set(t,n)}failSetForKey(e){this.setFaults.push(t=>t.key===e)}failSetOnCall(e){this.setFaults.push(t=>t.nth===e)}failSetOnKeyCall(e,t){this.setFaults.push(n=>n.key===e&&n.keyNth===t)}failSetWhen(e){this.setFaults.push(e)}failGetForKey(e){this.getFaults.push(t=>e===void 0||t===e)}failRemove(){this.removeFaults.push(()=>!0)}corruptNextWriteTo(e,t){this.silentCorruption={key:e,transform:t}}clearFaults(){this.setFaults=[],this.getFaults=[],this.removeFaults=[],this.quota=null,this.silentCorruption=null}setCalls(e){return this.calls.filter(t=>t.op===`set`&&(e===void 0||t.key===e))}removeCalls(){return this.calls.filter(e=>e.op===`remove`)}writeCalls(){return this.calls.filter(e=>e.op!==`get`)}resetCalls(){this.calls=[],this.callCount=0}keysTouched(){return[...new Set(this.calls.map(e=>e.key))]}keysWithPrefix(e){return[...this.data.keys()].filter(t=>t.startsWith(e))}raw(e){return this.data.get(e)??null}put(e,t){this.data.set(e,t)}failure(e){if(this.throwInsteadOfReturn)throw Error(e);return{ok:!1,reason:e}}enter(e,t){this.calls.push({op:e,key:t});let n=this.callCount;this.callCount+=1,this.onCall?.({op:e,key:t,n})}keys(){return this.keysFail?this.failure(`SecurityError`):{ok:!0,value:[...this.data.keys()]}}getItem(e){return this.enter(`get`,e),this.getFaults.some(t=>t(e))?this.failure(`SecurityError`):{ok:!0,value:this.data.get(e)??null}}setItem(e,t){this.enter(`set`,e),this.setCount+=1;let n=(this.setCountByKey.get(e)??0)+1;if(this.setCountByKey.set(e,n),this.setFaults.some(r=>r({key:e,value:t,nth:this.setCount,keyNth:n})))return this.failure(`QuotaExceededError`);if(this.quota!==null){let n=t.length;for(let[t,r]of this.data)t!==e&&(n+=r.length);if(n>this.quota)return this.failure(`QuotaExceededError`)}if(this.silentCorruption&&this.silentCorruption.key===e){let{transform:n}=this.silentCorruption;return this.silentCorruption=null,this.data.set(e,n(t)),{ok:!0,value:void 0}}return this.data.set(e,t),{ok:!0,value:void 0}}removeItem(e){return this.enter(`remove`,e),this.removeFaults.some(t=>t(e))?this.failure(`SecurityError`):(this.data.delete(e),{ok:!0,value:void 0})}}})))()}function ne(e=`2026-10-18T12:00:00`,t=[]){let n=0;return{now:()=>new Date(e),newId:()=>t[n++]??`new-${n}`}}function re(e={}){return{id:`pos-1`,company:`Northwind Orchard`,role:`Product Designer`,location:`Testville`,workModel:`hybrid`,jobLink:`https://jobs.example.test/northwind/1`,ats:`Greenhouse`,howApplied:`cold`,referredBy:null,appliedDate:`2026-09-10`,status:`active`,phase:`waiting`,lastActivity:`2026-10-01`,createdAt:`2026-09-10T08:00:00.000Z`,events:[{date:`2026-09-10`,time:null,type:`applied`,summary:`Application received.`,people:[],threadId:`t-1`}],contacts:[],nextStep:null,compensation:null,notes:``,flags:[],termination:null,source:`fixture`,...e}}function ie(e,t={}){return JSON.stringify({version:1,positions:e,...t})}var w;function T(){return(T=e((()=>{c(),w=`test-store`})))()}function ae(e){let t=e.jobLink;if(typeof t!=`string`)return;let n;try{n=new URL(t.trim())}catch{return}if(n.protocol!==`https:`&&n.protocol!==`http:`)return;let r=n.href;return()=>{window.open(r,`_blank`,`noopener,noreferrer`)}}function oe(e){let t=s(e),n=ae(e);return n?{...t,onOpenLink:n}:t}function se(e,t){let n=i(e,t);return{id:n.key,companyName:``,role:``,stageLabel:``,totalSteps:1,currentStep:0,signalState:`none`,location:``,officeDays:``,unreadable:{copyText:n.copyText,copyable:n.copyable!==!1}}}function ce(e){if(e.kind===`absent`)return{kind:`absent`};if(e.kind===`unreadable`)return{kind:`unreadable`,store:a(e)};let t=new Set;for(let n of e.records)n.kind===`ok`&&t.add(n.record.id);let n=e=>{if(!t.has(e))return t.add(e),e;let n=2;for(;t.has(`${e}~${n}`);)n+=1;return t.add(`${e}~${n}`),`${e}~${n}`},i=new Set,s=new Map,c=[],l=[];e.records.forEach((e,t)=>{if(e.kind===`unreadable`){let r=se(e,t);l.push({...r,id:n(r.id)});return}let{record:r}=e,a=i.has(r.id);i.add(r.id);let o=a?n(r.id):r.id;s.set(o,{id:r.id,twin:a}),o!==r.id&&(r={...r,id:o}),c.push(r)});let u=e=>{let t=oe(e);return s.get(e.id)?.twin?{...t,restoreUnavailable:!0,archiveUnavailable:!0}:t};return{kind:`ok`,stack:[...o(c).map(u),...l],archive:r(c).map(u),targets:s,slots:e.records.length,raw:e.raw}}function E(){return(E=e((()=>{m()})))()}function le(e,t){if(e.kind!==`ok`)return null;for(let n of e.records)if(n.kind===`ok`&&n.record.id===t)return n.record;return null}function D(e,t){if(e.kind!==`ok`)return null;let n=e.targets.get(t);return n&&!n.twin?n.id:null}function O(){return(O=e((()=>{m()})))()}function ue(e,t){return t.ok?{ok:!0,storedId:e,result:t}:{ok:!1,error:g(t.error),code:t.error}}function k(e,t){return!t.ok&&t.error===`not-found`&&typeof t.detail==`string`&&t.detail.startsWith(`That step`)?{ok:!1,error:`changed`,code:t.error}:ue(e,t)}function A(e,t){let n=D(e,t);return n===null?{ok:!1,error:`gone`,code:e.kind===`ok`&&e.targets.get(t)?.twin?`twin`:`unknown-card`}:n}async function de(e,t,n,r,i){let a=A(e.view,t);if(typeof a!=`string`)return a;let o=i&&i.id===n?{...i,id:n}:{id:n};return k(a,await d(e.adapter,e.key,a,o,r,e.env))}async function fe(e,t,n){let r=n.events[0];return!r||typeof n.previousDate!=`string`?!1:(await d(e.adapter,e.key,t,r,n.previousDate,e.env,n)).ok}async function pe(e,t,n,r){let i=A(e.view,t);if(typeof i!=`string`)return i;let a=await l(e.adapter,e.key,i,{index:n,event:r},e.env);return a.ok?{ok:!0,storedId:i,spot:a.spot}:{ok:!1,error:a.error===`not-found`&&typeof a.detail==`string`&&a.detail.startsWith(`That step`)?`changed`:g(a.error),code:a.error}}async function me(e,t,n,r){let i=A(e.view,t);if(typeof i!=`string`)return i;let a=r&&r.id===n?{...r,id:n}:{id:n},o=await u(e.adapter,e.key,i,a,e.env);return o.ok?{ok:!0,storedId:i,spot:o.spot}:{ok:!1,error:o.error===`not-found`&&typeof o.detail==`string`&&o.detail.startsWith(`That step`)?`changed`:g(o.error),code:o.error}}async function j(e,t,n){return(await f(e.adapter,e.key,t,n,e.env)).ok}function he(e,t,n){let r=le(e,t)?.events;if(!Array.isArray(r))return null;let i=r[n];if(typeof i!=`object`||!i||Array.isArray(i))return null;try{return structuredClone(i)}catch{return null}}function M(){return(M=e((()=>{O(),_(),m()})))()}function ge(e,t){return e.current!==t&&(e.current=t,!0)}function N(){return new S({[w]:ie([re({id:`demo`,company:`Alder Works`,appliedDate:`2026-09-10`,lastActivity:`2026-11-01`,events:[U(`applied`,`2026-09-10`),U(`recruiter-call`,`2026-09-12`),U(`interview`,`2026-09-20`),W]})])})}function P({kind:e}){let[t]=(0,F.useState)(N),[,n]=(0,F.useState)(0),[r,i]=(0,F.useState)(!0),[a,o]=(0,F.useState)({id:0,message:``}),s=(0,F.useRef)(0),c=(0,F.useRef)(0),[l,u]=(0,F.useState)(!1),d=()=>n(e=>e+1),f=()=>({adapter:t,key:w,view:ce(p(t,w)),env:ne(`${H}T12:00:00`,[`n1`,`n2`])}),m=JSON.parse(t.raw(w)).positions[0].events;async function g(e){let t=await de(f(),`demo`,`ev-1`,e);return t.ok?(o({id:c.current+=1,message:ee,undo:()=>fe(f(),t.storedId,t.result)}),i(!1),d(),{ok:!0}):{ok:!1,error:t.error===`dup`?`save`:t.error}}async function _(){let e=he(p(t,w),`demo`,2);if(!e)return{ok:!1,error:`save`};let n=await pe(f(),`demo`,2,e);return n.ok?(o({id:c.current+=1,message:h,undo:()=>j(f(),n.storedId,n.spot)}),i(!1),d(),{ok:!0}):{ok:!1,error:n.error===`dup`?`save`:n.error}}async function y(){let e=JSON.parse(t.raw(w)).positions[0].events.find(e=>e.id===`ev-1`),n=await me(f(),`demo`,`ev-1`,e);return n.ok?(o({id:c.current+=1,message:h,undo:()=>j(f(),n.storedId,n.spot)}),i(!1),d(),{ok:!0}):{ok:!1,error:n.error===`dup`?`save`:n.error}}async function b(){if(!ge(s,a.id))return;let e=a.undo;u(!0);let t=e?await e():!1;u(!1),o(t?{id:a.id,message:``}:{id:c.current+=1,message:v}),d()}function S(){let e=JSON.parse(t.raw(w));e.positions[0].events=e.positions[0].events.map(e=>e.id===`ev-1`?{...e,date:`2026-11-25`}:e),e.positions[0].events=e.positions[0].events.filter(e=>e.threadId!==`t-recruiter-call-2026-09-12`),t.put(w,JSON.stringify(e)),d()}return(0,I.jsxs)(`div`,{style:{padding:`var(--spacing-section-gap)`},children:[(0,I.jsx)(`ul`,{"aria-label":`Saved steps`,"data-testid":`events`,children:m.map((e,t)=>(0,I.jsx)(`li`,{children:`${String(e.type)} ${String(e.date)}`},t))}),(0,I.jsx)(`button`,{type:`button`,onClick:S,children:`Change it in another tab`}),e===`date`?(0,I.jsx)(x,{open:r,mode:`upcoming`,label:`Interview 2`,dateIso:`2026-11-20`,today:H,appliedIso:`2026-09-10`,onMarkDone:()=>({ok:!0}),onSaveDate:g,onRemove:()=>({ok:!0}),onClose:()=>i(!1)}):e===`app`?(0,I.jsx)(x,{open:r,mode:`upcoming`,label:`Interview 2`,dateIso:`2026-11-20`,today:H,onMarkDone:()=>({ok:!0}),onSaveDate:g,onRemove:y,onClose:()=>i(!1)}):(0,I.jsx)(x,{open:r,mode:`remove`,label:`Interview`,dateText:`Sep 20`,today:H,onMarkDone:()=>({ok:!0}),onRemove:_,onClose:()=>i(!1)}),(0,I.jsx)(te,{message:a.message,visible:a.message!==``,action:a.undo?{label:`Undo`,onAction:()=>void b(),disabled:l}:void 0})]})}var F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{F=t(),b(),y(),m(),C(),T(),E(),M(),_(),I=n(),{expect:L,userEvent:R,waitFor:z,within:B}=__STORYBOOK_MODULE_TEST__,V={title:`Molecules/Step Done Sheet/Step edit flow`,parameters:{layout:`fullscreen`,docs:{description:{component:`Step edit, 2026-11-11: the two new writes run end to end against an in-memory store (the real data
operations, the real Undo), so the Toast's Undo can be pressed. Synthetic data only. This mirrors what
App.tsx does; it is not a second implementation of it.`}}}},H=`2026-11-04`,U=(e,t)=>({date:t,time:null,type:e,summary:`Imported.`,people:[],threadId:`t-${e}-${t}`}),W={type:`interview`,date:`2026-11-20`,source:`app`,addedAt:`2026-11-01T09:00:00.000Z`,id:`ev-1`},G=()=>B(document.body).getByTestId(`events`),K={render:()=>(0,I.jsx)(P,{kind:`date`}),play:async()=>{let e=B(await B(document.body).findByRole(`dialog`));await L(e.getByRole(`button`,{name:`Save date`})).toBeDisabled(),await R.clear(e.getByLabelText(`When`)),await R.type(e.getByLabelText(`When`),`2026-11-02`),await R.click(e.getByRole(`button`,{name:`Save date`})),await z(()=>L(B(G()).getByText(`interview 2026-11-02`)).toBeInTheDocument()),await L(B(document.body).getByText(`Date saved.`)).toBeInTheDocument(),await R.click(await B(document.body).findByRole(`button`,{name:`Undo`})),await z(()=>L(B(G()).getByText(`interview 2026-11-20`)).toBeInTheDocument())}},q={render:()=>(0,I.jsx)(P,{kind:`date`}),play:async()=>{let e=B(await B(document.body).findByRole(`dialog`));await R.clear(e.getByLabelText(`When`)),await R.type(e.getByLabelText(`When`),`2026-11-02`),await R.click(e.getByRole(`button`,{name:`Save date`})),await z(()=>L(B(document.body).getByText(`Date saved.`)).toBeInTheDocument()),await R.click(await B(document.body).findByRole(`button`,{name:`Change it in another tab`})),await R.click(await B(document.body).findByRole(`button`,{name:`Undo`})),await z(()=>L(B(document.body).getByText(v)).toBeInTheDocument()),await L(B(G()).getByText(`interview 2026-11-25`)).toBeInTheDocument()}},J={render:()=>(0,I.jsx)(P,{kind:`imported`}),play:async()=>{let e=B(await B(document.body).findByRole(`dialog`));await R.click(e.getByRole(`button`,{name:`Remove this step`})),await z(()=>L(B(G()).queryByText(`interview 2026-09-20`)).toBeNull()),await L(B(G()).getAllByRole(`listitem`)).toHaveLength(3),await R.click(await B(document.body).findByRole(`button`,{name:`Undo`})),await z(()=>L(B(G()).getAllByRole(`listitem`)).toHaveLength(4));let t=B(G()).getAllByRole(`listitem`).map(e=>e.textContent);await L(t).toEqual([`applied 2026-09-10`,`recruiter-call 2026-09-12`,`interview 2026-09-20`,`interview 2026-11-20`])}},Y={render:()=>(0,I.jsx)(P,{kind:`imported`}),play:async()=>{let e=B(await B(document.body).findByRole(`dialog`));await R.click(e.getByRole(`button`,{name:`Remove this step`})),await z(()=>L(B(G()).getAllByRole(`listitem`)).toHaveLength(3)),await R.click(await B(document.body).findByRole(`button`,{name:`Change it in another tab`})),await R.click(await B(document.body).findByRole(`button`,{name:`Undo`})),await z(()=>L(B(document.body).getByText(v)).toBeInTheDocument()),await L(B(G()).getAllByRole(`listitem`)).toHaveLength(2)}},X={render:()=>(0,I.jsx)(P,{kind:`imported`}),play:async()=>{let e=B(await B(document.body).findByRole(`dialog`));await R.click(e.getByRole(`button`,{name:`Remove this step`})),await z(()=>L(B(G()).getAllByRole(`listitem`)).toHaveLength(3)),await R.dblClick(await B(document.body).findByRole(`button`,{name:`Undo`})),await z(()=>L(B(G()).getAllByRole(`listitem`)).toHaveLength(4)),await new Promise(e=>setTimeout(e,300)),await L(B(G()).getAllByRole(`listitem`)).toHaveLength(4),await L(B(document.body).queryByText(v)).toBeNull()}},Z={render:()=>(0,I.jsx)(P,{kind:`app`}),play:async()=>{let e=B(await B(document.body).findByRole(`dialog`));await R.click(e.getByRole(`button`,{name:`Remove this step`})),await z(()=>L(B(G()).queryByText(`interview 2026-11-20`)).toBeNull()),await L(B(document.body).getByText(`Step removed.`)).toBeInTheDocument(),await R.dblClick(await B(document.body).findByRole(`button`,{name:`Undo`})),await z(()=>L(B(G()).getAllByRole(`listitem`)).toHaveLength(4)),await new Promise(e=>setTimeout(e,300)),await L(B(G()).getAllByRole(`listitem`)).toHaveLength(4),await L(B(G()).getByText(`interview 2026-11-20`)).toBeInTheDocument(),await L(B(document.body).queryByText(v)).toBeNull()}},Q=[`SaveEarlyDateThenUndo`,`DateUndoRefusedWhenChanged`,`RemoveImportedThenUndo`,`ImportedUndoRefusedWhenListChanged`,`ImportedUndoDoubleTapRestoresOnce`,`RemoveAppStepThenUndoDoubleTap`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => <Flow kind="date" />,
  play: async () => {
    const d = within(await within(document.body).findByRole('dialog'));
    await expect(d.getByRole('button', {
      name: 'Save date'
    })).toBeDisabled(); // same date as stored
    await userEvent.clear(d.getByLabelText('When'));
    await userEvent.type(d.getByLabelText('When'), '2026-11-02');
    await userEvent.click(d.getByRole('button', {
      name: 'Save date'
    }));
    await waitFor(() => expect(within(list()).getByText('interview 2026-11-02')).toBeInTheDocument());
    await expect(within(document.body).getByText('Date saved.')).toBeInTheDocument();
    await userEvent.click(await within(document.body).findByRole('button', {
      name: 'Undo'
    }));
    await waitFor(() => expect(within(list()).getByText('interview 2026-11-20')).toBeInTheDocument());
  }
}`,...K.parameters?.docs?.source},description:{story:`An early date makes the step done (it happened early); Undo puts the old date back.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <Flow kind="date" />,
  play: async () => {
    const d = within(await within(document.body).findByRole('dialog'));
    await userEvent.clear(d.getByLabelText('When'));
    await userEvent.type(d.getByLabelText('When'), '2026-11-02');
    await userEvent.click(d.getByRole('button', {
      name: 'Save date'
    }));
    await waitFor(() => expect(within(document.body).getByText('Date saved.')).toBeInTheDocument());
    await userEvent.click(await within(document.body).findByRole('button', {
      name: 'Change it in another tab'
    }));
    await userEvent.click(await within(document.body).findByRole('button', {
      name: 'Undo'
    }));
    await waitFor(() => expect(within(document.body).getByText(UNDO_FAILED_TOAST)).toBeInTheDocument());
    await expect(within(list()).getByText('interview 2026-11-25')).toBeInTheDocument();
  }
}`,...q.parameters?.docs?.source},description:{story:`Undo after the step was changed elsewhere writes nothing and says so.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => <Flow kind="imported" />,
  play: async () => {
    const d = within(await within(document.body).findByRole('dialog'));
    await userEvent.click(d.getByRole('button', {
      name: 'Remove this step'
    }));
    await waitFor(() => expect(within(list()).queryByText('interview 2026-09-20')).toBeNull());
    await expect(within(list()).getAllByRole('listitem')).toHaveLength(3);
    await userEvent.click(await within(document.body).findByRole('button', {
      name: 'Undo'
    }));
    await waitFor(() => expect(within(list()).getAllByRole('listitem')).toHaveLength(4));
    const items = within(list()).getAllByRole('listitem').map(li => li.textContent);
    await expect(items).toEqual(['applied 2026-09-10', 'recruiter-call 2026-09-12', 'interview 2026-09-20', 'interview 2026-11-20']);
  }
}`,...J.parameters?.docs?.source},description:{story:`An imported done step can be removed; Undo puts the exact event back in its place.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <Flow kind="imported" />,
  play: async () => {
    const d = within(await within(document.body).findByRole('dialog'));
    await userEvent.click(d.getByRole('button', {
      name: 'Remove this step'
    }));
    await waitFor(() => expect(within(list()).getAllByRole('listitem')).toHaveLength(3));
    await userEvent.click(await within(document.body).findByRole('button', {
      name: 'Change it in another tab'
    }));
    await userEvent.click(await within(document.body).findByRole('button', {
      name: 'Undo'
    }));
    await waitFor(() => expect(within(document.body).getByText(UNDO_FAILED_TOAST)).toBeInTheDocument());
    await expect(within(list()).getAllByRole('listitem')).toHaveLength(2);
  }
}`,...Y.parameters?.docs?.source},description:{story:`If the neighbours changed so the place is unclear, Undo refuses and nothing is duplicated or lost.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => <Flow kind="imported" />,
  play: async () => {
    const d = within(await within(document.body).findByRole('dialog'));
    await userEvent.click(d.getByRole('button', {
      name: 'Remove this step'
    }));
    await waitFor(() => expect(within(list()).getAllByRole('listitem')).toHaveLength(3));
    await userEvent.dblClick(await within(document.body).findByRole('button', {
      name: 'Undo'
    }));
    await waitFor(() => expect(within(list()).getAllByRole('listitem')).toHaveLength(4));
    await new Promise(r => setTimeout(r, 300));
    await expect(within(list()).getAllByRole('listitem')).toHaveLength(4);
    await expect(within(document.body).queryByText(UNDO_FAILED_TOAST)).toBeNull();
  }
}`,...X.parameters?.docs?.source},description:{story:`A double tap on Undo puts the event back once, with no "Couldn’t undo" toast.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => <Flow kind="app" />,
  play: async () => {
    const d = within(await within(document.body).findByRole('dialog'));
    await userEvent.click(d.getByRole('button', {
      name: 'Remove this step'
    }));
    await waitFor(() => expect(within(list()).queryByText('interview 2026-11-20')).toBeNull());
    await expect(within(document.body).getByText('Step removed.')).toBeInTheDocument();
    await userEvent.dblClick(await within(document.body).findByRole('button', {
      name: 'Undo'
    }));
    await waitFor(() => expect(within(list()).getAllByRole('listitem')).toHaveLength(4));
    await new Promise(r => setTimeout(r, 300));
    await expect(within(list()).getAllByRole('listitem')).toHaveLength(4);
    await expect(within(list()).getByText('interview 2026-11-20')).toBeInTheDocument();
    await expect(within(document.body).queryByText(UNDO_FAILED_TOAST)).toBeNull();
  }
}`,...Z.parameters?.docs?.source},description:{story:`Removing a step the app added: "Step removed." with Undo; a double tap on Undo restores it once.`,...Z.parameters?.docs?.description}}}})))()}$();export{q as DateUndoRefusedWhenChanged,X as ImportedUndoDoubleTapRestoresOnce,Y as ImportedUndoRefusedWhenListChanged,Z as RemoveAppStepThenUndoDoubleTap,J as RemoveImportedThenUndo,K as SaveEarlyDateThenUndo,Q as __namedExportsOrder,V as default};