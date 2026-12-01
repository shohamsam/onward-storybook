import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./TourCard-DN6yUyXG.js";import{n as i,r as a,t as o}from"./tourFixtures-CkyQTFXK.js";function s(e,t=p){return{args:{content:t[e]},play:async({canvasElement:n})=>{let r=d(n);await l(r.getByRole(`heading`,{name:t[e].spec.title})).toBeInTheDocument();let i=r.getByRole(`img`,{name:`${t[e].spec.position} of ${t[e].spec.total}`});await l(i.firstElementChild.children.length).toBe(t[e].spec.total),await l(n.textContent).not.toContain(`Welcome ·`);let a=n.querySelector(`[data-swipe-hint]`);await l(a!==null).toBe(e<2&&t===p),a&&await l(a.getAttribute(`aria-hidden`)).toBe(`true`);let o=r.getByText(t[e].spec.text);await l(r.queryByRole(`button`,{name:`Show more details`})).toBeNull(),await l(r.queryByRole(`button`,{name:`Show less`})).toBeNull();let s=n.querySelector(`[aria-hidden="true"][inert]`);await l(s).not.toBeNull(),await l((s.textContent??``).trim()).toBe(``),await l(s.compareDocumentPosition(o)&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy(),await l(r.getByRole(`heading`,{name:t[e].spec.title}).compareDocumentPosition(s)&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy(),await u.click(o),await l(r.getByText(t[e].spec.text)).toBeInTheDocument();for(let e of n.querySelectorAll(`button:not([aria-hidden] button)`))await l(e.getBoundingClientRect().height).toBeGreaterThanOrEqual(44)}}}var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),i(),c=t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Components/TourCard`,component:r,parameters:{layout:`centered`},decorators:[e=>(0,c.jsx)(`div`,{style:{width:327,padding:`24px 0`,background:`var(--color-bg-app)`},children:(0,c.jsx)(e,{})})]},p=a(o),m=a({...o,iphoneSafari:!1}),h=a({...o,mode:`settings`}),g={...s(0),play:async e=>{await s(0).play(e),await l(d(e.canvasElement).getByText(`Swipe for the next card`)).toBeInTheDocument(),await l(e.canvasElement.querySelectorAll(`[data-swipe-hint] span`).length).toBe(2)}},_={...s(1),play:async e=>{await s(1).play(e),await l(d(e.canvasElement).getByText(`Swipe left for next, right to go back`)).toBeInTheDocument(),await l(e.canvasElement.querySelectorAll(`[data-swipe-hint] span`).length).toBe(4)}},v={...s(2),play:async({canvasElement:e,args:t})=>{let n=d(e);await l(n.getByText(/Add it any time and you lose nothing\./)).toBeInTheDocument(),await l(e.textContent).not.toContain(`Safari`);let r=n.getByRole(`button`,{name:`Show me how`});await l(r.getBoundingClientRect().height).toBeGreaterThanOrEqual(44),await u.click(r),await l(t.content?.onShowMeHow).toHaveBeenCalledTimes(1)}},y={...s(2,m),play:async({canvasElement:e})=>{await l(d(e).queryByRole(`button`,{name:`Show me how`})).toBeNull(),await l(d(e).getByText(/Add it any time and you lose nothing\./)).toBeInTheDocument()}},b=s(3),x=s(4),S=s(5),C=s(6),w=s(7),T={args:{content:p[8]},play:async({canvasElement:e,args:t})=>{let n=d(e);await l(n.queryByRole(`button`,{name:`Show more details`})).toBeNull(),await l(n.getByText(`Switching phones?`)).toBeInTheDocument(),await u.click(n.getByRole(`button`,{name:`Add a position`})),await u.click(n.getByRole(`button`,{name:`Restore from a backup`})),await l(t.content?.onPrimary).toHaveBeenCalledTimes(1),await l(t.content?.onSecondary).toHaveBeenCalledTimes(1)}},E={args:{content:h[8]},play:async({canvasElement:e,args:t})=>{let n=d(e);await l(n.getByRole(`heading`,{name:`That’s the tour`})).toBeInTheDocument(),await l(n.queryByText(`Restore from a backup`)).toBeNull(),await l(n.queryByText(`Switching phones?`)).toBeNull(),await u.click(n.getByRole(`button`,{name:`Back to Settings`})),await l(t.content?.onSecondary).toHaveBeenCalledTimes(1)}},D={args:{content:p[1]},decorators:[e=>(0,c.jsx)(`div`,{style:{width:272},children:(0,c.jsx)(e,{})})],play:async({canvasElement:e})=>{let t=e.querySelector(`[data-tour-card]`);await l(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},O=[`Card1`,`Card2`,`Card3`,`Card3OtherBrowser`,`Card4`,`Card5`,`Card6`,`Card7`,`Card8`,`Card9FirstRun`,`Card9FromSettings`,`At320`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...card(0),
  play: async ctx => {
    await card(0).play!(ctx);
    await expect(within(ctx.canvasElement).getByText('Swipe for the next card')).toBeInTheDocument();
    await expect(ctx.canvasElement.querySelectorAll('[data-swipe-hint] span').length).toBe(2); // one trail, one button
  }
}`,...g.parameters?.docs?.source},description:{story:`Round 3: the swipe hint (Next only) glides 3 times under the text, with its label. Reduced motion shows it still.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...card(1),
  play: async ctx => {
    await card(1).play!(ctx);
    await expect(within(ctx.canvasElement).getByText('Swipe left for next, right to go back')).toBeInTheDocument();
    await expect(ctx.canvasElement.querySelectorAll('[data-swipe-hint] span').length).toBe(4);
  }
}`,..._.parameters?.docs?.source},description:{story:`Round 3: Next, then a smaller, paler Back, with the two-sided label.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...card(2),
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(/Add it any time and you lose nothing\\./)).toBeInTheDocument();
    await expect(canvasElement.textContent).not.toContain('Safari');
    const how = canvas.getByRole('button', {
      name: 'Show me how'
    });
    await expect(how.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    await userEvent.click(how);
    await expect(args.content?.onShowMeHow).toHaveBeenCalledTimes(1);
  }
}`,...v.parameters?.docs?.source},description:{story:`Card 3 on iPhone Safari: iPhone words plus the extra sentence, and "Show me how" always visible under the text.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...card(2, general),
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole('button', {
      name: 'Show me how'
    })).toBeNull();
    await expect(within(canvasElement).getByText(/Add it any time and you lose nothing\\./)).toBeInTheDocument();
  }
}`,...y.parameters?.docs?.source},description:{story:`Card 3 on Android or another browser: the same words (round 3), no "Show me how".`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`card(3)`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`card(4)`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`card(5)`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`card(6)`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`card(7)`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    content: cards[8]
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole('button', {
      name: 'Show more details'
    })).toBeNull();
    await expect(canvas.getByText('Switching phones?')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Add a position'
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Restore from a backup'
    }));
    await expect(args.content?.onPrimary).toHaveBeenCalledTimes(1);
    await expect(args.content?.onSecondary).toHaveBeenCalledTimes(1);
  }
}`,...T.parameters?.docs?.source},description:{story:`Card 9, the first run: Add a position, "Switching phones?" and Restore from a backup.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    content: fromSettings[8]
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: 'That’s the tour'
    })).toBeInTheDocument();
    await expect(canvas.queryByText('Restore from a backup')).toBeNull();
    await expect(canvas.queryByText('Switching phones?')).toBeNull();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Back to Settings'
    }));
    await expect(args.content?.onSecondary).toHaveBeenCalledTimes(1);
  }
}`,...E.parameters?.docs?.source},description:{story:`Card 9 in the tour opened from Settings: "That's the tour", Add a position, Back to Settings; no Restore.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    content: cards[1]
  },
  decorators: [Story => <div style={{
    width: 272
  }}>
        <Story />
      </div>],
  play: async ({
    canvasElement
  }) => {
    const main = canvasElement.querySelector<HTMLElement>('[data-tour-card]')!;
    await expect(main.scrollWidth).toBeLessThanOrEqual(main.clientWidth);
  }
}`,...D.parameters?.docs?.source},description:{story:`320 wide with a long title: wraps, nothing cut off, buttons stay 44px.`,...D.parameters?.docs?.description}}}})))()}k();export{D as At320,g as Card1,_ as Card2,v as Card3,y as Card3OtherBrowser,b as Card4,x as Card5,S as Card6,C as Card7,w as Card8,T as Card9FirstRun,E as Card9FromSettings,O as __namedExportsOrder,f as default};