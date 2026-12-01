import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{r as n,t as r}from"./ArchiveDropZone-BvG2uBUi.js";var i,a,o,s,c,l,u,d;function f(){return(f=e((()=>{n(),i=t(),{expect:a,waitFor:o,within:s}=__STORYBOOK_MODULE_TEST__,c={title:`Molecules/Archive Drop Zone`,component:r,parameters:{layout:`fullscreen`},decorators:[e=>(0,i.jsx)(`div`,{style:{width:393,minHeight:300,display:`flex`,alignItems:`flex-end`,background:`var(--color-bg-app)`},children:(0,i.jsx)(e,{})})]},l={args:{state:`primed`},play:async({canvasElement:e})=>{let t=e.firstElementChild?.firstElementChild;await a(s(e).getByText(`Drop it here to archive`,{ignore:`[aria-hidden]`}).textContent).toBe(`Drop it here to archive`),await a(getComputedStyle(t).borderTopStyle).toBe(`none`),await a(getComputedStyle(t,`::after`).opacity).toBe(`0`),await a(e.textContent).toContain(`You can restore it from the Archive any time.`)}},u={args:{state:`armed`},play:async({canvasElement:e})=>{let t=e.firstElementChild?.firstElementChild;await a(e.textContent).toContain(`Let go to archive`),await a(getComputedStyle(t).borderTopStyle).toBe(`none`),await o(()=>a(getComputedStyle(t,`::after`).opacity).toBe(`1`)),await a(e.textContent).toContain(`You can restore it from the Archive any time.`)}},d=[`Primed`,`Armed`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'primed'
  },
  play: async ({
    canvasElement
  }) => {
    const zone = canvasElement.firstElementChild?.firstElementChild as HTMLElement;
    await expect(within(canvasElement).getByText('Drop it here to archive', {
      ignore: '[aria-hidden]'
    }).textContent).toBe('Drop it here to archive');
    // Glow (2026-11-25): no outline; the deep armed layer is hidden while primed.
    await expect(getComputedStyle(zone).borderTopStyle).toBe('none');
    await expect(getComputedStyle(zone, '::after').opacity).toBe('0');
    await expect(canvasElement.textContent).toContain('You can restore it from the Archive any time.');
  }
}`,...l.parameters?.docs?.source},description:{story:`Pale red, dashed edge: the card is being dragged but is not over the zone yet.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'armed'
  },
  play: async ({
    canvasElement
  }) => {
    const zone = canvasElement.firstElementChild?.firstElementChild as HTMLElement;
    await expect(canvasElement.textContent).toContain('Let go to archive');
    await expect(getComputedStyle(zone).borderTopStyle).toBe('none');
    await waitFor(() => expect(getComputedStyle(zone, '::after').opacity).toBe('1'));
    await expect(canvasElement.textContent).toContain('You can restore it from the Archive any time.');
  }
}`,...u.parameters?.docs?.source},description:{story:`Deep red, solid edge, the icon pops once: the card is over the zone and letting go opens the reason sheet.`,...u.parameters?.docs?.description}}}})))()}f();export{u as Armed,l as Primed,d as __namedExportsOrder,c as default};