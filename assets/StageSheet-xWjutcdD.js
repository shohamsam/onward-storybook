import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./chevron-right-gP5xK4HO.js";import{n as a,t as o}from"./x-CeI8p4y1.js";import{n as s,t as c}from"./ConfirmationSheet-DzlJ9gls.js";import{E as l,S as u,v as d}from"./dashboardFixtures-DG5jXcf8.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{f=`_panel_14ki5_4`,p=`_close_14ki5_11`,m=`_row_14ki5_29`,h=`_more_14ki5_30`,g=`_dot_14ki5_35`,_=`_dotApplied_14ki5_41`,v=`_dotCall_14ki5_44`,y=`_dotInterview_14ki5_47`,b=`_dotOffer_14ki5_50`,x=`_sub_14ki5_54`,S=`_group_14ki5_63`,C=`_groupTitle_14ki5_66`,w=`_list_14ki5_74`,T=`_name_14ki5_100`,E=`_tile_14ki5_106`,D=`_text_14ki5_122`,O=`_line_14ki5_130`,k=`_reason_14ki5_150`,A=`_chevron_14ki5_162`,j=`_faded_14ki5_168`,M={panel:f,close:p,row:m,more:h,dot:g,dotApplied:_,dotCall:v,dotInterview:y,dotOffer:b,sub:x,group:S,groupTitle:C,list:w,name:T,tile:E,text:D,line:O,reason:k,chevron:A,faded:j}})))()}function P(e,t,n,r){let i=[];e.role&&i.push(e.role);let a=l(e.date,r);if(t===`here`&&a&&i.push(n===`applied`?`applied ${a}`:`${d[n].toLowerCase()} ${a}`),t===`moved`){let t=d[e.furthest];i.push(e.archived?`${t}, ended`:e.furthest===`offer`?t:`now at ${t}`)}return t===`stopped`&&a&&i.push(a),i.join(` · `)}function F({row:e,group:t,stage:n,today:r,onOpen:a}){let o=t===`stopped`,s=P(e,t,n,r);return(0,z.jsx)(`li`,{children:(0,z.jsxs)(`button`,{type:`button`,className:[M.row,o?M.faded:``].filter(Boolean).join(` `),onClick:a,children:[(0,z.jsx)(`span`,{className:M.tile,"aria-hidden":`true`,children:e.company.charAt(0).toUpperCase()||`?`}),(0,z.jsxs)(`span`,{className:M.text,children:[(0,z.jsx)(`span`,{className:M.name,children:e.company}),s&&(0,z.jsx)(`span`,{className:M.line,children:s})]}),o&&(0,z.jsx)(`span`,{className:M.reason,children:e.reason||`Ended`}),(0,z.jsx)(i,{size:16,className:M.chevron,"aria-hidden":`true`})]})})}function I({stage:e,groups:t,today:n,onOpenCompany:r,onClose:i}){let[a,s]=(0,R.useState)({here:!1,moved:!1,stopped:!1});return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(`button`,{type:`button`,className:M.close,onClick:i,"aria-label":`Close`,children:(0,z.jsx)(o,{size:20,"aria-hidden":`true`})}),(0,z.jsxs)(`p`,{className:M.sub,children:[t.here.length+t.moved.length+t.stopped.length,` `,t.here.length+t.moved.length+t.stopped.length===1?`company`:`companies`,` `,e===`applied`?`applied`:`got this far`]}),V.map(({key:i,title:o})=>{let c=t[i];if(c.length===0)return null;let l=a[i]?c:c.slice(0,4);return(0,z.jsxs)(`section`,{className:M.group,"aria-label":`${o}, ${c.length}`,children:[(0,z.jsxs)(`h3`,{className:M.groupTitle,children:[o,` · `,c.length]}),(0,z.jsx)(`ul`,{className:M.list,children:l.map((t,a)=>(0,z.jsx)(F,{row:t,group:i,stage:e,today:n,onOpen:()=>r(t)},`${t.id}-${a}`))}),c.length>l.length&&(0,z.jsxs)(`button`,{type:`button`,className:M.more,onClick:()=>s(e=>({...e,[i]:!0})),children:[`Show `,c.length-l.length,` more`]})]},i)})]})}function L({stage:e,groups:t,today:n,onOpenCompany:r,onClose:i,className:a}){let[o,s]=(0,R.useState)(e??`applied`);e&&e!==o&&s(e);let l=e??o;return(0,z.jsx)(c,{open:e!==null,onClose:i,title:d[l],titleLead:(0,z.jsx)(`span`,{className:`${M.dot} ${B[l]}`}),className:[M.panel,a].filter(Boolean).join(` `),children:(0,z.jsx)(I,{stage:l,groups:t,today:n,onOpenCompany:r,onClose:i},l)})}var R,z,B,V;function H(){return(H=e((()=>{R=t(),r(),a(),s(),u(),N(),z=n(),B={applied:M.dotApplied,call:M.dotCall,interview:M.dotInterview,offer:M.dotOffer},V=[{key:`here`,title:`Still here`},{key:`moved`,title:`Moved on`},{key:`stopped`,title:`Stopped here`}],L.__docgenInfo={description:`Stage sheet, Dashboard slice 2 (built 2026-11-17 from \`briefs/dashboard-slice-2.md\` 6.4; look:
\`design-briefs/dashboard-stage-sheet-v4c.reference.html\`, restyled to the card rules). The companies
that got as far as a stage, in three groups: Still here (active, furthest = this stage), Moved on
(furthest later, active or ended) and Stopped here (ended at this stage, faded, with the reason in
words). Built ON the app's \`ConfirmationSheet\` (its scrim, rise, focus trap, Escape, scrim tap and
focus return), not beside it. A group of more than four rows shows four and a "Show N more" button.

Differences from the reference, all from the card rules or the existing sheet: no drag handle (the
sheet has none and nothing drags it), weights 400/500 only, the tile is a circle (999) with an ink
initial on the neutral surface (the reference's purple-on-purple letter is a third text colour), and
the stopped tile takes the pale tint. The title was the page-title size (28/500) by re-pointing the
sheet's heading tokens through \`className\`; 2026-11-17 (type scale): \`type/display\` is retired, so that override is
gone and the title is plain \`type/title\` (19/600) like every sheet. Reduced motion is the sheet's own.

Calls I made (easy to change): Applied's count line reads "45 companies applied", not "got this far";
a Moved-on active offer reads "Offer" (the brief's wording) rather than "now at Offer"; Still here
shows "call Oct 30" style (a short date as the Card shows step dates) instead of "4 days ago"; the
company row is one button with a chevron, ended rows keep the chevron after the reason. All words
PROVISIONAL (ux-writer to review).

2026-11-25 (stage colours, \`design-briefs/dashboard-stage-colors.md\`): the small stage dot in the header is now the same
colour as that stage's bar on the How far page (Applied \`-done\`, the others \`-strong\`). Not changed: the stopped
tile's pale tint (\`accent-100\`, a faded row, not a stage colour; flagged in the status doc for a second look).`,methods:[],displayName:`StageSheet`,props:{stage:{required:!0,tsType:{name:`union`,raw:`Stage | null`,elements:[{name:`union`,raw:`'offer' | 'interview' | 'call' | 'applied'`,elements:[{name:`literal`,value:`'offer'`},{name:`literal`,value:`'interview'`},{name:`literal`,value:`'call'`},{name:`literal`,value:`'applied'`}]},{name:`null`}]},description:`The stage whose companies are listed; null closes the sheet.`},groups:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  /** Active, furthest stage = this one. */
  here: SheetRow[];
  /** Furthest stage later than this one, active or archived. Furthest first, then Stack order, then Archive order. */
  moved: SheetRow[];
  /** Archived, furthest stage = this one. */
  stopped: SheetRow[];
}`,signature:{properties:[{key:`here`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  /** The STORED id (a twin's is the first record's: the card it opens). */
  id: string;
  company: string;
  role: string;
  archived: boolean;
  /** Furthest stage this position reached. */
  furthest: Stage;
  /** Still here: date of the latest done step at this stage (applied date for Applied). Stopped here:
   * end date, else last activity. Moved on: null. 'YYYY-MM-DD' or null. */
  date: string | null;
  /** The ending reason as stored ("Rejected", "Ghosted", ...); '' when none or not archived. */
  reason: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0},description:`The STORED id (a twin's is the first record's: the card it opens).`},{key:`company`,value:{name:`string`,required:!0}},{key:`role`,value:{name:`string`,required:!0}},{key:`archived`,value:{name:`boolean`,required:!0}},{key:`furthest`,value:{name:`union`,raw:`'offer' | 'interview' | 'call' | 'applied'`,elements:[{name:`literal`,value:`'offer'`},{name:`literal`,value:`'interview'`},{name:`literal`,value:`'call'`},{name:`literal`,value:`'applied'`}],required:!0},description:`Furthest stage this position reached.`},{key:`date`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0},description:`Still here: date of the latest done step at this stage (applied date for Applied). Stopped here:
end date, else last activity. Moved on: null. 'YYYY-MM-DD' or null.`},{key:`reason`,value:{name:`string`,required:!0},description:`The ending reason as stored ("Rejected", "Ghosted", ...); '' when none or not archived.`}]}}],raw:`SheetRow[]`,required:!0},description:`Active, furthest stage = this one.`},{key:`moved`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  /** The STORED id (a twin's is the first record's: the card it opens). */
  id: string;
  company: string;
  role: string;
  archived: boolean;
  /** Furthest stage this position reached. */
  furthest: Stage;
  /** Still here: date of the latest done step at this stage (applied date for Applied). Stopped here:
   * end date, else last activity. Moved on: null. 'YYYY-MM-DD' or null. */
  date: string | null;
  /** The ending reason as stored ("Rejected", "Ghosted", ...); '' when none or not archived. */
  reason: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0},description:`The STORED id (a twin's is the first record's: the card it opens).`},{key:`company`,value:{name:`string`,required:!0}},{key:`role`,value:{name:`string`,required:!0}},{key:`archived`,value:{name:`boolean`,required:!0}},{key:`furthest`,value:{name:`union`,raw:`'offer' | 'interview' | 'call' | 'applied'`,elements:[{name:`literal`,value:`'offer'`},{name:`literal`,value:`'interview'`},{name:`literal`,value:`'call'`},{name:`literal`,value:`'applied'`}],required:!0},description:`Furthest stage this position reached.`},{key:`date`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0},description:`Still here: date of the latest done step at this stage (applied date for Applied). Stopped here:
end date, else last activity. Moved on: null. 'YYYY-MM-DD' or null.`},{key:`reason`,value:{name:`string`,required:!0},description:`The ending reason as stored ("Rejected", "Ghosted", ...); '' when none or not archived.`}]}}],raw:`SheetRow[]`,required:!0},description:`Furthest stage later than this one, active or archived. Furthest first, then Stack order, then Archive order.`},{key:`stopped`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  /** The STORED id (a twin's is the first record's: the card it opens). */
  id: string;
  company: string;
  role: string;
  archived: boolean;
  /** Furthest stage this position reached. */
  furthest: Stage;
  /** Still here: date of the latest done step at this stage (applied date for Applied). Stopped here:
   * end date, else last activity. Moved on: null. 'YYYY-MM-DD' or null. */
  date: string | null;
  /** The ending reason as stored ("Rejected", "Ghosted", ...); '' when none or not archived. */
  reason: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0},description:`The STORED id (a twin's is the first record's: the card it opens).`},{key:`company`,value:{name:`string`,required:!0}},{key:`role`,value:{name:`string`,required:!0}},{key:`archived`,value:{name:`boolean`,required:!0}},{key:`furthest`,value:{name:`union`,raw:`'offer' | 'interview' | 'call' | 'applied'`,elements:[{name:`literal`,value:`'offer'`},{name:`literal`,value:`'interview'`},{name:`literal`,value:`'call'`},{name:`literal`,value:`'applied'`}],required:!0},description:`Furthest stage this position reached.`},{key:`date`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0},description:`Still here: date of the latest done step at this stage (applied date for Applied). Stopped here:
end date, else last activity. Moved on: null. 'YYYY-MM-DD' or null.`},{key:`reason`,value:{name:`string`,required:!0},description:`The ending reason as stored ("Rejected", "Ghosted", ...); '' when none or not archived.`}]}}],raw:`SheetRow[]`,required:!0},description:`Archived, furthest stage = this one.`}]}},description:"The three groups for that stage (`stageGroups`)."},today:{required:!0,tsType:{name:`string`},description:`Today as 'YYYY-MM-DD', for the short dates ("Oct 28" or "Oct 28, 2025").`},onOpenCompany:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(row: SheetRow) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  /** The STORED id (a twin's is the first record's: the card it opens). */
  id: string;
  company: string;
  role: string;
  archived: boolean;
  /** Furthest stage this position reached. */
  furthest: Stage;
  /** Still here: date of the latest done step at this stage (applied date for Applied). Stopped here:
   * end date, else last activity. Moved on: null. 'YYYY-MM-DD' or null. */
  date: string | null;
  /** The ending reason as stored ("Rejected", "Ghosted", ...); '' when none or not archived. */
  reason: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0},description:`The STORED id (a twin's is the first record's: the card it opens).`},{key:`company`,value:{name:`string`,required:!0}},{key:`role`,value:{name:`string`,required:!0}},{key:`archived`,value:{name:`boolean`,required:!0}},{key:`furthest`,value:{name:`union`,raw:`'offer' | 'interview' | 'call' | 'applied'`,elements:[{name:`literal`,value:`'offer'`},{name:`literal`,value:`'interview'`},{name:`literal`,value:`'call'`},{name:`literal`,value:`'applied'`}],required:!0},description:`Furthest stage this position reached.`},{key:`date`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0},description:`Still here: date of the latest done step at this stage (applied date for Applied). Stopped here:
end date, else last activity. Moved on: null. 'YYYY-MM-DD' or null.`},{key:`reason`,value:{name:`string`,required:!0},description:`The ending reason as stored ("Rejected", "Ghosted", ...); '' when none or not archived.`}]}},name:`row`}],return:{name:`void`}}},description:`A company row was tapped.`},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Close button, Escape and a tap on the scrim.`},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}export{H as n,L as t};