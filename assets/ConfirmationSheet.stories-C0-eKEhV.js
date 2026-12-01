import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./PrimaryButton-CHfnXS3D.js";import{n as a,t as o}from"./ConfirmationSheet-DzlJ9gls.js";import{n as s,o as c}from"./stackFixtures-DLE0JGwT.js";function l(){let[e,t]=(0,u.useState)(!1);return(0,d.jsxs)(`div`,{style:c,children:[(0,d.jsx)(`div`,{style:{padding:24},children:(0,d.jsx)(i,{label:`Open the sheet`,onClick:()=>t(!0)})}),(0,d.jsxs)(o,{open:e,onClose:()=>t(!1),title:`Are you sure?`,children:[(0,d.jsx)(`p`,{style:{margin:`16px 0 24px`,color:`var(--color-text-secondary)`},children:`The shell on its own: a title, whatever you put under it, a scrim. Escape or a tap on the scrim closes it; focus returns to the button that opened it.`}),(0,d.jsx)(i,{label:`Done`,onClick:()=>t(!1)})]})]})}var u,d,f,p,m,h;function g(){return(g=e((()=>{u=t(),a(),r(),s(),d=n(),f={title:`Molecules/Confirmation Sheet`,component:o,parameters:{layout:`fullscreen`}},p={render:()=>(0,d.jsx)(l,{})},m={render:()=>(0,d.jsx)(`div`,{style:c,children:(0,d.jsx)(o,{open:!0,onClose:()=>{},title:`Call`,titleLead:(0,d.jsx)(`span`,{style:{width:12,height:12,borderRadius:`var(--radius-pill)`,background:`var(--accent-300)`}}),children:(0,d.jsx)(`p`,{style:{margin:`16px 0 0`,color:`var(--color-text-secondary)`},children:`The mark is hidden from assistive tech; the dialog is still named by its title.`})})})},h=[`Basic`,`WithTitleLead`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Demo />
}`,...p.parameters?.docs?.source},description:{story:`The bare shell. Open it from the button to see the rise, the scrim, focus moving in and being
trapped, and focus returning. Toggle prefers-reduced-motion in the browser to see the
opacity-only version.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <div style={phoneFrameStyle}>
      <ConfirmationSheet open onClose={() => {}} title="Call" titleLead={<span style={{
      width: 12,
      height: 12,
      borderRadius: 'var(--radius-pill)',
      background: 'var(--accent-300)'
    }} />}>
        <p style={{
        margin: '16px 0 0',
        color: 'var(--color-text-secondary)'
      }}>The mark is hidden from assistive tech; the dialog is still named by its title.</p>
      </ConfirmationSheet>
    </div>
}`,...m.parameters?.docs?.source},description:{story:"2026-11-17: the optional `titleLead` slot, a decorative mark before the title (the Dashboard's stage sheet uses a colour dot).",...m.parameters?.docs?.description}}}})))()}g();export{p as Basic,m as WithTitleLead,h as __namedExportsOrder,f as default};