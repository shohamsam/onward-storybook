import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./StackScreen-xYEW8yAU.js";import{n as a,o}from"./stackFixtures-DLE0JGwT.js";import{n as s,t as c}from"./DeleteEverythingSheet-Dnj0pMI0.js";function l(){let[e,t]=(0,u.useState)(!0);return(0,d.jsxs)(`div`,{style:o,children:[(0,d.jsx)(i,{records:[]}),(0,d.jsx)(c,{open:e,positionCount:24,onClose:()=>t(!1),onDownloadFirst:()=>t(!1),onDelete:()=>!0}),!e&&(0,d.jsx)(`button`,{type:`button`,style:{position:`absolute`,top:8,left:20},onClick:()=>t(!0),children:`Reopen`})]})}var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{u=t(),s(),r(),a(),d=n(),{expect:f,fireEvent:p,fn:m,userEvent:h,waitFor:g,within:_}=__STORYBOOK_MODULE_TEST__,v={title:`Molecules/Delete Everything Sheet`,component:c,parameters:{layout:`fullscreen`},args:{open:!0,positionCount:24,onClose:m(),onDownloadFirst:m(),onDelete:m(()=>!0)},render:e=>(0,d.jsxs)(`div`,{style:o,children:[(0,d.jsx)(i,{records:[]}),(0,d.jsx)(c,{...e})]})},y=e=>_(e.ownerDocument.body),b={play:async({canvasElement:e})=>{let t=await y(e).findByRole(`button`,{name:/Keep my data/});await g(()=>f(t).toHaveFocus()),await f(y(e).getByText(/all 24 positions/)).toBeInTheDocument()}},x={args:{positionCount:1}},S={args:{positionCount:null}},C={play:async({canvasElement:e,args:t})=>{await h.click(await y(e).findByRole(`button`,{name:`Continue`})),await y(e).findByText(`Last check`),await f(y(e).getByRole(`button`,{name:/Hold to delete everything/})).toBeInTheDocument(),await f(t.onDelete).not.toHaveBeenCalled()}},w={play:async({canvasElement:e,args:t})=>{await h.click(await y(e).findByRole(`button`,{name:`Continue`})),await h.click(await y(e).findByRole(`button`,{name:/Can’t hold the button/}));let n=y(e).getByRole(`button`,{name:`Delete everything`});await f(n).toBeDisabled(),await h.type(y(e).getByRole(`textbox`),`delete`),await f(n).toBeEnabled(),await h.click(n),await g(()=>f(t.onDelete).toHaveBeenCalledTimes(1))}},T={args:{onDelete:m(()=>!1)},play:async({canvasElement:e})=>{await h.click(await y(e).findByRole(`button`,{name:`Continue`})),await h.click(await y(e).findByRole(`button`,{name:/Can’t hold the button/})),await h.type(y(e).getByRole(`textbox`),`DELETE`),await h.click(y(e).getByRole(`button`,{name:`Delete everything`})),await y(e).findByText(/Couldn’t delete everything/)}},E={play:async({canvasElement:e,args:t})=>{await h.click(await y(e).findByRole(`button`,{name:`Continue`})),await h.click(await y(e).findByRole(`button`,{name:`Keep my data`})),await f(t.onClose).toHaveBeenCalled(),await f(t.onDelete).not.toHaveBeenCalled()}},D={render:()=>(0,d.jsx)(l,{}),play:async({canvasElement:e})=>{await p.keyDown(e.ownerDocument,{key:`Escape`}),await g(()=>f(y(e).queryByRole(`dialog`)).toBeNull())}},O=[`Step1`,`Step1OnePosition`,`Step1UnknownCount`,`Step2`,`Step2TypedRoute`,`DeleteFailed`,`KeepOnStep2`,`Closable`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const keep = await body(canvasElement).findByRole('button', {
      name: /Keep my data/
    });
    await waitFor(() => expect(keep).toHaveFocus());
    await expect(body(canvasElement).getByText(/all 24 positions/)).toBeInTheDocument();
  }
}`,...b.parameters?.docs?.source},description:{story:`Board settings-05. "Keep my data" is the primary and has focus first.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    positionCount: 1
  }
}`,...x.parameters?.docs?.source},description:{story:`One saved position, and the unreadable store (count unknown).`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    positionCount: null
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    await userEvent.click(await body(canvasElement).findByRole('button', {
      name: 'Continue'
    }));
    await body(canvasElement).findByText('Last check');
    await expect(body(canvasElement).getByRole('button', {
      name: /Hold to delete everything/
    })).toBeInTheDocument();
    await expect(args.onDelete).not.toHaveBeenCalled();
  }
}`,...C.parameters?.docs?.source},description:{story:`Continue opens step 2 (board settings-07); nothing is deleted yet.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    await userEvent.click(await body(canvasElement).findByRole('button', {
      name: 'Continue'
    }));
    await userEvent.click(await body(canvasElement).findByRole('button', {
      name: /Can’t hold the button/
    }));
    const go = body(canvasElement).getByRole('button', {
      name: 'Delete everything'
    });
    await expect(go).toBeDisabled();
    await userEvent.type(body(canvasElement).getByRole('textbox'), 'delete');
    await expect(go).toBeEnabled();
    await userEvent.click(go);
    await waitFor(() => expect(args.onDelete).toHaveBeenCalledTimes(1));
  }
}`,...w.parameters?.docs?.source},description:{story:`The other route, for people who cannot hold: type DELETE, then a plain button. Disabled until the word is right.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    onDelete: fn(() => false)
  },
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(await body(canvasElement).findByRole('button', {
      name: 'Continue'
    }));
    await userEvent.click(await body(canvasElement).findByRole('button', {
      name: /Can’t hold the button/
    }));
    await userEvent.type(body(canvasElement).getByRole('textbox'), 'DELETE');
    await userEvent.click(body(canvasElement).getByRole('button', {
      name: 'Delete everything'
    }));
    await body(canvasElement).findByText(/Couldn’t delete everything/);
  }
}`,...T.parameters?.docs?.source},description:{story:`The deletion failed: the sheet stays open and says so.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    await userEvent.click(await body(canvasElement).findByRole('button', {
      name: 'Continue'
    }));
    await userEvent.click(await body(canvasElement).findByRole('button', {
      name: 'Keep my data'
    }));
    await expect(args.onClose).toHaveBeenCalled();
    await expect(args.onDelete).not.toHaveBeenCalled();
  }
}`,...E.parameters?.docs?.source},description:{story:`"Keep my data" on step 2 closes without deleting.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => <Interactive />,
  play: async ({
    canvasElement
  }) => {
    await fireEvent.keyDown(canvasElement.ownerDocument, {
      key: 'Escape'
    });
    await waitFor(() => expect(body(canvasElement).queryByRole('dialog')).toBeNull());
  }
}`,...D.parameters?.docs?.source},description:{story:`Closable by Escape, the scrim or "Keep my data"; reopen starts at step 1 again.`,...D.parameters?.docs?.description}}}})))()}k();export{D as Closable,T as DeleteFailed,E as KeepOnStep2,b as Step1,x as Step1OnePosition,S as Step1UnknownCount,C as Step2,w as Step2TypedRoute,O as __namedExportsOrder,v as default};