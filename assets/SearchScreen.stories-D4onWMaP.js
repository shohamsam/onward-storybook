import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./BottomNav-OYKoGKRa.js";import{n as a,t as ee}from"./search-vPTNrDkA.js";import{n as te,t as ne}from"./x-CeI8p4y1.js";import{O as o}from"./mapping-DvFAJ1lJ.js";import{t as s}from"./data-DSNwtJ-l.js";import{n as c,t as l}from"./LogoTile-CFRQQa_w.js";import{n as u,t as re}from"./ScreenTitleRow-BKakq9iW.js";import{n as d,o as f}from"./stackFixtures-DLE0JGwT.js";function p(e){return e.normalize(`NFD`).replace(/\p{M}/gu,``).toLowerCase()}function m(...e){return e.filter(e=>typeof e==`string`&&e.trim()!==``)}function ie(e,t=[]){let n=m(e.company,e.role,e.location,e.referredBy,e.notes);if(typeof e.workModel==`string`&&n.push(...m(e.workModel,oe[e.workModel])),typeof e.howApplied==`string`&&n.push(...m(e.howApplied,se[e.howApplied])),Array.isArray(e.contacts))for(let t of e.contacts)o(t)&&n.push(...m(t.name,t.title,t.email,t.phone));if(Array.isArray(e.events))for(let t of e.events)o(t)&&n.push(...m(t.label,t.type));return n.push(...t),n.join(`
`)}function ae(e,t){let n=(e.pipeline??[]).map(e=>e.label),r=t??{id:e.id,company:e.companyName,role:e.role};return{id:e.id,companyName:e.companyName,role:e.role,logoUrl:e.logoUrl,logoTone:e.logoTone,haystack:p(ie(r,n))}}function h(e,t){let n=p(t.trim());return n===``?[...e]:e.filter(e=>e.haystack.includes(n))}var oe,se;function g(){return(g=e((()=>{s(),oe={remote:`Remote`,hybrid:`Hybrid`,onsite:`On-site`},se={cold:`Cold`,referred:`Referred`,other:`Other`}})))()}var ce,le,ue,de,fe,pe,me,_,v,y,b,he,ge,_e,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{ce=`_screen_1q0y3_1`,le=`_open_1q0y3_1`,ue=`_header_1q0y3_24`,de=`_main_1q0y3_33`,fe=`_grid_1q0y3_43`,pe=`_cell_1q0y3_51`,me=`_tile_1q0y3_56`,_=`_logo_1q0y3_87`,v=`_company_1q0y3_92`,y=`_role_1q0y3_105`,b=`_archived_1q0y3_123`,he=`_archiveLabel_1q0y3_137`,ge=`_srOnly_1q0y3_145`,_e=`_none_1q0y3_157`,x=`_empty_1q0y3_173`,S=`_emptyBlock_1q0y3_180`,C=`_emptyTitle_1q0y3_186`,w=`_emptyBody_1q0y3_194`,T=`_dock_1q0y3_207`,E=`_barWrap_1q0y3_213`,D=`_bar_1q0y3_213`,O=`_barIcon_1q0y3_229`,k=`_input_1q0y3_234`,A=`_clear_1q0y3_249`,j={screen:ce,open:le,header:ue,main:de,grid:fe,cell:pe,tile:me,logo:_,company:v,role:y,archived:b,archiveLabel:he,srOnly:ge,none:_e,empty:x,emptyBlock:S,emptyTitle:C,emptyBody:w,dock:T,barWrap:E,bar:D,barIcon:O,input:k,clear:A}})))()}function N({tile:e,archived:t,onOpen:n}){return(0,I.jsx)(`li`,{className:j.cell,children:(0,I.jsxs)(`button`,{type:`button`,className:[j.tile,t?j.archived:``].filter(Boolean).join(` `),onClick:()=>n(e,t),children:[(0,I.jsx)(`span`,{className:j.logo,"aria-hidden":`true`,children:(0,I.jsx)(l,{companyName:e.companyName,logoUrl:e.logoUrl,tone:e.logoTone})}),(0,I.jsx)(`span`,{className:j.company,dir:`auto`,children:e.companyName}),e.role&&(0,I.jsx)(`span`,{className:j.role,dir:`auto`,children:e.role})]})})}function P({active:e,archived:t,query:n,onQueryChange:r,onOpen:a,onNavigate:te,className:o}){let s=(0,F.useRef)(null),c=(0,F.useRef)(null);(0,F.useEffect)(()=>{let e=typeof window<`u`?window.visualViewport:null,t=c.current;if(!e||!t)return;let n=0,r=()=>{n=0;let r=Math.max(0,Math.round(window.innerHeight-(e.offsetTop+e.height)));t.style.transform=r>1?`translateY(${-r}px)`:``},i=()=>{n||=requestAnimationFrame(r)};return e.addEventListener(`resize`,i),e.addEventListener(`scroll`,i),window.addEventListener(`scroll`,i,{passive:!0}),r(),()=>{e.removeEventListener(`resize`,i),e.removeEventListener(`scroll`,i),window.removeEventListener(`scroll`,i),n&&cancelAnimationFrame(n),t.style.transform=``}},[]);let l=e.length+t.length,u=h(e,n),d=h(t,n),f=n.trim(),p=f.length>L?`${f.slice(0,L)}…`:f,m=[j.screen,o].filter(Boolean).join(` `);return(0,I.jsxs)(`div`,{className:m,children:[(0,I.jsx)(re,{children:(0,I.jsx)(`h1`,{className:j.header,children:`Search`})}),l===0?(0,I.jsx)(`main`,{className:j.empty,children:(0,I.jsxs)(`div`,{className:j.emptyBlock,children:[(0,I.jsx)(`h2`,{className:j.emptyTitle,children:`A clean slate`}),(0,I.jsx)(`p`,{className:j.emptyBody,children:`Positions you add will show up here.`})]})}):(0,I.jsx)(`main`,{className:j.main,onTouchMove:()=>{document.activeElement===s.current&&s.current?.blur()},children:u.length+d.length===0?(0,I.jsxs)(`p`,{className:j.none,role:`status`,children:[`Nothing matches “`,p,`”`]}):(0,I.jsxs)(I.Fragment,{children:[u.length>0&&(0,I.jsx)(`ul`,{className:j.grid,children:u.map(e=>(0,I.jsx)(N,{tile:e,archived:!1,onOpen:a},e.id))}),d.length>0&&(0,I.jsxs)(`section`,{"aria-labelledby":`search-archive-label`,children:[(0,I.jsxs)(`h2`,{className:j.archiveLabel,id:`search-archive-label`,children:[(0,I.jsxs)(`span`,{"aria-hidden":`true`,children:[`In the Archive · `,d.length]}),(0,I.jsxs)(`span`,{className:j.srOnly,children:[`In the Archive, `,d.length,` `,d.length===1?`position`:`positions`]})]}),(0,I.jsx)(`ul`,{className:j.grid,children:d.map(e=>(0,I.jsx)(N,{tile:e,archived:!0,onOpen:a},e.id))})]})]})}),(0,I.jsxs)(`div`,{className:j.dock,ref:c,children:[l>0&&(0,I.jsx)(`div`,{className:j.barWrap,role:`search`,children:(0,I.jsxs)(`div`,{className:j.bar,children:[(0,I.jsx)(ee,{className:j.barIcon,size:18,"aria-hidden":`true`}),(0,I.jsx)(`input`,{ref:s,className:j.input,type:`text`,inputMode:`search`,enterKeyHint:`search`,dir:`auto`,autoComplete:`off`,autoCorrect:`off`,autoCapitalize:`off`,spellCheck:!1,placeholder:`Search your positions`,"aria-label":`Search your positions`,value:n,onChange:e=>r(e.target.value),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()}}),n!==``&&(0,I.jsx)(`button`,{type:`button`,className:j.clear,"aria-label":`Clear search`,onPointerDown:e=>e.preventDefault(),onClick:()=>{r(``),s.current?.focus()},children:(0,I.jsx)(ne,{size:18,"aria-hidden":`true`})})]})}),(0,I.jsx)(i,{active:`search`,onNavigate:te})]})]})}var F,I,L;function ve(){return(ve=e((()=>{F=t(),a(),te(),u(),r(),c(),g(),M(),I=n(),L=40,P.__docgenInfo={description:`Search screen, built 2026-11-18 from \`briefs/search.md\` sections 2 and 3 and the approved strings in
\`design-briefs/copy-search.md\` section 1 (every string here is from that table). Props-driven: no store,
no router. The caller owns the text and what a tap does.

A flat two-column grid of mini tiles (logo, company on one line, role on up to two), active positions
first, then a quiet "In the Archive · N" label and the archived ones, paler. No count anywhere else. A pill
search bar sits at the bottom above the Bottom Nav (they share one sticky dock), not focused on open, with a
clear button when there is text; the field is 16px so iOS does not zoom. The grid filters live
(\`filterTiles\`, contains, ignoring case and accents); no highlighting. The label is gone when no archived
position matches; nothing matching shows one centred line; no positions at all shows "A clean slate" and no
bar.

Keyboard: the dock is \`position: sticky; bottom: 0\` and the Bottom Nav removes itself while a field has
focus on a touch screen (BottomNav.module.css), so the bar rides on the keyboard the way the Add and Edit
fields do. NOT checked on an iPhone (no device here): if the bar sits under the keyboard there, the fix is a
\`visualViewport\` lift like ConfirmationSheet's.

Motion: a short cross-fade when the screen opens (reduced motion: the shorter fade). The stack-to-grid
spread and the tile-to-card zoom in the brief are NOT built; exact choreography comes later.

Calls I made: the label's N counts the archived tiles shown (so it follows the text); typed text with only
spaces counts as empty; the tile has no stage, contacts or highlighting (brief); tiles are buttons whose
name is the company then the role; the logo is hidden from screen readers (the name is right beside it);
archived tiles are paler by logo opacity (new token \`--opacity-archived-tile\`, a guess) plus quieter text colours.`,methods:[],displayName:`SearchScreen`,props:{active:{required:!0,tsType:{name:`unknown`},description:"Active positions, in Stack order (`buildSearchTiles`)."},archived:{required:!0,tsType:{name:`unknown`},description:`Archived positions, in Archive order.`},query:{required:!0,tsType:{name:`string`},description:`The typed text. Owned by the caller so it survives a trip to a card and back.`},onQueryChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(query: string) => void`,signature:{arguments:[{type:{name:`string`},name:`query`}],return:{name:`void`}}},description:``},onOpen:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(tile: SearchTile, archived: boolean) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  /** The card's display id: what \`focusId\` takes. */
  id: string;
  companyName: string;
  role: string;
  logoUrl?: string;
  logoTone?: 'light';
  /** \`positionSearchText\`, normalised. */
  haystack: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0},description:"The card's display id: what `focusId` takes."},{key:`companyName`,value:{name:`string`,required:!0}},{key:`role`,value:{name:`string`,required:!0}},{key:`logoUrl`,value:{name:`string`,required:!1}},{key:`logoTone`,value:{name:`literal`,value:`'light'`,required:!1}},{key:`haystack`,value:{name:`string`,required:!0},description:"`positionSearchText`, normalised."}]}},name:`tile`},{type:{name:`boolean`},name:`archived`}],return:{name:`void`}}},description:"A tile was tapped: the caller opens that position's full card (`focusId`)."},onNavigate:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: BottomNavItemId) => void`,signature:{arguments:[{type:{name:`union`,raw:`'settings' | 'stack' | 'add' | 'dashboard' | 'search'`,elements:[{name:`literal`,value:`'settings'`},{name:`literal`,value:`'stack'`},{name:`literal`,value:`'add'`},{name:`literal`,value:`'dashboard'`},{name:`literal`,value:`'search'`}]},name:`item`}],return:{name:`void`}}},description:``},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}function ye({stored:e}){return ae({id:e.id,companyName:e.company,role:e.role??``},e)}var be,xe,Se,Ce;function we(){return(we=e((()=>{g(),be=[{stored:{id:`s1`,company:`Northwind Orchard`,role:`Product Designer`,location:`Testville`,workModel:`hybrid`,contacts:[{name:`Dana Demo`,title:`Recruiter`,email:`dana@example.test`,phone:`555-0101`}],notes:`Portfolio review next week`}},{stored:{id:`s2`,company:`Fennel Row Interactive Studios International`,role:`Senior Design Systems Engineer, Platform Experience and Tooling Group`,workModel:`remote`}},{stored:{id:`s3`,company:`Café Lumière`,role:`UX Researcher`,contacts:[{name:`Noa Example`,title:`Hiring Manager`}]}},{stored:{id:`s4`,company:`חברת דוגמה`,role:`מעצבת מוצר`,location:`תל אביב`}},{stored:{id:`s5`,company:`Hollow Pine`,role:``}},{stored:{id:`s6`,company:`Juniper Signal`,role:`Content Designer`,howApplied:`referred`,referredBy:`Sam Sample`}}],xe=[{stored:{id:`a1`,company:`Kestrel Ledger`,role:`Interaction Designer`,contacts:[{name:`Dana Demo`,title:`Recruiter`}]}},{stored:{id:`a2`,company:`Lantern Yard`,role:`Brand Designer`}},{stored:{id:`a3`,company:`Mossgate`,role:`Design Lead`}}],Se=be.map(ye),Ce=xe.map(ye)})))()}function Te(e){let[t,n]=(0,Ee.useState)(e.start??``);return(0,R.jsx)(P,{...e,query:t,onQueryChange:n})}var Ee,R,z,B,V,H,De,U,W,G,K,q,J,Y,X,Z,Q,$,Oe;function ke(){return(ke=e((()=>{Ee=t(),d(),ve(),we(),R=n(),{expect:z,fn:B,userEvent:V,within:H}=__STORYBOOK_MODULE_TEST__,De={title:`Screens/Search`,component:P,parameters:{layout:`fullscreen`},args:{active:Se,archived:Ce,query:``,onQueryChange:B(),onOpen:B(),onNavigate:B()},decorators:[e=>(0,R.jsx)(`div`,{style:f,children:(0,R.jsx)(e,{})})]},U=e=>t=>(0,R.jsx)(Te,{...t,start:e}),W={render:U(),play:async({canvasElement:e,args:t})=>{let n=H(e);await z(n.getByRole(`heading`,{name:`Search`,level:1})).toBeInTheDocument(),await z(n.getByText(`In the Archive · 3`)).toBeInTheDocument(),await z(n.getByRole(`heading`,{name:`In the Archive, 3 positions`})).toBeInTheDocument(),await z(n.getByRole(`textbox`,{name:`Search your positions`})).not.toHaveFocus(),await z(n.queryByRole(`button`,{name:`Clear search`})).toBeNull(),await V.click(n.getByRole(`button`,{name:/Northwind Orchard/})),await z(t.onOpen).toHaveBeenCalledWith(z.objectContaining({id:`s1`}),!1),await V.click(n.getByRole(`button`,{name:/Lantern Yard/})),await z(t.onOpen).toHaveBeenLastCalledWith(z.objectContaining({id:`a2`}),!0)}},G={render:U(),play:async({canvasElement:e})=>{let t=H(e);await V.type(t.getByRole(`textbox`,{name:`Search your positions`}),`dana`),await z(t.getAllByRole(`button`,{name:/Northwind|Kestrel/}).length).toBe(2),await z(t.queryByRole(`button`,{name:/Hollow Pine/})).toBeNull(),await z(t.getByText(`In the Archive · 1`)).toBeInTheDocument(),await z(t.getByRole(`heading`,{name:`In the Archive, 1 position`})).toBeInTheDocument()}},K={render:U(`LUMIERE`),play:async({canvasElement:e})=>{let t=H(e);await z(t.getByRole(`button`,{name:/Café Lumière/})).toBeInTheDocument(),await z(t.queryByText(/In the Archive/)).toBeNull()}},q={render:U(`תל אביב`),play:async({canvasElement:e})=>{await z(H(e).getByRole(`button`,{name:/חברת דוגמה/})).toBeInTheDocument()}},J={render:U(`mossgate`),play:async({canvasElement:e})=>{let t=H(e);await z(t.getByText(`In the Archive · 1`)).toBeInTheDocument(),await z(t.queryByRole(`button`,{name:/Northwind/})).toBeNull()}},Y={render:U(`zzq`),play:async({canvasElement:e})=>{let t=H(e);await z(t.getByText(`Nothing matches “zzq”`)).toBeInTheDocument(),await z(t.queryByText(/In the Archive/)).toBeNull(),await V.click(t.getByRole(`button`,{name:`Clear search`})),await z(t.getByRole(`textbox`,{name:`Search your positions`})).toHaveValue(``),await z(t.getByText(`In the Archive · 3`)).toBeInTheDocument()}},X={render:U(`this text is far too long to quote in full on a small phone screen`)},Z={args:{active:[],archived:[]},render:U(),play:async({canvasElement:e})=>{let t=H(e);await z(t.getByRole(`heading`,{name:`A clean slate`})).toBeInTheDocument(),await z(t.getByText(`Positions you add will show up here.`)).toBeInTheDocument(),await z(t.queryByRole(`textbox`)).toBeNull()}},Q={args:{active:[]},render:U()},$={render:e=>(0,R.jsx)(`div`,{style:{width:320,overflow:`hidden`},children:(0,R.jsx)(Te,{...e})})},Oe=[`Overview`,`TypingContactName`,`AccentInsensitiveNoArchive`,`Hebrew`,`OnlyArchivedMatch`,`NoResults`,`NoResultsLongText`,`EmptyStore`,`OnlyArchived`,`Narrow320`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: interactive(),
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: 'Search',
      level: 1
    })).toBeInTheDocument();
    await expect(canvas.getByText('In the Archive · 3')).toBeInTheDocument();
    await expect(canvas.getByRole('heading', {
      name: 'In the Archive, 3 positions'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('textbox', {
      name: 'Search your positions'
    })).not.toHaveFocus();
    await expect(canvas.queryByRole('button', {
      name: 'Clear search'
    })).toBeNull();
    await userEvent.click(canvas.getByRole('button', {
      name: /Northwind Orchard/
    }));
    await expect(args.onOpen).toHaveBeenCalledWith(expect.objectContaining({
      id: 's1'
    }), false);
    await userEvent.click(canvas.getByRole('button', {
      name: /Lantern Yard/
    }));
    await expect(args.onOpen).toHaveBeenLastCalledWith(expect.objectContaining({
      id: 'a2'
    }), true);
  }
}`,...W.parameters?.docs?.source},description:{story:`The overview on open: six active tiles in Stack order, "In the Archive · 3" and three paler tiles; bar not focused.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: interactive(),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole('textbox', {
      name: 'Search your positions'
    }), 'dana');
    await expect(canvas.getAllByRole('button', {
      name: /Northwind|Kestrel/
    }).length).toBe(2);
    await expect(canvas.queryByRole('button', {
      name: /Hollow Pine/
    })).toBeNull();
    await expect(canvas.getByText('In the Archive · 1')).toBeInTheDocument();
    await expect(canvas.getByRole('heading', {
      name: 'In the Archive, 1 position'
    })).toBeInTheDocument();
  }
}`,...G.parameters?.docs?.source},description:{story:`Typing a contact's name that only some positions hold: one active, one archived; the label counts what is shown.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: interactive('LUMIERE'),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', {
      name: /Café Lumière/
    })).toBeInTheDocument();
    await expect(canvas.queryByText(/In the Archive/)).toBeNull();
  }
}`,...K.parameters?.docs?.source},description:{story:`Case and accents are ignored ("cafe" finds "Café Lumière"); no archived match hides the label.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: interactive('תל אביב'),
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole('button', {
      name: /חברת דוגמה/
    })).toBeInTheDocument();
  }
}`,...q.parameters?.docs?.source},description:{story:`Hebrew text is found.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: interactive('mossgate'),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('In the Archive · 1')).toBeInTheDocument();
    await expect(canvas.queryByRole('button', {
      name: /Northwind/
    })).toBeNull();
  }
}`,...J.parameters?.docs?.source},description:{story:`Only archived positions match: the label stays, no active tiles.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: interactive('zzq'),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Nothing matches “zzq”')).toBeInTheDocument();
    await expect(canvas.queryByText(/In the Archive/)).toBeNull();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Clear search'
    }));
    await expect(canvas.getByRole('textbox', {
      name: 'Search your positions'
    })).toHaveValue('');
    await expect(canvas.getByText('In the Archive · 3')).toBeInTheDocument();
  }
}`,...Y.parameters?.docs?.source},description:{story:`Nothing matches: the one line with the typed text in curly quotes; the clear button clears it.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: interactive('this text is far too long to quote in full on a small phone screen')
}`,...X.parameters?.docs?.source},description:{story:`A very long typed text is cut inside the quotes.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    active: [],
    archived: []
  },
  render: interactive(),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: 'A clean slate'
    })).toBeInTheDocument();
    await expect(canvas.getByText('Positions you add will show up here.')).toBeInTheDocument();
    await expect(canvas.queryByRole('textbox')).toBeNull();
  }
}`,...Z.parameters?.docs?.source},description:{story:`No positions at all: "A clean slate" and the Search body line; no search bar; the nav stays.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    active: []
  },
  render: interactive()
}`,...Q.parameters?.docs?.source},description:{story:`Only archived positions exist: the label shows with no active tiles above it.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    width: 320,
    overflow: 'hidden'
  }}>
      <Interactive {...args} />
    </div>
}`,...$.parameters?.docs?.source},description:{story:`320px wide: two columns still fit, no sideways scroll.`,...$.parameters?.docs?.description}}}})))()}ke();export{K as AccentInsensitiveNoArchive,Z as EmptyStore,q as Hebrew,$ as Narrow320,Y as NoResults,X as NoResultsLongText,Q as OnlyArchived,J as OnlyArchivedMatch,W as Overview,G as TypingContactName,Oe as __namedExportsOrder,De as default};