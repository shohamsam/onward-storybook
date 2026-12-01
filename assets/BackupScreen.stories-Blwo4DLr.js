import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./createLucideIcon-BY-0_8fW.js";import{n as ee,t as te}from"./check-DvPNwA3W.js";import{n as ne,t as re}from"./chevron-left-yUQp5nKv.js";import{n as a,t as ie}from"./copy-Da3jDY4w.js";import{n as ae,t as oe}from"./download-BnSJcgLI.js";import{n as se,t as o}from"./NoteLine-D8jUCTF3.js";import{n as s,t as ce}from"./upload-Dz_q7jSl.js";import{n as le,t as ue}from"./TextInputField-TzGXbIgW.js";import{n as de,t as fe}from"./PrimaryButton-CHfnXS3D.js";import{T as pe}from"./mapping-DvFAJ1lJ.js";import{c as me,t as he}from"./data-DSNwtJ-l.js";import{n as ge,t as _e}from"./ConfirmationSheet-DzlJ9gls.js";import{n as ve,t as c}from"./SecondaryButton-B8tu1x0U.js";import{n as l,t as u}from"./SectionLabel-DEXDOopJ.js";import{n as d,o as ye}from"./stackFixtures-DLE0JGwT.js";var f,be;function p(){return(p=e((()=>{r(),f={name:`file-up`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M12 12v6`,key:`3ahymv`}],[`path`,{d:`m15 15-3-3-3 3`,key:`15xj92`}]]},f.node,be=i(f)})))()}function xe(e){switch(e){case`not-json`:return`That isn’t valid JSON, so there is nothing to import.`;case`wrong-shape`:return`That doesn’t look like an Onward file. It needs a list of positions.`;case`newer-version`:return`That file was made by a newer version of the app, so it can’t be imported here.`;case`no-records`:return`That file has no position with a company name, so there is nothing to import.`}}var Se,Ce,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{Se=`_screen_1idhb_4`,Ce=`_content_1idhb_11`,m=`_title_1idhb_19`,h=`_section_1idhb_28`,g=`_body_1idhb_34`,_=`_tall_1idhb_45`,v=`_fileName_1idhb_49`,y=`_status_1idhb_60`,b=`_preview_1idhb_64`,x=`_previewLine_1idhb_70`,S=`_problems_1idhb_79`,C=`_done_1idhb_89`,w=`_backups_1idhb_101`,T=`_backup_1idhb_101`,E=`_backupKind_1idhb_116`,D=`_backupMeta_1idhb_124`,O=`_sheetBody_1idhb_132`,k=`_sheetActions_1idhb_141`,A=`_paste_1idhb_150`,j={screen:Se,content:Ce,title:m,section:h,body:g,tall:_,fileName:v,status:y,preview:b,previewLine:x,problems:S,done:C,backups:w,backup:T,backupKind:E,backupMeta:D,sheetBody:O,sheetActions:k,paste:A}})))()}function we(e){if(!e)return``;let t=new Date(e);return Number.isNaN(t.getTime())?e:t.toLocaleString(`en-US`,{dateStyle:`medium`,timeStyle:`short`})}function N({store:e,backups:t,usageCharacters:n,hasLocks:r,onImport:i,onBack:ee,onOpenStack:ne,onBackedUp:a,defaultText:ae=``,className:se}){let[s,le]=(0,P.useState)(ae),[de,he]=(0,P.useState)(``),[ge,ve]=(0,P.useState)(!1),[l,d]=(0,P.useState)(`idle`),[ye,f]=(0,P.useState)(``),[p,Se]=(0,P.useState)(0),[Ce,m]=(0,P.useState)(!1),[h,g]=(0,P.useState)(!1),[_,v]=(0,P.useState)(``),y=(0,P.useRef)(null),b=(0,P.useRef)(void 0),x=(0,P.useMemo)(()=>s.trim()===``?null:me(s),[s]),S=e.kind!==`unreadable`,C=e.kind===`ok`&&e.positions>0,w=x?.ok===!0&&x.counts.problems>0,T=x?.ok===!0&&S&&l!==`importing`;function E(e,t=``){le(e),he(t),ve(!1),l!==`importing`&&(d(`idle`),f(``))}async function D(e){if(e)try{E(await e.text(),e.name)}catch{ve(!0)}}async function O(){m(!1),d(`importing`);let e=await i(s,w);e.ok?(Se(e.count),d(`done`),le(``),he(``)):(f(e.message),d(`failed`))}function k(){C?m(!0):O()}async function A(){if(e.kind!==`absent`){v(``);try{await navigator.clipboard.writeText(e.raw),a?.(),g(!0),window.clearTimeout(b.current),b.current=window.setTimeout(()=>g(!1),Ee)}catch{v(`Couldn’t copy from this address. Download a file instead, or open the app on localhost or https.`)}}}function M(){if(e.kind!==`absent`){v(``);try{let t=URL.createObjectURL(new Blob([e.raw],{type:`application/json`})),n=document.createElement(`a`);n.href=t,n.download=`onward-backup-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(n),n.click(),n.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),1e3),a?.()}catch{v(`Couldn’t start a download here. Copy the data instead.`)}}}let N=e.kind===`absent`,R=e.kind===`ok`||e.kind===`unreadable`&&e.copyable;return(0,F.jsxs)(`div`,{className:[j.screen,se].filter(Boolean).join(` `),children:[(0,F.jsxs)(`main`,{className:j.content,children:[(0,F.jsx)(c,{className:j.tall,label:`Back to the app`,icon:(0,F.jsx)(re,{size:16}),iconPosition:`leading`,onClick:ee}),(0,F.jsx)(`h1`,{className:j.title,children:`Backup`}),(0,F.jsxs)(`section`,{className:j.section,children:[(0,F.jsx)(u,{text:`Import`}),(0,F.jsx)(`p`,{className:j.body,children:`Choose a saved file or paste its text. Nothing is saved until you press Import.`}),!S&&(0,F.jsx)(o,{children:`The saved data can’t be read, so importing is paused. Start fresh from the main screen first; the old data is kept as a backup.`}),(0,F.jsx)(`input`,{ref:y,type:`file`,accept:`.json,application/json,text/plain`,hidden:!0,"data-testid":`backup-file`,onChange:e=>{D(e.target.files?.[0]),e.target.value=``}}),(0,F.jsx)(c,{className:j.tall,label:`Choose a file`,icon:(0,F.jsx)(be,{size:16}),onClick:()=>y.current?.click()}),de&&(0,F.jsx)(`p`,{className:j.fileName,children:de}),ge&&(0,F.jsx)(o,{children:`Couldn’t read that file. Try pasting its text instead.`}),(0,F.jsx)(ue,{className:j.paste,label:`Or paste the text here`,value:s,onChange:e=>E(e),placeholder:`{ "positions": [ … ] }`,multiline:!0}),(0,F.jsxs)(`div`,{role:`status`,className:j.status,children:[x&&!x.ok&&(0,F.jsx)(o,{children:xe(x.error)}),x?.ok&&(0,F.jsxs)(`div`,{className:j.preview,children:[(0,F.jsxs)(`p`,{className:j.previewLine,children:[x.count===1?`1 position found`:`${L(x.count)} positions found`,(()=>{let e=x.records.filter(e=>pe(e.status)).length;return`: ${L(x.count-e)} on the stack, ${L(e)} archived.`})()]}),w&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(o,{children:x.counts.problems===1?`1 entry has a problem and will be kept as an unreadable record.`:`${L(x.counts.problems)} entries have problems and will be kept as unreadable records.`}),(0,F.jsxs)(`ul`,{className:j.problems,children:[x.problems.slice(0,I).map(e=>(0,F.jsx)(`li`,{children:e},e)),x.problems.length>I&&(0,F.jsxs)(`li`,{children:[`And `,L(x.problems.length-I),` more.`]})]})]})]}),l===`failed`&&(0,F.jsx)(o,{children:ye}),l===`done`&&(0,F.jsxs)(`p`,{className:j.done,children:[(0,F.jsx)(te,{size:16,"aria-hidden":`true`}),(0,F.jsx)(`span`,{children:p===1?`Imported 1 position.`:`Imported ${L(p)} positions.`})]})]}),(0,F.jsx)(fe,{label:w?`Import anyway`:x?.ok?`Import ${L(x.count)} ${x.count===1?`position`:`positions`}`:`Import`,icon:(0,F.jsx)(ce,{size:16}),onClick:k,disabled:!T,loading:l===`importing`}),l===`done`&&(0,F.jsx)(c,{className:j.tall,label:`Open the stack`,onClick:ne??ee})]}),(0,F.jsxs)(`section`,{className:j.section,children:[(0,F.jsx)(u,{text:`Export`}),(0,F.jsx)(`p`,{className:j.body,children:N?`Nothing is saved yet, so there is nothing to export.`:`Copy everything that is saved, or download it as a file.`}),(0,F.jsx)(c,{className:j.tall,label:h?`Copied`:`Copy saved data`,icon:h?(0,F.jsx)(te,{size:16}):(0,F.jsx)(ie,{size:16}),onClick:A,disabled:!R}),(0,F.jsx)(c,{className:j.tall,label:`Download a file`,icon:(0,F.jsx)(oe,{size:16}),onClick:M,disabled:!R}),(0,F.jsx)(`div`,{role:`status`,className:j.status,children:_&&(0,F.jsx)(o,{children:_})})]}),(0,F.jsxs)(`section`,{className:j.section,children:[(0,F.jsx)(u,{text:`Backups on this device`}),t===null?(0,F.jsx)(`p`,{className:j.body,children:`The backups couldn’t be listed here.`}):t.length===0?(0,F.jsx)(`p`,{className:j.body,children:`No backups yet. One is made automatically before every change.`}):(0,F.jsx)(`ul`,{className:j.backups,children:t.map(e=>(0,F.jsxs)(`li`,{className:j.backup,children:[(0,F.jsx)(`span`,{className:j.backupKind,children:Te[e.kind]}),(0,F.jsx)(`span`,{className:j.backupMeta,children:[e.timestamp?we(e.timestamp):``,e.sizeChars===null?`size unknown`:`${L(e.sizeChars)} characters`].filter(Boolean).join(` · `)})]},e.key))}),n!==null&&n>0&&(0,F.jsxs)(`p`,{className:j.body,children:[`The saved data and its backups take about `,L(n),` of roughly 5,000,000 characters of space.`]}),!r&&(0,F.jsx)(`p`,{className:j.body,children:`This address can’t lock saves between tabs. Keep one tab of the app open at a time.`})]})]}),(0,F.jsxs)(_e,{open:Ce,onClose:()=>m(!1),title:`Replace what’s saved?`,children:[(0,F.jsxs)(`p`,{className:j.sheetBody,children:[e.kind===`ok`&&e.positions===1?`The 1 saved position`:`The ${L(e.kind===`ok`?e.positions:0)} saved positions`,` `,`will be replaced by the file’s. The current data stays on this device as a backup copy.`]}),(0,F.jsxs)(`div`,{className:j.sheetActions,children:[(0,F.jsx)(fe,{label:`Keep what I have`,icon:(0,F.jsx)(te,{size:16}),onClick:()=>m(!1)}),(0,F.jsx)(c,{className:j.tall,label:`Replace`,onClick:()=>void O()})]})]})]})}var P,F,Te,I,Ee,L;function R(){return(R=e((()=>{P=t(),ne(),a(),ee(),ae(),p(),s(),ge(),se(),de(),ve(),l(),le(),he(),M(),F=n(),Te={previous:`Before the last change`,replaced:`Before an import replaced the data`,unreadable:`Moved aside by Start fresh`},I=10,Ee=2e3,L=e=>e.toLocaleString(`en-US`),N.__docgenInfo={description:`Backup page — phase B step 2a (2026-10-19), reached at \`#backup\`, not in the nav and not on the
canvas: a plain, calm page built from existing parts (briefs/app-shell-phase-b2a.md §2.6).

