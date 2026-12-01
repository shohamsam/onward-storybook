import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./ProgressBar-DcEC7zC9.js";var i,a,o,s,c,l,u,d;function f(){return(f=e((()=>{n(),i=t(),a={title:`Atoms/Progress Bar`,component:r,parameters:{layout:`padded`},argTypes:{currentStep:{control:{type:`number`,min:1}},totalSteps:{control:{type:`number`,min:1}}}},o={args:{stageLabel:`Second interview`,totalSteps:6,currentStep:3},render:e=>(0,i.jsx)(`div`,{style:{width:321},children:(0,i.jsx)(r,{...e})})},s={args:{stageLabel:`Initial call`,totalSteps:6,currentStep:1},render:e=>(0,i.jsx)(`div`,{style:{width:321},children:(0,i.jsx)(r,{...e})})},c={args:{stageLabel:`Offer`,totalSteps:6,currentStep:6},render:e=>(0,i.jsx)(`div`,{style:{width:321},children:(0,i.jsx)(r,{...e})})},l={args:{totalSteps:6,currentStep:4},render:e=>(0,i.jsxs)(`div`,{style:{width:321,display:`flex`,flexDirection:`column`,gap:`var(--spacing-section-gap)`},children:[(0,i.jsx)(r,{...e,stage:`applied`,currentStep:1}),(0,i.jsx)(r,{...e,stage:`call`,currentStep:2}),(0,i.jsx)(r,{...e,stage:`interview`,currentStep:3}),(0,i.jsx)(r,{...e,stage:`assignment`,currentStep:4}),(0,i.jsx)(r,{...e,stage:`offer`,currentStep:6}),(0,i.jsx)(r,{...e,stage:`ended`,currentStep:3})]})},u={args:{stageLabel:`Applied`,totalSteps:6,currentStep:1,stage:`applied`},render:e=>(0,i.jsx)(`div`,{style:{width:321},children:(0,i.jsx)(r,{...e})})},d=[`SecondInterview`,`FirstStep`,`LastStep`,`ByStage`,`ByStageFirstStep`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    stageLabel: 'Second interview',
    totalSteps: 6,
    currentStep: 3
  },
  render: args => <div style={{
    width: 321
  }}>
      <ProgressBar {...args} />
    </div>
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    stageLabel: 'Initial call',
    totalSteps: 6,
    currentStep: 1
  },
  render: args => <div style={{
    width: 321
  }}>
      <ProgressBar {...args} />
    </div>
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    stageLabel: 'Offer',
    totalSteps: 6,
    currentStep: 6
  },
  render: args => <div style={{
    width: 321
  }}>
      <ProgressBar {...args} />
    </div>
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    totalSteps: 6,
    currentStep: 4
  },
  render: args => <div style={{
    width: 321,
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-section-gap)'
  }}>
      <ProgressBar {...args} stage="applied" currentStep={1} />
      <ProgressBar {...args} stage="call" currentStep={2} />
      <ProgressBar {...args} stage="interview" currentStep={3} />
      <ProgressBar {...args} stage="assignment" currentStep={4} />
      <ProgressBar {...args} stage="offer" currentStep={6} />
      <ProgressBar {...args} stage="ended" currentStep={3} />
    </div>
}`,...l.parameters?.docs?.source},description:{story:"With a `stage`: done steps in the stage's mid tone, the current step strongest, the rest pale. One bar per stage.",...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    stageLabel: 'Applied',
    totalSteps: 6,
    currentStep: 1,
    stage: 'applied'
  },
  render: args => <div style={{
    width: 321
  }}>
      <ProgressBar {...args} />
    </div>
}`,...u.parameters?.docs?.source},description:{story:`First step with a stage: nothing is done yet, the first segment is the strong one.`,...u.parameters?.docs?.description}}}})))()}f();export{l as ByStage,u as ByStageFirstStep,s as FirstStep,c as LastStep,o as SecondInterview,d as __namedExportsOrder,a as default};