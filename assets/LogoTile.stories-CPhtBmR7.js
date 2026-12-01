import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./LogoTile-CFRQQa_w.js";import{a as r,i,n as a,r as o,t as s}from"./logoFixtures-BglSk4-C.js";var c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{t(),r(),{expect:c,waitFor:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Atoms/Logo Tile`,component:n,parameters:{layout:`centered`}},f={args:{companyName:`Northwind Labs`}},p={args:{companyName:`Northwind Labs`,logoUrl:a},play:async({canvasElement:e})=>{await c(u(e).getByRole(`img`,{name:`Northwind Labs logo`})).toBeInTheDocument()}},m={args:{companyName:`Northwind Labs`,logoUrl:o}},h={args:{companyName:`Northwind Labs`},play:async({canvasElement:e})=>{await c(u(e).getByRole(`img`,{name:`Northwind Labs logo`})).toHaveTextContent(`N`)}},g={args:{companyName:`Northwind Labs`,logoUrl:s,tone:`light`}},_={args:{companyName:`Northwind Labs`,logoUrl:s,tone:`dark`}},v={args:{companyName:`Wayfarer Pay`,logoUrl:i},play:async({canvasElement:e})=>{let t=u(e).getByRole(`img`,{name:`Wayfarer Pay logo`});await l(()=>c(t.src.startsWith(`data:image/png`)).toBe(!0))}},y=[`InitialsFallback`,`WithLogoImage`,`TransparentLogo`,`WideLogoRefused`,`LightLogoOnDarkTile`,`LightLogoWithoutTone`,`WhiteMarginTrimmed`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    companyName: 'Northwind Labs'
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    companyName: 'Northwind Labs',
    logoUrl: SQUARE_LOGO
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole('img', {
      name: 'Northwind Labs logo'
    })).toBeInTheDocument();
  }
}`,...p.parameters?.docs?.source},description:{story:`A square logo that was found and stored.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    companyName: 'Northwind Labs',
    logoUrl: TRANSPARENT_LOGO
  }
}`,...m.parameters?.docs?.source},description:{story:`A transparent logo on the white tile.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    companyName: 'Northwind Labs'
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole('img', {
      name: 'Northwind Labs logo'
    })).toHaveTextContent('N');
  }
}`,...h.parameters?.docs?.source},description:{story:`A wide image is refused before it is stored, so the position has no \`logo\` and the tile shows the
initials, exactly as without a logo. (This story passes no logoUrl on purpose; it documents the
outcome. The refusal itself is unit-tested in app/logoImage.test.ts.)`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    companyName: 'Northwind Labs',
    logoUrl: LIGHT_LOGO,
    tone: 'light'
  }
}`,...g.parameters?.docs?.source},description:{story:`A nearly all white logo (tone 'light'): shown on the dark tile, same size, radius and padding.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    companyName: 'Northwind Labs',
    logoUrl: LIGHT_LOGO,
    tone: 'dark' as never
  }
}`,..._.parameters?.docs?.source},description:{story:`A bad or missing tone means the white tile: the same white logo is invisible on it, which is why the tone is measured.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    companyName: 'Wayfarer Pay',
    logoUrl: WHITE_MARGIN_LOGO
  },
  play: async ({
    canvasElement
  }) => {
    const img = within(canvasElement).getByRole('img', {
      name: 'Wayfarer Pay logo'
    }) as HTMLImageElement;
    await waitFor(() => expect(img.src.startsWith('data:image/png')).toBe(true));
  }
}`,...v.parameters?.docs?.source},description:{story:`2026-11-19: a logo whose picture has a white margin built in. The margin is trimmed, so the mark
fills the tile edge to edge.`,...v.parameters?.docs?.description}}}})))()}b();export{f as InitialsFallback,g as LightLogoOnDarkTile,_ as LightLogoWithoutTone,m as TransparentLogo,v as WhiteMarginTrimmed,h as WideLogoRefused,p as WithLogoImage,y as __namedExportsOrder,d as default};