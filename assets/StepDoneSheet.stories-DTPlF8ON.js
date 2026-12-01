import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./StackScreen-xYEW8yAU.js";import{n as i,o as a,r as o}from"./stackFixtures-DLE0JGwT.js";import{n as s,t as c}from"./StepDoneSheet-CfC2ZQbu.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{s(),n(),i(),l=t(),{expect:u,fireEvent:d,fn:f,userEvent:p,waitFor:m,within:h}=__STORYBOOK_MODULE_TEST__,g=`2026-11-04`,_={title:`Molecules/Step Done Sheet`,component:c,parameters:{layout:`fullscreen`},args:{open:!0,mode:`mark`,label:`Home assignment`,today:g,appliedIso:`2026-10-01`,onMarkDone:f(async()=>({ok:!0})),onRemove:f(async()=>({ok:!0})),onClose:f()},render:e=>(0,l.jsxs)(`div`,{style:a,children:[(0,l.jsx)(r,{records:[{...o,defaultExpanded:!0}]}),(0,l.jsx)(c,{...e})]})},v=async()=>h(await h(document.body).findByRole(`dialog`)),y={play:async({args:e})=>{let t=await v();await u(h(document.body).getByRole(`dialog`,{name:`Home assignment happened?`})).toBeInTheDocument(),await u(t.getByLabelText(`When`)).toHaveValue(g),await u(t.getByRole(`button`,{name:`Remove this step`})).toBeEnabled(),await p.click(t.getByRole(`button`,{name:`Mark as done`})),await u(e.onMarkDone).toHaveBeenCalledWith(g)}},b={play:async()=>{let e=await v(),t=h(document.body).getByRole(`dialog`,{name:`Home assignment happened?`});await m(()=>u(t).toHaveFocus()),await u(e.getByLabelText(`When`)).not.toHaveFocus()}},x={play:async({args:e})=>{let t=await v();await d.change(t.getByLabelText(`When`),{target:{value:`2026-11-10`}}),await u(t.getByText(`Ahead of today, so it will show as upcoming.`)).toBeInTheDocument(),await u(t.queryByRole(`button`,{name:`Mark as done`})).toBeNull(),await p.click(t.getByRole(`button`,{name:`Save date`})),await u(e.onMarkDone).toHaveBeenCalledWith(`2026-11-10`)}},S={play:async()=>{let e=await v();await d.change(e.getByLabelText(`When`),{target:{value:`2026-09-15`}}),await u(e.getByText(`That’s before the day you applied.`)).toBeInTheDocument(),await u(e.getByRole(`button`,{name:`Mark as done`})).toBeEnabled()}},C={play:async()=>{let e=await v();await d.change(e.getByLabelText(`When`),{target:{value:``}}),await u(e.getByRole(`button`,{name:`Mark as done`})).toBeDisabled()}},w={args:{defaultSaving:!0},play:async()=>{let e=await v();await u(e.getByRole(`button`,{name:`Mark as done`})).toHaveAttribute(`aria-busy`,`true`),await u(e.getByRole(`button`,{name:`Not now`})).toBeDisabled(),await u(e.getByRole(`button`,{name:`Remove this step`})).toBeDisabled()}},T={args:{defaultError:`save`},play:async()=>{let e=await v();await u(e.getByText(`Couldn’t save that. Nothing was changed, try again.`)).toBeInTheDocument(),await u(e.getByRole(`button`,{name:`Mark as done`})).toBeEnabled()}},E={args:{defaultError:`changed`},play:async()=>{let e=await v();await u(e.getByText(`That step has changed. Nothing was updated.`)).toBeInTheDocument(),await u(e.getByRole(`button`,{name:`Mark as done`})).toBeDisabled()}},D={args:{defaultError:`archived`},play:async()=>{let e=await v();await u(e.getByText(`This position is in the Archive now. Nothing was added.`)).toBeInTheDocument(),await u(e.getByRole(`button`,{name:`Mark as done`})).toBeDisabled(),await u(e.getByRole(`button`,{name:`Remove this step`})).toBeDisabled()}},O={args:{defaultError:`gone`},play:async()=>{let e=await v();await u(e.getByText(`This position is no longer in your saved positions.`)).toBeInTheDocument(),await u(e.getByRole(`button`,{name:`Mark as done`})).toBeDisabled()}},k={args:{mode:`remove`,label:`Interview 2`,dateText:`Oct 28`},play:async({args:e})=>{let t=await v();await u(t.getByText(`Oct 28`)).toBeInTheDocument(),await u(t.queryByLabelText(`When`)).toBeNull(),await u(t.queryByRole(`button`,{name:`Mark as done`})).toBeNull(),await p.click(t.getByRole(`button`,{name:`Remove this step`})),await u(e.onRemove).toHaveBeenCalledTimes(1)}},A={args:{mode:`remove`,label:`Interview 2`,dateText:`Oct 28`,onRemove:f(async()=>({ok:!1,error:`save`}))},play:async()=>{let e=await v();await p.click(e.getByRole(`button`,{name:`Remove this step`})),await m(()=>u(e.getByText(`Couldn’t remove that. Nothing was changed, try again.`)).toBeInTheDocument()),await u(e.getByRole(`button`,{name:`Remove this step`})).toBeEnabled()}},j={args:{mode:`remove`,label:`Offer`,onRemove:f(()=>new Promise(e=>setTimeout(()=>e({ok:!0}),300)))},play:async({args:e})=>{let t=(await v()).getByRole(`button`,{name:`Remove this step`});await p.click(t),await p.click(t),await new Promise(e=>setTimeout(e,400)),await u(e.onRemove).toHaveBeenCalledTimes(1)}},M={args:{label:`A very long step name that someone typed to describe a quite complicated stage`}},N={mode:`upcoming`,label:`Interview 2`,dateText:`Nov 20`,dateIso:`2026-11-20`,onSaveDate:f(async()=>({ok:!0}))},P={args:N,play:async()=>{let e=await v();await u(h(document.body).getByRole(`dialog`,{name:`Interview 2`})).toBeInTheDocument(),await u(e.getByLabelText(`When`)).toHaveValue(`2026-11-20`),await u(e.getByRole(`button`,{name:`Save date`})).toBeDisabled();let t=e.getAllByRole(`button`).map(e=>e.textContent);await u(t.slice(-3)).toEqual([`Save date`,`Remove this step`,`Not now`])}},F={args:N,play:async({args:e})=>{let t=await v();await d.change(t.getByLabelText(`When`),{target:{value:`2026-11-27`}}),await u(t.getByText(`Ahead of today, so it will show as upcoming.`)).toBeInTheDocument(),await u(t.getByRole(`button`,{name:`Save date`})).toBeEnabled(),await p.click(t.getByRole(`button`,{name:`Save date`})),await u(e.onSaveDate).toHaveBeenCalledWith(`2026-11-27`)}},I={args:N,play:async({args:e})=>{let t=await v();await d.change(t.getByLabelText(`When`),{target:{value:`2026-11-02`}}),await u(t.queryByText(`Ahead of today, so it will show as upcoming.`)).toBeNull(),await p.click(t.getByRole(`button`,{name:`Save date`})),await u(e.onSaveDate).toHaveBeenCalledWith(`2026-11-02`)}},L={args:N,play:async()=>{let e=await v();await d.change(e.getByLabelText(`When`),{target:{value:`2026-09-15`}}),await u(e.getByText(`That’s before the day you applied.`)).toBeInTheDocument(),await u(e.getByRole(`button`,{name:`Save date`})).toBeEnabled()}},R={args:N,play:async()=>{let e=await v();await d.change(e.getByLabelText(`When`),{target:{value:``}}),await u(e.getByRole(`button`,{name:`Save date`})).toBeDisabled()}},z={args:{...N,defaultSaving:!0},play:async()=>{let e=await v();await u(e.getByRole(`button`,{name:`Save date`})).toHaveAttribute(`aria-busy`,`true`),await u(e.getByRole(`button`,{name:`Remove this step`})).toBeDisabled(),await u(e.getByRole(`button`,{name:`Not now`})).toBeDisabled()}},B={args:{...N,onSaveDate:f(async()=>({ok:!1,error:`save`}))},play:async()=>{let e=await v();await d.change(e.getByLabelText(`When`),{target:{value:`2026-11-27`}}),await p.click(e.getByRole(`button`,{name:`Save date`})),await m(()=>u(e.getByText(`Couldn’t save that. Nothing was changed, try again.`)).toBeInTheDocument()),await u(e.getByRole(`button`,{name:`Save date`})).toBeEnabled()}},V={args:{...N,defaultError:`changed`},play:async()=>{let e=await v();await d.change(e.getByLabelText(`When`),{target:{value:`2026-11-27`}}),await u(e.getByRole(`button`,{name:`Save date`})).toBeDisabled(),await u(e.getByRole(`button`,{name:`Remove this step`})).toBeEnabled()}},H={args:N,play:async({args:e})=>{let t=await v();await p.click(t.getByRole(`button`,{name:`Remove this step`})),await u(e.onRemove).toHaveBeenCalledTimes(1)}},U={args:{...N,defaultError:`archived`},play:async()=>{let e=await v();await u(e.getByRole(`button`,{name:`Save date`})).toBeDisabled(),await u(e.getByRole(`button`,{name:`Remove this step`})).toBeDisabled()}},W={play:async()=>{let e=await v();await u(e.getByRole(`button`,{name:`Mark as done`})).toBeEnabled(),await u(e.queryByRole(`button`,{name:`Save date`})).toBeNull()}},G={args:{mode:`remove`,label:`Recruiter call`,dateText:`Sep 12`},play:async({args:e})=>{let t=await v();await u(t.getByText(`Sep 12`)).toBeInTheDocument(),await p.click(t.getByRole(`button`,{name:`Remove this step`})),await u(e.onRemove).toHaveBeenCalledTimes(1)}},K=`MarkDone.OpensWithoutDatePicker.MarkDoneFutureDate.MarkDoneBeforeApplied.MarkDoneDateCleared.MarkDoneSaving.MarkDoneSaveFailed.StepChangedElsewhere.ArchivedElsewhere.PositionGone.RemoveOnly.RemoveFailed.DoubleTapRemovesOnce.LongLabel.UpcomingWithDateField.UpcomingSaveDateEnabled.UpcomingEarlyDateMakesItDone.UpcomingBeforeApplied.UpcomingDateCleared.UpcomingSaving.UpcomingSaveFailed.UpcomingChangedElsewhere.UpcomingRemove.UpcomingArchivedElsewhere.MarkDoneButtonToday.RemoveImportedStep`.split(`.`),y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  play: async ({
    args
  }) => {
    const d = await dialog();
    await expect(within(document.body).getByRole('dialog', {
      name: 'Home assignment happened?'
    })).toBeInTheDocument();
    await expect(d.getByLabelText('When')).toHaveValue(TODAY);
    await expect(d.getByRole('button', {
      name: 'Remove this step'
    })).toBeEnabled();
    await userEvent.click(d.getByRole('button', {
      name: 'Mark as done'
    }));
    await expect(args.onMarkDone).toHaveBeenCalledWith(TODAY);
  }
}`,...y.parameters?.docs?.source},description:{story:`A planned row opens "<Label> happened?": When (today), "Mark as done", "Not now", and "Remove this
step" below the pair. Focus goes into the sheet.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  play: async () => {
    const d = await dialog();
    const sheet = within(document.body).getByRole('dialog', {
      name: 'Home assignment happened?'
    });
    await waitFor(() => expect(sheet).toHaveFocus());
    await expect(d.getByLabelText('When')).not.toHaveFocus();
  }
}`,...b.parameters?.docs?.source},description:{story:`The sheet opens with focus on the sheet itself, not the date field, so the phone's date picker
doesn't pop open over it (Shoham 2026-11-11: she often opens it only to remove the step).`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  play: async ({
    args
  }) => {
    const d = await dialog();
    await fireEvent.change(d.getByLabelText('When'), {
      target: {
        value: '2026-11-10'
      }
    });
    await expect(d.getByText('Ahead of today, so it will show as upcoming.')).toBeInTheDocument();
    // 2026-11-11: the main button says what it does for a future day.
    await expect(d.queryByRole('button', {
      name: 'Mark as done'
    })).toBeNull();
    await userEvent.click(d.getByRole('button', {
      name: 'Save date'
    }));
    await expect(args.onMarkDone).toHaveBeenCalledWith('2026-11-10');
  }
}`,...x.parameters?.docs?.source},description:{story:`A future day is allowed, says the step will show as upcoming, and the main button reads "Save date".`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  play: async () => {
    const d = await dialog();
    await fireEvent.change(d.getByLabelText('When'), {
      target: {
        value: '2026-09-15'
      }
    });
    await expect(d.getByText('That’s before the day you applied.')).toBeInTheDocument();
    await expect(d.getByRole('button', {
      name: 'Mark as done'
    })).toBeEnabled();
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  play: async () => {
    const d = await dialog();
    await fireEvent.change(d.getByLabelText('When'), {
      target: {
        value: ''
      }
    });
    await expect(d.getByRole('button', {
      name: 'Mark as done'
    })).toBeDisabled();
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    defaultSaving: true
  },
  play: async () => {
    const d = await dialog();
    await expect(d.getByRole('button', {
      name: 'Mark as done'
    })).toHaveAttribute('aria-busy', 'true');
    await expect(d.getByRole('button', {
      name: 'Not now'
    })).toBeDisabled();
    await expect(d.getByRole('button', {
      name: 'Remove this step'
    })).toBeDisabled();
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    defaultError: 'save'
  },
  play: async () => {
    const d = await dialog();
    await expect(d.getByText('Couldn’t save that. Nothing was changed, try again.')).toBeInTheDocument();
    await expect(d.getByRole('button', {
      name: 'Mark as done'
    })).toBeEnabled();
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    defaultError: 'changed'
  },
  play: async () => {
    const d = await dialog();
    await expect(d.getByText('That step has changed. Nothing was updated.')).toBeInTheDocument();
    await expect(d.getByRole('button', {
      name: 'Mark as done'
    })).toBeDisabled();
  }
}`,...E.parameters?.docs?.source},description:{story:`The step was done or removed in another tab.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    defaultError: 'archived'
  },
  play: async () => {
    const d = await dialog();
    await expect(d.getByText('This position is in the Archive now. Nothing was added.')).toBeInTheDocument();
    await expect(d.getByRole('button', {
      name: 'Mark as done'
    })).toBeDisabled();
    await expect(d.getByRole('button', {
      name: 'Remove this step'
    })).toBeDisabled();
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    defaultError: 'gone'
  },
  play: async () => {
    const d = await dialog();
    await expect(d.getByText('This position is no longer in your saved positions.')).toBeInTheDocument();
    await expect(d.getByRole('button', {
      name: 'Mark as done'
    })).toBeDisabled();
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    mode: 'remove',
    label: 'Interview 2',
    dateText: 'Oct 28'
  },
  play: async ({
    args
  }) => {
    const d = await dialog();
    await expect(d.getByText('Oct 28')).toBeInTheDocument();
    await expect(d.queryByLabelText('When')).toBeNull();
    await expect(d.queryByRole('button', {
      name: 'Mark as done'
    })).toBeNull();
    await userEvent.click(d.getByRole('button', {
      name: 'Remove this step'
    }));
    await expect(args.onRemove).toHaveBeenCalledTimes(1);
  }
}`,...k.parameters?.docs?.source},description:{story:`A done or upcoming row the app added: title is the label, the date is the line, only "Remove this
step" and "Not now".`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    mode: 'remove',
    label: 'Interview 2',
    dateText: 'Oct 28',
    onRemove: fn(async (): Promise<StepDoneOutcome> => ({
      ok: false,
      error: 'save'
    }))
  },
  play: async () => {
    const d = await dialog();
    await userEvent.click(d.getByRole('button', {
      name: 'Remove this step'
    }));
    await waitFor(() => expect(d.getByText('Couldn’t remove that. Nothing was changed, try again.')).toBeInTheDocument());
    await expect(d.getByRole('button', {
      name: 'Remove this step'
    })).toBeEnabled();
  }
}`,...A.parameters?.docs?.source},description:{story:`A failed remove says so (not the save line) and the sheet stays.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    mode: 'remove',
    label: 'Offer',
    onRemove: fn(() => new Promise<StepDoneOutcome>(resolve => setTimeout(() => resolve({
      ok: true
    }), 300)))
  },
  play: async ({
    args
  }) => {
    const d = await dialog();
    const remove = d.getByRole('button', {
      name: 'Remove this step'
    });
    await userEvent.click(remove);
    await userEvent.click(remove);
    await new Promise(r => setTimeout(r, 400));
    await expect(args.onRemove).toHaveBeenCalledTimes(1);
  }
}`,...j.parameters?.docs?.source},description:{story:`Two quick taps remove once.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'A very long step name that someone typed to describe a quite complicated stage'
  }
}`,...M.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: upcoming,
  play: async () => {
    const d = await dialog();
    await expect(within(document.body).getByRole('dialog', {
      name: 'Interview 2'
    })).toBeInTheDocument();
    await expect(d.getByLabelText('When')).toHaveValue('2026-11-20');
    await expect(d.getByRole('button', {
      name: 'Save date'
    })).toBeDisabled();
    const names = d.getAllByRole('button').map(b => b.textContent);
    await expect(names.slice(-3)).toEqual(['Save date', 'Remove this step', 'Not now']);
  }
}`,...P.parameters?.docs?.source},description:{story:`A step dated after today: title, the date field with its date, "Save date" (off: same date),
"Remove this step", "Not now".`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: upcoming,
  play: async ({
    args
  }) => {
    const d = await dialog();
    await fireEvent.change(d.getByLabelText('When'), {
      target: {
        value: '2026-11-27'
      }
    });
    await expect(d.getByText('Ahead of today, so it will show as upcoming.')).toBeInTheDocument();
    await expect(d.getByRole('button', {
      name: 'Save date'
    })).toBeEnabled();
    await userEvent.click(d.getByRole('button', {
      name: 'Save date'
    }));
    await expect(args.onSaveDate).toHaveBeenCalledWith('2026-11-27');
  }
}`,...F.parameters?.docs?.source},description:{story:`A later date is allowed (still upcoming) and says so; "Save date" turns on.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: upcoming,
  play: async ({
    args
  }) => {
    const d = await dialog();
    await fireEvent.change(d.getByLabelText('When'), {
      target: {
        value: '2026-11-02'
      }
    });
    await expect(d.queryByText('Ahead of today, so it will show as upcoming.')).toBeNull();
    await userEvent.click(d.getByRole('button', {
      name: 'Save date'
    }));
    await expect(args.onSaveDate).toHaveBeenCalledWith('2026-11-02');
  }
}`,...I.parameters?.docs?.source},description:{story:`Today or earlier is allowed too: the step becomes a done step (it happened early). No note for it
(no copy exists), and the button is still "Save date".`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: upcoming,
  play: async () => {
    const d = await dialog();
    await fireEvent.change(d.getByLabelText('When'), {
      target: {
        value: '2026-09-15'
      }
    });
    await expect(d.getByText('That’s before the day you applied.')).toBeInTheDocument();
    await expect(d.getByRole('button', {
      name: 'Save date'
    })).toBeEnabled();
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: upcoming,
  play: async () => {
    const d = await dialog();
    await fireEvent.change(d.getByLabelText('When'), {
      target: {
        value: ''
      }
    });
    await expect(d.getByRole('button', {
      name: 'Save date'
    })).toBeDisabled();
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    ...upcoming,
    defaultSaving: true
  },
  play: async () => {
    const d = await dialog();
    await expect(d.getByRole('button', {
      name: 'Save date'
    })).toHaveAttribute('aria-busy', 'true');
    await expect(d.getByRole('button', {
      name: 'Remove this step'
    })).toBeDisabled();
    await expect(d.getByRole('button', {
      name: 'Not now'
    })).toBeDisabled();
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    ...upcoming,
    onSaveDate: fn(async (): Promise<StepDoneOutcome> => ({
      ok: false,
      error: 'save'
    }))
  },
  play: async () => {
    const d = await dialog();
    await fireEvent.change(d.getByLabelText('When'), {
      target: {
        value: '2026-11-27'
      }
    });
    await userEvent.click(d.getByRole('button', {
      name: 'Save date'
    }));
    await waitFor(() => expect(d.getByText('Couldn’t save that. Nothing was changed, try again.')).toBeInTheDocument());
    await expect(d.getByRole('button', {
      name: 'Save date'
    })).toBeEnabled();
  }
}`,...B.parameters?.docs?.source},description:{story:`The save failed: the line shows, the sheet stays, and trying again is possible.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    ...upcoming,
    defaultError: 'changed'
  },
  play: async () => {
    const d = await dialog();
    await fireEvent.change(d.getByLabelText('When'), {
      target: {
        value: '2026-11-27'
      }
    });
    await expect(d.getByRole('button', {
      name: 'Save date'
    })).toBeDisabled();
    await expect(d.getByRole('button', {
      name: 'Remove this step'
    })).toBeEnabled();
  }
}`,...V.parameters?.docs?.source},description:{story:`The step was changed or removed elsewhere: saving is off, removing is still allowed.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: upcoming,
  play: async ({
    args
  }) => {
    const d = await dialog();
    await userEvent.click(d.getByRole('button', {
      name: 'Remove this step'
    }));
    await expect(args.onRemove).toHaveBeenCalledTimes(1);
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    ...upcoming,
    defaultError: 'archived'
  },
  play: async () => {
    const d = await dialog();
    await expect(d.getByRole('button', {
      name: 'Save date'
    })).toBeDisabled();
    await expect(d.getByRole('button', {
      name: 'Remove this step'
    })).toBeDisabled();
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  play: async () => {
    const d = await dialog();
    await expect(d.getByRole('button', {
      name: 'Mark as done'
    })).toBeEnabled();
    await expect(d.queryByRole('button', {
      name: 'Save date'
    })).toBeNull();
  }
}`,...W.parameters?.docs?.source},description:{story:`A planned step: today (or earlier) keeps "Mark as done" with its check.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    mode: 'remove',
    label: 'Recruiter call',
    dateText: 'Sep 12'
  },
  play: async ({
    args
  }) => {
    const d = await dialog();
    await expect(d.getByText('Sep 12')).toBeInTheDocument();
    await userEvent.click(d.getByRole('button', {
      name: 'Remove this step'
    }));
    await expect(args.onRemove).toHaveBeenCalledTimes(1);
  }
}`,...G.parameters?.docs?.source},description:{story:`An imported done step opens this same remove sheet (title, date line, "Remove this step", "Not now").
The Undo is shown in "Step edit flow".`,...G.parameters?.docs?.description}}}})))()}q();export{D as ArchivedElsewhere,j as DoubleTapRemovesOnce,M as LongLabel,y as MarkDone,S as MarkDoneBeforeApplied,W as MarkDoneButtonToday,C as MarkDoneDateCleared,x as MarkDoneFutureDate,T as MarkDoneSaveFailed,w as MarkDoneSaving,b as OpensWithoutDatePicker,O as PositionGone,A as RemoveFailed,G as RemoveImportedStep,k as RemoveOnly,E as StepChangedElsewhere,U as UpcomingArchivedElsewhere,L as UpcomingBeforeApplied,V as UpcomingChangedElsewhere,R as UpcomingDateCleared,I as UpcomingEarlyDateMakesItDone,H as UpcomingRemove,F as UpcomingSaveDateEnabled,B as UpcomingSaveFailed,z as UpcomingSaving,P as UpcomingWithDateField,K as __namedExportsOrder,_ as default};