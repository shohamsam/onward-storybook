import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,o as i}from"./stackFixtures-DLE0JGwT.js";import{D as a,S as o,a as s,o as c,s as l,t as u}from"./dashboardFixtures-DG5jXcf8.js";import{n as d,t as f}from"./StageSheet-xWjutcdD.js";function p({stage:e,positions:t,onOpenCompany:n}){let[r,o]=(0,m.useState)(!0);return(0,h.jsxs)(`div`,{style:i,children:[(0,h.jsx)(`div`,{style:{padding:24},children:(0,h.jsxs)(`button`,{type:`button`,onClick:()=>o(!0),children:[`Open the `,e,` sheet`]})}),(0,h.jsx)(f,{stage:r?e:null,groups:a(t,e,u),today:u,onOpenCompany:n??(()=>{}),onClose:()=>o(!1)})]})}var m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{m=t(),o(),r(),l(),d(),h=n(),{expect:g,fn:_,userEvent:v,within:y}=__STORYBOOK_MODULE_TEST__,b={title:`Molecules/Stage Sheet`,component:f,parameters:{layout:`fullscreen`}},x={render:()=>(0,h.jsx)(p,{stage:`call`,positions:c()}),play:async({canvasElement:e})=>{let t=y(e.ownerDocument.body);await g(await t.findByRole(`dialog`,{name:`Call`})).toBeInTheDocument(),await g(t.getByText(`12 companies got this far`)).toBeInTheDocument(),await g(t.getByText(`Still here · 1`)).toBeInTheDocument(),await g(t.getByText(`Moved on · 8`)).toBeInTheDocument(),await g(t.getByText(`Stopped here · 3`)).toBeInTheDocument(),await g(t.getByRole(`button`,{name:`Show 4 more`})).toBeInTheDocument()}},S={render:()=>(0,h.jsx)(p,{stage:`applied`,positions:c()}),play:async({canvasElement:e})=>{let t=y(e.ownerDocument.body),n=await t.findByRole(`button`,{name:`Show 25 more`});await v.click(n),await g(t.queryByRole(`button`,{name:/Show .* more/})).toBeInTheDocument(),await g(t.getByText(`45 companies applied`)).toBeInTheDocument()}},C={render:()=>(0,h.jsx)(p,{stage:`offer`,positions:c()}),play:async({canvasElement:e})=>{let t=y(e.ownerDocument.body);await g(await t.findByText(`1 company got this far`)).toBeInTheDocument(),await g(t.queryByText(/Moved on/)).toBeNull(),await g(t.queryByText(/Stopped here/)).toBeNull()}},w={render:()=>(0,h.jsx)(p,{stage:`call`,positions:s()}),play:async({canvasElement:e})=>{let t=y(e.ownerDocument.body);for(let e of[`Rejected`,`Ghosted`,`Withdrawn`,`Position closed`])await g(await t.findByText(e)).toBeInTheDocument()}},T={render:()=>(0,h.jsx)(p,{stage:`interview`,positions:c(),onOpenCompany:_()}),play:async({canvasElement:e})=>{let t=y(e.ownerDocument.body);await v.click((await t.findAllByRole(`button`,{name:/Brightwave|Northloop/}))[0])}},E={render:()=>(0,h.jsx)(`div`,{style:i,children:(0,h.jsx)(f,{stage:null,groups:a([],`call`,u),today:u,onOpenCompany:()=>{},onClose:()=>{}})}),play:async({canvasElement:e})=>{await g(e.ownerDocument.body.querySelector(`[role=dialog]`)).toBeNull()}},D=[`Call`,`ShowMore`,`Offer`,`EndedReasons`,`TapCompany`,`Closed`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <Demo stage="call" positions={filledPositions()} />,
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    await expect(await body.findByRole('dialog', {
      name: 'Call'
    })).toBeInTheDocument();
    await expect(body.getByText('12 companies got this far')).toBeInTheDocument();
    await expect(body.getByText('Still here · 1')).toBeInTheDocument();
    await expect(body.getByText('Moved on · 8')).toBeInTheDocument();
    await expect(body.getByText('Stopped here · 3')).toBeInTheDocument();
    await expect(body.getByRole('button', {
      name: 'Show 4 more'
    })).toBeInTheDocument();
  }
}`,...x.parameters?.docs?.source},description:{story:`Call: one still here, eight moved on (two groups of rows, four shown and "Show 4 more"), three stopped here, faded, with the reason.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <Demo stage="applied" positions={filledPositions()} />,
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    const more = await body.findByRole('button', {
      name: 'Show 25 more'
    }); // 29 stopped here, 4 shown
    await userEvent.click(more);
    await expect(body.queryByRole('button', {
      name: /Show .* more/
    })).toBeInTheDocument(); // Moved on still has 8 hidden
    await expect(body.getByText('45 companies applied')).toBeInTheDocument();
  }
}`,...S.parameters?.docs?.source},description:{story:`"Show N more" opens the rest of a long group in place.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <Demo stage="offer" positions={filledPositions()} />,
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    await expect(await body.findByText('1 company got this far')).toBeInTheDocument();
    await expect(body.queryByText(/Moved on/)).toBeNull();
    await expect(body.queryByText(/Stopped here/)).toBeNull();
  }
}`,...C.parameters?.docs?.source},description:{story:`Offer: one company, still here; no other group is drawn.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <Demo stage="call" positions={endedReasonsPositions()} />,
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    for (const word of ['Rejected', 'Ghosted', 'Withdrawn', 'Position closed']) await expect(await body.findByText(word)).toBeInTheDocument();
  }
}`,...w.parameters?.docs?.source},description:{story:`Every ending word the Archive uses, on the right of a faded row.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <Demo stage="interview" positions={filledPositions()} onOpenCompany={fn()} />,
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click((await body.findAllByRole('button', {
      name: /Brightwave|Northloop/
    }))[0]);
  }
}`,...T.parameters?.docs?.source},description:{story:`Tapping a company hands its row to the app.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => <div style={phoneFrameStyle}>
      <StageSheet stage={null} groups={stageGroups([], 'call', DASH_TODAY)} today={DASH_TODAY} onOpenCompany={() => {}} onClose={() => {}} />
    </div>,
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.ownerDocument.body.querySelector('[role=dialog]')).toBeNull();
  }
}`,...E.parameters?.docs?.source},description:{story:`Closed: nothing is drawn.`,...E.parameters?.docs?.description}}}})))()}O();export{x as Call,E as Closed,w as EndedReasons,C as Offer,S as ShowMore,T as TapCompany,D as __namedExportsOrder,b as default};