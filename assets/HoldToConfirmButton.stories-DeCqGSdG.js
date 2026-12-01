import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./HoldToConfirmButton-bEwusmqw.js";var i,a,o,s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),i=t(),{expect:a,fireEvent:o,fn:s,userEvent:c,waitFor:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Molecules/Hold To Confirm Button`,component:r,parameters:{layout:`padded`},decorators:[e=>(0,i.jsx)(`div`,{style:{width:345,padding:24,background:`var(--color-bg-surface)`},children:(0,i.jsx)(e,{})})],args:{label:`Hold to delete everything`,holdingLabel:`Keep holding…`,hint:`Keep holding for 3 seconds. Nothing is deleted until you do.`,doneLabel:`Deleting…`,onConfirm:s(),durationMs:600}},f={},p={play:async({canvasElement:e,args:t})=>{let n=u(e).getByRole(`button`);await o.pointerDown(n,{button:0,pointerType:`touch`}),await l(()=>a(t.onConfirm).toHaveBeenCalledTimes(1),{timeout:2e3}),await a(n).toBeDisabled()}},m={play:async({canvasElement:e,args:t})=>{let n=u(e),r=n.getByRole(`button`);await o.pointerDown(r,{button:0,pointerType:`touch`}),await a(n.getAllByText(`Keep holding…`).length).toBeGreaterThan(0),await o.pointerUp(r,{pointerType:`touch`}),await new Promise(e=>setTimeout(e,900)),await a(t.onConfirm).not.toHaveBeenCalled(),await a(n.getByRole(`status`)).toHaveTextContent(`Keep holding for 3 seconds`)}},h={play:async({canvasElement:e,args:t})=>{let n=u(e);await c.click(n.getByRole(`button`)),await a(t.onConfirm).not.toHaveBeenCalled(),await a(n.getByRole(`status`)).toHaveTextContent(`Keep holding for 3 seconds`)}},g={play:async({canvasElement:e,args:t})=>{let n=u(e).getByRole(`button`);n.focus(),await o.keyDown(n,{key:` `}),await o.keyUp(n,{key:` `}),await new Promise(e=>setTimeout(e,800)),await a(t.onConfirm).not.toHaveBeenCalled(),await o.keyDown(n,{key:` `}),await l(()=>a(t.onConfirm).toHaveBeenCalledTimes(1),{timeout:2e3})}},_=[`Idle`,`HeldLongEnough`,`LetGoEarly`,`TapOnlySaysKeepHolding`,`KeyboardHold`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const button = within(canvasElement).getByRole('button');
    await fireEvent.pointerDown(button, {
      button: 0,
      pointerType: 'touch'
    });
    await waitFor(() => expect(args.onConfirm).toHaveBeenCalledTimes(1), {
      timeout: 2000
    });
    await expect(button).toBeDisabled();
  }
}`,...p.parameters?.docs?.source},description:{story:`Held for the full time: confirms once. (600ms here; 3000ms in the app.)`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');
    await fireEvent.pointerDown(button, {
      button: 0,
      pointerType: 'touch'
    });
    await expect(canvas.getAllByText('Keep holding…').length).toBeGreaterThan(0);
    await fireEvent.pointerUp(button, {
      pointerType: 'touch'
    });
    await new Promise(r => setTimeout(r, 900));
    await expect(args.onConfirm).not.toHaveBeenCalled();
    await expect(canvas.getByRole('status')).toHaveTextContent('Keep holding for 3 seconds');
  }
}`,...m.parameters?.docs?.source},description:{story:`Letting go early does nothing and says to keep holding.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button'));
    await expect(args.onConfirm).not.toHaveBeenCalled();
    await expect(canvas.getByRole('status')).toHaveTextContent('Keep holding for 3 seconds');
  }
}`,...h.parameters?.docs?.source},description:{story:`A plain tap (a click with no hold, as a screen reader's activate sends) only says the hint.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const button = within(canvasElement).getByRole('button');
    button.focus();
    await fireEvent.keyDown(button, {
      key: ' '
    });
    await fireEvent.keyUp(button, {
      key: ' '
    });
    await new Promise(r => setTimeout(r, 800));
    await expect(args.onConfirm).not.toHaveBeenCalled();
    await fireEvent.keyDown(button, {
      key: ' '
    });
    await waitFor(() => expect(args.onConfirm).toHaveBeenCalledTimes(1), {
      timeout: 2000
    });
  }
}`,...g.parameters?.docs?.source},description:{story:`The keyboard route: hold Space; releasing early stops it, holding on confirms. No key press clicks.`,...g.parameters?.docs?.description}}}})))()}v();export{p as HeldLongEnough,f as Idle,g as KeyboardHold,m as LetGoEarly,h as TapOnlySaysKeepHolding,_ as __namedExportsOrder,d as default};