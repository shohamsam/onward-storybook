import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{S as n,b as r,m as i,n as a,o,p as s,s as c,t as l}from"./dashboardFixtures-DG5jXcf8.js";import{n as u,t as d}from"./FlowChart-D3monPuA.js";var f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),c(),u(),f=t(),{expect:p,within:m}=__STORYBOOK_MODULE_TEST__,h=({width:e,children:t})=>(0,f.jsx)(`div`,{style:{width:e,boxSizing:`border-box`,padding:20,background:`var(--color-bg-surface)`,borderRadius:`var(--radius-chip)`},children:t}),g={title:`Molecules/Flow Chart`,component:d,parameters:{layout:`centered`},decorators:[e=>(0,f.jsx)(h,{width:335,children:(0,f.jsx)(e,{})})]},_={args:{counts:r(o(),l)},play:async({canvasElement:e})=>{await p(m(e).getByRole(`img`,{name:`45 applied, 12 got a call, 8 got an interview, 1 got an offer. 37 ended along the way.`})).toBeInTheDocument()}},v={args:{counts:r(i(),l)},play:async({canvasElement:e})=>{await p(m(e).getByRole(`img`,{name:`2 applied, 0 got a call, 0 got an interview, 0 got an offer.`})).toBeInTheDocument()}},y={args:{counts:r(a(),l)}},b={args:{counts:r(s(),l)}},x={args:{counts:r(o(),l)},decorators:[e=>(0,f.jsx)(h,{width:280,children:(0,f.jsx)(e,{})})]},S={args:{counts:r([],l)}},C=[`Filled`,`NobodyPastApplied`,`AllEnded`,`TwoHundred`,`Narrow`,`Empty`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    counts: funnelCounts(filledPositions(), DASH_TODAY)
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole('img', {
      name: '45 applied, 12 got a call, 8 got an interview, 1 got an offer. 37 ended along the way.'
    })).toBeInTheDocument();
  }
}`,..._.parameters?.docs?.source},description:{story:`45 applied, 12 got a call, 8 an interview, 1 an offer, 37 ended. Square bars; the ribbons meet them flush.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    counts: funnelCounts(noWinsPositions(), DASH_TODAY)
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole('img', {
      name: '2 applied, 0 got a call, 0 got an interview, 0 got an offer.'
    })).toBeInTheDocument();
  }
}`,...v.parameters?.docs?.source},description:{story:`Nothing has gone past applying: the later bars are thin with a 0 chip, no ribbons into them.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    counts: funnelCounts(allEndedPositions(), DASH_TODAY)
  }
}`,...y.parameters?.docs?.source},description:{story:`Everything has ended: no "still going" remainder on the Applied bar.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    counts: funnelCounts(manyPositions(), DASH_TODAY)
  }
}`,...b.parameters?.docs?.source},description:{story:`200 positions: three-digit chips still fit between the bars.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    counts: funnelCounts(filledPositions(), DASH_TODAY)
  },
  decorators: [Story => <Card width={280}><Story /></Card>]
}`,...x.parameters?.docs?.source},description:{story:`The narrowest card (a 320px phone: 320 less the two 20px page margins and the 20px card padding).`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    counts: funnelCounts([], DASH_TODAY)
  }
}`,...S.parameters?.docs?.source},description:{story:`No positions at all: nothing divides by zero (the Dashboard never shows this card then).`,...S.parameters?.docs?.description}}}})))()}w();export{y as AllEnded,S as Empty,_ as Filled,x as Narrow,v as NobodyPastApplied,b as TwoHundred,C as __namedExportsOrder,g as default};