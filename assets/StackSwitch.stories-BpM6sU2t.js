import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./StackSwitch-Cvcm_KjE.js";function a(){let[e,t]=(0,o.useState)(`active`);return(0,s.jsx)(i,{activeCount:3,archivedCount:12,current:e,onChange:t})}var o,s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{o=t(),r(),s=n(),{expect:c,fn:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Molecules/Stack Switch`,component:i,parameters:{layout:`fullscreen`},args:{activeCount:3,archivedCount:12,onChange:l()},decorators:[e=>(0,s.jsx)(`div`,{style:{width:393,background:`var(--color-bg-app)`,paddingBottom:16},children:(0,s.jsx)(e,{})})]},p={args:{current:`active`},play:async({canvasElement:e,args:t})=>{let n=d(e);await c(n.getByRole(`button`,{name:`Active 3`})).toHaveAttribute(`aria-pressed`,`true`),await u.click(n.getByRole(`button`,{name:`Archived 12`})),await c(t.onChange).toHaveBeenCalledWith(`archived`)}},m={args:{current:`archived`}},h={args:{current:`active`,activeCount:0,archivedCount:0},play:async({canvasElement:e})=>{let t=d(e);await c(t.getByRole(`button`,{name:`Active 0`})).toBeInTheDocument(),await c(t.getByRole(`button`,{name:`Archived 0`})).toBeInTheDocument()}},g={render:()=>(0,s.jsx)(a,{}),play:async({canvasElement:e})=>{let t=d(e);await u.click(t.getByRole(`button`,{name:`Archived 12`})),await c(t.getByRole(`button`,{name:`Archived 12`})).toHaveAttribute(`aria-pressed`,`true`)}},_=[`ActiveCurrent`,`ArchivedCurrent`,`BothEmpty`,`Controlled`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    current: 'active'
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', {
      name: 'Active 3'
    })).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Archived 12'
    }));
    await expect(args.onChange).toHaveBeenCalledWith('archived');
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    current: 'archived'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    current: 'active',
    activeCount: 0,
    archivedCount: 0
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
}`,...h.parameters?.docs?.source},description:{story:`Nothing in either: the control still shows, with 0.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <Interactive />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Archived 12'
    }));
    await expect(canvas.getByRole('button', {
      name: 'Archived 12'
    })).toHaveAttribute('aria-pressed', 'true');
  }
}`,...g.parameters?.docs?.source}}}})))()}v();export{p as ActiveCurrent,m as ArchivedCurrent,h as BothEmpty,g as Controlled,_ as __namedExportsOrder,f as default};