import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as ee}from"./BottomNav-OYKoGKRa.js";import{n as te,t as ne}from"./chevron-left-yUQp5nKv.js";import{n as re,o as i}from"./stackFixtures-DLE0JGwT.js";import{A as ie,D as ae,O as oe,S as a,_ as se,b as ce,h as o,m as s,o as c,s as l,t as le,v as ue}from"./dashboardFixtures-DG5jXcf8.js";import{n as de,t as fe}from"./StageSheet-xWjutcdD.js";var pe,me,he,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{pe=`_screen_2ioin_3`,me=`_topbar_2ioin_13`,he=`_back_2ioin_16`,u=`_stageRow_2ioin_35`,d=`_main_2ioin_45`,f=`_head_2ioin_54`,p=`_title_2ioin_60`,m=`_sub_2ioin_67`,h=`_card_2ioin_76`,g=`_cardTitle_2ioin_88`,_=`_stopText_2ioin_95`,v=`_step_2ioin_105`,y=`_rowBody_2ioin_125`,b=`_rowTop_2ioin_132`,x=`_stageName_2ioin_138`,S=`_count_2ioin_144`,C=`_track_2ioin_153`,w=`_bar_2ioin_160`,T=`_applied_2ioin_166`,E=`_call_2ioin_169`,D=`_interview_2ioin_172`,O=`_offer_2ioin_175`,k=`_rowLine_2ioin_179`,A={screen:pe,topbar:me,back:he,stageRow:u,main:d,head:f,title:p,sub:m,card:h,cardTitle:g,stopText:_,step:v,rowBody:y,rowTop:b,stageName:x,count:S,track:C,bar:w,applied:T,call:E,interview:D,offer:O,rowLine:k}})))()}function M({positions:e,today:t,openStage:n,onOpenStage:r,onCloseStage:te,onOpenCompany:re,onBack:i,onNavigate:a,className:o}){let s=(0,N.useMemo)(()=>ce(e,t),[e,t]),c=(0,N.useMemo)(()=>ae(e,n??`applied`,t),[e,n,t]),l=ie(s),le=[A.screen,o].filter(Boolean).join(` `);return(0,P.jsxs)(`div`,{className:le,children:[(0,P.jsx)(`div`,{className:A.topbar,children:(0,P.jsxs)(`button`,{type:`button`,className:A.back,onClick:i,"aria-label":`Back to Dashboard`,children:[(0,P.jsx)(ne,{size:20,"aria-hidden":`true`}),(0,P.jsx)(`span`,{children:`Dashboard`})]})}),(0,P.jsxs)(`main`,{className:A.main,children:[(0,P.jsxs)(`header`,{className:A.head,children:[(0,P.jsx)(`h1`,{className:A.title,children:`How far they get`}),(0,P.jsxs)(`p`,{className:A.sub,children:[s.total,` `,I(s.total,`application`,`applications`),`, `,s.reached.offer,` `,I(s.reached.offer,`offer`,`offers`),`, `,s.active,` still going`]})]}),(0,P.jsx)(`section`,{className:A.card,"aria-label":`Stages`,children:se.map(e=>{let t=s.reached[e],n=s.total>0?t/s.total:0;return(0,P.jsx)(`div`,{className:A.step,children:(0,P.jsx)(`button`,{type:`button`,className:A.stageRow,onClick:()=>r(e),"aria-label":`${ue[e]}, ${t}. See the companies`,children:(0,P.jsxs)(`span`,{className:A.rowBody,children:[(0,P.jsxs)(`span`,{className:A.rowTop,children:[(0,P.jsx)(`span`,{className:A.stageName,children:ue[e]}),(0,P.jsx)(`span`,{className:A.count,children:t})]}),(0,P.jsx)(`span`,{className:A.track,"aria-hidden":`true`,children:t>0&&(0,P.jsx)(`span`,{className:`${A.bar} ${F[e]}`,style:{"--share":n}})}),(0,P.jsx)(`span`,{className:A.rowLine,children:oe(s,e)})]})})},e)})}),l&&(0,P.jsxs)(`section`,{className:A.card,"aria-labelledby":`howfar-stop`,children:[(0,P.jsx)(`h2`,{className:A.cardTitle,id:`howfar-stop`,children:`Where most stop`}),(0,P.jsx)(`p`,{className:A.stopText,children:l})]})]}),(0,P.jsx)(ee,{active:`dashboard`,onNavigate:a}),(0,P.jsx)(fe,{stage:n,groups:c,today:t,onOpenCompany:re,onClose:te})]})}var N,P,F,I;function L(){return(L=e((()=>{N=t(),te(),r(),de(),a(),j(),P=n(),F={applied:A.applied,call:A.call,interview:A.interview,offer:A.offer},I=(e,t,n)=>e===1?t:n,M.__docgenInfo={description:`"How far they get" full-screen page, Dashboard slice 2 (built 2026-11-17 from
\`briefs/dashboard-slice-2.md\` 6.3; look: \`design-briefs/dashboard-full-page-v5b.reference.html\`
restyled to the card rules). Opened from the Dashboard's flow card; the nav stays with Dashboard
current. A back control ("Dashboard"), the title and a one-line sub, one white card of four stage rows
(Applied, Call, Interview, Offer: name, count, a pill bar sized to count / total, a grey line;
each row a button that opens that stage's sheet), and a "Where most stop" card (white, as the card rules have no tinted cards). All counts come from
\`app/dashboardCounts.ts\`. Reads only; props-driven; the sheet and its open stage belong to the caller.

Calls I made (easy to change): the row count is the big number (34/500), the largest size the card
rules have, where the reference drew 24/700; a stage nobody reached draws no bar (width 0) rather than
the minimum width, so a 0 never looks like something; "Where most stop" is the sentence from \`whereMostStop\` (neutral wording, no "you usually get
through"), and it is left out while nothing has ended; the "Dashboard" back control is one button
(icon and word) of at least 44px. All words PROVISIONAL (ux-writer to review).

2026-11-17: the plain-count connector lines between rows ("11 of 45 got a call") are gone. Shoham:
they repeat the next row's count (canvas board "How far they get v2"). The chevron at the end of each
row is gone too (Shoham removed it on that board); the whole row is still the button.

2026-11-25 (stage colours, \`design-briefs/dashboard-stage-colors.md\`): the bars are the stage palette: Applied
\`stage-applied-done\`, Call / Interview / Offer \`-strong\`. Same reading as the flow card; nothing else changed.`,methods:[],displayName:`HowFarScreen`,props:{positions:{required:!0,tsType:{name:`unknown`},description:`The READABLE stored positions, active and archived (the caller leaves unreadable slots out).`},today:{required:!0,tsType:{name:`string`},description:`Today as the phone's local 'YYYY-MM-DD'.`},openStage:{required:!0,tsType:{name:`union`,raw:`Stage | null`,elements:[{name:`union`,raw:`'offer' | 'interview' | 'call' | 'applied'`,elements:[{name:`literal`,value:`'offer'`},{name:`literal`,value:`'interview'`},{name:`literal`,value:`'call'`},{name:`literal`,value:`'applied'`}]},{name:`null`}]},description:`The stage whose sheet is open, or null. The caller owns it (the app keeps it in the history entry,
so the phone's Back closes the sheet).`},onOpenStage:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(stage: Stage) => void`,signature:{arguments:[{type:{name:`union`,raw:`'offer' | 'interview' | 'call' | 'applied'`,elements:[{name:`literal`,value:`'offer'`},{name:`literal`,value:`'interview'`},{name:`literal`,value:`'call'`},{name:`literal`,value:`'applied'`}]},name:`stage`}],return:{name:`void`}}},description:``},onCloseStage:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onOpenCompany:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(row: SheetRow) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  /** The STORED id (a twin's is the first record's: the card it opens). */
  id: string;
  company: string;
  role: string;
  archived: boolean;
  /** Furthest stage this position reached. */
  furthest: Stage;
  /** Still here: date of the latest done step at this stage (applied date for Applied). Stopped here:
   * end date, else last activity. Moved on: null. 'YYYY-MM-DD' or null. */
  date: string | null;
  /** The ending reason as stored ("Rejected", "Ghosted", ...); '' when none or not archived. */
  reason: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0},description:`The STORED id (a twin's is the first record's: the card it opens).`},{key:`company`,value:{name:`string`,required:!0}},{key:`role`,value:{name:`string`,required:!0}},{key:`archived`,value:{name:`boolean`,required:!0}},{key:`furthest`,value:{name:`union`,raw:`'offer' | 'interview' | 'call' | 'applied'`,elements:[{name:`literal`,value:`'offer'`},{name:`literal`,value:`'interview'`},{name:`literal`,value:`'call'`},{name:`literal`,value:`'applied'`}],required:!0},description:`Furthest stage this position reached.`},{key:`date`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0},description:`Still here: date of the latest done step at this stage (applied date for Applied). Stopped here:
end date, else last activity. Moved on: null. 'YYYY-MM-DD' or null.`},{key:`reason`,value:{name:`string`,required:!0},description:`The ending reason as stored ("Rejected", "Ghosted", ...); '' when none or not archived.`}]}},name:`row`}],return:{name:`void`}}},description:`A company in the sheet was tapped.`},onBack:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`The top-left "Dashboard" control.`},onNavigate:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: BottomNavItemId) => void`,signature:{arguments:[{type:{name:`union`,raw:`'settings' | 'stack' | 'add' | 'dashboard' | 'search'`,elements:[{name:`literal`,value:`'settings'`},{name:`literal`,value:`'stack'`},{name:`literal`,value:`'add'`},{name:`literal`,value:`'dashboard'`},{name:`literal`,value:`'search'`}]},name:`item`}],return:{name:`void`}}},description:``},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}function R(e){let[t,n]=(0,z.useState)(e.startOpen??null);return(0,B.jsx)(`div`,{style:i,children:(0,B.jsx)(M,{...e,openStage:t,onOpenStage:n,onCloseStage:()=>n(null)})})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,ge;function _e(){return(_e=e((()=>{z=t(),re(),l(),L(),B=n(),{expect:V,fn:H,userEvent:U,within:W}=__STORYBOOK_MODULE_TEST__,G={title:`Screens/How far they get`,component:M,parameters:{layout:`fullscreen`},args:{today:le,onBack:H(),onNavigate:H(),onOpenCompany:H()}},K=e=>(0,B.jsx)(R,{...e}),q={args:{positions:c()},render:K,play:async({canvasElement:e})=>{let t=W(e);await V(t.getByRole(`heading`,{name:`How far they get`})).toBeInTheDocument(),await V(t.getByText(`45 applications, 1 offer, 8 still going`)).toBeInTheDocument(),await V(t.queryByText(`12 of 45 got a call`)).not.toBeInTheDocument(),await V(t.getByText(`4 still waiting · 29 stopped here`)).toBeInTheDocument(),await V(t.getByText(`Your first offer`)).toBeInTheDocument(),await V(t.getByRole(`button`,{name:`Call, 12. See the companies`})).toBeInTheDocument(),await V(t.getByRole(`button`,{name:`Dashboard`})).toHaveAttribute(`aria-current`,`page`)}},J={args:{positions:c()},render:K,play:async({canvasElement:e})=>{let t=W(e);await U.click(t.getByRole(`button`,{name:`Call, 12. See the companies`}));let n=W(e.ownerDocument.body);await V(await n.findByRole(`dialog`,{name:`Call`})).toBeInTheDocument(),await U.click(n.getByRole(`button`,{name:`Close`}))}},Y={args:{positions:c()},render:e=>(0,B.jsx)(R,{...e,startOpen:`interview`}),play:async({canvasElement:e})=>{await V(await W(e.ownerDocument.body).findByRole(`dialog`,{name:`Interview`})).toBeInTheDocument()}},X={args:{positions:o()},render:K,play:async({canvasElement:e})=>{let t=W(e);await V(t.queryByText(`No one has got this far yet`)).toBeNull(),await V(t.queryByText(`Where most stop`)).toBeNull()}},Z={args:{positions:s()},render:K},Q={args:{positions:[]},render:K},$={args:{positions:c()},render:e=>(0,B.jsx)(`div`,{style:{width:320,overflow:`hidden`},children:(0,B.jsx)(R,{...e})})},ge=[`Filled`,`StageRowOpensSheet`,`SheetOpen`,`Thin`,`NobodyPastApplied`,`Empty`,`Narrow320`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    positions: filledPositions()
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: 'How far they get'
    })).toBeInTheDocument();
    await expect(canvas.getByText('45 applications, 1 offer, 8 still going')).toBeInTheDocument();
    await expect(canvas.queryByText('12 of 45 got a call')).not.toBeInTheDocument();
    await expect(canvas.getByText('4 still waiting · 29 stopped here')).toBeInTheDocument();
    await expect(canvas.getByText('Your first offer')).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: 'Call, 12. See the companies'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: 'Dashboard'
    })).toHaveAttribute('aria-current', 'page');
  }
}`,...q.parameters?.docs?.source},description:{story:`45 applications, 1 offer, 8 still going; four stage rows (no connector lines since 2026-11-17), then "Where most stop".`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    positions: filledPositions()
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Call, 12. See the companies'
    }));
    const body = within(canvasElement.ownerDocument.body);
    await expect(await body.findByRole('dialog', {
      name: 'Call'
    })).toBeInTheDocument();
    await userEvent.click(body.getByRole('button', {
      name: 'Close'
    }));
  }
}`,...J.parameters?.docs?.source},description:{story:`A stage row opens that stage's sheet; Close puts the page back.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    positions: filledPositions()
  },
  render: args => <Interactive {...args} startOpen="interview" />,
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement.ownerDocument.body).findByRole('dialog', {
      name: 'Interview'
    })).toBeInTheDocument();
  }
}`,...Y.parameters?.docs?.source},description:{story:`The sheet already open, as after Back from a company's card.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    positions: thinPositions()
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByText('No one has got this far yet')).toBeNull();
    await expect(canvas.queryByText('Where most stop')).toBeNull();
  }
}`,...X.parameters?.docs?.source},description:{story:`Early days: two positions, one call. Applied and Call have bars; Interview and Offer read 0 with no bar; the "stops" card is left out.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    positions: noWinsPositions()
  },
  render
}`,...Z.parameters?.docs?.source},description:{story:`No step has happened and nothing has ended.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    positions: []
  },
  render
}`,...Q.parameters?.docs?.source},description:{story:`Nothing at all: zeros, no NaN. (The Dashboard does not offer this page then.)`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    positions: filledPositions()
  },
  render: args => <div style={{
    width: 320,
    overflow: 'hidden'
  }}>
      <Interactive {...args} />
    </div>
}`,...$.parameters?.docs?.source},description:{story:`320px wide: no sideways scroll, last content above the nav.`,...$.parameters?.docs?.description}}}})))()}_e();export{Q as Empty,q as Filled,$ as Narrow320,Z as NobodyPastApplied,Y as SheetOpen,J as StageRowOpensSheet,X as Thin,ge as __namedExportsOrder,G as default};