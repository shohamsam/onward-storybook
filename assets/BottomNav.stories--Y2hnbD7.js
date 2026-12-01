import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./BottomNav-OYKoGKRa.js";var i,a,o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i=t(),{expect:a,fn:o,userEvent:s,within:c}=__STORYBOOK_MODULE_TEST__,l={title:`Molecules/Bottom Nav`,component:r,parameters:{layout:`fullscreen`},args:{onNavigate:o()},decorators:[e=>(0,i.jsx)(`div`,{style:{width:393,minHeight:160,display:`flex`,flexDirection:`column`,justifyContent:`flex-end`,background:`linear-gradient(var(--accent-300), var(--accent-100))`},children:(0,i.jsx)(e,{})})]},u={args:{active:`stack`},play:async({canvasElement:e,args:t})=>{let n=c(e),r=n.getAllByRole(`button`).map(e=>e.textContent);await a(r).toEqual([`Settings`,`Stack`,`Add`,`Dashboard`,`Search`]),await a(n.getByRole(`button`,{name:`Stack`})).toHaveAttribute(`aria-current`,`page`),await s.click(n.getByRole(`button`,{name:`Dashboard`})),await a(t.onNavigate).toHaveBeenCalledWith(`dashboard`)}},d={args:{active:`settings`}},f={args:{active:`add`},play:async({canvasElement:e})=>{let t=c(e).getByRole(`button`,{name:`Add position`});await a(t).toHaveAttribute(`aria-current`,`page`),await a(t.textContent).toBe(`Add`)}},p={args:{active:`dashboard`}},m={args:{active:`search`}},h={play:async({canvasElement:e})=>{await a(c(e).queryByRole(`button`,{current:`page`})).toBeNull()}},g=[`StackActive`,`SettingsActive`,`AddActive`,`DashboardActive`,`SearchActive`,`NoneActive`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'stack'
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const labels = canvas.getAllByRole('button').map(b => b.textContent);
    await expect(labels).toEqual(['Settings', 'Stack', 'Add', 'Dashboard', 'Search']);
    await expect(canvas.getByRole('button', {
      name: 'Stack'
    })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Dashboard'
    }));
    await expect(args.onNavigate).toHaveBeenCalledWith('dashboard');
  }
}`,...u.parameters?.docs?.source},description:{story:`A2 (2026-11-22): Settings, Stack, Add, Dashboard, Search. The current tab is an accent pill.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'settings'
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'add'
  },
  play: async ({
    canvasElement
  }) => {
    const add = within(canvasElement).getByRole('button', {
      name: 'Add position'
    });
    await expect(add).toHaveAttribute('aria-current', 'page');
    await expect(add.textContent).toBe('Add');
  }
}`,...f.parameters?.docs?.source},description:{story:`Add looks exactly like the other tabs (icon, label, no dark square); it is current while the Add screen is open.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'dashboard'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'search'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole('button', {
      current: 'page'
    })).toBeNull();
  }
}`,...h.parameters?.docs?.source},description:{story:`No destination highlighted.`,...h.parameters?.docs?.description}}}})))()}_();export{f as AddActive,p as DashboardActive,h as NoneActive,m as SearchActive,d as SettingsActive,u as StackActive,g as __namedExportsOrder,l as default};