import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./createLucideIcon-BY-0_8fW.js";import{n as a,t as ee}from"./BottomNav-OYKoGKRa.js";import{i as o,n as s,r as te,t as c}from"./SettingsRow-BSBYI5mK.js";import{n as l,t as ne}from"./download-BnSJcgLI.js";import{n as u,t as re}from"./HeaderBar-COKM3ZzQ.js";import{n as d,t as ie}from"./mail-C-Psn_ez.js";import{n as f,t as ae}from"./smartphone-DKieMLRj.js";import{n as p,t as oe}from"./trash-C7DJDTF7.js";import{n as m,o as h}from"./stackFixtures-DLE0JGwT.js";import{n as g,t as se}from"./AddToHomeScreenSheet-CLbpoXy7.js";import{n as _,t as ce}from"./DeleteEverythingSheet-Dnj0pMI0.js";var v,y;function b(){return(b=e((()=>{r(),v={name:`compass`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z`,key:`9ktpf1`}]]},v.node,y=i(v)})))()}var x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{x=`_screen_1mh0p_3`,S=`_topbar_1mh0p_13`,C=`_main_1mh0p_17`,w=`_groupLabel_1mh0p_25`,T=`_card_1mh0p_35`,E=`_item_1mh0p_45`,D=`_about_1mh0p_59`,O=`_aboutText_1mh0p_67`,k=`_version_1mh0p_68`,A={screen:x,topbar:S,main:C,groupLabel:w,card:T,item:E,about:D,aboutText:O,version:k}})))()}function M({lastBackupText:e,positionCount:t,canDelete:n=!0,showAddToHomeScreen:r=!0,homeScreenSteps:i=`iphone`,onInstall:a,feedbackHref:o=null,supportHref:s,buildDate:l,countsVisits:u=!1,onBack:d,onOpenBackup:f,onShowTour:p,onDeleteEverything:m,onNavigate:h,defaultSheet:g,className:_}){let[v,b]=(0,N.useState)(g===`home-screen`),[x,S]=(0,N.useState)(g===`delete`),C=[A.screen,_].filter(Boolean).join(` `);return(0,P.jsxs)(`div`,{className:C,children:[(0,P.jsx)(`div`,{className:A.topbar,children:(0,P.jsx)(re,{title:`Settings`,onBack:d})}),(0,P.jsxs)(`main`,{className:A.main,children:[(0,P.jsxs)(`section`,{className:A.group,"aria-labelledby":`settings-data`,children:[(0,P.jsx)(`h2`,{className:A.groupLabel,id:`settings-data`,children:`Your data`}),(0,P.jsxs)(`ul`,{className:A.card,children:[(0,P.jsx)(`li`,{className:A.item,children:(0,P.jsx)(c,{icon:(0,P.jsx)(ne,{size:20}),label:`Backup and restore`,detail:e,onClick:f})}),(0,P.jsx)(`li`,{className:A.item,children:(0,P.jsx)(c,{icon:(0,P.jsx)(oe,{size:20}),label:`Delete everything`,tone:`danger`,disabled:!n,onClick:()=>S(!0)})})]})]}),(0,P.jsxs)(`section`,{className:A.group,"aria-labelledby":`settings-onward`,children:[(0,P.jsx)(`h2`,{className:A.groupLabel,id:`settings-onward`,children:`Onward`}),(0,P.jsxs)(`ul`,{className:A.card,children:[p&&(0,P.jsx)(`li`,{className:A.item,"data-tour-row":``,children:(0,P.jsx)(c,{icon:(0,P.jsx)(y,{size:20}),label:`Show the welcome tour`,onClick:p})}),r&&(0,P.jsx)(`li`,{className:A.item,children:(0,P.jsx)(c,{icon:(0,P.jsx)(ae,{size:20}),label:`Add to Home Screen`,onClick:a??(()=>b(!0))})}),o&&(0,P.jsx)(`li`,{className:A.item,children:(0,P.jsx)(c,{icon:(0,P.jsx)(ie,{size:20}),label:`Send feedback`,trailing:`external`,href:o})}),(0,P.jsx)(`li`,{className:A.item,children:(0,P.jsx)(c,{icon:(0,P.jsx)(te,{size:20}),label:`Support Onward`,detail:`Buy me a coffee`,trailing:`external`,href:s,newTab:!0})})]})]}),(0,P.jsxs)(`section`,{className:A.group,"aria-labelledby":`settings-about`,children:[(0,P.jsx)(`h2`,{className:A.groupLabel,id:`settings-about`,children:`About`}),(0,P.jsxs)(`div`,{className:A.about,children:[(0,P.jsx)(`p`,{className:A.aboutText,children:`Everything you add stays on this phone. There are no accounts.`}),(0,P.jsx)(`p`,{className:A.aboutText,children:`Job links go to a link reader to fill in the company and role. Company names go to a logo directory to find logos.`}),u&&(0,P.jsx)(`p`,{className:A.aboutText,children:`Onward counts visits anonymously, with no cookies. None of your data is sent.`}),(0,P.jsxs)(`p`,{className:A.version,children:[`Onward · updated `,l]})]})]})]}),(0,P.jsx)(ee,{active:`settings`,onNavigate:h}),(0,P.jsx)(se,{open:v,onClose:()=>b(!1),steps:i}),(0,P.jsx)(ce,{open:x,onClose:()=>S(!1),positionCount:t,onDownloadFirst:()=>{S(!1),f()},onDelete:m})]})}var N,P;function F(){return(F=e((()=>{N=t(),o(),b(),l(),d(),f(),p(),g(),a(),_(),u(),s(),j(),P=n(),M.__docgenInfo={description:`Settings (2026-11-19, \`briefs/settings.md\`, boards \`settings-03\` to \`settings-09\`). Back at the top left
(HeaderBar), then three groups of rows on white cards: Your data (Backup and restore with its "last backup"
line, Delete everything in danger red), Onward (Add to Home Screen, Send feedback, Support Onward), About
(what stays on the phone, what is sent where, "Onward · updated <build date>"). The Bottom Nav is shown with
no tab active.

