import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./HomeScreenNudge-DuJ5UxDf.js";var i,a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),i=t(),{expect:a,fn:o,userEvent:s,within:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components/HomeScreenNudge`,component:r,parameters:{layout:`centered`},args:{onHow:o(),onDismiss:o()},decorators:[e=>(0,i.jsx)(`div`,{style:{width:335,padding:`24px 0`,background:`var(--color-bg-app)`},children:(0,i.jsx)(e,{})})]},u={play:async({canvasElement:e,args:t})=>{let n=c(e);await a(n.getByText(`Add to your Home Screen`)).toBeInTheDocument(),await a(n.getByText(`Your browser may clear Onward after a while away.`)).toBeInTheDocument();for(let e of[`How`,`Not now`])await a(n.getByRole(`button`,{name:e}).getBoundingClientRect().height).toBeGreaterThanOrEqual(44);await s.click(n.getByRole(`button`,{name:`How`})),await s.click(n.getByRole(`button`,{name:`Not now`})),await a(t.onHow).toHaveBeenCalledTimes(1),await a(t.onDismiss).toHaveBeenCalledTimes(1)}},d={decorators:[e=>(0,i.jsx)(`div`,{style:{width:280},children:(0,i.jsx)(e,{})})],play:async({canvasElement:e})=>{let t=e.querySelector(`section`);await a(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},f=[`Default`,`At320`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Add to your Home Screen')).toBeInTheDocument();
    await expect(canvas.getByText('Your browser may clear Onward after a while away.')).toBeInTheDocument();
    for (const name of ['How', 'Not now']) {
      await expect(canvas.getByRole('button', {
        name
      }).getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    }
    await userEvent.click(canvas.getByRole('button', {
      name: 'How'
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Not now'
    }));
    await expect(args.onHow).toHaveBeenCalledTimes(1);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  }
}`,...u.parameters?.docs?.source},description:{story:`Board fr-13: the reminder at 375 wide. How and the x are 44px; the x is named "Not now".`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div style={{
    width: 280
  }}>
        <Story />
      </div>],
  play: async ({
    canvasElement
  }) => {
    const card = canvasElement.querySelector('section') as HTMLElement;
    await expect(card.scrollWidth).toBeLessThanOrEqual(card.clientWidth);
  }
}`,...d.parameters?.docs?.source},description:{story:`320 wide: the buttons wrap under the words instead of squeezing them.`,...d.parameters?.docs?.description}}}})))()}p();export{d as At320,u as Default,f as __namedExportsOrder,l as default};