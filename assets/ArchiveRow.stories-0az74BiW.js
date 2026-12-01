import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./ArchiveRow-U63qC8jD.js";import{a as r,n as i,r as a,t as o}from"./logoFixtures-BglSk4-C.js";var s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{t(),r(),{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,l={title:`Molecules/Archive Row`,component:n,parameters:{layout:`padded`},args:{companyName:`Northwind Labs`,secondary:`Product Designer`,reason:`Rejected`}},u={play:async({canvasElement:e})=>{await s(c(e).getByRole(`img`,{name:`Northwind Labs logo`})).toHaveTextContent(`N`)}},d={args:{logoUrl:i},play:async({canvasElement:e})=>{await s(c(e).getByRole(`img`,{name:`Northwind Labs logo`}).tagName).toBe(`IMG`)}},f={args:{logoUrl:a}},p={},m={args:{logoUrl:o,logoTone:`light`}},h=[`WithoutLogo`,`WithLogo`,`WithTransparentLogo`,`WideLogoRefused`,`WithLightLogo`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole('img', {
      name: 'Northwind Labs logo'
    })).toHaveTextContent('N');
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    logoUrl: SQUARE_LOGO
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole('img', {
      name: 'Northwind Labs logo'
    }).tagName).toBe('IMG');
  }
}`,...d.parameters?.docs?.source},description:{story:`A stored logo (a square one).`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    logoUrl: TRANSPARENT_LOGO
  }
}`,...f.parameters?.docs?.source},description:{story:`A transparent logo on the white tile.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source},description:{story:`A wide logo is refused before storing: the row has no logoUrl and shows initials (same as WithoutLogo).`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    logoUrl: LIGHT_LOGO,
    logoTone: 'light'
  }
}`,...m.parameters?.docs?.source},description:{story:`A nearly all white logo on the dark tile.`,...m.parameters?.docs?.description}}}})))()}g();export{p as WideLogoRefused,m as WithLightLogo,d as WithLogo,f as WithTransparentLogo,u as WithoutLogo,h as __namedExportsOrder,l as default};