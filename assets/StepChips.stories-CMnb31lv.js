import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,r as i}from"./StepChips-xe2Fcq4u.js";import{f as a,l as o,m as s}from"./stepSheet-CTzsNEYB.js";function c({remembered:e=[],width:t=345}){let[n,i]=(0,l.useState)(``);return(0,u.jsxs)(`div`,{style:{width:t,display:`flex`,flexDirection:`column`,gap:16},children:[(0,u.jsx)(r,{chips:o(e),onPick:e=>i(t=>a(t,e))}),(0,u.jsx)(`output`,{"aria-label":`Field`,children:n})]})}var l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{l=t(),i(),s(),u=n(),{expect:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Molecules/Step Chips`,component:r,parameters:{layout:`padded`}},h={render:()=>(0,u.jsx)(c,{}),play:async({canvasElement:e})=>{let t=p(e);await f.click(t.getByRole(`button`,{name:`Call`})),await f.click(t.getByRole(`button`,{name:`Offer`})),await f.click(t.getByRole(`button`,{name:`Offer`})),await d(t.getByLabelText(`Field`)).toHaveTextContent(`Call, Offer, Offer`),await d(t.getByRole(`button`,{name:`Offer`})).not.toHaveAttribute(`aria-pressed`)}},g={render:()=>(0,u.jsx)(c,{width:300,remembered:[`Portfolio review`,`Team lunch`,`Case study`,`A remembered step with an extremely long name that must not break the row`]}),play:async({canvasElement:e})=>{let t=p(e).getAllByRole(`button`);for(let e of t)await d(e.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);await d(t[t.length-1].getBoundingClientRect().right).toBeLessThanOrEqual(e.getBoundingClientRect().right)}},_={args:{chips:[`Call`,`Interview`],disabled:!0,onPick:()=>{}}},v=[`Defaults`,`WithRememberedAndWrapping`,`Disabled`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <Interactive />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Call'
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Offer'
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Offer'
    }));
    await expect(canvas.getByLabelText('Field')).toHaveTextContent('Call, Offer, Offer');
    await expect(canvas.getByRole('button', {
      name: 'Offer'
    })).not.toHaveAttribute('aria-pressed');
  }
}`,...h.parameters?.docs?.source},description:{story:`The four defaults. Tapping fills a field, then adds with ", "; tapping again adds again. No selected state.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <Interactive width={300} remembered={['Portfolio review', 'Team lunch', 'Case study', 'A remembered step with an extremely long name that must not break the row']} />,
  play: async ({
    canvasElement
  }) => {
    const chips = within(canvasElement).getAllByRole('button');
    for (const chip of chips) await expect(chip.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    await expect(chips[chips.length - 1].getBoundingClientRect().right).toBeLessThanOrEqual(canvasElement.getBoundingClientRect().right);
  }
}`,...g.parameters?.docs?.source},description:{story:`Her own names after the defaults wrap onto more lines; a very long one stops at one line.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    chips: ['Call', 'Interview'],
    disabled: true,
    onPick: () => {}
  }
}`,..._.parameters?.docs?.source}}}})))()}y();export{h as Defaults,_ as Disabled,g as WithRememberedAndWrapping,v as __namedExportsOrder,m as default};