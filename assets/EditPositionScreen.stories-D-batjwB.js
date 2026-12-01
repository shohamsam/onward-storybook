import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./createLucideIcon-BY-0_8fW.js";import{n as a,t as o}from"./BottomNav-OYKoGKRa.js";import{n as s,t as ee}from"./check-DvPNwA3W.js";import{n as te,t as ne}from"./clipboard-BBRF-DdU.js";import{n as re,t as ie}from"./copy-Da3jDY4w.js";import{n as ae,t as oe}from"./HeaderBar-COKM3ZzQ.js";import{n as se,t as ce}from"./pencil-CqvAavYo.js";import{n as le,t as c}from"./NoteLine-D8jUCTF3.js";import{n as ue,t as de}from"./x-CeI8p4y1.js";import{n as fe,t as pe}from"./TextInputField-TzGXbIgW.js";import{n as me,t as he}from"./Dropdown-f_pEbtL1.js";import{n as ge,t as _e}from"./PrimaryButton-CHfnXS3D.js";import{n as ve,t as l}from"./pasteFields-DU_Vdklb.js";import{k as u,n as ye}from"./mapping-DvFAJ1lJ.js";import{d,l as be,t as xe}from"./data-DSNwtJ-l.js";import{n as Se,t as Ce}from"./ConfirmationSheet-DzlJ9gls.js";import{n as we,t as Te}from"./SecondaryButton-B8tu1x0U.js";import{n as Ee,t as De}from"./LogoTile-CFRQQa_w.js";import{n as Oe,o as ke}from"./stackFixtures-DLE0JGwT.js";import{a as Ae,n as je,t as Me}from"./logoFixtures-BglSk4-C.js";var f,Ne;function p(){return(p=e((()=>{r(),f={name:`pencil-line`,size:24,node:[[`path`,{d:`M13 21h8`,key:`1jsn5i`}],[`path`,{d:`m15 5 4 4`,key:`1mk7zo`}],[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,key:`1a8usu`}]]},f.node,Ne=i(f)})))()}var m,Pe;function Fe(){return(Fe=e((()=>{r(),m={name:`undo-2`,size:24,node:[[`path`,{d:`M9 14 4 9l5-5`,key:`102s5s`}],[`path`,{d:`M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11`,key:`f3b9sd`}]]},m.node,Pe=i(m)})))()}function Ie(e,t){if(t.startsWith(`contacts.`)){let[,n,r]=t.split(`.`);return e.contacts?.[n]?.[r]}return e[t]}function Le(e){let t={};for(let n of g)t[n]=Ie(e,n)??``;return t}function Re(e,t){return d(e,t.values[e])!==d(e,t.base[e])}function h(e){return g.filter(t=>Re(t,e))}function ze(e,t=[]){return e?g.filter(n=>!t.includes(n)&&Ie(e.changes,n)!==void 0):[]}function Be(e,t,n=[]){let r=Le(e),i={...r},a={};if(t)for(let e of g){if(n.includes(e))continue;let o=Ie(t.changes,e);if(o===void 0)continue;let s=Ie(t.startedFrom,e);i[e]=o??``,d(e,i[e])!==d(e,r[e])&&d(e,s)!==d(e,r[e])&&(a[e]=r[e])}return{values:i,base:r,conflicts:a}}function Ve(e,t,n=[]){let r=Le(t),i={...e.values},a={...e.base},o={...e.conflicts},s=!1;for(let t of g){let ee=d(t,e.values[t]),te=d(t,e.base[t]),ne=d(t,r[t]);te!==ne&&(s=!0,ee===te||n.includes(t)?(i[t]=r[t],a[t]=r[t]):ee===ne?(a[t]=r[t],delete o[t]):(a[t]=r[t],o[t]=r[t]))}for(let e of Object.keys(o))Re(e,{values:i,base:a})||(delete o[e],s=!0);return s?{values:i,base:a,conflicts:o}:e}function He(e){let t={},n={},r=(e,t,n)=>{if(!t.startsWith(`contacts.`)){e[t]=n;return}let[,r,i]=t.split(`.`),a=e.contacts??={};(a[r]??={})[i]=n};for(let i of h(e))r(t,i,e.values[i]),r(n,i,e.base[i]===``?null:e.base[i]);return{changes:t,startedFrom:n}}function Ue(e){let t={},n={},r=(e,t,n)=>{if(!t.startsWith(`contacts.`)){e[t]=n;return}let[,r,i]=t.split(`.`),a=e.contacts??={};(a[r]??={})[i]=n};for(let i of h(e)){let a=e.values[i].trim();r(t,i,i===`company`?a:a===``?null:a),r(n,i,d(i,e.base[i]))}return{changes:t,expected:n}}function We(e,t=[]){let n={},r=new Set(h(e)),i=t=>e.values[t].trim();r.has(`company`)&&!u(i(`company`))&&(n.company=`company`),r.has(`jobLink`)&&i(`jobLink`)!==``&&!$e.test(i(`jobLink`))&&(n.jobLink=`link`);for(let e of be){let a=`contacts.${e}.name`,o=`contacts.${e}.email`,s=`contacts.${e}.phone`;r.has(o)&&i(o)!==``&&!Qe.test(i(o))&&(n[o]=`email`),(r.has(a)||r.has(o)||r.has(s))&&i(a)===``&&(i(o)!==``||i(s)!==``)&&!t.includes(a)&&(n[a]=`contact`)}return n}function Ge(e){return qe.find(t=>e[t]!==void 0)??null}function Ke(e,t){let n=d(e,t),r=Je;return n!==null&&(r=e===`workModel`?Ye.find(e=>e.value===n)?.label??n:e===`howApplied`?Xe.find(e=>e.value===n)?.label??n:e===`appliedDate`?ye(n)??n:n),`Saved now: ${r.length>40?`${r.slice(0,40).trimEnd()}…`:r}`}var qe,g,Je,Ye,Xe,Ze,Qe,$e;function et(){return(et=e((()=>{xe(),qe=[`company`,`role`,`compensationAsked`,`contacts.hr.name`,`contacts.hr.email`,`contacts.hr.phone`,`contacts.hiringManager.name`,`contacts.hiringManager.email`,`contacts.hiringManager.phone`,`location`,`workModel`,`appliedDate`,`howApplied`,`referredBy`,`jobLink`,`notes`],g=qe,Je=`Not added yet`,Ye=[{value:`remote`,label:`Remote`},{value:`hybrid`,label:`Hybrid`},{value:`onsite`,label:`On-site`}],Xe=[{value:`cold`,label:`Cold`},{value:`referred`,label:`Referred`},{value:`other`,label:`Other`}],Ze={company:`Company needs a letter or number.`,email:`Emails look like name@company.com.`,link:`Links need https:// at the start.`,contact:`Add a name for this contact.`},Qe=/^[^@\s]+@[^@\s]+$/,$e=/^https?:\/\//i})))()}var tt,nt,rt,it,at,ot,st,ct,lt,ut,_,dt,ft,pt,mt,v,ht,gt,_t,y,vt,yt,bt,b;function xt(){return(xt=e((()=>{tt=`_screen_134h6_4`,nt=`_content_134h6_29`,rt=`_top_134h6_40`,it=`_identity_134h6_46`,at=`_identityLine_134h6_52`,ot=`_statusLine_134h6_66`,st=`_draftLine_134h6_71`,ct=`_topNotes_134h6_82`,lt=`_groups_134h6_92`,ut=`_group_134h6_92`,_=`_heading_134h6_104`,dt=`_field_134h6_115`,ft=`_slot_134h6_123`,pt=`_legend_134h6_137`,mt=`_plain_134h6_148`,v=`_actions_134h6_160`,ht=`_saveNote_134h6_168`,gt=`_touch_134h6_173`,_t=`_sheetBody_134h6_177`,y=`_sheetActions_134h6_187`,vt=`_logoRow_134h6_195`,yt=`_logoLabel_134h6_201`,bt=`_logoAction_134h6_209`,b={screen:tt,"screen-in":`_screen-in_134h6_1`,content:nt,top:rt,identity:it,identityLine:at,statusLine:ot,draftLine:st,topNotes:ct,groups:lt,group:ut,heading:_,field:dt,slot:ft,legend:pt,plain:mt,actions:v,saveNote:ht,touch:gt,sheetBody:_t,sheetActions:y,logoRow:vt,logoLabel:yt,logoAction:bt}})))()}function St({saved:e,locked:t=[],company:n,role:r=``,archived:i=!1,moreContacts:a=!1,initialDraft:s=null,logoUrl:te,logoTone:re,onRemoveLogo:ae,onDraft:se,onSave:le,onBack:ue,onNavigate:fe,readClipboardText:me,className:ge}){let l=e===null,[u,ye]=(0,x.useState)(()=>{let n=Be(e??Et,s,t);return e===null?{...n,conflicts:{}}:n}),d=(0,x.useRef)(u),be=(0,x.useRef)(l),xe=(0,x.useRef)(t),Se=(0,x.useRef)(s),we=(0,x.useRef)(l),Ee=(0,x.useRef)(l),Oe=(0,x.useRef)(se);(0,x.useEffect)(()=>{be.current=l,xe.current=t,Se.current=s,Oe.current=se});let[ke,Ae]=(0,x.useState)(!1),je=(0,x.useRef)(s&&h(Be(e??Et,s,t)).length>0?`kept`:`none`),Me=(0,x.useRef)(!1),f=(0,x.useRef)(void 0),p=(0,x.useRef)(!1),[m,Fe]=(0,x.useState)(!1),[Ie,Le]=(0,x.useState)(!1),[Re,g]=(0,x.useState)(!1),[Qe,$e]=(0,x.useState)(!1),[et,tt]=(0,x.useState)({}),[nt,rt]=(0,x.useState)(!1),[it,at]=(0,x.useState)(null),[ot,st]=(0,x.useState)(!1),[ct,lt]=(0,x.useState)({}),ut=(0,x.useRef)(i),_=(0,x.useCallback)(()=>{if(window.clearTimeout(f.current),p.current||!Me.current)return je.current;let e=Oe.current(He(d.current));return je.current=e,Ae(e===`failed`),e},[]),dt=(0,x.useCallback)(()=>{window.clearTimeout(f.current),f.current=window.setTimeout(_,Ct)},[_]);function ft(e){let t=h(d.current).length>0;Me.current=!0,d.current=e,ye(e),!t&&h(e).length>0?_():dt()}let pt=JSON.stringify(e);(0,x.useEffect)(()=>{if(e===null){we.current=!0;return}if(Ee.current=!1,we.current&&(we.current=!1,!Me.current)){let t=Be(e,Se.current,xe.current);d.current=t,ye(t),je.current=h(t).length>0?`kept`:`none`;return}let t=Ve(d.current,e,xe.current);t!==d.current&&(d.current=t,ye(t),dt())},[pt,dt]),(0,x.useEffect)(()=>{let e=()=>{document.visibilityState===`hidden`&&_()},t=()=>{_()};return document.addEventListener(`visibilitychange`,e),window.addEventListener(`pagehide`,t),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pagehide`,t),_(),window.clearTimeout(f.current)}},[_]),(0,x.useEffect)(()=>{if(!m){Le(!1);return}let e=window.setTimeout(()=>Le(!0),wt);return()=>window.clearTimeout(e)},[m]);let mt=l&&Ee.current?ze(s,t):h(u),v=mt.length>0,ht=We(u,t),gt=new Set(t),_t=m||l,y=e=>_t||gt.has(e);function vt(e){if(p.current)return;let t=_();if(h(d.current).length>0&&t===`failed`){at(()=>e);return}e({draftKept:!be.current&&t===`kept`&&h(d.current).length>0})}function yt(e){e===`stack`||e===`add`||e===`dashboard`||e===`settings`?vt(t=>fe?.(e,t)):fe?.(e,{draftKept:!1})}function bt(e){document.getElementById(C(e))?.focus()}async function xt(){if(p.current||l||!v)return;let e=Ge(We(d.current,xe.current));if(e){$e(!0),bt(e);return}p.current=!0,window.clearTimeout(f.current),Fe(!0),g(!1);let t;try{t=await le(Ue(d.current))}catch{t={ok:!1,error:`other`}}t.ok||(p.current=!1,Fe(!1),t.error===`other`&&g(!0),_())}function St(){rt(!1),$e(!1),tt({}),g(!1);let n=Be(e??Et,null,t);d.current=n,ye(n),Me.current=!0,_(),ue({draftKept:!1})}async function Ot(){let e=mt.map(e=>`${Dt[e]}: ${u.values[e]}`).join(`
`);try{await navigator.clipboard.writeText(e),st(!0),window.setTimeout(()=>st(!1),Tt)}catch{}}function w(e,t){lt(t=>t[e]===void 0?t:{...t,[e]:void 0}),ft({...d.current,values:{...d.current.values,[e]:t}})}async function kt(e,t){let n=await ve(t,me);if(p.current||be.current)return;let r=d.current;if(n.status===`silent`){lt(t=>({...t,[e]:void 0}));return}if(n.status===`note`){lt(t=>({...t,[e]:n.note}));return}if(r.values[e]!==``)return;let i={...r.values,[e]:n.value},a=e.replace(/\.email$/,`.name`);n.name&&a!==e&&i[a].trim()===``&&!xe.current.includes(a)&&(i[a]=n.name),lt(t=>({...t,[e]:void 0,[a]:void 0})),ft({...r,values:i})}function T(e,t,n){let r=u.values[e]!==``;return{trailingIcon:r?(0,S.jsx)(de,{size:20,"aria-hidden":`true`}):(0,S.jsx)(ne,{size:20,"aria-hidden":`true`}),onTrailingIconClick:r?()=>w(e,``):()=>kt(e,t),trailingIconLabel:`${r?`Clear`:`Paste`} ${n}`,trailingTouchTarget:!0}}function At(e){tt(t=>t[e]?t:{...t,[e]:!0}),_()}function jt(e){let t=ht[e];if(t){if(Qe||et[e])return t;if(e.endsWith(`.name`)&&e.startsWith(`contacts.`)){let n=e.slice(0,e.lastIndexOf(`.`));if(et[`${n}.email`]||et[`${n}.phone`])return t}}}let E=u.values.howApplied===`referred`||u.values.referredBy.trim()!==``||u.base.referredBy.trim()!==``,D=qe.filter(e=>e!==`referredBy`||E),O=`jobLink`;function k(e){if(e===O){document.activeElement?.blur();return}let t=D[D.indexOf(e)+1];t&&bt(t)}function A(e){let t=jt(e),n=u.conflicts[e],r=ct[e],i=[];return r&&i.push(`${C(e)}-paste`),t&&i.push(`${C(e)}-problem`),n!==void 0&&i.push(`${C(e)}-saved`),{invalid:!!t,describedBy:i.length>0?i.join(` `):void 0,notes:(0,S.jsxs)(S.Fragment,{children:[r&&(0,S.jsx)(`div`,{id:`${C(e)}-paste`,children:(0,S.jsx)(c,{children:r})}),t&&(0,S.jsx)(`div`,{id:`${C(e)}-problem`,children:(0,S.jsx)(c,{children:Ze[t]})}),n!==void 0&&(0,S.jsx)(`div`,{id:`${C(e)}-saved`,children:(0,S.jsx)(c,{children:Ke(e,n)})})]})}}function j(e,t,n,r={}){let i=A(e);return(0,S.jsxs)(`div`,{className:b.field,children:[(0,S.jsx)(pe,{label:t,value:u.values[e],onChange:t=>w(e,t),placeholder:n,disabled:y(e),inputId:C(e),invalid:i.invalid,describedBy:i.describedBy,autoComplete:`off`,enterKeyHint:e===O?`done`:`next`,onEnter:()=>k(e),onBlur:()=>At(e),...r}),i.notes]})}function Mt(e,t){let n=`contacts.${e}`;return(0,S.jsxs)(`fieldset`,{className:b.slot,children:[(0,S.jsx)(`legend`,{className:b.legend,children:t}),j(`${n}.name`,`Name`,`Full name`,{autoCapitalize:`words`,autoCorrect:`off`}),j(`${n}.email`,`Email`,`name@company.com`,{type:`email`,inputMode:`email`,autoCapitalize:`none`,autoCorrect:`off`,...T(`${n}.email`,`email`,`${t} email`)}),j(`${n}.phone`,`Phone`,`Phone number`,{type:`tel`,inputMode:`tel`,autoCapitalize:`none`,autoCorrect:`off`,...T(`${n}.phone`,`phone`,`${t} phone`)})]})}let M=Object.keys(u.conflicts).length>0,N=!l&&i&&!ut.current,P=!l&&!i&&ut.current,F=v&&!ke,I=u.values.appliedDate,L=A(`appliedDate`),R=A(`howApplied`),z=A(`workModel`);return(0,S.jsxs)(`div`,{className:[b.screen,ge].filter(Boolean).join(` `),"data-screen":`edit`,children:[(0,S.jsxs)(`div`,{className:b.content,children:[(0,S.jsxs)(`div`,{className:b.top,children:[(0,S.jsx)(oe,{title:`Edit position`,onBack:()=>vt(ue)}),(0,S.jsxs)(`div`,{className:b.identity,children:[(0,S.jsx)(`p`,{className:b.identityLine,children:r?`${n} · ${r}`:n}),i&&(0,S.jsx)(`p`,{className:b.identityLine,children:`In the Archive`})]}),(0,S.jsxs)(`div`,{className:b.statusLine,role:`status`,children:[F&&(0,S.jsxs)(`span`,{className:b.draftLine,children:[(0,S.jsx)(Ne,{size:16,"aria-hidden":`true`}),(0,S.jsx)(`span`,{children:`Draft kept · not saved yet`})]}),v&&ke&&(0,S.jsx)(c,{children:`Couldn’t keep your draft on this device. Save before you leave to keep your changes.`})]}),(0,S.jsxs)(`div`,{className:b.topNotes,role:`status`,children:[l&&v&&(0,S.jsx)(c,{children:`This position is no longer in your saved positions. Your changes are still here to copy.`}),l&&!v&&(0,S.jsx)(c,{children:`This position is no longer in your saved positions.`}),N&&(0,S.jsx)(c,{children:`This position is in the Archive now. Saving keeps it there.`}),P&&(0,S.jsx)(c,{children:`This position is back in your stack now. Saving keeps it there.`}),!l&&M&&(0,S.jsx)(c,{children:`This position changed since your draft. Saving keeps your version.`})]})]}),(0,S.jsxs)(`div`,{className:b.groups,children:[te&&!l&&ae&&(0,S.jsxs)(`div`,{className:b.logoRow,role:`group`,"aria-labelledby":`ep-logo-label`,children:[(0,S.jsx)(`span`,{className:b.logoLabel,id:`ep-logo-label`,children:`Logo`}),(0,S.jsx)(De,{companyName:n,logoUrl:te,tone:re}),(0,S.jsx)(`div`,{className:b.logoAction,children:(0,S.jsx)(Te,{label:`Remove logo`,onClick:ae,className:b.touch})})]}),(0,S.jsxs)(`section`,{className:b.group,"aria-labelledby":`ep-h-details`,children:[(0,S.jsx)(`h2`,{className:b.heading,id:`ep-h-details`,children:`Position details`}),j(`company`,`Company`,`Company name`,{autoCapitalize:`words`,autoCorrect:`off`}),j(`role`,`Role`,`Role title`,{autoCapitalize:`words`,autoCorrect:`off`})]}),(0,S.jsxs)(`section`,{className:b.group,"aria-labelledby":`ep-h-comp`,children:[(0,S.jsx)(`h2`,{className:b.heading,id:`ep-h-comp`,children:`Compensation`}),j(`compensationAsked`,`Asked`,`Like 35k – 37k`,{autoCapitalize:`none`,autoCorrect:`off`})]}),(0,S.jsxs)(`section`,{className:b.group,"aria-labelledby":`ep-h-contact`,children:[(0,S.jsx)(`h2`,{className:b.heading,id:`ep-h-contact`,children:`Contact`}),Mt(`hr`,`HR`),Mt(`hiringManager`,`Hiring Manager`),a&&(0,S.jsx)(`p`,{className:b.plain,children:`More contacts are saved on this position. They stay as they are.`})]}),(0,S.jsxs)(`section`,{className:b.group,"aria-labelledby":`ep-h-logistics`,children:[(0,S.jsx)(`h2`,{className:b.heading,id:`ep-h-logistics`,children:`Logistics`}),j(`location`,`Location`,`City or area`,{autoCapitalize:`words`,autoCorrect:`off`}),(0,S.jsxs)(`div`,{className:b.field,children:[(0,S.jsx)(he,{label:`Work model`,value:u.values.workModel,onChange:e=>w(`workModel`,e),options:Ye,emptyLabel:Je,disabled:y(`workModel`),selectId:C(`workModel`),onBlur:()=>At(`workModel`)}),z.notes]})]}),(0,S.jsxs)(`section`,{className:b.group,"aria-labelledby":`ep-h-applied`,children:[(0,S.jsx)(`h2`,{className:b.heading,id:`ep-h-applied`,children:`Applied`}),(0,S.jsxs)(`div`,{className:b.field,children:[(0,S.jsx)(pe,{label:`When did I apply?`,type:`date`,value:I,onChange:e=>w(`appliedDate`,e),disabled:y(`appliedDate`),inputId:C(`appliedDate`),invalid:L.invalid,describedBy:L.describedBy,helperText:`Also sets the date on the Applied step.`,trailingIcon:I?(0,S.jsx)(de,{size:20,"aria-hidden":`true`}):void 0,onTrailingIconClick:()=>w(`appliedDate`,``),trailingIconLabel:`Clear date`,trailingTouchTarget:!0,onBlur:()=>At(`appliedDate`)}),L.notes]}),(0,S.jsxs)(`div`,{className:b.field,children:[(0,S.jsx)(he,{label:`How did I apply?`,value:u.values.howApplied,onChange:e=>w(`howApplied`,e),options:Xe,emptyLabel:Je,disabled:y(`howApplied`),selectId:C(`howApplied`),onBlur:()=>At(`howApplied`)}),R.notes]}),E&&j(`referredBy`,`Referred by`,`Who referred you`,{autoCapitalize:`words`,autoCorrect:`off`}),j(`jobLink`,`Job link`,`https://…`,{type:`url`,inputMode:`url`,autoCapitalize:`none`,autoCorrect:`off`,...T(`jobLink`,`link`,`job link`)})]}),(0,S.jsxs)(`section`,{className:b.group,"aria-labelledby":`ep-h-notes`,children:[(0,S.jsx)(`h2`,{className:b.heading,id:`ep-h-notes`,children:`Notes`}),(()=>{let e=A(`notes`);return(0,S.jsxs)(`div`,{className:b.field,children:[(0,S.jsx)(pe,{label:`Notes`,multiline:!0,value:u.values.notes,onChange:e=>w(`notes`,e),placeholder:`Anything worth remembering`,disabled:y(`notes`),inputId:C(`notes`),describedBy:e.describedBy,autoComplete:`off`,onBlur:()=>At(`notes`)}),e.notes]})})()]})]}),(0,S.jsxs)(`div`,{className:b.actions,children:[(0,S.jsx)(`div`,{className:b.saveNote,role:`status`,children:Re&&(0,S.jsx)(c,{children:`Couldn’t save that. Nothing was changed, try again.`})}),l&&v&&(0,S.jsx)(Te,{label:ot?`Copied`:`Copy my changes`,icon:ot?(0,S.jsx)(ee,{size:16}):(0,S.jsx)(ie,{size:16}),onClick:Ot,className:b.touch}),(0,S.jsx)(_e,{label:Ie?`Saving…`:`Save changes`,icon:(0,S.jsx)(ee,{size:16}),onClick:xt,disabled:!v||l,loading:m}),v&&(0,S.jsx)(Te,{label:`Discard draft`,icon:(0,S.jsx)(Pe,{size:16}),onClick:()=>rt(!0),disabled:_t,className:b.touch})]})]}),(0,S.jsx)(o,{active:`stack`,onNavigate:yt}),(0,S.jsxs)(Ce,{open:nt,onClose:()=>rt(!1),title:`Discard this draft?`,children:[(0,S.jsx)(`p`,{className:b.sheetBody,children:`Your unsaved changes will be gone. The saved position stays as it is.`}),(0,S.jsxs)(`div`,{className:b.sheetActions,children:[(0,S.jsx)(_e,{label:`Keep editing`,icon:(0,S.jsx)(ce,{size:16}),onClick:()=>rt(!1)}),(0,S.jsx)(Te,{label:`Discard draft`,icon:(0,S.jsx)(Pe,{size:16}),variant:`danger`,onClick:St})]})]}),(0,S.jsxs)(Ce,{open:it!==null,onClose:()=>at(null),title:`Leave without saving?`,children:[(0,S.jsx)(`p`,{className:b.sheetBody,children:`This device couldn’t keep your draft, so these changes will be gone. The saved position stays as it is.`}),(0,S.jsxs)(`div`,{className:b.sheetActions,children:[(0,S.jsx)(_e,{label:`Keep editing`,icon:(0,S.jsx)(ce,{size:16}),onClick:()=>at(null)}),(0,S.jsx)(Te,{label:`Leave anyway`,icon:(0,S.jsx)(Pe,{size:16}),variant:`danger`,onClick:()=>{let e=it;at(null),e?.({draftKept:!1})}})]})]})]})}var x,S,Ct,wt,Tt,Et,C,Dt;function Ot(){return(Ot=e((()=>{x=t(),s(),te(),re(),se(),p(),Fe(),ue(),a(),Se(),me(),ae(),Ee(),le(),ge(),we(),fe(),et(),l(),xt(),S=n(),Ct=500,wt=500,Tt=2e3,Et={company:null,role:null,location:null,workModel:null,jobLink:null,howApplied:null,referredBy:null,appliedDate:null,notes:null,compensationAsked:null,contacts:{hr:{name:null,email:null,phone:null},hiringManager:{name:null,email:null,phone:null}}},C=e=>`ep-${e.replace(/\./g,`-`)}`,Dt={company:`Company`,role:`Role`,compensationAsked:`Asked`,"contacts.hr.name":`HR name`,"contacts.hr.email":`HR email`,"contacts.hr.phone":`HR phone`,"contacts.hiringManager.name":`Hiring Manager name`,"contacts.hiringManager.email":`Hiring Manager email`,"contacts.hiringManager.phone":`Hiring Manager phone`,location:`Location`,workModel:`Work model`,appliedDate:`When did I apply?`,howApplied:`How did I apply?`,referredBy:`Referred by`,jobLink:`Job link`,notes:`Notes`},St.__docgenInfo={description:`Edit position screen — built 2026-10-25 (Edit position, Part B). Sources, in order: \`briefs/
edit-position.md\` (binding), \`design-briefs/copy-edit-position.md\` section 1 (every string, copied
from its table; the copy file wins), \`design-briefs/edit-position.md\` sections 3 to 11. Canvas
page "Edit position" was not opened.

A full-screen form that looks like the Add screen (same background, 20px side margin, 16px
between fields, 48px between groups), filled from the STORED record's values (\`saved\`, from
\`editableValues\`), never from the Card. It owns its form state; the caller supplies the saved
values and does the writes (\`onDraft\`, \`onSave\`), so the screen itself never touches storage.

States: pristine (Save disabled, no Discard); draft (the status line "Draft kept · not saved
yet", the same for a fresh and a reopened draft, with its row's height always reserved so nothing
jumps; Save enabled; Discard draft); draft that could not be stored (the note replaces the line);
saving (Save turns, every field disabled; "Saving…" only after half a second); save failed; per-field
validation (changed fields only, on blur and on Save); changed meanwhile ("Saved now: …" under each
field changed in both places, the top note, Save then keeps hers); archived / restored meanwhile
(only noticed while the screen is open); position gone (fields and Save disabled, Copy my
changes); discard sheet (confirming it removes the draft and closes Edit, 2026-11-17); leave sheet ONLY when the draft could not be stored. Leaving otherwise
keeps the draft and tells the caller \`draftKept\` so the toast is only said when true.

Draft timing (design brief section 5): written 500ms after the last change, at once on the first
change (so the status line is true when it appears), on blur, when the tab is hidden, on pagehide
and when the screen goes away.

**2026-11-18, Remove logo** (briefs/logos-by-name-2026-11-18.md section 5). A name match can be
wrong, so when the position has a logo a row at the top of the form shows "Logo", the 48px LogoTile
and a "Remove logo" Secondary button (44px target). It is immediate: it is not part of the draft or
Save, touches neither, and the caller (App) does the write, the "Logo removed." toast and Undo. The
row is hidden in the "no longer there" state. Calls I made: "text-style" button read as the existing
outlined SecondaryButton with a text label and no icon (no text-only variant exists; none added);
the label "Logo" is plain body text, not a section heading; copy is provisional (ux-writer).

Calls I made (easy to reverse): locked fields (stored value not text) are disabled with no
message, as no copy exists; the contact "needs a name" rule runs when any field of that slot
changed; Discard draft is disabled in the "no longer there" state; "Copy my changes" copies the
changed fields as \`Label: value\` lines and says nothing if the clipboard refuses; the date field
has no EP-V-DATE check (a browser date input gives a full date or nothing; it cannot be told
apart from empty); Return moves to the next field and never saves; "Saved now" values are cut at
40 characters; the Bottom Nav marks the Archive when she came from there.

QA fixes, 2026-10-25: the screen writes a draft only after THIS mounted screen changed a value
(\`dirty\`), so mounting and leaving with nothing touched never removes or overwrites a stored draft
(Forward onto Edit used to delete a kept one); a draft given as \`initialDraft\` counts as kept for
the leave info. In the "no longer there" state leaving reports \`draftKept: false\` (no card can
reopen the draft, and the copy file has no string for it), and the draft is left alone. Guessed:
nothing new; confirmed by the QA repro scripts t4, t4b, t7, t14.

Re-QA fixes, 2026-10-25: (M2) a screen that mounted with the position missing now gets the stored
draft from the caller (\`initialDraft\`) and, when the record comes back and nothing was typed here,
rebuilds its session from the saved values AND that draft, so the first keystroke continues the draft
instead of overwriting it. (L3) In the "no longer there" state the fields show the draft's own
values (conflict notes dropped) and Copy copies them; with no draft nothing differs, so the note
and the Copy button are hidden (EP-GONE promises changes to copy; the copy file has no string for
the empty case, so none is invented, a call to confirm).

**2026-10-25, fixes 3.** (a) Mounted with the position gone, the "has a draft" decision and Copy use
the stored draft's own entries (\`draftNames\`), cleared ones included, so a draft that only clears a
field is shown and copies "Notes: ". (b) Gone with no draft shows the top note EP-GONE-EMPTY ("This
position is no longer in your saved positions.", no Copy), approved by Shoham 2026-10-25; this
replaces the earlier "show nothing" call above.

**2026-10-25, paste and clear** (\`design-briefs/field-behavior.md\` "Decided", strings from
\`design-briefs/copy-field-behavior.md\`). The job link and each contact's email and phone show a
clipboard button while empty ("Paste job link", "Paste HR email", ...) and an X once filled ("Clear
..."); other text fields get neither (the date's own clear stays). A paste is a normal change
(\`set\`/\`update\`: draft written, validation only on changed fields; locked and saving fields have
disabled buttons). Clean-up and the notes live in \`app/pasteFields.ts\`; notes sit under the field as
a NoteLine and go at its next edit. "Name <email>" fills Name only if it is empty. Nothing is
focused after a paste or a clear. Also set the brief's autoCorrect off on Company, Role, Location,
Referred by and Asked (and capitals off on Asked). Calls I made: a refused read (the iOS Paste
bubble dismissed) leaves the field and any old note untouched but removes the old note; a paste
that finishes after the field was filled meanwhile is dropped; the paste notes are not in a live
region (like the validation notes here), they are linked with aria-describedby.

Not verified on a phone: the native date input in the field chrome, the phone keypads, focus
into view with the keyboard open, the Confirmation Sheet over the keyboard.`,methods:[],displayName:`EditPositionScreen`,props:{saved:{required:!0,tsType:{name:`union`,raw:`EditableValues | null`,elements:[{name:`intersection`,raw:`Record<EditableField, string | null> & {
  contacts: Record<ContactSlot, Record<ContactPart, string | null>>;
}`,elements:[{name:`Record`,elements:[{name:`unknown[number]`,raw:`(typeof EDITABLE_FIELDS)[number]`},{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]}],raw:`Record<EditableField, string | null>`},{name:`signature`,type:`object`,raw:`{
  contacts: Record<ContactSlot, Record<ContactPart, string | null>>;
}`,signature:{properties:[{key:`contacts`,value:{name:`Record`,elements:[{name:`union`,raw:`'hr' | 'hiringManager'`,elements:[{name:`literal`,value:`'hr'`},{name:`literal`,value:`'hiringManager'`}]},{name:`Record`,elements:[{name:`unknown[number]`,raw:`(typeof CONTACT_PARTS)[number]`},{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]}],raw:`Record<ContactPart, string | null>`}],raw:`Record<ContactSlot, Record<ContactPart, string | null>>`,required:!0}}]}}]},{name:`null`}]},description:'The position\'s saved values (`editableValues` of the STORED record), or `null` when the\nposition is no longer in the saved data (the "no longer there" state). Pass the new value when\nthe store is read again: the screen folds it in (see `app/editForm.ts`, `reconcile`).'},locked:{required:!1,tsType:{name:`Array`,elements:[{name:`union`,raw:"EditableField | `contacts.${ContactSlot}.${ContactPart}`",elements:[{name:`unknown[number]`,raw:`(typeof EDITABLE_FIELDS)[number]`},{name:`literal`,value:"`contacts.${ContactSlot}.${ContactPart}`"}]}],raw:`EditName[]`},description:`Edit names whose stored value is not text: shown read-only (disabled), nothing else.`,defaultValue:{value:`[]`,computed:!1}},company:{required:!0,tsType:{name:`string`},description:`The SAVED company and role, for the identity line (they do not change while she types).`},role:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`''`,computed:!1}},archived:{required:!1,tsType:{name:`boolean`},description:`The position is archived now. Shows "In the Archive" and the moved notes.`,defaultValue:{value:`false`,computed:!1}},moreContacts:{required:!1,tsType:{name:`boolean`},description:`The record holds more contacts than the two slots: shows the "More contacts…" line.`,defaultValue:{value:`false`,computed:!1}},logoUrl:{required:!1,tsType:{name:`string`},description:`The position's stored logo (a data URL, \`logoUrl\` of the Stack record), or none. With one, a
"Logo" row sits at the top of the form (2026-11-18).`},logoTone:{required:!1,tsType:{name:`literal`,value:`'light'`},description:``},onRemoveLogo:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:'"Remove logo": immediate and separate from the draft and from Save (the caller removes it, shows\nthe toast with Undo and passes no `logoUrl` afterwards).'},initialDraft:{required:!1,tsType:{name:`union`,raw:`Draft | null`,elements:[{name:`signature`,type:`object`,raw:`{ id: string; changes: PositionValues; startedFrom: PositionValues }`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`changes`,value:{name:`intersection`,raw:`Partial<Record<EditableField, string | null>> & {
  contacts?: Partial<Record<ContactSlot, ContactValues>>;
}`,elements:[{name:`Partial`,elements:[{name:`Record`,elements:[{name:`unknown[number]`,raw:`(typeof EDITABLE_FIELDS)[number]`},{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]}],raw:`Record<EditableField, string | null>`}],raw:`Partial<Record<EditableField, string | null>>`},{name:`signature`,type:`object`,raw:`{
  contacts?: Partial<Record<ContactSlot, ContactValues>>;
}`,signature:{properties:[{key:`contacts`,value:{name:`Partial`,elements:[{name:`Record`,elements:[{name:`union`,raw:`'hr' | 'hiringManager'`,elements:[{name:`literal`,value:`'hr'`},{name:`literal`,value:`'hiringManager'`}]},{name:`Partial`,elements:[{name:`Record`,elements:[{name:`unknown[number]`,raw:`(typeof CONTACT_PARTS)[number]`},{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]}],raw:`Record<ContactPart, string | null>`}],raw:`Partial<Record<ContactPart, string | null>>`}],raw:`Record<ContactSlot, ContactValues>`}],raw:`Partial<Record<ContactSlot, ContactValues>>`,required:!1}}]}}],required:!0}},{key:`startedFrom`,value:{name:`intersection`,raw:`Partial<Record<EditableField, string | null>> & {
  contacts?: Partial<Record<ContactSlot, ContactValues>>;
}`,elements:[{name:`Partial`,elements:[{name:`Record`,elements:[{name:`unknown[number]`,raw:`(typeof EDITABLE_FIELDS)[number]`},{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]}],raw:`Record<EditableField, string | null>`}],raw:`Partial<Record<EditableField, string | null>>`},{name:`signature`,type:`object`,raw:`{
  contacts?: Partial<Record<ContactSlot, ContactValues>>;
}`,signature:{properties:[{key:`contacts`,value:{name:`Partial`,elements:[{name:`Record`,elements:[{name:`union`,raw:`'hr' | 'hiringManager'`,elements:[{name:`literal`,value:`'hr'`},{name:`literal`,value:`'hiringManager'`}]},{name:`Partial`,elements:[{name:`Record`,elements:[{name:`unknown[number]`,raw:`(typeof CONTACT_PARTS)[number]`},{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]}],raw:`Record<ContactPart, string | null>`}],raw:`Partial<Record<ContactPart, string | null>>`}],raw:`Record<ContactSlot, ContactValues>`}],raw:`Partial<Record<ContactSlot, ContactValues>>`,required:!1}}]}}],required:!0}}]}},{name:`null`}]},description:`A kept draft to reopen.`,defaultValue:{value:`null`,computed:!1}},onDraft:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(parts: { changes: PositionValues; startedFrom: PositionValues }) => DraftOutcome`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{ changes: PositionValues; startedFrom: PositionValues }`,signature:{properties:[{key:`changes`,value:{name:`intersection`,raw:`Partial<Record<EditableField, string | null>> & {
  contacts?: Partial<Record<ContactSlot, ContactValues>>;
}`,elements:[{name:`Partial`,elements:[{name:`Record`,elements:[{name:`unknown[number]`,raw:`(typeof EDITABLE_FIELDS)[number]`},{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]}],raw:`Record<EditableField, string | null>`}],raw:`Partial<Record<EditableField, string | null>>`},{name:`signature`,type:`object`,raw:`{
  contacts?: Partial<Record<ContactSlot, ContactValues>>;
}`,signature:{properties:[{key:`contacts`,value:{name:`Partial`,elements:[{name:`Record`,elements:[{name:`union`,raw:`'hr' | 'hiringManager'`,elements:[{name:`literal`,value:`'hr'`},{name:`literal`,value:`'hiringManager'`}]},{name:`Partial`,elements:[{name:`Record`,elements:[{name:`unknown[number]`,raw:`(typeof CONTACT_PARTS)[number]`},{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]}],raw:`Record<ContactPart, string | null>`}],raw:`Partial<Record<ContactPart, string | null>>`}],raw:`Record<ContactSlot, ContactValues>`}],raw:`Partial<Record<ContactSlot, ContactValues>>`,required:!1}}]}}],required:!0}},{key:`startedFrom`,value:{name:`intersection`,raw:`Partial<Record<EditableField, string | null>> & {
  contacts?: Partial<Record<ContactSlot, ContactValues>>;
}`,elements:[{name:`Partial`,elements:[{name:`Record`,elements:[{name:`unknown[number]`,raw:`(typeof EDITABLE_FIELDS)[number]`},{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]}],raw:`Record<EditableField, string | null>`}],raw:`Partial<Record<EditableField, string | null>>`},{name:`signature`,type:`object`,raw:`{
  contacts?: Partial<Record<ContactSlot, ContactValues>>;
}`,signature:{properties:[{key:`contacts`,value:{name:`Partial`,elements:[{name:`Record`,elements:[{name:`union`,raw:`'hr' | 'hiringManager'`,elements:[{name:`literal`,value:`'hr'`},{name:`literal`,value:`'hiringManager'`}]},{name:`Partial`,elements:[{name:`Record`,elements:[{name:`unknown[number]`,raw:`(typeof CONTACT_PARTS)[number]`},{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]}],raw:`Record<ContactPart, string | null>`}],raw:`Partial<Record<ContactPart, string | null>>`}],raw:`Record<ContactSlot, ContactValues>`}],raw:`Partial<Record<ContactSlot, ContactValues>>`,required:!1}}]}}],required:!0}}]}},name:`parts`}],return:{name:`union`,raw:`'kept' | 'none' | 'failed'`,elements:[{name:`literal`,value:`'kept'`},{name:`literal`,value:`'none'`},{name:`literal`,value:`'failed'`}]}}},description:`Keeps (or, with nothing changed, removes) this position's draft. Must be synchronous: it runs
as the page is being hidden.`},onSave:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(update: { changes: PositionChanges; expected: PositionValues }) => Promise<SaveOutcome>`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{ changes: PositionChanges; expected: PositionValues }`,signature:{properties:[{key:`changes`,value:{name:`signature`,type:`object`,raw:`{
  company?: string;
  role?: string | null;
  location?: string | null;
  workModel?: WorkModel | null;
  jobLink?: string | null;
  howApplied?: HowApplied | null;
  referredBy?: string | null;
  appliedDate?: string | null;
  notes?: string | null;
  compensationAsked?: string | null;
  contacts?: Partial<Record<ContactSlot, ContactValues>>;
}`,signature:{properties:[{key:`company`,value:{name:`string`,required:!1}},{key:`role`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`location`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`workModel`,value:{name:`union`,raw:`WorkModel | null`,elements:[{name:`unknown[number]`,raw:`(typeof WORK_MODEL_VALUES)[number]`},{name:`null`}],required:!1}},{key:`jobLink`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`howApplied`,value:{name:`union`,raw:`HowApplied | null`,elements:[{name:`unknown[number]`,raw:`(typeof HOW_APPLIED_VALUES)[number]`},{name:`null`}],required:!1}},{key:`referredBy`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`appliedDate`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`notes`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`compensationAsked`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`contacts`,value:{name:`Partial`,elements:[{name:`Record`,elements:[{name:`union`,raw:`'hr' | 'hiringManager'`,elements:[{name:`literal`,value:`'hr'`},{name:`literal`,value:`'hiringManager'`}]},{name:`Partial`,elements:[{name:`Record`,elements:[{name:`unknown[number]`,raw:`(typeof CONTACT_PARTS)[number]`},{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]}],raw:`Record<ContactPart, string | null>`}],raw:`Partial<Record<ContactPart, string | null>>`}],raw:`Record<ContactSlot, ContactValues>`}],raw:`Partial<Record<ContactSlot, ContactValues>>`,required:!1}}]},required:!0}},{key:`expected`,value:{name:`intersection`,raw:`Partial<Record<EditableField, string | null>> & {
  contacts?: Partial<Record<ContactSlot, ContactValues>>;
}`,elements:[{name:`Partial`,elements:[{name:`Record`,elements:[{name:`unknown[number]`,raw:`(typeof EDITABLE_FIELDS)[number]`},{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]}],raw:`Record<EditableField, string | null>`}],raw:`Partial<Record<EditableField, string | null>>`},{name:`signature`,type:`object`,raw:`{
  contacts?: Partial<Record<ContactSlot, ContactValues>>;
}`,signature:{properties:[{key:`contacts`,value:{name:`Partial`,elements:[{name:`Record`,elements:[{name:`union`,raw:`'hr' | 'hiringManager'`,elements:[{name:`literal`,value:`'hr'`},{name:`literal`,value:`'hiringManager'`}]},{name:`Partial`,elements:[{name:`Record`,elements:[{name:`unknown[number]`,raw:`(typeof CONTACT_PARTS)[number]`},{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]}],raw:`Record<ContactPart, string | null>`}],raw:`Partial<Record<ContactPart, string | null>>`}],raw:`Record<ContactSlot, ContactValues>`}],raw:`Partial<Record<ContactSlot, ContactValues>>`,required:!1}}]}}],required:!0}}]}},name:`update`}],return:{name:`Promise`,elements:[{name:`union`,raw:`| { ok: true }
| { ok: false; error: 'record-changed' | 'not-found' | 'other'; conflicts?: string[] }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: 'record-changed' | 'not-found' | 'other'; conflicts?: string[] }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`'record-changed' | 'not-found' | 'other'`,elements:[{name:`literal`,value:`'record-changed'`},{name:`literal`,value:`'not-found'`},{name:`literal`,value:`'other'`}],required:!0}},{key:`conflicts`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1}}]}}]}],raw:`Promise<SaveOutcome>`}}},description:`Save: one record, only the changed fields.`},onBack:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(info: LeaveInfo) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{ draftKept: boolean }`,signature:{properties:[{key:`draftKept`,value:{name:`boolean`,required:!0}}]}},name:`info`}],return:{name:`void`}}},description:"Back. `info.draftKept` is true only when a draft is really stored."},onNavigate:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: BottomNavItemId, info: LeaveInfo) => void`,signature:{arguments:[{type:{name:`union`,raw:`'settings' | 'stack' | 'add' | 'dashboard' | 'search'`,elements:[{name:`literal`,value:`'settings'`},{name:`literal`,value:`'stack'`},{name:`literal`,value:`'add'`},{name:`literal`,value:`'dashboard'`},{name:`literal`,value:`'search'`}]},name:`item`},{type:{name:`signature`,type:`object`,raw:`{ draftKept: boolean }`,signature:{properties:[{key:`draftKept`,value:{name:`boolean`,required:!0}}]}},name:`info`}],return:{name:`void`}}},description:``},readClipboardText:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => Promise<string>`,signature:{arguments:[],return:{name:`Promise`,elements:[{name:`string`}],raw:`Promise<string>`}}},description:`Replaces the clipboard read behind the paste buttons (stories and tests; the app leaves it off).`},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}function w(e){return(0,E.jsx)(`div`,{style:ke,children:(0,E.jsx)(St,{...e})})}function kt(e){let[t,n]=(0,jt.useState)(e.saved);return(0,E.jsxs)(`div`,{children:[(0,E.jsx)(`button`,{type:`button`,onClick:()=>n({...M,role:`Lead Product Designer`,location:`Elsewhere`}),children:`(story) Saved elsewhere`}),(0,E.jsx)(w,{...e,saved:t})]})}function T({props:e,next:t}){let[n,r]=(0,jt.useState)(e);return(0,E.jsxs)(`div`,{children:[(0,E.jsx)(`button`,{type:`button`,onClick:()=>r({...n,...t}),children:`(story) It happened elsewhere`}),(0,E.jsx)(w,{...n})]})}function At(e){let[t,n]=(0,jt.useState)(e.logoUrl);return(0,E.jsx)(`div`,{style:ke,children:(0,E.jsx)(St,{...e,logoUrl:t,onRemoveLogo:()=>{e.onRemoveLogo?.(),n(void 0)}})})}var jt,E,D,O,k,A,j,Mt,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Nt,Pt,Ft,It,Lt,Rt,zt,Bt,Vt,Ht,Ut,Wt,Gt,Kt,qt,Jt,Yt,Xt,Zt,Qt,$t,en,tn,nn,Z,rn,an,on,sn,cn,ln,Q,un,dn,fn,pn,mn,hn,gn,_n,vn,yn,bn,$,xn;function Sn(){return(Sn=e((()=>{jt=t(),Ot(),Oe(),Ae(),E=n(),{expect:D,fn:O,userEvent:k,waitFor:A,within:j}=__STORYBOOK_MODULE_TEST__,Mt={title:`Screens/Edit Position`,component:St,parameters:{layout:`fullscreen`,docs:{description:{component:"Edit position screen (2026-10-25). Every value here is invented (example.test addresses, 555-01xx\nnumbers). The stories are also the component tests: most carry a `play` that drives the screen and\nchecks what it promises (draft kept on leave, the toast only when true, validation on changed\nfields only, conflict notes, archived edit, locked fields). The screen never touches storage, so\n`onDraft` / `onSave` are spies here."}}}},M={company:`Northwind Orchard`,role:`Product Designer`,compensationAsked:`35k – 37k`,location:`Testville`,workModel:`hybrid`,appliedDate:`2026-09-10`,howApplied:`referred`,referredBy:`Dana Placeholder`,jobLink:`https://jobs.example.test/northwind/1`,notes:`Spoke to Pat on Sep 12. Portfolio review next.`,contacts:{hr:{name:`Pat Example`,email:`pat@example.test`,phone:`555-0101`},hiringManager:{name:`Sam Sample`,email:`sam@example.test`,phone:null}}},N={company:`Northwind Orchard`,role:null,compensationAsked:null,location:null,workModel:null,appliedDate:null,howApplied:null,referredBy:null,jobLink:null,notes:null,contacts:{hr:{name:null,email:null,phone:null},hiringManager:{name:null,email:null,phone:null}}},P=()=>({saved:M,company:`Northwind Orchard`,role:`Product Designer`,onDraft:O(e=>Object.keys(e.changes).length>0?`kept`:`none`),onSave:O(async()=>({ok:!0})),onBack:O(),onNavigate:O()}),F=e=>(0,E.jsx)(w,{...e}),I=(e,t)=>e.getByRole(`textbox`,{name:t}),L=(e,t)=>j(e.getByRole(`group`,{name:t})),R=e=>e.getByRole(`button`,{name:/^Sav(e changes|ing…)$/}),z=`Draft kept · not saved yet`,B={args:P(),render:F,play:async({canvasElement:e})=>{let t=j(e);await D(I(t,`Company`).value).toBe(`Northwind Orchard`),await D(R(t)).toBeDisabled(),await D(t.queryByRole(`button`,{name:`Discard draft`})).toBeNull(),await D(t.queryByText(z)).toBeNull(),await D(t.queryByText(`In the Archive`)).toBeNull()}},V={args:{...P(),saved:N,role:``},render:F,play:async({canvasElement:e})=>{let t=j(e),n=t.getAllByRole(`combobox`);for(let e of n)await D(e.selectedOptions[0].textContent).toBe(`Not added yet`);for(let e of t.getAllByRole(`textbox`))await D(e.value).not.toBe(`Not added yet`);await D(L(t,`HR`).getByRole(`textbox`,{name:`Name`})).toHaveValue(``)}},H={args:P(),render:F,play:async({canvasElement:e,args:t})=>{let n=j(e);await k.clear(I(n,`Role`)),await k.type(I(n,`Role`),`Senior Product Designer`),await k.clear(I(n,`Location`)),await k.type(I(n,`Location`),`Remote`),await D(n.getByText(z)).toBeInTheDocument(),await D(R(n)).toBeEnabled(),await D(n.getByRole(`button`,{name:`Discard draft`})).toBeInTheDocument(),await D(t.onDraft).toHaveBeenCalled()}},U={id:`p1`,changes:{role:`Senior Product Designer`,location:`Remote`},startedFrom:{role:`Product Designer`,location:`Testville`}},W={args:{...P(),initialDraft:U},render:F,play:async({canvasElement:e})=>{let t=j(e);await D(t.getByText(z)).toBeInTheDocument(),await D(I(t,`Role`).value).toBe(`Senior Product Designer`),await D(t.queryByText(/picked up/i)).toBeNull(),await D(R(t)).toBeEnabled()}},G={args:{...P(),initialDraft:U,onSave:O(()=>new Promise(()=>{}))},render:F,play:async({canvasElement:e})=>{let t=j(e);await k.click(R(t)),await A(()=>D(R(t)).toHaveAttribute(`aria-busy`,`true`)),await D(I(t,`Role`)).toBeDisabled(),await D(t.getByRole(`button`,{name:`Discard draft`})).toBeDisabled(),await A(()=>D(R(t)).toHaveTextContent(`Saving…`),{timeout:2e3})}},K={args:{...P(),initialDraft:U,onSave:O(async()=>({ok:!1,error:`other`}))},render:F,play:async({canvasElement:e})=>{let t=j(e);await k.click(R(t)),await D(await t.findByText(`Couldn’t save that. Nothing was changed, try again.`)).toBeInTheDocument(),await D(I(t,`Role`).value).toBe(`Senior Product Designer`),await A(()=>D(R(t)).toBeEnabled())}},q={args:P(),render:F,play:async({canvasElement:e,args:t})=>{let n=j(e);await k.clear(I(n,`Company`)),await k.tab(),await D(n.getByText(`Company needs a letter or number.`)).toBeInTheDocument(),await D(I(n,`Company`)).toHaveAttribute(`aria-invalid`,`true`),await k.click(R(n)),await D(t.onSave).not.toHaveBeenCalled(),await D(I(n,`Company`)).toHaveFocus()}},J={args:{...P(),saved:{...M,jobLink:`jobs.example.test/northwind/1`}},render:F,play:async({canvasElement:e,args:t})=>{let n=j(e);await D(n.queryByText(`Links need https:// at the start.`)).toBeNull(),await k.type(I(n,`Role`),` II`),await k.click(R(n)),await A(()=>D(t.onSave).toHaveBeenCalledTimes(1)),await D(t.onSave).toHaveBeenCalledWith({changes:{role:`Product Designer II`},expected:{role:`Product Designer`}}),await D(n.queryByText(`Links need https:// at the start.`)).toBeNull()}},Y={args:P(),render:F,play:async({canvasElement:e,args:t})=>{let n=j(e);await k.clear(I(n,`Job link`)),await k.type(I(n,`Job link`),`jobs.example.test/northwind/1`),await k.tab(),await D(n.getByText(`Links need https:// at the start.`)).toBeInTheDocument(),await k.click(R(n)),await D(t.onSave).not.toHaveBeenCalled()}},X={args:{...P(),saved:N},render:F,play:async({canvasElement:e})=>{let t=j(e),n=L(t,`HR`),r=L(t,`Hiring Manager`);await k.type(n.getByRole(`textbox`,{name:`Email`}),`pat@example.test`),await k.tab(),await D(t.getByText(`Add a name for this contact.`)).toBeInTheDocument(),await k.type(r.getByRole(`textbox`,{name:`Email`}),`sam@`),await k.tab(),await D(t.getByText(`Emails look like name@company.com.`)).toBeInTheDocument()}},Nt={args:P(),render:F,play:async({canvasElement:e})=>{let t=j(e),n=L(t,`HR`).getByRole(`textbox`,{name:`Phone`});await D(n).toHaveAttribute(`inputmode`,`tel`),await k.clear(n),await k.type(n,`call after lunch`),await k.tab(),await D(n).not.toHaveAttribute(`aria-invalid`),await D(t.queryByText(/Emails look like|Add a name/)).toBeNull()}},Pt={args:P(),render:F,play:async({canvasElement:e})=>{let t=j(e);await k.click(t.getByRole(`button`,{name:`Clear date`})),await D(t.getByLabelText(`When did I apply?`)).toHaveValue(``),await D(t.getByText(z)).toBeInTheDocument(),await D(t.queryByRole(`button`,{name:`Clear date`})).toBeNull()}},Ft={args:{...P(),saved:{...M,company:`Brightwater Hydrogen & Renewable Infrastructure Holdings International`,notes:Array.from({length:12},(e,t)=>`Line ${t+1} of invented notes about the process so far.`).join(`
`),contacts:{...M.contacts,hr:{...M.contacts.hr,email:`a-very-long-address-for-testing-overflow@subdomain.example-company-name.example.test`}}},company:`Brightwater Hydrogen & Renewable Infrastructure Holdings International`,moreContacts:!0},render:F,play:async({canvasElement:e})=>{await D(j(e).getByText(`More contacts are saved on this position. They stay as they are.`)).toBeInTheDocument()}},It={args:P(),render:e=>(0,E.jsx)(kt,{...e}),play:async({canvasElement:e,args:t})=>{let n=j(e);await k.clear(I(n,`Role`)),await k.type(I(n,`Role`),`Senior Product Designer`),await k.click(n.getByRole(`button`,{name:`(story) Saved elsewhere`})),await D(await n.findByText(`This position changed since your draft. Saving keeps your version.`)).toBeInTheDocument(),await D(n.getByText(`Saved now: Lead Product Designer`)).toBeInTheDocument(),await D(n.getAllByText(/^Saved now:/)).toHaveLength(1),await D(I(n,`Location`).value).toBe(`Elsewhere`),await D(I(n,`Role`).value).toBe(`Senior Product Designer`),await k.click(R(n)),await A(()=>D(t.onSave).toHaveBeenCalledTimes(1)),await D(t.onSave).toHaveBeenCalledWith({changes:{role:`Senior Product Designer`},expected:{role:`Lead Product Designer`}})}},Lt={args:{...P(),saved:{...M,role:`Lead Product Designer`},initialDraft:U},render:F,play:async({canvasElement:e})=>{let t=j(e);await D(t.getByText(`This position changed since your draft. Saving keeps your version.`)).toBeInTheDocument(),await D(t.getByText(`Saved now: Lead Product Designer`)).toBeInTheDocument(),await D(t.queryByText(/another tab/)).toBeNull()}},Rt={args:P(),render:e=>(0,E.jsx)(T,{props:e,next:{archived:!0}}),play:async({canvasElement:e})=>{let t=j(e);await k.click(t.getByRole(`button`,{name:`(story) It happened elsewhere`})),await D(await t.findByText(`This position is in the Archive now. Saving keeps it there.`)).toBeInTheDocument()}},zt={args:{...P(),archived:!0},render:e=>(0,E.jsx)(T,{props:e,next:{archived:!1}}),play:async({canvasElement:e})=>{let t=j(e);await D(t.getByText(`In the Archive`)).toBeInTheDocument(),await k.click(t.getByRole(`button`,{name:`(story) It happened elsewhere`})),await D(await t.findByText(`This position is back in your stack now. Saving keeps it there.`)).toBeInTheDocument(),await D(t.queryByText(`In the Archive`)).toBeNull()}},Bt={args:{...P(),archived:!0},render:F,play:async({canvasElement:e,args:t})=>{let n=j(e);await D(n.getByText(`In the Archive`)).toBeInTheDocument(),await D(n.queryByText(/reason|termination/i)).toBeNull(),await k.type(I(n,`Role`),` II`),await k.click(R(n)),await A(()=>D(t.onSave).toHaveBeenCalledTimes(1))}},Vt={args:{...P(),initialDraft:U},render:e=>(0,E.jsx)(T,{props:e,next:{saved:null}}),play:async({canvasElement:e})=>{let t=j(e);await k.click(t.getByRole(`button`,{name:`(story) It happened elsewhere`})),await D(await t.findByText(`This position is no longer in your saved positions. Your changes are still here to copy.`)).toBeInTheDocument(),await D(I(t,`Role`)).toBeDisabled(),await D(R(t)).toBeDisabled(),await D(t.getByRole(`button`,{name:`Copy my changes`})).toBeEnabled()}},Ht={args:{...P(),saved:null,initialDraft:U},render:F,play:async({canvasElement:e})=>{let t=j(e);await D(I(t,`Role`).value).toBe(`Senior Product Designer`),await D(I(t,`Role`)).toBeDisabled(),await D(I(t,`Location`).value).toBe(`Remote`),await D(t.queryByText(/Saved now/)).toBeNull(),await D(t.getByText(`This position is no longer in your saved positions. Your changes are still here to copy.`)).toBeInTheDocument(),await D(t.getByRole(`button`,{name:`Copy my changes`})).toBeEnabled()}},Ut={args:{...P(),saved:null},render:F,play:async({canvasElement:e})=>{let t=j(e);await D(t.getByText(`This position is no longer in your saved positions.`)).toBeInTheDocument(),await D(t.queryByRole(`button`,{name:`Copy my changes`})).toBeNull(),await D(t.queryByText(/still here to copy/)).toBeNull(),await D(I(t,`Role`)).toBeDisabled(),await D(R(t)).toBeDisabled()}},Wt={args:{...P(),saved:null,initialDraft:{id:`p1`,changes:{notes:``},startedFrom:{notes:`Old notes`}}},render:F,play:async({canvasElement:e})=>{let t=j(e);await D(t.getByText(`This position is no longer in your saved positions. Your changes are still here to copy.`)).toBeInTheDocument(),await D(t.getByRole(`button`,{name:`Copy my changes`})).toBeEnabled()}},Gt={args:{...P(),saved:null,initialDraft:U},render:e=>(0,E.jsx)(T,{props:e,next:{saved:M}}),play:async({canvasElement:e,args:t})=>{let n=j(e);await k.click(n.getByRole(`button`,{name:`(story) It happened elsewhere`})),await A(()=>D(I(n,`Role`)).toBeEnabled()),await D(I(n,`Role`).value).toBe(`Senior Product Designer`),await D(n.getByText(z)).toBeInTheDocument(),await D(t.onDraft).not.toHaveBeenCalled(),await k.type(I(n,`Company`),`!`);let r=t.onDraft;await A(()=>D(r).toHaveBeenCalled());let i=r.mock.calls.at(-1)?.[0];await D(i.changes.role).toBe(`Senior Product Designer`),await D(i.changes.location).toBe(`Remote`),await D(i.changes.company).toBe(`Northwind Orchard!`)}},Kt={args:{...P(),initialDraft:U},render:F,play:async({canvasElement:e,args:t})=>{let n=j(e);await k.click(n.getByRole(`button`,{name:`Discard draft`}));let r=j(await n.findByRole(`dialog`,{name:`Discard this draft?`}));await D(r.getByText(`Your unsaved changes will be gone. The saved position stays as it is.`)).toBeInTheDocument(),await k.click(r.getByRole(`button`,{name:`Keep editing`})),await A(()=>D(n.queryByRole(`dialog`)).toBeNull()),await D(I(n,`Role`).value).toBe(`Senior Product Designer`),await k.click(n.getByRole(`button`,{name:`Discard draft`}));let i=j(await n.findByRole(`dialog`));await k.click(i.getByRole(`button`,{name:`Discard draft`})),await A(()=>D(I(n,`Role`).value).toBe(`Product Designer`)),await D(n.queryByText(z)).toBeNull(),await D(t.onDraft).toHaveBeenLastCalledWith({changes:{},startedFrom:{}}),await D(t.onBack).toHaveBeenCalledTimes(1),await D(t.onBack).toHaveBeenCalledWith({draftKept:!1})}},qt={args:P(),render:F,play:async({canvasElement:e,args:t})=>{let n=j(e);await k.type(I(n,`Role`),` II`),await k.click(n.getByRole(`button`,{name:`Back`})),await D(t.onBack).toHaveBeenCalledWith({draftKept:!0}),await D(n.queryByRole(`dialog`)).toBeNull()}},Jt={args:{...P(),initialDraft:U},render:F,play:async({canvasElement:e,args:t})=>{let n=j(e);await D(n.getByText(z)).toBeInTheDocument(),await k.click(n.getByRole(`button`,{name:`Back`})),await D(t.onDraft).not.toHaveBeenCalled(),await D(t.onBack).toHaveBeenCalledWith({draftKept:!0})}},Yt={args:{...P(),initialDraft:U},render:e=>(0,E.jsx)(T,{props:e,next:{saved:null}}),play:async({canvasElement:e,args:t})=>{let n=j(e);await k.click(n.getByRole(`button`,{name:`(story) It happened elsewhere`})),await n.findByText(`This position is no longer in your saved positions. Your changes are still here to copy.`),await D(n.getByText(`Northwind Orchard · Product Designer`)).toBeInTheDocument(),await k.click(n.getByRole(`button`,{name:`Back`})),await D(t.onBack).toHaveBeenCalledWith({draftKept:!1}),await D(t.onDraft).not.toHaveBeenCalled()}},Xt={args:P(),render:F,play:async({canvasElement:e,args:t})=>{let n=j(e);await k.type(I(n,`Role`),` II`),await k.click(n.getByRole(`button`,{name:`Settings`})),await D(t.onNavigate).toHaveBeenCalledWith(`settings`,{draftKept:!0})}},Zt={args:P(),render:F,play:async({canvasElement:e,args:t})=>{let n=j(e);await k.type(I(n,`Role`),` II`),await k.click(n.getByRole(`button`,{name:`Dashboard`})),await D(t.onNavigate).toHaveBeenCalledWith(`dashboard`,{draftKept:!0})}},Qt={args:P(),render:F,play:async({canvasElement:e,args:t})=>{await k.click(j(e).getByRole(`button`,{name:`Back`})),await D(t.onBack).toHaveBeenCalledWith({draftKept:!1})}},$t={args:P(),render:F,play:async({canvasElement:e,args:t})=>{let n=j(e);await k.type(I(n,`Role`),`!`),await D(n.getByText(z)).toBeInTheDocument(),await k.type(I(n,`Role`),`{Backspace}`),await D(n.queryByText(z)).toBeNull(),await D(R(n)).toBeDisabled(),await k.click(n.getByRole(`button`,{name:`Back`})),await D(t.onBack).toHaveBeenCalledWith({draftKept:!1})}},en={args:{...P(),onDraft:O(()=>`failed`)},render:F,play:async({canvasElement:e,args:t})=>{let n=j(e);await k.type(I(n,`Role`),` II`),await D(await n.findByText(`Couldn’t keep your draft on this device. Save before you leave to keep your changes.`)).toBeInTheDocument(),await D(n.queryByText(z)).toBeNull(),await k.click(n.getByRole(`button`,{name:`Back`}));let r=j(await n.findByRole(`dialog`,{name:`Leave without saving?`}));await D(r.getByText(`This device couldn’t keep your draft, so these changes will be gone. The saved position stays as it is.`)).toBeInTheDocument(),await D(t.onBack).not.toHaveBeenCalled(),await k.click(r.getByRole(`button`,{name:`Keep editing`})),await A(()=>D(n.queryByRole(`dialog`)).toBeNull()),await D(t.onBack).not.toHaveBeenCalled(),await k.click(n.getByRole(`button`,{name:`Back`})),await k.click(j(await n.findByRole(`dialog`)).getByRole(`button`,{name:`Leave anyway`})),await D(t.onBack).toHaveBeenCalledWith({draftKept:!1})}},tn={args:{...P(),locked:[`notes`,`contacts.hr.email`]},render:F,play:async({canvasElement:e})=>{let t=j(e);await D(I(t,`Notes`)).toBeDisabled(),await D(L(t,`HR`).getByRole(`textbox`,{name:`Email`})).toBeDisabled(),await D(I(t,`Role`)).toBeEnabled()}},nn={args:{...P(),saved:{...M,howApplied:`cold`,referredBy:null}},render:F,play:async({canvasElement:e})=>{let t=j(e);await D(t.queryByRole(`textbox`,{name:`Referred by`})).toBeNull(),await k.selectOptions(t.getByRole(`combobox`,{name:`How did I apply?`}),`referred`),await D(t.getByRole(`textbox`,{name:`Referred by`})).toBeInTheDocument()}},Z=e=>({readClipboardText:async()=>e}),rn=()=>{let e=Error(`denied`);return e.name=`NotAllowedError`,Promise.reject(e)},an=()=>document.activeElement instanceof HTMLInputElement||document.activeElement instanceof HTMLTextAreaElement,on={args:{...P(),saved:N,...Z(`Product Designer at Acme
https://jobs.example.test/acme/42?src=x  `)},render:F,play:async({canvasElement:e,args:t})=>{let n=j(e);await D(n.queryByRole(`button`,{name:`Clear job link`})).toBeNull(),await k.click(n.getByRole(`button`,{name:`Paste job link`})),await A(()=>D(I(n,`Job link`).value).toBe(`https://jobs.example.test/acme/42?src=x`)),await D(n.queryByRole(`button`,{name:`Paste job link`})).toBeNull(),await D(an()).toBe(!1),await D(R(n)).toBeEnabled(),await D(n.getByText(z)).toBeInTheDocument(),await D(t.onDraft).toHaveBeenCalled(),await k.click(n.getByRole(`button`,{name:`Clear job link`})),await D(I(n,`Job link`).value).toBe(``),await D(n.getByRole(`button`,{name:`Paste job link`})).toBeInTheDocument(),await D(R(n)).toBeDisabled()}},sn={args:{...P(),saved:N,...Z(`tel:+1 (555) 010-0142`)},render:e=>(0,E.jsx)(w,{...e}),play:async({canvasElement:e})=>{let t=j(e),n=L(t,`Hiring Manager`);await k.click(n.getByRole(`button`,{name:`Paste Hiring Manager phone`})),await A(()=>D(n.getByRole(`textbox`,{name:`Phone`})).toHaveValue(`+1 (555) 010-0142`)),await D(n.getByRole(`button`,{name:`Clear Hiring Manager phone`})).toBeInTheDocument(),await D(n.getByRole(`button`,{name:`Paste Hiring Manager email`})).toBeInTheDocument(),await D(L(t,`HR`).getByRole(`button`,{name:`Paste HR phone`})).toBeInTheDocument(),await k.click(n.getByRole(`button`,{name:`Clear Hiring Manager phone`})),await D(n.getByRole(`textbox`,{name:`Phone`})).toHaveValue(``)}},cn={args:{...P(),saved:N,...Z(`mailto:pat@example.test`)},render:F,play:async({canvasElement:e})=>{let t=j(e),n=L(t,`HR`);await k.click(n.getByRole(`button`,{name:`Paste HR email`})),await A(()=>D(n.getByRole(`textbox`,{name:`Email`})).toHaveValue(`pat@example.test`)),await D(n.getByRole(`textbox`,{name:`Name`})).toHaveValue(``)}},ln={args:{...P(),saved:N,...Z(`Jane Roe <jane@example.test>`)},render:F,play:async({canvasElement:e})=>{let t=j(e),n=L(t,`HR`);await k.click(n.getByRole(`button`,{name:`Paste HR email`})),await A(()=>D(n.getByRole(`textbox`,{name:`Email`})).toHaveValue(`jane@example.test`)),await D(n.getByRole(`textbox`,{name:`Name`})).toHaveValue(`Jane Roe`),await D(L(t,`Hiring Manager`).getByRole(`textbox`,{name:`Name`})).toHaveValue(``)}},Q={args:{...P(),saved:{...N,contacts:{...N.contacts,hr:{name:`Pat Example`,email:null,phone:null}}},...Z(`Jane Roe <jane@example.test>`)},render:F,play:async({canvasElement:e})=>{let t=j(e),n=L(t,`HR`);await k.click(n.getByRole(`button`,{name:`Paste HR email`})),await A(()=>D(n.getByRole(`textbox`,{name:`Email`})).toHaveValue(`jane@example.test`)),await D(n.getByRole(`textbox`,{name:`Name`})).toHaveValue(`Pat Example`)}},un={args:{...P(),saved:N,...Z(`  
`)},render:F,play:async({canvasElement:e})=>{let t=j(e);await k.click(t.getByRole(`button`,{name:`Paste job link`})),await D(await t.findByText(`Your clipboard is empty. Copy the link first.`)).toBeInTheDocument(),await k.click(L(t,`HR`).getByRole(`button`,{name:`Paste HR email`})),await D(await t.findByText(`Your clipboard is empty. Copy the email first.`)).toBeInTheDocument(),await k.click(L(t,`HR`).getByRole(`button`,{name:`Paste HR phone`})),await D(await t.findByText(`Your clipboard is empty. Copy the number first.`)).toBeInTheDocument(),await D(I(t,`Job link`).value).toBe(``),await D(t.queryByText(z)).toBeNull(),await k.type(I(t,`Job link`),`a`),await D(t.queryByText(`Your clipboard is empty. Copy the link first.`)).toBeNull(),await D(t.getByText(`Your clipboard is empty. Copy the email first.`)).toBeInTheDocument()}},dn={args:{...P(),saved:N,...Z(`see you on Monday`)},render:F,play:async({canvasElement:e})=>{let t=j(e);await k.click(t.getByRole(`button`,{name:`Paste job link`})),await D(await t.findByText(`No link found in what you copied.`)).toBeInTheDocument(),await k.click(L(t,`HR`).getByRole(`button`,{name:`Paste HR email`})),await D(await t.findByText(`No email found in what you copied.`)).toBeInTheDocument(),await k.click(L(t,`HR`).getByRole(`button`,{name:`Paste HR phone`})),await D(await t.findByText(`No phone number found in what you copied.`)).toBeInTheDocument(),await D(I(t,`Job link`).value).toBe(``),await D(R(t)).toBeDisabled()}},fn={args:{...P(),saved:N,readClipboardText:()=>Promise.reject(Error(`no clipboard`))},render:F,play:async({canvasElement:e})=>{let t=j(e);await k.click(t.getByRole(`button`,{name:`Paste job link`})),await D(await t.findByText(`Couldn’t read your clipboard. Paste into the field instead.`)).toBeInTheDocument()}},pn={args:{...P(),saved:N,readClipboardText:rn},render:F,play:async({canvasElement:e})=>{let t=j(e);await k.click(t.getByRole(`button`,{name:`Paste job link`})),await new Promise(e=>window.setTimeout(e,50)),await D(I(t,`Job link`).value).toBe(``),await D(t.queryByText(/clipboard|No link found/)).toBeNull(),await D(t.getByRole(`button`,{name:`Paste job link`})).toBeEnabled()}},mn={args:P(),render:F,play:async({canvasElement:e})=>{let t=j(e);await D(t.getByRole(`button`,{name:`Clear job link`})).toBeInTheDocument(),await D(t.getByRole(`button`,{name:`Clear HR email`})).toBeInTheDocument(),await D(t.getByRole(`button`,{name:`Clear HR phone`})).toBeInTheDocument(),await D(t.queryByRole(`button`,{name:/^Paste /})).toBeInTheDocument(),await D(t.getAllByRole(`button`,{name:/^(Paste|Clear) /})).toHaveLength(6);for(let e of[`Company`,`Role`,`Asked`,`Location`,`Referred by`])await D(I(t,e).closest(`div`)?.querySelector(`button`)).toBeNull()}},hn={args:P(),render:F,play:async({canvasElement:e,args:t})=>{let n=j(e);await k.click(n.getByRole(`button`,{name:`Clear job link`})),await D(I(n,`Job link`).value).toBe(``),await D(n.getByText(z)).toBeInTheDocument(),await D(R(n)).toBeEnabled(),await D(t.onDraft).toHaveBeenCalled(),await D(an()).toBe(!1)}},gn={args:{...P(),saved:N,locked:[`jobLink`,`contacts.hr.email`],...Z(`https://jobs.example.test/1`)},render:F,play:async({canvasElement:e})=>{let t=j(e);await D(t.getByRole(`button`,{name:`Paste job link`})).toBeDisabled(),await D(L(t,`HR`).getByRole(`button`,{name:`Paste HR email`})).toBeDisabled(),await D(L(t,`HR`).getByRole(`button`,{name:`Paste HR phone`})).toBeEnabled()}},_n={args:{...P(),saved:N,locked:[`contacts.hr.name`],...Z(`Jane Roe <jane@example.test>`)},render:F,play:async({canvasElement:e})=>{let t=j(e),n=L(t,`HR`);await k.click(n.getByRole(`button`,{name:`Paste HR email`})),await A(()=>D(n.getByRole(`textbox`,{name:`Email`})).toHaveValue(`jane@example.test`)),await D(n.getByRole(`textbox`,{name:`Name`})).toHaveValue(``)}},vn={args:{...P(),logoUrl:je,onRemoveLogo:O()},render:F,play:async({canvasElement:e,args:t})=>{let n=j(e),r=j(n.getByRole(`group`,{name:`Logo`}));await D(r.getByRole(`img`,{name:`Northwind Orchard logo`})).toBeInTheDocument(),await k.click(r.getByRole(`button`,{name:`Remove logo`})),await D(t.onRemoveLogo).toHaveBeenCalledTimes(1),await D(t.onDraft).not.toHaveBeenCalled(),await D(R(n)).toBeDisabled()}},yn={args:{...P(),logoUrl:Me,logoTone:`light`,onRemoveLogo:O()},render:F,play:async({canvasElement:e})=>{await D(j(e).getByRole(`button`,{name:`Remove logo`})).toBeInTheDocument()}},bn={args:{...P(),logoUrl:je,onRemoveLogo:O()},render:e=>(0,E.jsx)(At,{...e}),play:async({canvasElement:e,args:t})=>{let n=j(e);await k.click(n.getByRole(`button`,{name:`Remove logo`})),await A(()=>D(n.queryByRole(`group`,{name:`Logo`})).toBeNull()),await D(t.onRemoveLogo).toHaveBeenCalledTimes(1),await D(I(n,`Company`).value).toBe(`Northwind Orchard`)}},$={args:{...P(),onRemoveLogo:O()},render:F,play:async({canvasElement:e})=>{await D(j(e).queryByRole(`group`,{name:`Logo`})).toBeNull()}},xn=`Pristine.SparseRecord.DraftWithChanges.DraftReopened.Saving.SaveFailed.ValidationCompany.SavedLinkWithoutSchemeDoesNotBlock.ValidationLinkWhenEdited.ValidationContacts.PhoneIsNeverChecked.ClearDate.LongContent.ChangedSinceYourDraft.DraftOlderThanTheSavedRecord.ArchivedMeanwhile.RestoredMeanwhile.ArchivedPosition.PositionGone.OpenedGoneWithDraftShowsItsValues.OpenedGoneWithoutDraftHidesCopy.OpenedGoneWithClearingOnlyDraft.RecordReturnsThenTypingContinuesTheDraft.DiscardSheet.BackKeepsTheDraft.BackWithUntouchedDraftWritesNothing.LeavingWhenPositionGoneSaysNothing.SettingsTabKeepsTheDraft.NavTabKeepsTheDraft.BackWithNothingChanged.RevertingReturnsToPristine.DraftCouldNotBeStored.LockedFields.ReferredByHiddenUntilNeeded.PasteAndClearJobLink.PasteContactEmailAndPhone.PasteEmailCleansUp.SmartPasteFillsEmptyName.SmartPasteNeverOverwritesName.PasteNoteEmptyClipboard.PasteNoteNothingRecognised.PasteNoteClipboardUnavailable.PasteRefusedSaysNothing.OnlyEligibleFieldsHaveButtons.ClearIsAnEdit.LockedFieldButtonsDisabled.SmartPasteSkipsLockedName.WithLogo.WithLightLogo.AfterLogoRemoval.NoLogoNoRow`.split(`.`),B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: base(),
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(field(canvas, 'Company').value).toBe('Northwind Orchard');
    await expect(saveButton(canvas)).toBeDisabled();
    await expect(canvas.queryByRole('button', {
      name: 'Discard draft'
    })).toBeNull();
    await expect(canvas.queryByText(DRAFT_LINE)).toBeNull();
    await expect(canvas.queryByText('In the Archive')).toBeNull();
  }
}`,...B.parameters?.docs?.source},description:{story:`Board 01: the saved record filled in; Save disabled; no Discard; the status row is empty.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: SPARSE,
    role: ''
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const selects = canvas.getAllByRole('combobox') as HTMLSelectElement[];
    for (const select of selects) await expect(select.selectedOptions[0].textContent).toBe('Not added yet');
    for (const input of canvas.getAllByRole('textbox') as HTMLInputElement[]) await expect(input.value).not.toBe('Not added yet');
    await expect(group(canvas, 'HR').getByRole('textbox', {
      name: 'Name'
    })).toHaveValue('');
  }
}`,...V.parameters?.docs?.source},description:{story:`Board 02: a sparse record. Dropdowns say "Not added yet"; no field holds that phrase as a value
(the Card's empty-slot name must never reach the form).`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: base(),
  render,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.clear(field(canvas, 'Role'));
    await userEvent.type(field(canvas, 'Role'), 'Senior Product Designer');
    await userEvent.clear(field(canvas, 'Location'));
    await userEvent.type(field(canvas, 'Location'), 'Remote');
    await expect(canvas.getByText(DRAFT_LINE)).toBeInTheDocument();
    await expect(saveButton(canvas)).toBeEnabled();
    await expect(canvas.getByRole('button', {
      name: 'Discard draft'
    })).toBeInTheDocument();
    await expect(args.onDraft).toHaveBeenCalled();
  }
}`,...H.parameters?.docs?.source},description:{story:`Boards 03, 04: typing starts the draft: the status line appears (its row was already reserved),
Save and Discard draft are there, and the draft was handed over at once.`,...H.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    initialDraft: REOPENED
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(DRAFT_LINE)).toBeInTheDocument();
    await expect(field(canvas, 'Role').value).toBe('Senior Product Designer');
    await expect(canvas.queryByText(/picked up/i)).toBeNull();
    await expect(saveButton(canvas)).toBeEnabled();
  }
}`,...W.parameters?.docs?.source},description:{story:`Board 05: a reopened draft shows the SAME line as a fresh one (no "picked up" wording).`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    initialDraft: REOPENED,
    onSave: fn(() => new Promise<never>(() => {}))
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(saveButton(canvas));
    await waitFor(() => expect(saveButton(canvas)).toHaveAttribute('aria-busy', 'true'));
    await expect(field(canvas, 'Role')).toBeDisabled();
    await expect(canvas.getByRole('button', {
      name: 'Discard draft'
    })).toBeDisabled();
    await waitFor(() => expect(saveButton(canvas)).toHaveTextContent('Saving…'), {
      timeout: 2000
    });
  }
}`,...G.parameters?.docs?.source},description:{story:`Board 06: a save that is still running. The icon turns, every field and Discard are disabled.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    initialDraft: REOPENED,
    onSave: fn(async () => ({
      ok: false as const,
      error: 'other' as const
    }))
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(saveButton(canvas));
    await expect(await canvas.findByText('Couldn’t save that. Nothing was changed, try again.')).toBeInTheDocument();
    await expect(field(canvas, 'Role').value).toBe('Senior Product Designer');
    await waitFor(() => expect(saveButton(canvas)).toBeEnabled());
  }
}`,...K.parameters?.docs?.source},description:{story:`Board 07: the write failed. The note shows, her values stay, Save is enabled again.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: base(),
  render,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.clear(field(canvas, 'Company'));
    await userEvent.tab();
    await expect(canvas.getByText('Company needs a letter or number.')).toBeInTheDocument();
    await expect(field(canvas, 'Company')).toHaveAttribute('aria-invalid', 'true');
    await userEvent.click(saveButton(canvas));
    await expect(args.onSave).not.toHaveBeenCalled();
    await expect(field(canvas, 'Company')).toHaveFocus();
  }
}`,...q.parameters?.docs?.source},description:{story:`Board 08: company emptied. The message shows on blur, Save is still tappable and writes nothing.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: {
      ...SAMPLE,
      jobLink: 'jobs.example.test/northwind/1'
    }
  },
  render,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByText('Links need https:// at the start.')).toBeNull();
    await userEvent.type(field(canvas, 'Role'), ' II');
    await userEvent.click(saveButton(canvas));
    await waitFor(() => expect(args.onSave).toHaveBeenCalledTimes(1));
    await expect(args.onSave).toHaveBeenCalledWith({
      changes: {
        role: 'Product Designer II'
      },
      expected: {
        role: 'Product Designer'
      }
    });
    await expect(canvas.queryByText('Links need https:// at the start.')).toBeNull();
  }
}`,...J.parameters?.docs?.source},description:{story:`Requirement 3: a link saved without https:// (Add stores pasted text unchecked) never blocks
Save of OTHER changes, and shows no message while the link is untouched.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: base(),
  render,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.clear(field(canvas, 'Job link'));
    await userEvent.type(field(canvas, 'Job link'), 'jobs.example.test/northwind/1');
    await userEvent.tab();
    await expect(canvas.getByText('Links need https:// at the start.')).toBeInTheDocument();
    await userEvent.click(saveButton(canvas));
    await expect(args.onSave).not.toHaveBeenCalled();
  }
}`,...Y.parameters?.docs?.source},description:{story:`Board 09: editing the link to something without a scheme IS checked.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: SPARSE
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const hr = group(canvas, 'HR');
    const manager = group(canvas, 'Hiring Manager');
    await userEvent.type(hr.getByRole('textbox', {
      name: 'Email'
    }), 'pat@example.test');
    await userEvent.tab();
    await expect(canvas.getByText('Add a name for this contact.')).toBeInTheDocument();
    await userEvent.type(manager.getByRole('textbox', {
      name: 'Email'
    }), 'sam@');
    await userEvent.tab();
    await expect(canvas.getByText('Emails look like name@company.com.')).toBeInTheDocument();
  }
}`,...X.parameters?.docs?.source},description:{story:`Board 10: a contact with an email and no name, and a half-typed email.`,...X.parameters?.docs?.description}}},Nt.parameters={...Nt.parameters,docs:{...Nt.parameters?.docs,source:{originalSource:`{
  args: base(),
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const phone = group(canvas, 'HR').getByRole('textbox', {
      name: 'Phone'
    });
    await expect(phone).toHaveAttribute('inputmode', 'tel');
    await userEvent.clear(phone);
    await userEvent.type(phone, 'call after lunch');
    await userEvent.tab();
    await expect(phone).not.toHaveAttribute('aria-invalid');
    await expect(canvas.queryByText(/Emails look like|Add a name/)).toBeNull();
  }
}`,...Nt.parameters?.docs?.source},description:{story:`Phone is free text: the phone keypad, no check, no message.`,...Nt.parameters?.docs?.description}}},Pt.parameters={...Pt.parameters,docs:{...Pt.parameters?.docs,source:{originalSource:`{
  args: base(),
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Clear date'
    }));
    await expect(canvas.getByLabelText('When did I apply?')).toHaveValue('');
    await expect(canvas.getByText(DRAFT_LINE)).toBeInTheDocument();
    await expect(canvas.queryByRole('button', {
      name: 'Clear date'
    })).toBeNull();
  }
}`,...Pt.parameters?.docs?.source},description:{story:`Clearing the date: the X button (44px tap area) empties the field and starts a draft.`,...Pt.parameters?.docs?.description}}},Ft.parameters={...Ft.parameters,docs:{...Ft.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: {
      ...SAMPLE,
      company: 'Brightwater Hydrogen & Renewable Infrastructure Holdings International',
      notes: Array.from({
        length: 12
      }, (_, i) => \`Line \${i + 1} of invented notes about the process so far.\`).join('\\n'),
      contacts: {
        ...SAMPLE.contacts,
        hr: {
          ...SAMPLE.contacts.hr,
          email: 'a-very-long-address-for-testing-overflow@subdomain.example-company-name.example.test'
        }
      }
    },
    company: 'Brightwater Hydrogen & Renewable Infrastructure Holdings International',
    moreContacts: true
  },
  render,
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByText('More contacts are saved on this position. They stay as they are.')).toBeInTheDocument();
  }
}`,...Ft.parameters?.docs?.source},description:{story:`Board 11: very long values. The identity line and the field keep to one line; the notes grow;
the "More contacts" line shows. Check at 320, 360 and 393 wide.`,...Ft.parameters?.docs?.description}}},It.parameters={...It.parameters,docs:{...It.parameters?.docs,source:{originalSource:`{
  args: base(),
  render: args => <ChangedElsewhere {...args as EditPositionScreenProps} />,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.clear(field(canvas, 'Role'));
    await userEvent.type(field(canvas, 'Role'), 'Senior Product Designer');
    await userEvent.click(canvas.getByRole('button', {
      name: '(story) Saved elsewhere'
    }));
    await expect(await canvas.findByText('This position changed since your draft. Saving keeps your version.')).toBeInTheDocument();
    await expect(canvas.getByText('Saved now: Lead Product Designer')).toBeInTheDocument();
    await expect(canvas.getAllByText(/^Saved now:/)).toHaveLength(1); // only the field she changed
    await expect(field(canvas, 'Location').value).toBe('Elsewhere'); // untouched: silently follows
    await expect(field(canvas, 'Role').value).toBe('Senior Product Designer');
    await userEvent.click(saveButton(canvas));
    await waitFor(() => expect(args.onSave).toHaveBeenCalledTimes(1));
    await expect(args.onSave).toHaveBeenCalledWith({
      changes: {
        role: 'Senior Product Designer'
      },
      expected: {
        role: 'Lead Product Designer'
      }
    });
  }
}`,...It.parameters?.docs?.source}}},Lt.parameters={...Lt.parameters,docs:{...Lt.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: {
      ...SAMPLE,
      role: 'Lead Product Designer'
    },
    initialDraft: REOPENED
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('This position changed since your draft. Saving keeps your version.')).toBeInTheDocument();
    await expect(canvas.getByText('Saved now: Lead Product Designer')).toBeInTheDocument();
    await expect(canvas.queryByText(/another tab/)).toBeNull();
  }
}`,...Lt.parameters?.docs?.source},description:{story:`A draft reopened after the position changed since it began: the notes show on open.`,...Lt.parameters?.docs?.description}}},Rt.parameters={...Rt.parameters,docs:{...Rt.parameters?.docs,source:{originalSource:`{
  args: base(),
  render: args => <Toggling props={args as EditPositionScreenProps} next={{
    archived: true
  }} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: '(story) It happened elsewhere'
    }));
    await expect(await canvas.findByText('This position is in the Archive now. Saving keeps it there.')).toBeInTheDocument();
  }
}`,...Rt.parameters?.docs?.source},description:{story:`Archived since the form opened: the top note, and Save still works.`,...Rt.parameters?.docs?.description}}},zt.parameters={...zt.parameters,docs:{...zt.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    archived: true
  },
  render: args => <Toggling props={args as EditPositionScreenProps} next={{
    archived: false
  }} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('In the Archive')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', {
      name: '(story) It happened elsewhere'
    }));
    await expect(await canvas.findByText('This position is back in your stack now. Saving keeps it there.')).toBeInTheDocument();
    await expect(canvas.queryByText('In the Archive')).toBeNull();
  }
}`,...zt.parameters?.docs?.source},description:{story:`Restored since the form opened (it was archived when it opened).`,...zt.parameters?.docs?.description}}},Bt.parameters={...Bt.parameters,docs:{...Bt.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    archived: true
  },
  render,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('In the Archive')).toBeInTheDocument();
    await expect(canvas.queryByText(/reason|termination/i)).toBeNull();
    await userEvent.type(field(canvas, 'Role'), ' II');
    await userEvent.click(saveButton(canvas));
    await waitFor(() => expect(args.onSave).toHaveBeenCalledTimes(1));
  }
}`,...Bt.parameters?.docs?.source},description:{story:`An archived position: the same form, the static "In the Archive" line under the identity line
(EP-ID-02, approved 2026-10-25), the Stack tab current in the nav (the Archive is half of the Stack since 2026-11-22), no reason or termination field.`,...Bt.parameters?.docs?.description}}},Vt.parameters={...Vt.parameters,docs:{...Vt.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    initialDraft: REOPENED
  },
  render: args => <Toggling props={args as EditPositionScreenProps} next={{
    saved: null
  }} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: '(story) It happened elsewhere'
    }));
    await expect(await canvas.findByText('This position is no longer in your saved positions. Your changes are still here to copy.')).toBeInTheDocument();
    await expect(field(canvas, 'Role')).toBeDisabled();
    await expect(saveButton(canvas)).toBeDisabled();
    await expect(canvas.getByRole('button', {
      name: 'Copy my changes'
    })).toBeEnabled();
  }
}`,...Vt.parameters?.docs?.source},description:{story:`Board 13: the position is gone from the saved data. Fields and Save disabled; her changes can be copied.`,...Vt.parameters?.docs?.description}}},Ht.parameters={...Ht.parameters,docs:{...Ht.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: null,
    initialDraft: REOPENED
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(field(canvas, 'Role').value).toBe('Senior Product Designer');
    await expect(field(canvas, 'Role')).toBeDisabled();
    await expect(field(canvas, 'Location').value).toBe('Remote');
    await expect(canvas.queryByText(/Saved now/)).toBeNull();
    await expect(canvas.getByText('This position is no longer in your saved positions. Your changes are still here to copy.')).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: 'Copy my changes'
    })).toBeEnabled();
  }
}`,...Ht.parameters?.docs?.source},description:{story:`Re-QA L3: the screen opened (Forward) after the position was deleted, with a kept draft. The form
shows the draft's own values, disabled, and there is something to copy.`,...Ht.parameters?.docs?.description}}},Ut.parameters={...Ut.parameters,docs:{...Ut.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: null
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('This position is no longer in your saved positions.')).toBeInTheDocument();
    await expect(canvas.queryByRole('button', {
      name: 'Copy my changes'
    })).toBeNull();
    await expect(canvas.queryByText(/still here to copy/)).toBeNull();
    await expect(field(canvas, 'Role')).toBeDisabled();
    await expect(saveButton(canvas)).toBeDisabled();
  }
}`,...Ut.parameters?.docs?.source},description:{story:`EP-GONE-EMPTY (approved 2026-10-25): gone and no draft. The short top note, no Copy button, no
"still here to copy" promise.`,...Ut.parameters?.docs?.description}}},Wt.parameters={...Wt.parameters,docs:{...Wt.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: null,
    initialDraft: {
      id: 'p1',
      changes: {
        notes: ''
      },
      startedFrom: {
        notes: 'Old notes'
      }
    }
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('This position is no longer in your saved positions. Your changes are still here to copy.')).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: 'Copy my changes'
    })).toBeEnabled();
  }
}`,...Wt.parameters?.docs?.source},description:{story:`Fix 3 (L3): gone, and the stored draft only CLEARS a field. The blank base made that look like no
draft; the draft's own entries count, so the long note and Copy are there.`,...Wt.parameters?.docs?.description}}},Gt.parameters={...Gt.parameters,docs:{...Gt.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: null,
    initialDraft: REOPENED
  },
  render: args => <Toggling props={args as EditPositionScreenProps} next={{
    saved: SAMPLE
  }} />,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: '(story) It happened elsewhere'
    }));
    await waitFor(() => expect(field(canvas, 'Role')).toBeEnabled());
    await expect(field(canvas, 'Role').value).toBe('Senior Product Designer');
    await expect(canvas.getByText(DRAFT_LINE)).toBeInTheDocument();
    await expect(args.onDraft).not.toHaveBeenCalled();
    await userEvent.type(field(canvas, 'Company'), '!');
    const onDraft = args.onDraft as ReturnType<typeof fn>;
    await waitFor(() => expect(onDraft).toHaveBeenCalled()); // written 500ms after the last change
    const last = onDraft.mock.calls.at(-1)?.[0] as {
      changes: Record<string, string>;
    };
    await expect(last.changes.role).toBe('Senior Product Designer');
    await expect(last.changes.location).toBe('Remote');
    await expect(last.changes.company).toBe('Northwind Orchard!');
  }
}`,...Gt.parameters?.docs?.source},description:{story:`Re-QA M2: opened while the position was missing, then it comes back. The form starts from the stored
draft, and the first keystroke continues it (the draft handed over keeps the earlier changes).`,...Gt.parameters?.docs?.description}}},Kt.parameters={...Kt.parameters,docs:{...Kt.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    initialDraft: REOPENED
  },
  render,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Discard draft'
    }));
    const sheet = within(await canvas.findByRole('dialog', {
      name: 'Discard this draft?'
    }));
    await expect(sheet.getByText('Your unsaved changes will be gone. The saved position stays as it is.')).toBeInTheDocument();
    await userEvent.click(sheet.getByRole('button', {
      name: 'Keep editing'
    }));
    await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull());
    await expect(field(canvas, 'Role').value).toBe('Senior Product Designer');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Discard draft'
    }));
    const again = within(await canvas.findByRole('dialog'));
    await userEvent.click(again.getByRole('button', {
      name: 'Discard draft'
    }));
    await waitFor(() => expect(field(canvas, 'Role').value).toBe('Product Designer'));
    await expect(canvas.queryByText(DRAFT_LINE)).toBeNull();
    await expect(args.onDraft).toHaveBeenLastCalledWith({
      changes: {},
      startedFrom: {}
    });
    await expect(args.onBack).toHaveBeenCalledTimes(1);
    await expect(args.onBack).toHaveBeenCalledWith({
      draftKept: false
    });
  }
}`,...Kt.parameters?.docs?.source},description:{story:"Board 14: the discard sheet. Keep editing changes nothing; Discard draft returns the form to the\nsaved values, removes the draft (an empty draft is handed over) and closes Edit with no toast\n(`onBack` with `draftKept: false`, Shoham 2026-11-17).",...Kt.parameters?.docs?.description}}},qt.parameters={...qt.parameters,docs:{...qt.parameters?.docs,source:{originalSource:`{
  args: base(),
  render,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(field(canvas, 'Role'), ' II');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Back'
    }));
    await expect(args.onBack).toHaveBeenCalledWith({
      draftKept: true
    });
    await expect(canvas.queryByRole('dialog')).toBeNull();
  }
}`,...qt.parameters?.docs?.source},description:{story:"Board 15 (screen side): Back with a draft that really is stored keeps it and says so\n(`draftKept: true` is what lets the shell show its toast). No sheet.",...qt.parameters?.docs?.description}}},Jt.parameters={...Jt.parameters,docs:{...Jt.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    initialDraft: REOPENED
  },
  render,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(DRAFT_LINE)).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Back'
    }));
    await expect(args.onDraft).not.toHaveBeenCalled();
    await expect(args.onBack).toHaveBeenCalledWith({
      draftKept: true
    });
  }
}`,...Jt.parameters?.docs?.source},description:{story:`QA 2026-10-25 (Forward deleted a kept draft): a reopened draft she has not touched is NOT written
again on Back (a stale or equal-to-saved state must never remove or overwrite it), and Back still
says the draft is kept because it is stored.`,...Jt.parameters?.docs?.description}}},Yt.parameters={...Yt.parameters,docs:{...Yt.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    initialDraft: REOPENED
  },
  render: args => <Toggling props={args as EditPositionScreenProps} next={{
    saved: null
  }} />,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: '(story) It happened elsewhere'
    }));
    await canvas.findByText('This position is no longer in your saved positions. Your changes are still here to copy.');
    await expect(canvas.getByText('Northwind Orchard · Product Designer')).toBeInTheDocument(); // identity stays (EP-ID-01)
    await userEvent.click(canvas.getByRole('button', {
      name: 'Back'
    }));
    await expect(args.onBack).toHaveBeenCalledWith({
      draftKept: false
    });
    await expect(args.onDraft).not.toHaveBeenCalled();
  }
}`,...Yt.parameters?.docs?.source},description:{story:`QA 2026-10-25: in the "no longer there" state Back claims no draft (no card can reopen it, and the
copy file has no string for it) and does not touch the draft.`,...Yt.parameters?.docs?.description}}},Xt.parameters={...Xt.parameters,docs:{...Xt.parameters?.docs,source:{originalSource:`{
  args: base(),
  render,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(field(canvas, 'Role'), ' II');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Settings'
    }));
    await expect(args.onNavigate).toHaveBeenCalledWith('settings', {
      draftKept: true
    });
  }
}`,...Xt.parameters?.docs?.source},description:{story:`The Settings tab leaves through the draft flush too (2026-11-22).`,...Xt.parameters?.docs?.description}}},Zt.parameters={...Zt.parameters,docs:{...Zt.parameters?.docs,source:{originalSource:`{
  args: base(),
  render,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(field(canvas, 'Role'), ' II');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Dashboard'
    }));
    await expect(args.onNavigate).toHaveBeenCalledWith('dashboard', {
      draftKept: true
    });
  }
}`,...Zt.parameters?.docs?.source},description:{story:`A nav tab does the same as Back (Dashboard here: the Archive left the bar on 2026-11-22).`,...Zt.parameters?.docs?.description}}},Qt.parameters={...Qt.parameters,docs:{...Qt.parameters?.docs,source:{originalSource:`{
  args: base(),
  render,
  play: async ({
    canvasElement,
    args
  }) => {
    await userEvent.click(within(canvasElement).getByRole('button', {
      name: 'Back'
    }));
    await expect(args.onBack).toHaveBeenCalledWith({
      draftKept: false
    });
  }
}`,...Qt.parameters?.docs?.source},description:{story:`Back with nothing changed leaves at once and claims no draft (so no toast).`,...Qt.parameters?.docs?.description}}},$t.parameters={...$t.parameters,docs:{...$t.parameters?.docs,source:{originalSource:`{
  args: base(),
  render,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(field(canvas, 'Role'), '!');
    await expect(canvas.getByText(DRAFT_LINE)).toBeInTheDocument();
    await userEvent.type(field(canvas, 'Role'), '{Backspace}');
    await expect(canvas.queryByText(DRAFT_LINE)).toBeNull();
    await expect(saveButton(canvas)).toBeDisabled();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Back'
    }));
    await expect(args.onBack).toHaveBeenCalledWith({
      draftKept: false
    });
  }
}`,...$t.parameters?.docs?.source},description:{story:`Reverting by hand returns to pristine and hands over an empty draft (the draft is removed).`,...$t.parameters?.docs?.description}}},en.parameters={...en.parameters,docs:{...en.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    onDraft: fn(() => 'failed' as const)
  },
  render,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(field(canvas, 'Role'), ' II');
    await expect(await canvas.findByText('Couldn’t keep your draft on this device. Save before you leave to keep your changes.')).toBeInTheDocument();
    await expect(canvas.queryByText(DRAFT_LINE)).toBeNull();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Back'
    }));
    const sheet = within(await canvas.findByRole('dialog', {
      name: 'Leave without saving?'
    }));
    await expect(sheet.getByText('This device couldn’t keep your draft, so these changes will be gone. The saved position stays as it is.')).toBeInTheDocument();
    await expect(args.onBack).not.toHaveBeenCalled();
    await userEvent.click(sheet.getByRole('button', {
      name: 'Keep editing'
    }));
    await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull());
    await expect(args.onBack).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Back'
    }));
    await userEvent.click(within(await canvas.findByRole('dialog')).getByRole('button', {
      name: 'Leave anyway'
    }));
    await expect(args.onBack).toHaveBeenCalledWith({
      draftKept: false
    });
  }
}`,...en.parameters?.docs?.source},description:{story:"The draft could not be stored: the note replaces the status line, and leaving asks first. Keep\nediting stays; Leave anyway leaves with `draftKept: false` (so the shell shows no false toast).",...en.parameters?.docs?.description}}},tn.parameters={...tn.parameters,docs:{...tn.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    locked: ['notes', 'contacts.hr.email']
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(field(canvas, 'Notes')).toBeDisabled();
    await expect(group(canvas, 'HR').getByRole('textbox', {
      name: 'Email'
    })).toBeDisabled();
    await expect(field(canvas, 'Role')).toBeEnabled();
  }
}`,...tn.parameters?.docs?.source},description:{story:`Stored values the form must not edit (not text): shown read-only, no message.`,...tn.parameters?.docs?.description}}},nn.parameters={...nn.parameters,docs:{...nn.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: {
      ...SAMPLE,
      howApplied: 'cold',
      referredBy: null
    }
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole('textbox', {
      name: 'Referred by'
    })).toBeNull();
    await userEvent.selectOptions(canvas.getByRole('combobox', {
      name: 'How did I apply?'
    }), 'referred');
    await expect(canvas.getByRole('textbox', {
      name: 'Referred by'
    })).toBeInTheDocument();
  }
}`,...nn.parameters?.docs?.source},description:{story:`Referred by shows when the position was referred, or already has a value; otherwise it is hidden.`,...nn.parameters?.docs?.description}}},on.parameters={...on.parameters,docs:{...on.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: SPARSE,
    ...clipboard('Product Designer at Acme\\nhttps://jobs.example.test/acme/42?src=x  ')
  },
  render,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole('button', {
      name: 'Clear job link'
    })).toBeNull();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Paste job link'
    }));
    await waitFor(() => expect(field(canvas, 'Job link').value).toBe('https://jobs.example.test/acme/42?src=x'));
    await expect(canvas.queryByRole('button', {
      name: 'Paste job link'
    })).toBeNull();
    await expect(activeIsField()).toBe(false);
    await expect(saveButton(canvas)).toBeEnabled();
    await expect(canvas.getByText(DRAFT_LINE)).toBeInTheDocument();
    await expect(args.onDraft).toHaveBeenCalled();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Clear job link'
    }));
    await expect(field(canvas, 'Job link').value).toBe('');
    await expect(canvas.getByRole('button', {
      name: 'Paste job link'
    })).toBeInTheDocument();
    await expect(saveButton(canvas)).toBeDisabled(); // back to what was saved: nothing differs
  }
}`,...on.parameters?.docs?.source},description:{story:`Empty -> paste -> filled -> clear, on the job link: the clipboard button becomes an X, the paste is
a normal change (draft written, Save on), the link is the first one in what was copied, nothing is
focused (no keyboard), and Clear empties the field and brings Paste back.`,...on.parameters?.docs?.description}}},sn.parameters={...sn.parameters,docs:{...sn.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: SPARSE,
    ...clipboard('tel:+1 (555) 010-0142')
  },
  render: props => <Frame {...props as EditPositionScreenProps} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const hm = group(canvas, 'Hiring Manager');
    await userEvent.click(hm.getByRole('button', {
      name: 'Paste Hiring Manager phone'
    }));
    await waitFor(() => expect(hm.getByRole('textbox', {
      name: 'Phone'
    })).toHaveValue('+1 (555) 010-0142'));
    await expect(hm.getByRole('button', {
      name: 'Clear Hiring Manager phone'
    })).toBeInTheDocument();
    await expect(hm.getByRole('button', {
      name: 'Paste Hiring Manager email'
    })).toBeInTheDocument();
    await expect(group(canvas, 'HR').getByRole('button', {
      name: 'Paste HR phone'
    })).toBeInTheDocument();
    await userEvent.click(hm.getByRole('button', {
      name: 'Clear Hiring Manager phone'
    }));
    await expect(hm.getByRole('textbox', {
      name: 'Phone'
    })).toHaveValue('');
  }
}`,...sn.parameters?.docs?.source},description:{story:`Email and phone, for both contacts: each button names its contact; a phone keeps its formatting
and drops "tel:", an email drops "mailto:".`,...sn.parameters?.docs?.description}}},cn.parameters={...cn.parameters,docs:{...cn.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: SPARSE,
    ...clipboard('mailto:pat@example.test')
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const hr = group(canvas, 'HR');
    await userEvent.click(hr.getByRole('button', {
      name: 'Paste HR email'
    }));
    await waitFor(() => expect(hr.getByRole('textbox', {
      name: 'Email'
    })).toHaveValue('pat@example.test'));
    await expect(hr.getByRole('textbox', {
      name: 'Name'
    })).toHaveValue(''); // no name in the paste
  }
}`,...cn.parameters?.docs?.source}}},ln.parameters={...ln.parameters,docs:{...ln.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: SPARSE,
    ...clipboard('Jane Roe <jane@example.test>')
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const hr = group(canvas, 'HR');
    await userEvent.click(hr.getByRole('button', {
      name: 'Paste HR email'
    }));
    await waitFor(() => expect(hr.getByRole('textbox', {
      name: 'Email'
    })).toHaveValue('jane@example.test'));
    await expect(hr.getByRole('textbox', {
      name: 'Name'
    })).toHaveValue('Jane Roe');
    await expect(group(canvas, 'Hiring Manager').getByRole('textbox', {
      name: 'Name'
    })).toHaveValue('');
  }
}`,...ln.parameters?.docs?.source},description:{story:`"Name <email>" fills the email and the contact's Name, because Name is empty.`,...ln.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: {
      ...SPARSE,
      contacts: {
        ...SPARSE.contacts,
        hr: {
          name: 'Pat Example',
          email: null,
          phone: null
        }
      }
    },
    ...clipboard('Jane Roe <jane@example.test>')
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const hr = group(canvas, 'HR');
    await userEvent.click(hr.getByRole('button', {
      name: 'Paste HR email'
    }));
    await waitFor(() => expect(hr.getByRole('textbox', {
      name: 'Email'
    })).toHaveValue('jane@example.test'));
    await expect(hr.getByRole('textbox', {
      name: 'Name'
    })).toHaveValue('Pat Example');
  }
}`,...Q.parameters?.docs?.source},description:{story:`The same paste, with a Name already there: the email fills, the Name is never overwritten.`,...Q.parameters?.docs?.description}}},un.parameters={...un.parameters,docs:{...un.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: SPARSE,
    ...clipboard('  \\n')
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Paste job link'
    }));
    await expect(await canvas.findByText('Your clipboard is empty. Copy the link first.')).toBeInTheDocument();
    await userEvent.click(group(canvas, 'HR').getByRole('button', {
      name: 'Paste HR email'
    }));
    await expect(await canvas.findByText('Your clipboard is empty. Copy the email first.')).toBeInTheDocument();
    await userEvent.click(group(canvas, 'HR').getByRole('button', {
      name: 'Paste HR phone'
    }));
    await expect(await canvas.findByText('Your clipboard is empty. Copy the number first.')).toBeInTheDocument();
    await expect(field(canvas, 'Job link').value).toBe('');
    await expect(canvas.queryByText(DRAFT_LINE)).toBeNull();
    await userEvent.type(field(canvas, 'Job link'), 'a');
    await expect(canvas.queryByText('Your clipboard is empty. Copy the link first.')).toBeNull();
    await expect(canvas.getByText('Your clipboard is empty. Copy the email first.')).toBeInTheDocument();
  }
}`,...un.parameters?.docs?.source},description:{story:`Note A: an empty clipboard, per field. The field is unchanged, no draft starts, and the note goes
at the next edit of that field.`,...un.parameters?.docs?.description}}},dn.parameters={...dn.parameters,docs:{...dn.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: SPARSE,
    ...clipboard('see you on Monday')
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Paste job link'
    }));
    await expect(await canvas.findByText('No link found in what you copied.')).toBeInTheDocument();
    await userEvent.click(group(canvas, 'HR').getByRole('button', {
      name: 'Paste HR email'
    }));
    await expect(await canvas.findByText('No email found in what you copied.')).toBeInTheDocument();
    await userEvent.click(group(canvas, 'HR').getByRole('button', {
      name: 'Paste HR phone'
    }));
    await expect(await canvas.findByText('No phone number found in what you copied.')).toBeInTheDocument();
    await expect(field(canvas, 'Job link').value).toBe('');
    await expect(saveButton(canvas)).toBeDisabled();
  }
}`,...dn.parameters?.docs?.source},description:{story:`Note B: there is text, but no link / email / phone number in it.`,...dn.parameters?.docs?.description}}},fn.parameters={...fn.parameters,docs:{...fn.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: SPARSE,
    readClipboardText: () => Promise.reject(new Error('no clipboard'))
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Paste job link'
    }));
    await expect(await canvas.findByText('Couldn’t read your clipboard. Paste into the field instead.')).toBeInTheDocument();
  }
}`,...fn.parameters?.docs?.source},description:{story:`Note C: the clipboard cannot be read (the read fails some way other than being refused).`,...fn.parameters?.docs?.description}}},pn.parameters={...pn.parameters,docs:{...pn.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: SPARSE,
    readClipboardText: refusedRead
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Paste job link'
    }));
    await new Promise(resolve => window.setTimeout(resolve, 50));
    await expect(field(canvas, 'Job link').value).toBe('');
    await expect(canvas.queryByText(/clipboard|No link found/)).toBeNull();
    await expect(canvas.getByRole('button', {
      name: 'Paste job link'
    })).toBeEnabled();
  }
}`,...pn.parameters?.docs?.source},description:{story:`She dismissed the iOS Paste bubble (the read is refused): nothing changes and nothing is said.`,...pn.parameters?.docs?.description}}},mn.parameters={...mn.parameters,docs:{...mn.parameters?.docs,source:{originalSource:`{
  args: base(),
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', {
      name: 'Clear job link'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: 'Clear HR email'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: 'Clear HR phone'
    })).toBeInTheDocument();
    await expect(canvas.queryByRole('button', {
      name: /^Paste /
    })).toBeInTheDocument(); // Hiring Manager phone is empty
    await expect(canvas.getAllByRole('button', {
      name: /^(Paste|Clear) /
    })).toHaveLength(6); // job link, 4 contact fields, and the date's own Clear date
    for (const name of ['Company', 'Role', 'Asked', 'Location', 'Referred by']) {
      await expect(field(canvas, name).closest('div')?.querySelector('button')).toBeNull();
    }
  }
}`,...mn.parameters?.docs?.source},description:{story:`Filled fields show Clear, not Paste, on the three eligible fields; no other text field has either.`,...mn.parameters?.docs?.description}}},hn.parameters={...hn.parameters,docs:{...hn.parameters?.docs,source:{originalSource:`{
  args: base(),
  render,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Clear job link'
    }));
    await expect(field(canvas, 'Job link').value).toBe('');
    await expect(canvas.getByText(DRAFT_LINE)).toBeInTheDocument();
    await expect(saveButton(canvas)).toBeEnabled();
    await expect(args.onDraft).toHaveBeenCalled();
    await expect(activeIsField()).toBe(false);
  }
}`,...hn.parameters?.docs?.source},description:{story:`Clearing a filled link on Edit is a normal change: the draft starts, Save turns on, and Clear
goes back to Paste. Validation shows only after blur (the same rule as typing).`,...hn.parameters?.docs?.description}}},gn.parameters={...gn.parameters,docs:{...gn.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: SPARSE,
    locked: ['jobLink', 'contacts.hr.email'],
    ...clipboard('https://jobs.example.test/1')
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', {
      name: 'Paste job link'
    })).toBeDisabled();
    await expect(group(canvas, 'HR').getByRole('button', {
      name: 'Paste HR email'
    })).toBeDisabled();
    await expect(group(canvas, 'HR').getByRole('button', {
      name: 'Paste HR phone'
    })).toBeEnabled();
  }
}`,...gn.parameters?.docs?.source},description:{story:`A locked field (stored value not text) has neither Paste nor Clear working: the button is disabled.`,...gn.parameters?.docs?.description}}},_n.parameters={..._n.parameters,docs:{..._n.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    saved: SPARSE,
    locked: ['contacts.hr.name'],
    ...clipboard('Jane Roe <jane@example.test>')
  },
  render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const hr = group(canvas, 'HR');
    await userEvent.click(hr.getByRole('button', {
      name: 'Paste HR email'
    }));
    await waitFor(() => expect(hr.getByRole('textbox', {
      name: 'Email'
    })).toHaveValue('jane@example.test'));
    await expect(hr.getByRole('textbox', {
      name: 'Name'
    })).toHaveValue('');
  }
}`,..._n.parameters?.docs?.source},description:{story:`A locked Name is not filled by a "Name <email>" paste; the email still fills.`,..._n.parameters?.docs?.description}}},vn.parameters={...vn.parameters,docs:{...vn.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    logoUrl: SQUARE_LOGO,
    onRemoveLogo: fn()
  },
  render,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const row = within(canvas.getByRole('group', {
      name: 'Logo'
    }));
    await expect(row.getByRole('img', {
      name: 'Northwind Orchard logo'
    })).toBeInTheDocument();
    await userEvent.click(row.getByRole('button', {
      name: 'Remove logo'
    }));
    await expect(args.onRemoveLogo).toHaveBeenCalledTimes(1);
    await expect(args.onDraft).not.toHaveBeenCalled(); // not part of the draft
    await expect(saveButton(canvas)).toBeDisabled(); // nor of Save
  }
}`,...vn.parameters?.docs?.source},description:{story:`Logo row (2026-11-18): the stored logo, "Remove logo" next to it. A spy stands in for the app's write.`,...vn.parameters?.docs?.description}}},yn.parameters={...yn.parameters,docs:{...yn.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    logoUrl: LIGHT_LOGO,
    logoTone: 'light',
    onRemoveLogo: fn()
  },
  render,
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole('button', {
      name: 'Remove logo'
    })).toBeInTheDocument();
  }
}`,...yn.parameters?.docs?.source},description:{story:`A light (white) logo sits on the dark tile in the row too.`,...yn.parameters?.docs?.description}}},bn.parameters={...bn.parameters,docs:{...bn.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    logoUrl: SQUARE_LOGO,
    onRemoveLogo: fn()
  },
  render: args => <RemovableFrame {...args as EditPositionScreenProps} />,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Remove logo'
    }));
    await waitFor(() => expect(canvas.queryByRole('group', {
      name: 'Logo'
    })).toBeNull());
    await expect(args.onRemoveLogo).toHaveBeenCalledTimes(1);
    await expect(field(canvas, 'Company').value).toBe('Northwind Orchard');
  }
}`,...bn.parameters?.docs?.source},description:{story:`After removal: the app clears the logo, so the row is gone and nothing else on the form moved or changed.`,...bn.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    ...base(),
    onRemoveLogo: fn()
  },
  render,
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole('group', {
      name: 'Logo'
    })).toBeNull();
  }
}`,...$.parameters?.docs?.source},description:{story:`No logo: no row at all (the form is exactly as before).`,...$.parameters?.docs?.description}}}})))()}Sn();export{bn as AfterLogoRemoval,Rt as ArchivedMeanwhile,Bt as ArchivedPosition,qt as BackKeepsTheDraft,Qt as BackWithNothingChanged,Jt as BackWithUntouchedDraftWritesNothing,It as ChangedSinceYourDraft,Pt as ClearDate,hn as ClearIsAnEdit,Kt as DiscardSheet,en as DraftCouldNotBeStored,Lt as DraftOlderThanTheSavedRecord,W as DraftReopened,H as DraftWithChanges,Yt as LeavingWhenPositionGoneSaysNothing,gn as LockedFieldButtonsDisabled,tn as LockedFields,Ft as LongContent,Zt as NavTabKeepsTheDraft,$ as NoLogoNoRow,mn as OnlyEligibleFieldsHaveButtons,Wt as OpenedGoneWithClearingOnlyDraft,Ht as OpenedGoneWithDraftShowsItsValues,Ut as OpenedGoneWithoutDraftHidesCopy,on as PasteAndClearJobLink,sn as PasteContactEmailAndPhone,cn as PasteEmailCleansUp,fn as PasteNoteClipboardUnavailable,un as PasteNoteEmptyClipboard,dn as PasteNoteNothingRecognised,pn as PasteRefusedSaysNothing,Nt as PhoneIsNeverChecked,Vt as PositionGone,B as Pristine,Gt as RecordReturnsThenTypingContinuesTheDraft,nn as ReferredByHiddenUntilNeeded,zt as RestoredMeanwhile,$t as RevertingReturnsToPristine,K as SaveFailed,J as SavedLinkWithoutSchemeDoesNotBlock,G as Saving,Xt as SettingsTabKeepsTheDraft,ln as SmartPasteFillsEmptyName,Q as SmartPasteNeverOverwritesName,_n as SmartPasteSkipsLockedName,V as SparseRecord,q as ValidationCompany,X as ValidationContacts,Y as ValidationLinkWhenEdited,yn as WithLightLogo,vn as WithLogo,xn as __namedExportsOrder,Mt as default};