Copy is the canvas's, used as v1 (the ux-writer reviews it after the build): the canvas shows "Last backup 12
days ago" where the brief wrote "Last backup: 12 days ago"; the canvas wins as the newer, approved board.
The "on Ko-fi" still visible behind the sheets on boards 05/07/09 is NOT built (brief: the row reads "Buy me a
coffee"). Add to Home Screen is hidden when running standalone; Send feedback is hidden while there is no
address; Delete everything is DISABLED (not hidden) when nothing is stored (designer's call in the brief; mine:
a visible, dimmed row says it exists and why it does nothing). Rows are at least 60px tall (the brief asks 44px).
**2026-11-23 (first-run tour):** a first row "Show the welcome tour" (Compass icon, FR-SETTINGS-ROW) in the Onward group,
shown for everyone when \`onShowTour\` is given; the shell decides where it goes (no positions: the Stack's deck, card
1; with positions: the full-screen tour). Its \`<li>\` carries \`data-tour-row\` so the shell can put focus back on it
when the tour closes.
Built from the app's tokens and components, not the boards' pixel values: the 2px difference in the divider's
left edge is the gap token (12) where the board has 14. Not seen on a phone by the author.`,methods:[],displayName:`SettingsScreen`,props:{lastBackupText:{required:!0,tsType:{name:`string`},description:'The Backup row\'s second line, from `describeLastBackup` ("Last backup 12 days ago", "Not backed up yet").'},positionCount:{required:!0,tsType:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}]},description:`Saved positions, for Delete everything's first sheet; null when unknown (the store is unreadable).`},canDelete:{required:!1,tsType:{name:`boolean`},description:`False: Delete everything is drawn disabled (nothing is stored). Default true.`,defaultValue:{value:`true`,computed:!1}},showAddToHomeScreen:{required:!1,tsType:{name:`boolean`},description:`False when Onward already runs from the Home Screen: the Add to Home Screen row is not shown. Default true.`,defaultValue:{value:`true`,computed:!1}},homeScreenSteps:{required:!1,tsType:{name:`union`,raw:`'iphone' | 'android' | 'general'`,elements:[{name:`literal`,value:`'iphone'`},{name:`literal`,value:`'android'`},{name:`literal`,value:`'general'`}]},description:`Which phone's steps the Add to Home Screen sheet shows (2026-11-26). Default 'iphone'.`,defaultValue:{value:`'iphone'`,computed:!1}},onInstall:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Given while Chrome offers to install Onward: the row opens Chrome's install dialog at once, no sheet (2026-11-26, brief decision 4).`},feedbackHref:{required:!1,tsType:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]},description:"A `mailto:` link for Send feedback. Null or omitted: the row is not shown (no address decided yet).",defaultValue:{value:`null`,computed:!1}},supportHref:{required:!0,tsType:{name:`string`},description:`The Ko-fi address, opened outside the app.`},buildDate:{required:!0,tsType:{name:`string`},description:`The build's date as it reads ("19 Nov 2026").`},countsVisits:{required:!1,tsType:{name:`boolean`},description:"True while visits are counted (`analyticsOn`): About says so. Default false.",defaultValue:{value:`false`,computed:!1}},onBack:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Back (top left).`},onOpenBackup:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Backup and restore: opens the Backup page. Also what "Download a backup first" does.`},onShowTour:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`"Show the welcome tour" (first row of the Onward group, for everyone, 2026-11-23). Omitted: the row is not drawn.`},onDeleteEverything:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => Promise<boolean> | boolean`,signature:{arguments:[],return:{name:`union`,raw:`Promise<boolean> | boolean`,elements:[{name:`Promise`,elements:[{name:`boolean`}],raw:`Promise<boolean>`},{name:`boolean`}]}}},description:`Runs the deletion after both confirmations; resolves true when everything is gone.`},onNavigate:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: BottomNavItemId) => void`,signature:{arguments:[{type:{name:`union`,raw:`'settings' | 'stack' | 'add' | 'dashboard' | 'search'`,elements:[{name:`literal`,value:`'settings'`},{name:`literal`,value:`'stack'`},{name:`literal`,value:`'add'`},{name:`literal`,value:`'dashboard'`},{name:`literal`,value:`'search'`}]},name:`item`}],return:{name:`void`}}},description:``},defaultSheet:{required:!1,tsType:{name:`union`,raw:`'home-screen' | 'delete'`,elements:[{name:`literal`,value:`'home-screen'`},{name:`literal`,value:`'delete'`}]},description:`Story convenience: start with this sheet open. The screen owns both after that.`},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,le;function ue(){return(ue=e((()=>{F(),m(),I=n(),{expect:L,fn:R,userEvent:z,within:B}=__STORYBOOK_MODULE_TEST__,V={title:`Screens/Settings`,component:M,parameters:{layout:`fullscreen`},args:{lastBackupText:`Last backup 12 days ago`,positionCount:24,supportHref:`https://ko-fi.com/shohams`,buildDate:`19 Nov 2026`,onBack:R(),onOpenBackup:R(),onShowTour:R(),onDeleteEverything:R(()=>!0),onNavigate:R()},decorators:[e=>(0,I.jsx)(`div`,{style:h,children:(0,I.jsx)(e,{})})]},H={play:async({canvasElement:e})=>{let t=B(e);await L(t.getByText(`Last backup 12 days ago`)).toBeInTheDocument(),await L(t.queryByText(`Send feedback`)).toBeNull();let n=t.getByRole(`link`,{name:/Support Onward/});await L(n).toHaveAttribute(`href`,`https://ko-fi.com/shohams`),await L(n).toHaveAttribute(`target`,`_blank`),await L(n).toHaveAttribute(`rel`,L.stringContaining(`noopener`));for(let t of e.querySelectorAll(`main button, main a`))await L(t.getBoundingClientRect().height).toBeGreaterThanOrEqual(44)}},U={args:{feedbackHref:`mailto:someone@example.com?subject=Onward%20feedback`},play:async({canvasElement:e})=>{await L(B(e).getByRole(`link`,{name:/Send feedback/})).toHaveAttribute(`href`,`mailto:someone@example.com?subject=Onward%20feedback`)}},W={args:{countsVisits:!0},play:async({canvasElement:e})=>{await L(B(e).getByText(/counts visits anonymously/)).toBeVisible()}},G={args:{showAddToHomeScreen:!1},play:async({canvasElement:e})=>{await L(B(e).queryByText(`Add to Home Screen`)).toBeNull()}},K={args:{lastBackupText:`Not backed up yet`}},q={args:{canDelete:!1,lastBackupText:`Not backed up yet`,positionCount:0},play:async({canvasElement:e})=>{let t=B(e);await L(t.getByRole(`button`,{name:/Delete everything/})).toBeDisabled(),await L(t.getByRole(`button`,{name:/Backup and restore/})).toBeEnabled()}},J={args:{positionCount:null,lastBackupText:`Not backed up yet`}},Y={play:async({canvasElement:e,args:t})=>{let n=B(e);await z.click(n.getByRole(`button`,{name:/Backup and restore/})),await L(t.onOpenBackup).toHaveBeenCalledTimes(1),await z.click(n.getByRole(`button`,{name:`Back`})),await L(t.onBack).toHaveBeenCalledTimes(1)}},X={play:async({canvasElement:e})=>{await L(B(e).getByRole(`button`,{name:`Settings`,current:`page`})).toBeInTheDocument(),await L(B(e).getByRole(`button`,{name:`Stack`})).toBeInTheDocument()}},Z={args:{defaultSheet:`home-screen`}},Q={args:{defaultSheet:`delete`}},$={play:async({canvasElement:e,args:t})=>{let n=B(e).getByRole(`heading`,{name:`Onward`}).closest(`section`),r=B(n).getAllByRole(`button`)[0];await L(r).toHaveAccessibleName(`Show the welcome tour`),await L(r.getBoundingClientRect().height).toBeGreaterThanOrEqual(44),await z.click(r),await L(t.onShowTour).toHaveBeenCalledTimes(1)}},le=[`InTheBrowser`,`WithFeedbackRow`,`CountsVisits`,`FromTheHomeScreen`,`NeverBackedUp`,`EmptyApp`,`StoreUnreadable`,`RowsAndBack`,`NavWithSettingsActive`,`AddToHomeScreenOpen`,`DeleteStep1`,`ShowTheWelcomeTourRow`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Last backup 12 days ago')).toBeInTheDocument();
    await expect(canvas.queryByText('Send feedback')).toBeNull();
    const support = canvas.getByRole('link', {
      name: /Support Onward/
    });
    await expect(support).toHaveAttribute('href', 'https://ko-fi.com/shohams');
    await expect(support).toHaveAttribute('target', '_blank');
    await expect(support).toHaveAttribute('rel', expect.stringContaining('noopener'));
    for (const el of canvasElement.querySelectorAll('main button, main a')) {
      await expect((el as HTMLElement).getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    }
  }
}`,...H.parameters?.docs?.source},description:{story:`Board settings-03: in the browser, every row. Send feedback is hidden: no address is decided yet (the shipped state).`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    feedbackHref: 'mailto:someone@example.com?subject=Onward%20feedback'
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole('link', {
      name: /Send feedback/
    })).toHaveAttribute('href', 'mailto:someone@example.com?subject=Onward%20feedback');
  }
}`,...U.parameters?.docs?.source},description:{story:`With an address filled in, the Send feedback row appears, as a mail link with the subject only.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    countsVisits: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByText(/counts visits anonymously/)).toBeVisible();
  }
}`,...W.parameters?.docs?.source},description:{story:`2026-11-25: while visits are counted (a Cloudflare token is set), About says so. Off by default.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    showAddToHomeScreen: false
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByText('Add to Home Screen')).toBeNull();
  }
}`,...G.parameters?.docs?.source},description:{story:`Board settings-04: from the Home Screen, no Add to Home Screen row.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    lastBackupText: 'Not backed up yet'
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    canDelete: false,
    lastBackupText: 'Not backed up yet',
    positionCount: 0
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', {
      name: /Delete everything/
    })).toBeDisabled();
    await expect(canvas.getByRole('button', {
      name: /Backup and restore/
    })).toBeEnabled();
  }
}`,...q.parameters?.docs?.source},description:{story:`Nothing stored: Delete everything is dimmed and cannot be pressed; Backup and restore is still there.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    positionCount: null,
    lastBackupText: 'Not backed up yet'
  }
}`,...J.parameters?.docs?.source},description:{story:`The unreadable store: the count is unknown, the first sheet says "everything".`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: /Backup and restore/
    }));
    await expect(args.onOpenBackup).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Back'
    }));
    await expect(args.onBack).toHaveBeenCalledTimes(1);
  }
}`,...Y.parameters?.docs?.source},description:{story:`The rows call their handlers.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole('button', {
      name: 'Settings',
      current: 'page'
    })).toBeInTheDocument();
    await expect(within(canvasElement).getByRole('button', {
      name: 'Stack'
    })).toBeInTheDocument();
  }
}`,...X.parameters?.docs?.source},description:{story:`The Bottom Nav is there, with the Settings tab current (it is a tab since 2026-11-22).`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    defaultSheet: 'home-screen'
  }
}`,...Z.parameters?.docs?.source},description:{story:`Board settings-09: the Add to Home Screen sheet.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    defaultSheet: 'delete'
  }
}`,...Q.parameters?.docs?.source},description:{story:`Board settings-05: Delete everything, step 1.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('heading', {
      name: 'Onward'
    }).closest('section') as HTMLElement;
    const first = within(group).getAllByRole('button')[0];
    await expect(first).toHaveAccessibleName('Show the welcome tour');
    await expect(first.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    await userEvent.click(first);
    await expect(args.onShowTour).toHaveBeenCalledTimes(1);
  }
}`,...$.parameters?.docs?.source},description:{story:`First-run tour (2026-11-23): "Show the welcome tour" is the first row of the Onward group, for everyone, and calls its handler.`,...$.parameters?.docs?.description}}}})))()}ue();export{Z as AddToHomeScreenOpen,W as CountsVisits,Q as DeleteStep1,q as EmptyApp,G as FromTheHomeScreen,H as InTheBrowser,X as NavWithSettingsActive,K as NeverBackedUp,Y as RowsAndBack,$ as ShowTheWelcomeTourRow,J as StoreUnreadable,U as WithFeedbackRow,le as __namedExportsOrder,V as default};