**Import.** Choose a file or paste text; \`parseImport\` runs on every change and nothing is written
until the Import button. The preview says how many positions the file holds (and how many are
active or archived) and lists the problem entries (the first ten, then a count). Problems need an
explicit "Import anyway". When the app already holds positions the import REPLACES them, asked
through the confirmation sheet, which says the old data is kept as a backup copy; an empty store
imports straight away. An unreadable store pauses importing (the data layer refuses it): Start
fresh from the main screen first. **Export.** Copy the exact stored string, or download it as a
file (\`onward-backup-<date>.json\`; 2026-10-20 hosting preparation: was \`job-tracker-backup-<date>.json\`,
renamed with the app's new name; the import never reads the file name, so older files still import). **Backups.** A read-only list with dates and sizes in
characters, and the usage line. There is no delete and no restore here.

The page does not read or write storage itself: the caller passes the store, the lists and
\`onImport\`. My calls, not from a design: the section order (Import, Export, Backups), the wording
of the backup kinds, the "about 5,000,000 characters" figure (the usual per-origin limit; an
estimate), the Replace sheet's copy, and 44px minimum height on the buttons here. Not seen on a
phone by the author.

2026-11-19 (Settings): the page is now reached from Settings ("Backup and restore"), and its Back returns
there. Two additive props, \`onOpenStack\` and \`onBackedUp\` (a Copy or a Download records "last backup" for the
Settings row). No other change: the wording pass and any layout change are out of that task (brief section 6).`,methods:[],displayName:`BackupScreen`,props:{store:{required:!0,tsType:{name:`union`,raw:`| { kind: 'absent' }
| { kind: 'ok'; positions: number; raw: string }
| { kind: 'unreadable'; raw: string; copyable: boolean }`,elements:[{name:`signature`,type:`object`,raw:`{ kind: 'absent' }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`'absent'`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ kind: 'ok'; positions: number; raw: string }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`'ok'`,required:!0}},{key:`positions`,value:{name:`number`,required:!0}},{key:`raw`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ kind: 'unreadable'; raw: string; copyable: boolean }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`'unreadable'`,required:!0}},{key:`raw`,value:{name:`string`,required:!0}},{key:`copyable`,value:{name:`boolean`,required:!0}}]}}]},description:``},backups:{required:!0,tsType:{name:`union`,raw:`BackupInfo[] | null`,elements:[{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  key: string;
  kind: BackupKind;
  /** Length of the stored string in characters (UTF-16 code units), or null if it couldn't be read. */
  sizeChars: number | null;
  /** The ISO timestamp from the key name; null for \`.previous\`, which has none. */
  timestamp: string | null;
}`,signature:{properties:[{key:`key`,value:{name:`string`,required:!0}},{key:`kind`,value:{name:`union`,raw:`'previous' | 'replaced' | 'unreadable'`,elements:[{name:`literal`,value:`'previous'`},{name:`literal`,value:`'replaced'`},{name:`literal`,value:`'unreadable'`}],required:!0}},{key:`sizeChars`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!0},description:`Length of the stored string in characters (UTF-16 code units), or null if it couldn't be read.`},{key:`timestamp`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0},description:"The ISO timestamp from the key name; null for `.previous`, which has none."}]}}],raw:`BackupInfo[]`},{name:`null`}]},description:"The backups on this device (`listBackups`), or null when they could not be listed."},usageCharacters:{required:!0,tsType:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}]},description:"`estimateUsage` characters for the saved data and its backups, or null."},hasLocks:{required:!0,tsType:{name:`boolean`},description:"False where `navigator.locks` is missing (plain http on a LAN address): saves are then not\nlocked between tabs, and the page says so."},onImport:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(text: string, acknowledgeProblems: boolean) => Promise<ImportOutcome>`,signature:{arguments:[{type:{name:`string`},name:`text`},{type:{name:`boolean`},name:`acknowledgeProblems`}],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; count: number } | { ok: false; message: string }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; count: number }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`count`,value:{name:`number`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; message: string }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`message`,value:{name:`string`,required:!0}}]}}]}],raw:`Promise<ImportOutcome>`}}},description:`Runs the import. The caller picks the mode (absent store: initial; saved positions: replace).`},onBack:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`"Back to the app". Opened from Settings, this returns to Settings.`},onOpenStack:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`"Open the stack" after an import. Omitted, it does what \`onBack\` does (the page's old behaviour).
Added 2026-11-19: with Settings in front of this page, Back no longer always lands on the Stack.`},onBackedUp:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`A copy or a download was made: the caller records "last backup" (Settings, 2026-11-19). Called after
a successful Copy, and after a Download has been started (the page cannot know it was saved).`},defaultText:{required:!1,tsType:{name:`string`},description:`Story convenience: start with this text pasted.`,defaultValue:{value:`''`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}function De(){let e=[];for(let t=0;t<45;t+=1){let n=t<8,r=null;if(!n){let e=t-8;r=e<25?`Rejected`:e<33?`Ghosted`:e<35?`Withdrawn`:`Position closed`}let i=String(t%27+1).padStart(2,`0`);e.push({id:`syn-${String(t+1).padStart(2,`0`)}`,company:`${ke[t]} ${Ae[t%Ae.length]}`,role:t%4==3?``:je[t%je.length],location:t%3==0?`Testville`:null,workModel:null,jobLink:t%2==0?`https://jobs.example.test/${t+1}`:null,ats:null,howApplied:t%5==0?`cold`:t%5==1?`referred`:t%5==2?`unknown`:null,referredBy:null,appliedDate:t%6==5?null:`2026-09-${i}`,status:n?`active`:`archived`,phase:n?`waiting`:null,lastActivity:`2026-10-${String(t%18+1).padStart(2,`0`)}`,createdAt:`2026-09-${i}T08:00:00.000Z`,events:t%3==1?[{date:`2026-09-${i}`,time:null,type:`recruiter-call`,summary:`Intro call.`,people:[],threadId:`t-${t}`}]:[],contacts:t%7==0?[{name:`Pat Example`,title:`Senior Recruiter`,email:`pat@example.test`,phone:`555-0101`}]:[],nextStep:null,compensation:null,notes:``,flags:[],termination:n?null:{reason:r,feedback:t%4==0?`Went with someone else.`:``,date:`2026-10-${String(t%18+1).padStart(2,`0`)}`,via:`action`},source:`fixture`})}return e}function Oe(){return JSON.stringify({version:1,positions:De().slice(0,12)})}var ke,Ae,je;function Me(){return(Me=e((()=>{ke=`Northwind.Lumen.Quillfeather.Marrow.Tidewater.Copperleaf.Paperlark.Bramble.Saltmarsh.Orbit.Glassworks.Fennel.Hollow.Ironbark.Juniper.Kestrel.Lantern.Mossgate.Nimbus.Oakridge.Pinewick.Quarry.Ridgeline.Sundial.Thistle.Umber.Velvet.Wrenfield.Yarrow.Zephyr.Amberly.Birchwood.Cobalt.Dovetail.Elmstead.Foxglove.Gablewick.Harbor.Ivywell.Jasper.Kingfisher.Larkspur.Meadowbrook.Nettle.Orchard`.split(`.`),Ae=[`Labs`,`Systems`,`Studio`,`Robotics`,`Analytics`,`Co`,`Health`,`Cloud`],je=[`Product Designer`,`Senior UX Designer`,`Design Lead`,`UI Designer`,`Design Systems Designer`]})))()}var Ne,z,B,V,H,Pe,Fe,Ie,U,W,G,K,q,J,Y,X,Z,Q,$,Le;function Re(){return(Re=e((()=>{R(),d(),Me(),Ne=n(),{expect:z,userEvent:B,within:V}=__STORYBOOK_MODULE_TEST__,H=Oe(),Pe=JSON.stringify({version:1,positions:[...De().slice(0,3),{id:`no-company`},7]}),Fe={title:`Screens/Backup`,component:N,parameters:{layout:`fullscreen`},args:{store:{kind:`absent`},backups:[],usageCharacters:null,hasLocks:!0,onImport:async()=>({ok:!0,count:12}),onBack:()=>{}},decorators:[e=>(0,Ne.jsx)(`div`,{style:ye,children:(0,Ne.jsx)(e,{})})]},Ie={kind:`ok`,positions:12,raw:H},U={},W={args:{defaultText:H},play:async({canvasElement:e})=>{let t=V(e);await z(t.getByText(`12 positions found: 8 on the stack, 4 archived.`)).toBeInTheDocument(),await z(t.getByRole(`button`,{name:`Import 12 positions`})).toBeEnabled()}},G={args:{defaultText:Pe},play:async({canvasElement:e})=>{let t=V(e);await z(t.getByText(/2 entries have problems/)).toBeInTheDocument(),await z(t.getByRole(`button`,{name:`Import anyway`})).toBeEnabled()}},K={args:{defaultText:`this is not json`},play:async({canvasElement:e})=>{let t=V(e);await z(t.getByText(`That isn’t valid JSON, so there is nothing to import.`)).toBeInTheDocument(),await z(t.getByRole(`button`,{name:`Import`})).toBeDisabled()}},q={args:{defaultText:`{"hello": "world"}`}},J={args:{defaultText:H,onImport:()=>new Promise(()=>{})},play:async({canvasElement:e})=>{let t=V(e);await B.click(t.getByRole(`button`,{name:`Import 12 positions`})),await z(t.getByRole(`button`,{name:`Import 12 positions`})).toBeDisabled()}},Y={args:{defaultText:H},play:async({canvasElement:e})=>{let t=V(e);await B.click(t.getByRole(`button`,{name:`Import 12 positions`})),await z(await t.findByText(`Imported 12 positions.`)).toBeInTheDocument()}},X={args:{store:Ie,defaultText:H},play:async({canvasElement:e})=>{let t=V(e);await B.click(t.getByRole(`button`,{name:`Import 12 positions`}));let n=await V(document.body).findByRole(`dialog`);await z(V(n).getByText(/stays on this device as a backup copy/)).toBeInTheDocument()}},Z={args:{defaultText:H,onImport:async()=>({ok:!1,message:`Couldn’t import that. The saved data was left as it was.`})},play:async({canvasElement:e})=>{let t=V(e);await B.click(t.getByRole(`button`,{name:`Import 12 positions`})),await z(await t.findByText(`Couldn’t import that. The saved data was left as it was.`)).toBeInTheDocument()}},Q={args:{store:{kind:`unreadable`,raw:`{"version":1,"positions":[`,copyable:!0},defaultText:H}},$={args:{store:Ie,usageCharacters:183204,hasLocks:!1,backups:[{key:`k.previous`,kind:`previous`,sizeChars:91650,timestamp:null},{key:`k.replaced-2026-10-19T09:30:00.000Z`,kind:`replaced`,sizeChars:45120,timestamp:`2026-10-19T09:30:00.000Z`},{key:`k.unreadable-2026-10-18T18:02:10.000Z`,kind:`unreadable`,sizeChars:412,timestamp:`2026-10-18T18:02:10.000Z`}]}},Le=[`NothingChosen`,`FileParsedOk`,`ParsedWithProblems`,`NotJson`,`WrongShape`,`Importing`,`Imported`,`ReplaceConfirmation`,`ImportFailed`,`UnreadableStore`,`WithBackups`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{}`,...U.parameters?.docs?.source},description:{story:`Nothing chosen, nothing saved: Import is off, Export is off.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    defaultText: goodText
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('12 positions found: 8 on the stack, 4 archived.')).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: 'Import 12 positions'
    })).toBeEnabled();
  }
}`,...W.parameters?.docs?.source},description:{story:`A file's text pasted (the file picker fills the same field): the preview counts positions. Not
saved until Import. The store is empty, so Import goes straight through.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    defaultText: withProblems
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(/2 entries have problems/)).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: 'Import anyway'
    })).toBeEnabled();
  }
}`,...G.parameters?.docs?.source},description:{story:`Two entries are not usable positions: listed, and Import becomes "Import anyway".`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    defaultText: 'this is not json'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('That isn’t valid JSON, so there is nothing to import.')).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: 'Import'
    })).toBeDisabled();
  }
}`,...K.parameters?.docs?.source},description:{story:`Not JSON: a plain note with the reason, Import stays off.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    defaultText: '{"hello": "world"}'
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    defaultText: goodText,
    onImport: () => new Promise(() => {})
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Import 12 positions'
    }));
    await expect(canvas.getByRole('button', {
      name: 'Import 12 positions'
    })).toBeDisabled();
  }
}`,...J.parameters?.docs?.source},description:{story:`The call is in flight: the button shows its loading look and cannot be pressed twice.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    defaultText: goodText
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Import 12 positions'
    }));
    await expect(await canvas.findByText('Imported 12 positions.')).toBeInTheDocument();
  }
}`,...Y.parameters?.docs?.source},description:{story:`Done: the line, and a way back to the Stack.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    store: okStore,
    defaultText: goodText
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Import 12 positions'
    }));
    const dialog = await within(document.body).findByRole('dialog');
    await expect(within(dialog).getByText(/stays on this device as a backup copy/)).toBeInTheDocument();
  }
}`,...X.parameters?.docs?.source},description:{story:`The app already holds positions, so an import replaces them: the sheet asks, and says the old
data is kept as a backup copy. "Keep what I have" (primary) takes focus first.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    defaultText: goodText,
    onImport: async () => ({
      ok: false,
      message: 'Couldn’t import that. The saved data was left as it was.'
    })
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Import 12 positions'
    }));
    await expect(await canvas.findByText('Couldn’t import that. The saved data was left as it was.')).toBeInTheDocument();
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    store: {
      kind: 'unreadable',
      raw: '{"version":1,"positions":[',
      copyable: true
    },
    defaultText: goodText
  }
}`,...Q.parameters?.docs?.source},description:{story:`Saved data that can't be read: importing is paused (the data layer refuses it), export still
offers the exact string.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    store: okStore,
    usageCharacters: 183_204,
    hasLocks: false,
    backups: [{
      key: 'k.previous',
      kind: 'previous',
      sizeChars: 91_650,
      timestamp: null
    }, {
      key: 'k.replaced-2026-10-19T09:30:00.000Z',
      kind: 'replaced',
      sizeChars: 45_120,
      timestamp: '2026-10-19T09:30:00.000Z'
    }, {
      key: 'k.unreadable-2026-10-18T18:02:10.000Z',
      kind: 'unreadable',
      sizeChars: 412,
      timestamp: '2026-10-18T18:02:10.000Z'
    }]
  }
}`,...$.parameters?.docs?.source},description:{story:`Saved data present, with backups and the usage line; a store on plain http says it cannot lock.`,...$.parameters?.docs?.description}}}})))()}Re();export{W as FileParsedOk,Z as ImportFailed,Y as Imported,J as Importing,K as NotJson,U as NothingChosen,G as ParsedWithProblems,X as ReplaceConfirmation,Q as UnreadableStore,$ as WithBackups,q as WrongShape,Le as __namedExportsOrder,Fe as default};