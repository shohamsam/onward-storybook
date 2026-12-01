import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./StackScreen-xYEW8yAU.js";import{n as a,o}from"./stackFixtures-DLE0JGwT.js";import{n as s,t as c}from"./AddToHomeScreenSheet-CLbpoXy7.js";function l(){let[e,t]=(0,u.useState)(!0);return(0,d.jsxs)(`div`,{style:o,children:[(0,d.jsx)(i,{records:[]}),(0,d.jsx)(c,{open:e,onClose:()=>t(!1)})]})}var u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{u=t(),s(),r(),a(),d=n(),{expect:f,userEvent:p,waitFor:m,within:h}=__STORYBOOK_MODULE_TEST__,g={title:`Molecules/Add to Home Screen Sheet`,component:c,parameters:{layout:`fullscreen`},args:{open:!0,onClose:()=>{}}},_={render:e=>(0,d.jsxs)(`div`,{style:o,children:[(0,d.jsx)(i,{records:[]}),(0,d.jsx)(c,{...e})]})},v={..._,args:{steps:`android`},play:async({canvasElement:e})=>{let t=h(e.ownerDocument.body);await f(await t.findByText(`Tap ⋮ at the top of Chrome`)).toBeInTheDocument(),await f(t.getByText(`Tap Install`)).toBeInTheDocument()}},y={..._,args:{steps:`general`},play:async({canvasElement:e})=>{let t=h(e.ownerDocument.body);await f(await t.findByText(`Open your browser’s menu`)).toBeInTheDocument()}},b={render:()=>(0,d.jsx)(l,{}),play:async({canvasElement:e})=>{let t=h(e.ownerDocument.body);await p.click(await t.findByRole(`button`,{name:/Got it/})),await m(()=>f(t.queryByRole(`dialog`)).toBeNull())}},x=[`Open`,`AndroidSteps`,`GeneralSteps`,`GotItCloses`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: args => <div style={phoneFrameStyle}>
      <StackScreen records={[]} />
      <AddToHomeScreenSheet {...args} />
    </div>
}`,..._.parameters?.docs?.source},description:{story:`Board settings-09: why, three steps, "Got it" (focused first). The empty Stack stands in as the backdrop.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...Open,
  args: {
    steps: 'android'
  },
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    await expect(await body.findByText('Tap ⋮ at the top of Chrome')).toBeInTheDocument();
    await expect(body.getByText('Tap Install')).toBeInTheDocument();
  }
}`,...v.parameters?.docs?.source},description:{story:"2026-11-26 (`briefs/android-home-screen.md`): Chrome on Android, when Chrome has no install offer.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...Open,
  args: {
    steps: 'general'
  },
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    await expect(await body.findByText('Open your browser’s menu')).toBeInTheDocument();
  }
}`,...y.parameters?.docs?.source},description:{story:`2026-11-26: every other browser (Samsung Internet, Firefox, iPhone Chrome, a computer).`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <Interactive />,
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(await body.findByRole('button', {
      name: /Got it/
    }));
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
  }
}`,...b.parameters?.docs?.source},description:{story:`"Got it" closes the sheet.`,...b.parameters?.docs?.description}}}})))()}S();export{v as AndroidSteps,y as GeneralSteps,b as GotItCloses,_ as Open,x as __namedExportsOrder,g as default};