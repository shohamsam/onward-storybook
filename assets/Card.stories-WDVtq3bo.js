import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./Card-7mgX5idn.js";import{a as ee,n as te,r as ne,t as re}from"./logoFixtures-BglSk4-C.js";async function ie(e,t,n){let r=e.querySelector(`[data-stage]`);await a(r.dataset.stage).toBe(t),await a(s(e).getByText(n)).toBeInTheDocument(),await a(getComputedStyle(r).backgroundImage).toContain(`linear-gradient`),await a(getComputedStyle(r).boxShadow).not.toBe(`none`),await a(getComputedStyle(r).borderTopWidth).toBe(`0px`),await a(s(e).getByRole(`button`,{name:`Show more details`})).toBeInTheDocument()}var i,a,ae,o,s,oe,c,l,u,d,se,ce,le,ue,f,p,m,h,de,fe,g,_,v,y,b,x,S,C,w,pe,T,E,D,O,k,A,j,M,N,P,me,F,I,L,R,z,B,V,he,H,U,W,G,K,q,J,Y,X,Z,ge,_e,ve,ye,be,xe,Se,Ce,we,Te,Ee,De,Q,Oe,ke,Ae,$,je;function Me(){return(Me=e((()=>{n(),ee(),i=t(),{expect:a,fn:ae,userEvent:o,within:s}=__STORYBOOK_MODULE_TEST__,oe={title:`Molecules/Card`,component:r,parameters:{layout:`padded`}},c={args:{companyName:`Northwind Labs`,role:`Product Designer (UI UX)`,stageLabel:`Second interview`,totalSteps:6,currentStep:3,signalState:`matched`,location:`Tel Aviv, Example St`,officeDays:`Mon, Wed`}},l={args:{...c.args,logoUrl:te}},u={args:{...c.args,logoUrl:ne}},d={args:{...c.args,logoUrl:re,logoTone:`light`}},se={args:{...c.args}},ce={args:{...c.args,showDepthEffect:!1}},le={args:{companyName:`Acme Corp`,role:`Senior Product Designer`,stageLabel:`Initial call`,totalSteps:5,currentStep:1,signalState:`lowball`,location:`Remote`,officeDays:`No in-office days`}},ue={args:{...c.args,companyName:`A Very Long Company Name That Wraps`,role:`An Equally Long Role Title To Stress-Test The Layout`}},f={args:{...c.args,location:`Remote, anywhere in the European Union`,officeDays:`No in-office days`},decorators:[e=>(0,i.jsx)(`div`,{style:{width:320},children:(0,i.jsx)(e,{})})]},p={...c.args,compensationAsked:`35k - 37k`,signalLabel:`Close`,signalState:`close`,contacts:{hr:{name:`Noa Example`,email:`noa@northwind.example`,phone:`050-000-0000`},hiringManager:{name:`Eli Sample`,email:`eli@northwind.example`}},pipeline:[{label:`Initial call`,date:`Sep 15`,state:`done`},{label:`First interview`,date:`Sep 22`,state:`done`},{label:`Second interview`,date:`Oct 8`,state:`current`},{label:`Home assignment`,state:`upcoming`},{label:`Offer`,state:`upcoming`}],appliedDate:`Sep 15, 2026`,howAppliedIndex:1,notes:`Recruiter said the team is growing steadily this year. Made-up note for the sample card.`,defaultExpanded:!0},m={args:p},h={args:{...p,location:`Remote, anywhere in the European Union`,officeDays:`No in-office days`},decorators:f.decorators},de={args:{...p,termination:{reason:`Rejected`,feedback:`Recruiter said they went with someone with more B2B SaaS experience.`}}},fe={args:{...p,companyName:`Acme Corp`,role:`Senior Product Designer`,compensationAsked:`28k - 30k`,signalState:`none`,signalLabel:`No offer yet`,pipeline:[{label:`Initial call`,date:`Oct 1`,state:`current`},{label:`First interview`,state:`upcoming`}],notes:void 0}},g={...p,companyName:`Quillfeather Labs`,role:`Product Designer`,signalState:`none`,signalLabel:void 0,pipeline:[{label:`Applied`,date:`Sep 2`,state:`done`},{label:`Recruiter call`,date:`Sep 9`,state:`done`},{label:`First interview`,date:`Sep 18`,state:`current`},{label:`Home assignment`,state:`upcoming`},{label:`Offer`,state:`upcoming`}],pipelineReached:`First interview`,termination:{reason:`Rejected`,feedback:`They went with someone who had more experience in regulated products.`},onRestore:()=>{},onOpenLink:()=>{}},_={args:g},v={args:{...g,onOpenLink:void 0}},y={args:{companyName:`Tessellate`,role:``,stageLabel:`No stages yet`,totalSteps:1,currentStep:0,signalState:`none`,location:``,officeDays:``,appliedDate:`Aug 14, 2026`,termination:{reason:`Ghosted`},defaultExpanded:!0,onRestore:()=>{}}},b={args:{...g,companyName:`Brightloom Hydroponic & Vertical Farming Infrastructure Holdings International`,role:`Principal Product Designer, Design Systems & Developer Experience Platform`,termination:{reason:`Position closed`,feedback:`The recruiter wrote that the opening was withdrawn internally and that there was no timeline for reopening it, but that they would keep my details on file.`}}},x={args:{...c.args,unreadable:{copyText:`{
  "id": "broken",
  "role": "no company here"
}`}}},S={args:{...c.args,unreadable:{copyText:``,copyable:!1}}},C={args:{...p,howAppliedIndex:void 0}},w={args:{...c.args,location:``,officeDays:``}},pe={args:{...p,location:``,officeDays:``}},T={args:{...c.args,officeDays:``}},E={args:{...g,restoreUnavailable:!0}},D={args:{...p,onOpenLink:()=>{},editUnavailable:!0,archiveUnavailable:!0}},O={args:{...p,onOpenLink:()=>{},onEdit:()=>{},onArchive:()=>{}}},k={args:{...p,onOpenLink:void 0}},A={args:{...p,onOpenLink:()=>{},onEdit:()=>{},onArchive:()=>{},hasDraft:!0},play:async({canvasElement:e})=>{let t=s(e).getByRole(`button`,{name:`Continue editing, not saved yet`});await a(t).toHaveTextContent(`Continue editing`),await a(s(e).queryByRole(`button`,{name:`Edit`})).toBeNull()}},j={args:{...p,onOpenLink:()=>{},onEdit:()=>{},onArchive:()=>{}},play:async({canvasElement:e})=>{await a(s(e).getByRole(`button`,{name:`Edit`})).toBeEnabled()}},M={args:{...p,officeDays:`Hybrid`,onOpenLink:()=>{},onEdit:()=>{},onArchive:()=>{}}},N={args:{...g,onEdit:()=>{}},play:async({canvasElement:e})=>{let t=s(e).getAllByRole(`button`).map(e=>e.textContent).slice(-4);await a(t).toEqual([`Show less`,`Edit`,`Open original link`,`Restore to stack`])}},P={args:{...g,onEdit:()=>{},hasDraft:!0},play:async({canvasElement:e})=>{await a(s(e).getByRole(`button`,{name:`Continue editing, not saved yet`})).toBeEnabled()}},me={args:{...g,editUnavailable:!0},play:async({canvasElement:e})=>{await a(s(e).getByRole(`button`,{name:`Edit`})).toBeDisabled()}},F={...p,companyName:`Alder Works`,role:`Product Designer`,stageLabel:`Interview 1`,totalSteps:6,currentStep:3,pipeline:[{label:`Applied`,date:`Sep 10`,state:`done`},{label:`Recruiter call`,date:`Sep 12`,state:`done`},{label:`Interview 1`,date:`Oct 2`,state:`done`,eventId:`ev-1`},{label:`Interview 2`,date:`Nov 12`,state:`upcoming`,eventId:`ev-2`},{label:`Home assignment`,state:`planned`,eventId:`ev-3`},{label:`Portfolio review`,state:`planned`,eventId:`ev-4`}],onAddStep:ae(),onAdvanceStep:ae()},I={args:F,play:async({args:e,canvasElement:t})=>{let n=s(t);await a(n.getByText(`Hiring process`)).toBeInTheDocument(),await a(n.queryByText(`Pipeline`)).toBeNull();for(let e of[`Interview 1`,`Interview 2`,`Home assignment, planned. Opens a sheet.`,`Portfolio review, planned. Opens a sheet.`])await a(n.getByRole(`button`,{name:RegExp(`^${e.replace(`.`,`\\.`)}`)})).toBeInTheDocument();await a(n.queryByRole(`button`,{name:/^Applied/})).toBeNull(),await a(n.queryByRole(`button`,{name:/^Recruiter call/})).toBeNull(),await o.click(n.getByRole(`button`,{name:/^Home assignment, planned/})),await a(e.onAdvanceStep).toHaveBeenCalledWith(4);let r=n.getByRole(`button`,{name:`Add a step`});await a(r.getBoundingClientRect().height).toBeGreaterThanOrEqual(44),await o.click(r),await a(e.onAddStep).toHaveBeenCalledTimes(1)}},L={args:{...F,stageLabel:`No stages yet`,totalSteps:1,currentStep:0,pipeline:void 0,appliedDate:void 0,notes:void 0,contacts:void 0,compensationAsked:void 0},play:async({canvasElement:e})=>{let t=s(e);await a(t.getByText(`Hiring process`)).toBeInTheDocument(),await a(t.getByRole(`button`,{name:`Add a step`})).toBeEnabled()}},R={args:{...F,stepsUnavailable:!0},play:async({canvasElement:e})=>{let t=s(e);await a(t.getByRole(`button`,{name:`Add a step`})).toBeDisabled(),await a(t.queryByRole(`button`,{name:/planned/})).toBeNull()}},z={args:{...F,onAddStep:void 0,onAdvanceStep:void 0},play:async({canvasElement:e})=>{await a(s(e).queryByRole(`button`,{name:`Add a step`})).toBeNull()}},B={args:{...g,onAddStep:ae(),onAdvanceStep:ae()},play:async({canvasElement:e})=>{let t=s(e);await a(t.getByText(`Hiring process · reached First interview`)).toBeInTheDocument(),await a(t.queryByRole(`button`,{name:`Add a step`})).toBeNull()}},V={args:{...F,pipeline:[...F.pipeline.slice(0,4),{label:`Meet the whole extended product leadership team for an informal conversation about the role and the roadmap`,state:`planned`,eventId:`ev-9`}]}},he={...F,onAddStep:void 0,onAdvanceStep:void 0},H={name:`Expanded progress bar: hidden (today)`,args:he,play:async({canvasElement:e})=>{await a(s(e).getAllByText(`Interview 1`)).toHaveLength(1)}},U={name:`Expanded progress bar: visible (mock)`,args:{...he,showProgressBarWhenExpanded:!0},play:async({canvasElement:e})=>{await a(s(e).getAllByText(`Interview 1`)).toHaveLength(2)}},W={name:`Expanded progress bar: compare (today | mock)`,parameters:{layout:`fullscreen`},render:e=>(0,i.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, minmax(0, 1fr))`,gap:`var(--spacing-section-gap)`,padding:`var(--spacing-section-gap)`,alignItems:`start`},children:[(0,i.jsx)(r,{...e,showProgressBarWhenExpanded:!1}),(0,i.jsx)(r,{...e,showProgressBarWhenExpanded:!0})]}),args:he},G={companyName:`Lumen Works`,role:`Product Designer`,signalState:`matched`,location:`Tel Aviv`,officeDays:`Hybrid`,totalSteps:6},K={args:{...G,stageLabel:`Applied`,currentStep:1,stage:`applied`,signalState:`lowball`},play:({canvasElement:e})=>ie(e,`applied`,`1 of 6`)},q={args:{...G,companyName:`Fernhill Studio`,role:`UX Designer`,stageLabel:`Recruiter call`,currentStep:2,stage:`call`,signalState:`close`},play:({canvasElement:e})=>ie(e,`call`,`2 of 6`)},J={args:{...G,companyName:`Harbor and Co`,role:`Senior UX Designer`,stageLabel:`Second interview`,currentStep:3,stage:`interview`,signalState:`close`},play:({canvasElement:e})=>ie(e,`interview`,`3 of 6`)},Y={args:{...G,stageLabel:`Home assignment`,currentStep:4,stage:`assignment`},play:({canvasElement:e})=>ie(e,`assignment`,`4 of 6`)},X={args:{...G,companyName:`Oakline`,role:`Design Lead`,stageLabel:`Offer`,currentStep:6,stage:`offer`,officeDays:`Remote`},play:({canvasElement:e})=>ie(e,`offer`,`6 of 6`)},Z={args:{...G,stageLabel:`Recruiter call`,currentStep:2},play:({canvasElement:e})=>ie(e,`call`,`2 of 6`)},ge={args:{companyName:`Acme Corp`,role:`Senior Product Designer`,stageLabel:`No stages yet`,totalSteps:1,currentStep:0,signalState:`none`,location:``,officeDays:``},play:async({canvasElement:e})=>{await a(e.querySelector(`[data-stage]`).dataset.stage).toBe(`applied`),await a(s(e).queryByText(/ of /)).toBeNull()}},_e={args:{...G,stageLabel:`Meeting with the whole product team and the design lead`,currentStep:3,stage:`interview`},decorators:[e=>(0,i.jsx)(`div`,{style:{width:320},children:(0,i.jsx)(e,{})})]},ve={args:{...G,stageLabel:`Second interview`,currentStep:3,stage:`interview`,onRestore:ae(),defaultExpanded:!1},play:async({canvasElement:e})=>{await a(e.querySelector(`[data-stage]`).dataset.stage).toBe(`ended`)}},ye={args:{...p,stageLabel:`Home assignment`,currentStep:4,stage:`assignment`,defaultExpanded:!0},play:async({canvasElement:e})=>{let t=e.querySelector(`[data-stage]`);await a(t.dataset.stage).toBe(`assignment`),await a(getComputedStyle(t).backgroundImage).toContain(`linear-gradient`),await a(s(e).getByRole(`button`,{name:`Show less`})).toBeInTheDocument()}},be={args:{...p,stageLabel:`Home assignment`,currentStep:4,stage:`assignment`,defaultExpanded:!0,showProgressBarWhenExpanded:!0}},xe={render:()=>(0,i.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--spacing-stack-gap)`,width:353},children:[[[`applied`,`Applied`,1],[`call`,`Recruiter call`,2],[`interview`,`Interview`,3],[`assignment`,`Home assignment`,4],[`offer`,`Offer`,6]].map(([e,t,n])=>(0,i.jsx)(r,{...G,companyName:t,stageLabel:t,currentStep:n,stage:e,showDepthEffect:!1},e)),(0,i.jsx)(r,{...G,companyName:`Ended (archived)`,stageLabel:`Second interview`,currentStep:3,onRestore:()=>{},showDepthEffect:!1})]})},Se=`About the role

We are looking for a product designer to join a small team making tools for community libraries.

What you will do

• Design flows end to end, from a first sketch to the finished screen
• Work with two engineers and one researcher
- Run short tests with real library visitors
* Keep our design system tidy

Please send a link to a few pieces of work you are proud of.`,Ce=Array.from({length:30},(e,t)=>[`Section ${t+1}: how the team works`,`Our studio is made of small groups who own a part of the product from start to finish. We plan in short cycles, write down what we decided, and keep meetings few and kind. Everyone is expected to explain their thinking in writing so that people in other time zones can follow along without a call.`,`• Share work early and often, even when it is rough and unfinished
• Ask for feedback from people outside your own group
• Keep a written note of every decision and the reason for it
• Leave the tools a little tidier than you found them`].join(`

`)).join(`

`),we={companyName:`Fernhill Studio`,role:`Product Designer`,jobDescription:Se},Te={...c.args,...we},Ee={args:Te,play:async({canvasElement:e})=>{let t=s(e);await a(t.getByRole(`button`,{name:`Show job description`})).toBeVisible(),await a(t.getByRole(`button`,{name:`Show more details`})).toBeVisible()}},De={args:{...m.args,...we,defaultExpanded:!0},play:async({canvasElement:e})=>{await a(s(e).getByRole(`button`,{name:`Show job description`})).toBeVisible()}},Q={args:Te,play:async({canvasElement:e})=>{let t=s(e);await o.click(t.getByRole(`button`,{name:`Show job description`}));let n=await t.findByRole(`button`,{name:`Show details`});await a(n).toBeVisible(),await a(t.getByText(`Job description`)).toBeVisible(),await a(t.getByText(`From the job link`)).toBeVisible(),await a(t.getAllByRole(`listitem`)).toHaveLength(4),await a(t.queryByRole(`button`,{name:`Show job description`})).toBeNull()}},Oe={args:{...Te,jobDescription:Ce},play:async({canvasElement:e})=>{let t=s(e);await o.click(t.getByRole(`button`,{name:`Show job description`})),await t.findByRole(`button`,{name:`Show details`}),await a(t.getByText(`Section 30: how the team works`)).toBeInTheDocument()}},ke={args:{...m.args,...we,defaultExpanded:!0},play:async({canvasElement:e})=>{let t=s(e);await o.click(t.getByRole(`button`,{name:`Show job description`})),await o.click(await t.findByRole(`button`,{name:`Show details`})),await a(await t.findByRole(`button`,{name:`Show job description`})).toBeVisible(),await a(t.getByRole(`button`,{name:/show less/i})).toBeVisible()}},Ae={args:{...Te,jobDescription:void 0},play:async({canvasElement:e})=>{await a(s(e).queryByRole(`button`,{name:`Show job description`})).toBeNull()}},$={args:{..._.args,...we,defaultExpanded:!0},play:async({canvasElement:e})=>{await a(s(e).getByRole(`button`,{name:`Show job description`})).toBeVisible()}},je=`NorthwindReference.WithLogo.WithTransparentLogo.WithLightLogo.WideLogoRefused.NoDepthEffect.LowballEarlyStage.LongCompanyName.LongLocationWraps.Expanded.ExpandedLongLocationWraps.ExpandedDismissed.ExpandedNoOfferYet.ArchivedExpanded.ArchivedNoLink.ArchivedSparse.ArchivedLongContent.Unreadable.UnreadableNothingToCopy.ExpandedHowAppliedUnknown.NoLocationNoOfficeDays.ExpandedNoLocationNoOfficeDays.OnlyLocation.ArchivedRestoreUnavailable.ExpandedEditArchiveUnavailable.ExpandedAllActionsEnabled.ExpandedNoLinkSaved.ExpandedContinueEditing.ExpandedEditEnabled.WorkModelInTheOfficeDaysSlot.ArchivedWithEdit.ArchivedContinueEditing.ArchivedEditUnavailable.ExpandedHiringProcess.ExpandedNoStepsJustTheButton.ExpandedStepsUnavailable.ExpandedNoAddStepHandler.ArchivedHiringProcess.ExpandedLongStepName.ExpandedProgressBarHidden.ExpandedProgressBarVisible.ExpandedProgressBarCompare.StageApplied.StageCall.StageInterview.StageAssignment.StageOffer.StageReadFromLabel.StageNoStepsYet.StageLongName.EndedCollapsedLook.ExpandedByStage.ExpandedByStageWithBar.AllStages.WithDescriptionClosed.WithDescriptionOpen.DescriptionBackShort.DescriptionBackVeryLong.DescriptionBackFromOpenCard.NoDescriptionNoButton.ArchivedWithDescription`.split(`.`),c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    companyName: 'Northwind Labs',
    role: 'Product Designer (UI UX)',
    stageLabel: 'Second interview',
    totalSteps: 6,
    currentStep: 3,
    signalState: 'matched',
    location: 'Tel Aviv, Example St',
    officeDays: 'Mon, Wed'
  }
}`,...c.parameters?.docs?.source},description:{story:`Matches the live Figma instance (node 142:1262) field-for-field, for direct
side-by-side comparison against the Figma screenshot. Collapsed state only.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    ...NorthwindReference.args,
    logoUrl: SQUARE_LOGO
  }
}`,...l.parameters?.docs?.source},description:{story:`2026-11-17: a stored company logo (square, drawn in code) in the 48px tile.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    ...NorthwindReference.args,
    logoUrl: TRANSPARENT_LOGO
  }
}`,...u.parameters?.docs?.source},description:{story:`A transparent logo on the white tile.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    ...NorthwindReference.args,
    logoUrl: LIGHT_LOGO,
    logoTone: 'light'
  }
}`,...d.parameters?.docs?.source},description:{story:`A nearly all white logo (logoTone 'light') on the dark tile.`,...d.parameters?.docs?.description}}},se.parameters={...se.parameters,docs:{...se.parameters?.docs,source:{originalSource:`{
  args: {
    ...NorthwindReference.args
  }
}`,...se.parameters?.docs?.source},description:{story:`A wide logo is refused before it is stored (app/logoImage.ts), so the Card gets no logoUrl and shows
the initials: identical to NorthwindReference.`,...se.parameters?.docs?.description}}},ce.parameters={...ce.parameters,docs:{...ce.parameters?.docs,source:{originalSource:`{
  args: {
    ...NorthwindReference.args,
    showDepthEffect: false
  }
}`,...ce.parameters?.docs?.source}}},le.parameters={...le.parameters,docs:{...le.parameters?.docs,source:{originalSource:`{
  args: {
    companyName: 'Acme Corp',
    role: 'Senior Product Designer',
    stageLabel: 'Initial call',
    totalSteps: 5,
    currentStep: 1,
    signalState: 'lowball',
    location: 'Remote',
    officeDays: 'No in-office days'
  }
}`,...le.parameters?.docs?.source}}},ue.parameters={...ue.parameters,docs:{...ue.parameters?.docs,source:{originalSource:`{
  args: {
    ...NorthwindReference.args,
    companyName: 'A Very Long Company Name That Wraps',
    role: 'An Equally Long Role Title To Stress-Test The Layout'
  }
}`,...ue.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...NorthwindReference.args,
    location: 'Remote, anywhere in the European Union',
    officeDays: 'No in-office days'
  },
  decorators: [Story => <div style={{
    width: 320
  }}>
        <Story />
      </div>]
}`,...f.parameters?.docs?.source},description:{story:`Added 2026-10-16: the Brightwater fixture's long location. At phone width (320px wrapper) the
meta row wraps — the briefcase item drops to its own line below the location — instead of
running past the card's right edge. Wrapper width is a story-only stand-in for a phone.`,...f.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: expandedArgs
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    ...expandedArgs,
    location: 'Remote, anywhere in the European Union',
    officeDays: 'No in-office days'
  },
  decorators: LongLocationWraps.decorators
}`,...h.parameters?.docs?.source},description:{story:`Added 2026-10-16: the Logistics section reuses the same meta row, so it wraps the same way.`,...h.parameters?.docs?.description}}},de.parameters={...de.parameters,docs:{...de.parameters?.docs,source:{originalSource:`{
  args: {
    ...expandedArgs,
    termination: {
      reason: 'Rejected',
      feedback: "Recruiter said they went with someone with more B2B SaaS experience."
    }
  }
}`,...de.parameters?.docs?.source}}},fe.parameters={...fe.parameters,docs:{...fe.parameters?.docs,source:{originalSource:`{
  args: {
    ...expandedArgs,
    companyName: 'Acme Corp',
    role: 'Senior Product Designer',
    compensationAsked: '28k - 30k',
    signalState: 'none',
    signalLabel: 'No offer yet',
    pipeline: [{
      label: 'Initial call',
      date: 'Oct 1',
      state: 'current' as const
    }, {
      label: 'First interview',
      state: 'upcoming' as const
    }],
    notes: undefined
  }
}`,...fe.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: archivedArgs
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...archivedArgs,
    onOpenLink: undefined
  }
}`,...v.parameters?.docs?.source},description:{story:'No saved link: "Open original link" stays in place but is disabled, labelled `No link saved`.',...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    companyName: 'Tessellate',
    role: '',
    stageLabel: 'No stages yet',
    totalSteps: 1,
    currentStep: 0,
    signalState: 'none',
    location: '',
    officeDays: '',
    appliedDate: 'Aug 14, 2026',
    termination: {
      reason: 'Ghosted'
    },
    defaultExpanded: true,
    onRestore: () => {}
  }
}`,...y.parameters?.docs?.source},description:{story:`Sparse record: no role, pipeline, contact, location, office days, notes or how-applied. Only
what exists is drawn (the archived card leaves empty meta items and an unset chip out).`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    ...archivedArgs,
    companyName: 'Brightloom Hydroponic & Vertical Farming Infrastructure Holdings International',
    role: 'Principal Product Designer, Design Systems & Developer Experience Platform',
    termination: {
      reason: 'Position closed',
      feedback: 'The recruiter wrote that the opening was withdrawn internally and that there was no timeline for reopening it, but that they would keep my details on file.'
    }
  }
}`,...b.parameters?.docs?.source},description:{story:`Long company and role in the archived card: they wrap in the header, nothing is clipped.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...NorthwindReference.args,
    unreadable: {
      copyText: '{\\n  "id": "broken",\\n  "role": "no company here"\\n}'
    }
  }
}`,...x.parameters?.docs?.source},description:{story:`Phase B step 2a (2026-10-19): a stored record the data layer could not read. The "Couldn't read
this one" card (position-card-states.md 3.7): a "?" tile, a warning line and Copy saved data.
There is no Remove yet (it needs a data operation, step 2b). The text is made up.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    ...NorthwindReference.args,
    unreadable: {
      copyText: '',
      copyable: false
    }
  }
}`,...S.parameters?.docs?.source},description:{story:`The value could not be turned into text: nothing to copy, so the button is disabled.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    ...expandedArgs,
    howAppliedIndex: undefined
  }
}`,...C.parameters?.docs?.source},description:{story:'B2a: no `howAppliedIndex` (a record whose how-applied is unknown) shows no chip, not "Cold".',...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    ...NorthwindReference.args,
    location: '',
    officeDays: ''
  }
}`,...w.parameters?.docs?.source},description:{story:`B2a: a record with no location and no office days draws no bare icons, collapsed or expanded.`,...w.parameters?.docs?.description}}},pe.parameters={...pe.parameters,docs:{...pe.parameters?.docs,source:{originalSource:`{
  args: {
    ...expandedArgs,
    location: '',
    officeDays: ''
  }
}`,...pe.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    ...NorthwindReference.args,
    officeDays: ''
  }
}`,...T.parameters?.docs?.source},description:{story:`Only one of the two: just that item, no empty icon next to it.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    ...archivedArgs,
    restoreUnavailable: true
  }
}`,...E.parameters?.docs?.source},description:{story:`B2a: archived card on a screen where Restore does not exist yet: the button is there, disabled.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    ...expandedArgs,
    onOpenLink: () => {},
    editUnavailable: true,
    archiveUnavailable: true
  }
}`,...D.parameters?.docs?.source},description:{story:`2026-10-19: Edit and Archive drawn disabled in place (Archive keeps its danger look) until
step 2b; the link button is enabled because a link handler is passed.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    ...expandedArgs,
    onOpenLink: () => {},
    onEdit: () => {},
    onArchive: () => {}
  }
}`,...O.parameters?.docs?.source},description:{story:"With the callbacks and no `*Unavailable` props, all four buttons are enabled (as 2b will have it).",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    ...expandedArgs,
    onOpenLink: undefined
  }
}`,...k.parameters?.docs?.source},description:{story:'No usable link (the callback is absent): "Open original link" is disabled and reads `No link saved`.',...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    ...expandedArgs,
    onOpenLink: () => {},
    onEdit: () => {},
    onArchive: () => {},
    hasDraft: true
  },
  play: async ({
    canvasElement
  }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Continue editing, not saved yet'
    });
    await expect(button).toHaveTextContent('Continue editing');
    await expect(within(canvasElement).queryByRole('button', {
      name: 'Edit'
    })).toBeNull();
  }
}`,...A.parameters?.docs?.source},description:{story:`EP-CARD-CONT: with a kept draft the Edit button reads "Continue editing" and is announced as
"Continue editing, not saved yet".`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    ...expandedArgs,
    onOpenLink: () => {},
    onEdit: () => {},
    onArchive: () => {}
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole('button', {
      name: 'Edit'
    })).toBeEnabled();
  }
}`,...j.parameters?.docs?.source},description:{story:`Without a draft the button is plain "Edit" (and enabled).`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    ...expandedArgs,
    officeDays: 'Hybrid',
    onOpenLink: () => {},
    onEdit: () => {},
    onArchive: () => {}
  }
}`,...M.parameters?.docs?.source},description:{story:`The work model sits where the office days did, with the Briefcase icon ("Hybrid").`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    ...archivedArgs,
    onEdit: () => {}
  },
  play: async ({
    canvasElement
  }) => {
    const names = within(canvasElement).getAllByRole('button').map(b => b.textContent).slice(-4);
    await expect(names).toEqual(['Show less', 'Edit', 'Open original link', 'Restore to stack']);
  }
}`,...N.parameters?.docs?.source},description:{story:`EP-ARCH-EDIT: an opened archived card with Edit as the second action
(Show less, Edit, Open original link, Restore to stack).`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    ...archivedArgs,
    onEdit: () => {},
    hasDraft: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole('button', {
      name: 'Continue editing, not saved yet'
    })).toBeEnabled();
  }
}`,...P.parameters?.docs?.source},description:{story:`EP-ARCH-CONT: the same button on an archived card with a draft.`,...P.parameters?.docs?.description}}},me.parameters={...me.parameters,docs:{...me.parameters?.docs,source:{originalSource:`{
  args: {
    ...archivedArgs,
    editUnavailable: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole('button', {
      name: 'Edit'
    })).toBeDisabled();
  }
}`,...me.parameters?.docs?.source},description:{story:`A twin or unreadable-store card: Edit stays in place, disabled.`,...me.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: hiringProcessArgs,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Hiring process')).toBeInTheDocument();
    await expect(canvas.queryByText('Pipeline')).toBeNull();
    const rowButtons = ['Interview 1', 'Interview 2', 'Home assignment, planned. Opens a sheet.', 'Portfolio review, planned. Opens a sheet.'];
    for (const name of rowButtons) await expect(canvas.getByRole('button', {
      name: new RegExp(\`^\${name.replace('.', '\\\\.')}\`)
    })).toBeInTheDocument();
    await expect(canvas.queryByRole('button', {
      name: /^Applied/
    })).toBeNull();
    await expect(canvas.queryByRole('button', {
      name: /^Recruiter call/
    })).toBeNull();
    await userEvent.click(canvas.getByRole('button', {
      name: /^Home assignment, planned/
    }));
    await expect(args.onAdvanceStep).toHaveBeenCalledWith(4);
    const add = canvas.getByRole('button', {
      name: 'Add a step'
    });
    await expect(add.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    await userEvent.click(add);
    await expect(args.onAddStep).toHaveBeenCalledTimes(1);
  }
}`,...I.parameters?.docs?.source},description:{story:`Rows of every kind under "Hiring process", then "Add a step". Applied and the imported call are not
buttons; the app-added done row, the upcoming row and both planned rows are.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    ...hiringProcessArgs,
    stageLabel: 'No stages yet',
    totalSteps: 1,
    currentStep: 0,
    pipeline: undefined,
    appliedDate: undefined,
    notes: undefined,
    contacts: undefined,
    compensationAsked: undefined
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Hiring process')).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: 'Add a step'
    })).toBeEnabled();
  }
}`,...L.parameters?.docs?.source},description:{story:`A card with no steps and no applied date: the section is still drawn, with just the button.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    ...hiringProcessArgs,
    stepsUnavailable: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', {
      name: 'Add a step'
    })).toBeDisabled();
    await expect(canvas.queryByRole('button', {
      name: /planned/
    })).toBeNull();
  }
}`,...R.parameters?.docs?.source},description:{story:`A twin or a leaving card: the button is drawn disabled and no row is a button.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    ...hiringProcessArgs,
    onAddStep: undefined,
    onAdvanceStep: undefined
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole('button', {
      name: 'Add a step'
    })).toBeNull();
  }
}`,...z.parameters?.docs?.source},description:{story:`Without the handler (a story, an old call site) there is no "Add a step" and the card is as before.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    ...archivedArgs,
    onAddStep: fn(),
    onAdvanceStep: fn()
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Hiring process · reached First interview')).toBeInTheDocument();
    await expect(canvas.queryByRole('button', {
      name: 'Add a step'
    })).toBeNull();
  }
}`,...B.parameters?.docs?.source},description:{story:`Archived: no "Add a step", no tappable rows; the heading reads "Hiring process · reached ...".`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    ...hiringProcessArgs,
    pipeline: [...hiringProcessArgs.pipeline.slice(0, 4), {
      label: 'Meet the whole extended product leadership team for an informal conversation about the role and the roadmap',
      state: 'planned' as const,
      eventId: 'ev-9'
    }]
  }
}`,...V.parameters?.docs?.source},description:{story:`A long own-step name clamps to two lines in its row.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Expanded progress bar: hidden (today)',
  args: compareArgs,
  play: async ({
    canvasElement
  }) => {
    // "Interview 1" is both the stage label of the bar and a row of the list: only the row is there.
    await expect(within(canvasElement).getAllByText('Interview 1')).toHaveLength(1);
  }
}`,...H.parameters?.docs?.source},description:{story:`Today's open card: the bar is replaced by the step list.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Expanded progress bar: visible (mock)',
  args: {
    ...compareArgs,
    showProgressBarWhenExpanded: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getAllByText('Interview 1')).toHaveLength(2); // the bar's label and the row
  }
}`,...U.parameters?.docs?.source},description:{story:`The mock: the same card with the mini Progress Bar kept above the list.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Expanded progress bar: compare (today | mock)',
  parameters: {
    layout: 'fullscreen'
  },
  render: args => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: 'var(--spacing-section-gap)',
    padding: 'var(--spacing-section-gap)',
    alignItems: 'start'
  }}>
      <Card {...args} showProgressBarWhenExpanded={false} />
      <Card {...args} showProgressBarWhenExpanded />
    </div>,
  args: compareArgs
}`,...W.parameters?.docs?.source},description:{story:`Both side by side: today on the left, the mock on the right.`,...W.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    ...stageArgs,
    stageLabel: 'Applied',
    currentStep: 1,
    stage: 'applied',
    signalState: 'lowball'
  },
  play: ({
    canvasElement
  }) => expectStage(canvasElement, 'applied', '1 of 6')
}`,...K.parameters?.docs?.source},description:{story:`Applied: slate, the paper-plane icon, step 1 of 6 (the first segment is the strong one, nothing is done yet).`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    ...stageArgs,
    companyName: 'Fernhill Studio',
    role: 'UX Designer',
    stageLabel: 'Recruiter call',
    currentStep: 2,
    stage: 'call',
    signalState: 'close'
  },
  play: ({
    canvasElement
  }) => expectStage(canvasElement, 'call', '2 of 6')
}`,...q.parameters?.docs?.source},description:{story:`Recruiter call: sky blue, the phone icon, 2 of 6 (one done, the current strongest, four pale).`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    ...stageArgs,
    companyName: 'Harbor and Co',
    role: 'Senior UX Designer',
    stageLabel: 'Second interview',
    currentStep: 3,
    stage: 'interview',
    signalState: 'close'
  },
  play: ({
    canvasElement
  }) => expectStage(canvasElement, 'interview', '3 of 6')
}`,...J.parameters?.docs?.source},description:{story:`Interview: the accent indigo (the NorthwindReference card with its stage read from the label), 3 of 6.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    ...stageArgs,
    stageLabel: 'Home assignment',
    currentStep: 4,
    stage: 'assignment'
  },
  play: ({
    canvasElement
  }) => expectStage(canvasElement, 'assignment', '4 of 6')
}`,...Y.parameters?.docs?.source},description:{story:`Home assignment: teal, the clipboard icon, 4 of 6.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    ...stageArgs,
    companyName: 'Oakline',
    role: 'Design Lead',
    stageLabel: 'Offer',
    currentStep: 6,
    stage: 'offer',
    officeDays: 'Remote'
  },
  play: ({
    canvasElement
  }) => expectStage(canvasElement, 'offer', '6 of 6')
}`,...X.parameters?.docs?.source},description:{story:`Offer: orchid, the gift icon, 6 of 6 (every segment but the last is done).`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    ...stageArgs,
    stageLabel: 'Recruiter call',
    currentStep: 2
  },
  play: ({
    canvasElement
  }) => expectStage(canvasElement, 'call', '2 of 6')
}`,...Z.parameters?.docs?.source},description:{story:'No stage given: it is read from the label ("Recruiter call" is a call). Fixtures and stories rely on this; the app passes `stage`.',...Z.parameters?.docs?.description}}},ge.parameters={...ge.parameters,docs:{...ge.parameters?.docs,source:{originalSource:`{
  args: {
    companyName: 'Acme Corp',
    role: 'Senior Product Designer',
    stageLabel: 'No stages yet',
    totalSteps: 1,
    currentStep: 0,
    signalState: 'none',
    location: '',
    officeDays: ''
  },
  play: async ({
    canvasElement
  }) => {
    await expect((canvasElement.querySelector('[data-stage]') as HTMLElement).dataset.stage).toBe('applied');
    await expect(within(canvasElement).queryByText(/ of /)).toBeNull();
  }
}`,...ge.parameters?.docs?.source},description:{story:`A record with no step reached yet: Applied colours, the label "No stages yet", no "0 of 1" count, an all pale bar.`,...ge.parameters?.docs?.description}}},_e.parameters={..._e.parameters,docs:{..._e.parameters?.docs,source:{originalSource:`{
  args: {
    ...stageArgs,
    stageLabel: 'Meeting with the whole product team and the design lead',
    currentStep: 3,
    stage: 'interview'
  },
  decorators: [Story => <div style={{
    width: 320
  }}>
        <Story />
      </div>]
}`,..._e.parameters?.docs?.source},description:{story:`A long stage name (an own step) wraps inside its column and "n of M" stays on the right.`,..._e.parameters?.docs?.description}}},ve.parameters={...ve.parameters,docs:{...ve.parameters?.docs,source:{originalSource:`{
  args: {
    ...stageArgs,
    stageLabel: 'Second interview',
    currentStep: 3,
    stage: 'interview',
    onRestore: fn(),
    defaultExpanded: false
  },
  play: async ({
    canvasElement
  }) => {
    // The archived card opens expanded in the Archive; collapsed it shows the ended look.
    await expect((canvasElement.querySelector('[data-stage]') as HTMLElement).dataset.stage).toBe('ended');
  }
}`,...ve.parameters?.docs?.source},description:{story:`Archived (ended): the neutral grey tint and the flag-off icon, whatever stage it reached; the name is the step it ended at.`,...ve.parameters?.docs?.description}}},ye.parameters={...ye.parameters,docs:{...ye.parameters?.docs,source:{originalSource:`{
  args: {
    ...expandedArgs,
    stageLabel: 'Home assignment',
    currentStep: 4,
    stage: 'assignment',
    defaultExpanded: true
  },
  play: async ({
    canvasElement
  }) => {
    const main = canvasElement.querySelector('[data-stage]') as HTMLElement;
    await expect(main.dataset.stage).toBe('assignment');
    await expect(getComputedStyle(main).backgroundImage).toContain('linear-gradient');
    await expect(within(canvasElement).getByRole('button', {
      name: 'Show less'
    })).toBeInTheDocument();
  }
}`,...ye.parameters?.docs?.source},description:{story:`Expanded card: the same stage tint over its top, content and order unchanged (stage Home assignment).`,...ye.parameters?.docs?.description}}},be.parameters={...be.parameters,docs:{...be.parameters?.docs,source:{originalSource:`{
  args: {
    ...expandedArgs,
    stageLabel: 'Home assignment',
    currentStep: 4,
    stage: 'assignment',
    defaultExpanded: true,
    showProgressBarWhenExpanded: true
  }
}`,...be.parameters?.docs?.source},description:{story:`Expanded with the story-only progress bar: it is stage coloured and filled up to here too.`,...be.parameters?.docs?.description}}},xe.parameters={...xe.parameters,docs:{...xe.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-stack-gap)',
    width: 353
  }}>
      {([['applied', 'Applied', 1], ['call', 'Recruiter call', 2], ['interview', 'Interview', 3], ['assignment', 'Home assignment', 4], ['offer', 'Offer', 6]] as const).map(([stage, label, step]) => <Card key={stage} {...stageArgs} companyName={label} stageLabel={label} currentStep={step} stage={stage} showDepthEffect={false} />)}
      <Card {...stageArgs} companyName="Ended (archived)" stageLabel="Second interview" currentStep={3} onRestore={() => {}} showDepthEffect={false} />
    </div>
}`,...xe.parameters?.docs?.source},description:{story:`The six stages side by side at phone width, for comparing hues and contrast on a phone.`,...xe.parameters?.docs?.description}}},Ee.parameters={...Ee.parameters,docs:{...Ee.parameters?.docs,source:{originalSource:`{
  args: WITH_DESCRIPTION,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', {
      name: 'Show job description'
    })).toBeVisible();
    await expect(canvas.getByRole('button', {
      name: 'Show more details'
    })).toBeVisible();
  }
}`,...Ee.parameters?.docs?.source},description:{story:`The front, closed, with the round-arrows button at the top right (only drawn when the position has a description).`,...Ee.parameters?.docs?.description}}},De.parameters={...De.parameters,docs:{...De.parameters?.docs,source:{originalSource:`{
  args: {
    ...Expanded.args,
    ...DESCRIPTION_FIELDS,
    defaultExpanded: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole('button', {
      name: 'Show job description'
    })).toBeVisible();
  }
}`,...De.parameters?.docs?.source},description:{story:`The front, open: the same button in the same place.`,...De.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: WITH_DESCRIPTION,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Show job description'
    }));
    const back = await canvas.findByRole('button', {
      name: 'Show details'
    });
    await expect(back).toBeVisible();
    await expect(canvas.getByText('Job description')).toBeVisible();
    await expect(canvas.getByText('From the job link')).toBeVisible();
    await expect(canvas.getAllByRole('listitem')).toHaveLength(4);
    await expect(canvas.queryByRole('button', {
      name: 'Show job description'
    })).toBeNull(); // the front is out of the accessibility tree
  }
}`,...Q.parameters?.docs?.source},description:{story:`The back, short text. Plays the flip: tap the button, the back is the only side in the accessibility tree.`,...Q.parameters?.docs?.description}}},Oe.parameters={...Oe.parameters,docs:{...Oe.parameters?.docs,source:{originalSource:`{
  args: {
    ...WITH_DESCRIPTION,
    jobDescription: LONG_DESCRIPTION
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Show job description'
    }));
    await canvas.findByRole('button', {
      name: 'Show details'
    });
    await expect(canvas.getByText('Section 30: how the team works')).toBeInTheDocument();
  }
}`,...Oe.parameters?.docs?.source},description:{story:`The back with a very long text: the card grows to fit all of it, the page scrolls (no inner scroll box).`,...Oe.parameters?.docs?.description}}},ke.parameters={...ke.parameters,docs:{...ke.parameters?.docs,source:{originalSource:`{
  args: {
    ...Expanded.args,
    ...DESCRIPTION_FIELDS,
    defaultExpanded: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Show job description'
    }));
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Show details'
    }));
    await expect(await canvas.findByRole('button', {
      name: 'Show job description'
    })).toBeVisible();
    await expect(canvas.getByRole('button', {
      name: /show less/i
    })).toBeVisible();
  }
}`,...ke.parameters?.docs?.source},description:{story:`The back of an OPEN card: flipping does not change expanded / collapsed, so tapping back returns to the open front.`,...ke.parameters?.docs?.description}}},Ae.parameters={...Ae.parameters,docs:{...Ae.parameters?.docs,source:{originalSource:`{
  args: {
    ...WITH_DESCRIPTION,
    jobDescription: undefined
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole('button', {
      name: 'Show job description'
    })).toBeNull();
  }
}`,...Ae.parameters?.docs?.source},description:{story:`No description: no button, the card is exactly what it was.`,...Ae.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    ...ArchivedExpanded.args,
    ...DESCRIPTION_FIELDS,
    defaultExpanded: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole('button', {
      name: 'Show job description'
    })).toBeVisible();
  }
}`,...$.parameters?.docs?.source},description:{story:`An archived card with a description: the same button and back.`,...$.parameters?.docs?.description}}}})))()}Me();export{xe as AllStages,P as ArchivedContinueEditing,me as ArchivedEditUnavailable,_ as ArchivedExpanded,B as ArchivedHiringProcess,b as ArchivedLongContent,v as ArchivedNoLink,E as ArchivedRestoreUnavailable,y as ArchivedSparse,$ as ArchivedWithDescription,N as ArchivedWithEdit,ke as DescriptionBackFromOpenCard,Q as DescriptionBackShort,Oe as DescriptionBackVeryLong,ve as EndedCollapsedLook,m as Expanded,O as ExpandedAllActionsEnabled,ye as ExpandedByStage,be as ExpandedByStageWithBar,A as ExpandedContinueEditing,de as ExpandedDismissed,D as ExpandedEditArchiveUnavailable,j as ExpandedEditEnabled,I as ExpandedHiringProcess,C as ExpandedHowAppliedUnknown,h as ExpandedLongLocationWraps,V as ExpandedLongStepName,z as ExpandedNoAddStepHandler,k as ExpandedNoLinkSaved,pe as ExpandedNoLocationNoOfficeDays,fe as ExpandedNoOfferYet,L as ExpandedNoStepsJustTheButton,W as ExpandedProgressBarCompare,H as ExpandedProgressBarHidden,U as ExpandedProgressBarVisible,R as ExpandedStepsUnavailable,ue as LongCompanyName,f as LongLocationWraps,le as LowballEarlyStage,ce as NoDepthEffect,Ae as NoDescriptionNoButton,w as NoLocationNoOfficeDays,c as NorthwindReference,T as OnlyLocation,K as StageApplied,Y as StageAssignment,q as StageCall,J as StageInterview,_e as StageLongName,ge as StageNoStepsYet,X as StageOffer,Z as StageReadFromLabel,x as Unreadable,S as UnreadableNothingToCopy,se as WideLogoRefused,Ee as WithDescriptionClosed,De as WithDescriptionOpen,d as WithLightLogo,l as WithLogo,u as WithTransparentLogo,M as WorkModelInTheOfficeDaysSlot,je as __namedExportsOrder,oe as default};