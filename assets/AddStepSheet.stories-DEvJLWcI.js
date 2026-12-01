import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as ee,t as r}from"./chevron-right-gP5xK4HO.js";import{n as i,t as te}from"./info-Dnpjh0oh.js";import{n as ne,t as re}from"./trash-C7DJDTF7.js";import{n as ie,t as ae}from"./NoteLine-D8jUCTF3.js";import{n as oe,t as se}from"./x-CeI8p4y1.js";import{n as ce,t as le}from"./TextInputField-TzGXbIgW.js";import{n as ue,t as de}from"./PrimaryButton-CHfnXS3D.js";import{h as fe,p as pe}from"./mapping-DvFAJ1lJ.js";import{n as me,t as he}from"./ConfirmationSheet-DzlJ9gls.js";import{a as ge,i as _e,n as ve,r as ye,t as be}from"./StepChips-xe2Fcq4u.js";import{n as xe,t as Se}from"./SecondaryButton-B8tu1x0U.js";import{C as Ce,D as we,E as Te,O as Ee,S as De,T as Oe,b as ke,f as Ae,g as je,h as Me,k as Ne,l as Pe,m as a,p as Fe,r as Ie,s as Le,u as Re,v as ze,w as Be,x as Ve,y as He}from"./stepSheet-CTzsNEYB.js";import{n as Ue,t as o}from"./StackScreen-xYEW8yAU.js";import{n as We,o as s,r as Ge}from"./stackFixtures-DLE0JGwT.js";var c,l,Ke,qe,u,Je,d,f,Ye,p,m,Xe,Ze,h,Qe,$e,g,_,et,tt,nt,rt,it,at,ot,st,ct,v;function lt(){return(lt=e((()=>{c=`_stage_1tjg5_3`,l=`_company_1tjg5_17`,Ke=`_field_1tjg5_31`,qe=`_chips_1tjg5_35`,u=`_status_1tjg5_40`,Je=`_found_1tjg5_52`,d=`_reading_1tjg5_53`,f=`_dots_1tjg5_72`,Ye=`_pulse_1tjg5_1`,p=`_srOnly_1tjg5_97`,m=`_when_1tjg5_109`,Xe=`_actions_1tjg5_114`,Ze=`_actionsAfterNote_1tjg5_121`,h=`_reviewTitle_1tjg5_126`,Qe=`_hint_1tjg5_137`,$e=`_rows_1tjg5_147`,g=`_row_1tjg5_147`,_=`_labelButton_1tjg5_168`,et=`_renameInput_1tjg5_169`,tt=`_iconButton_1tjg5_204`,nt=`_meta_1tjg5_231`,rt=`_words_1tjg5_239`,it=`_typeWord_1tjg5_246`,at=`_dateSlot_1tjg5_257`,ot=`_addDate_1tjg5_265`,st=`_dateInput_1tjg5_278`,ct=`_touch_1tjg5_339`,v={stage:c,"fade-in":`_fade-in_1tjg5_1`,company:l,field:Ke,chips:qe,status:u,found:Je,reading:d,dots:f,pulse:Ye,srOnly:p,when:m,actions:Xe,actionsAfterNote:Ze,reviewTitle:h,hint:Qe,rows:$e,row:g,labelButton:_,renameInput:et,iconButton:tt,meta:nt,words:rt,typeWord:it,dateSlot:at,addDate:ot,dateInput:st,touch:ct}})))()}function ut(){return(0,x.jsxs)(`p`,{className:v.reading,children:[(0,x.jsx)(`span`,{children:`Reading what you wrote`}),(0,x.jsxs)(`span`,{className:v.dots,"aria-hidden":`true`,children:[(0,x.jsx)(`i`,{style:{"--i":0}}),(0,x.jsx)(`i`,{style:{"--i":1}}),(0,x.jsx)(`i`,{style:{"--i":2}})]}),(0,x.jsx)(`span`,{className:v.srOnly,children:`…`})]})}function dt({companyName:e,today:t,appliedIso:n,remembered:ee=[],initialText:i=``,onTextChange:ne,onSubmit:ie,onClose:oe,readPauseMs:ce=400,defaultStage:ue=`text`,defaultError:pe,defaultSaving:me,holdThinking:he,onBusy:ge}){let ye=(0,b.useId)(),xe=`${ye}-field`,Ee=`${ye}-status`,[a,Ue]=(0,b.useState)(i),[o,We]=(0,b.useState)(i),[s,Ge]=(0,b.useState)(ue),[c,l]=(0,b.useState)(()=>{if(ue!==`review`)return[];let e=ze(i);return e.kind===`many`?Ce(e.steps):e.kind===`one`?Ce([e.step]):[]}),[Ke,qe]=(0,b.useState)(t),[u,Je]=(0,b.useState)(!!me),[d,f]=(0,b.useState)(pe??null),[Ye,p]=(0,b.useState)(!1),[m,Xe]=(0,b.useState)(null),Ze=(0,b.useRef)(null),h=(0,b.useRef)(!1),Qe=(0,b.useRef)(s);(0,b.useEffect)(()=>{if(a===o)return;let e=window.setTimeout(()=>We(a),ce);return()=>window.clearTimeout(e)},[a,o,ce]),(0,b.useEffect)(()=>{Qe.current!==s&&(Qe.current=s,s===`review`?Ze.current?.focus({preventScroll:!0}):document.getElementById(xe)?.focus({preventScroll:!0}))},[s,xe]);let $e=a.trim()!==``&&a!==o,g=!!he||$e,_=(0,b.useMemo)(()=>a.trim()===``?ze(``):ze(o),[a,o]),et=Me(d);function tt(e){h.current||(Ue(e),p(!1),Me(d)||f(null),ne?.(e))}function nt(e,t){let n=Ae(a,e);t&&window.requestAnimationFrame(()=>{let t=document.getElementById(xe);(t instanceof HTMLTextAreaElement||t instanceof HTMLInputElement)&&_e(t,n.length-e.length,n.length,be)}),Ue(n),We(n),p(!1),Me(d)||f(null),ne?.(n)}async function rt(e){if(h.current)return;h.current=!0,ge(!0),Je(!0),f(null);let t;try{t=await ie(e)}catch{t={ok:!1,error:`save`}}(!t||typeof t!=`object`||!(`ok`in t))&&(t={ok:!1,error:`save`}),t.ok||f(t.error),h.current=!1,ge(!1),Je(!1)}function it(e){l(Ce(e)),p(!1),f(null),Ge(`review`)}function at(e){let t=Te(e);Ue(t),We(t),ne?.(t)}function ot(e){let t=He(c,e);l(t),at(t),t.length===0?(p(!0),Ge(`text`)):Ze.current?.focus({preventScroll:!0})}function st(e,t){if(!m)return;let{key:n,value:ee}=m;if(e){let e=ke(c,n,ee);l(e),at(e)}Xe(null),t&&window.requestAnimationFrame(()=>document.getElementById(`${ye}-name-${n}`)?.focus())}let ct=!g&&!Ye&&_.kind===`one`,lt=!g&&!Ye&&_.kind===`many`,dt=!g&&!Ye&&_.kind===`over`,y=fe(Ke),mt=ct&&y?Re(Ke,t,n):{future:!1,beforeApplied:!1},S;S=s===`review`?{label:Le(c.length),enabled:c.length>0&&c.every(De),onClick:()=>void rt(Be(c))}:lt&&_.kind===`many`?{label:Ve(_.steps.length),icon:(0,x.jsx)(r,{size:16}),enabled:!0,onClick:()=>it(_.steps)}:dt&&_.kind===`over`?{label:Ve(_.total),icon:(0,x.jsx)(r,{size:16}),enabled:!1,onClick:()=>{}}:{label:`Add step`,enabled:ct&&y,onClick:()=>{_.kind===`one`&&rt(Ne([_.step],Ke))}};let C=!S.enabled||et,w=(0,x.jsxs)(`div`,{className:v.status,id:Ee,role:`status`,children:[s===`text`&&g&&(0,x.jsx)(ut,{}),s===`text`&&lt&&_.kind===`many`&&(0,x.jsx)(`p`,{className:v.found,children:Fe(_.steps.length)}),s===`text`&&dt&&(0,x.jsx)(`p`,{className:v.found,children:`That’s more than 20 steps. Add the rest after.`}),s===`text`&&Ye&&(0,x.jsx)(ae,{icon:(0,x.jsx)(te,{size:16,"aria-hidden":`true`}),children:`Nothing left to add.`}),s===`text`&&mt.future&&(0,x.jsx)(ae,{icon:(0,x.jsx)(te,{size:16,"aria-hidden":`true`}),children:`Ahead of today, so it will show as upcoming.`}),s===`text`&&mt.beforeApplied&&(0,x.jsx)(ae,{icon:(0,x.jsx)(te,{size:16,"aria-hidden":`true`}),children:`That’s before the day you applied.`}),d&&(0,x.jsx)(ae,{children:Ie[d]})]});return(0,x.jsxs)(x.Fragment,{children:[s===`text`?(0,x.jsxs)(`div`,{className:v.stage,children:[(0,x.jsx)(`p`,{className:v.company,children:e}),(0,x.jsx)(le,{className:v.field,inputId:xe,label:`What happened, or what’s next?`,placeholder:`Phone call, interview, then a home task`,value:a,onChange:tt,multiline:!0,describedBy:Ee}),(0,x.jsx)(ve,{className:v.chips,chips:Pe(ee),onPick:nt,disabled:u}),w,ct&&(0,x.jsx)(`div`,{className:v.when,children:(0,x.jsx)(le,{label:`When`,type:`date`,value:Ke,onChange:qe,invalid:!y,describedBy:Ee})})]},`text`):(0,x.jsxs)(`div`,{className:v.stage,children:[(0,x.jsx)(`h3`,{ref:Ze,tabIndex:-1,className:v.reviewTitle,children:`Check your steps`}),(0,x.jsx)(`p`,{className:v.hint,children:`Dates are optional. Add them now or when you know.`}),(0,x.jsx)(`ul`,{className:v.rows,children:c.map(e=>{let n=je(e),ee=we(e),r=Re(e.date,t).future,i=e.date!==``;return(0,x.jsxs)(`li`,{className:v.row,children:[m&&m.key===e.key?(0,x.jsx)(`input`,{className:v.renameInput,value:m.value,"aria-label":`Rename ${n}`,enterKeyHint:`done`,autoCapitalize:`none`,autoCorrect:`off`,ref:e=>e?.focus({preventScroll:!0}),onChange:t=>Xe({key:e.key,value:t.target.value}),onBlur:()=>st(!0,!1),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),st(!0,!0)):e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),st(!1,!0))}}):(0,x.jsx)(`button`,{type:`button`,id:`${ye}-name-${e.key}`,className:v.labelButton,"aria-label":`Rename ${n}`,disabled:u,onClick:()=>Xe({key:e.key,value:n}),children:n}),(0,x.jsx)(`button`,{type:`button`,className:v.iconButton,"aria-label":`Remove ${n}`,disabled:u,onClick:()=>ot(e.key),children:(0,x.jsx)(re,{size:16,"aria-hidden":`true`})}),(0,x.jsxs)(`div`,{className:v.meta,children:[(0,x.jsxs)(`span`,{className:v.words,children:[ee&&(0,x.jsx)(`span`,{className:v.typeWord,children:ee}),r&&(0,x.jsx)(`span`,{className:v.typeWord,children:`Upcoming`})]}),(0,x.jsxs)(`span`,{className:v.dateSlot,"data-filled":i||void 0,children:[!i&&(0,x.jsx)(`span`,{className:v.addDate,"aria-hidden":`true`,children:`Add date`}),(0,x.jsx)(`input`,{type:`date`,className:v.dateInput,"aria-label":i?`Date for ${n}`:`Add date for ${n}`,"aria-invalid":!De(e)||void 0,min:ft,max:pt,value:e.date,disabled:u,onChange:t=>l(n=>Oe(n,e.key,t.target.value)),onClick:e=>{try{e.currentTarget.showPicker?.()}catch{}}}),i&&(0,x.jsx)(`button`,{type:`button`,className:v.iconButton,"aria-label":`Clear date for ${n}`,disabled:u,onClick:()=>l(t=>Oe(t,e.key,``)),children:(0,x.jsx)(se,{size:16,"aria-hidden":`true`})})]})]})]},e.key)})}),w]},`review`),(0,x.jsxs)(`div`,{className:[v.actions,d?v.actionsAfterNote:``].filter(Boolean).join(` `),children:[(0,x.jsx)(de,{label:S.label,icon:S.icon,onClick:S.onClick,disabled:C,loading:u}),s===`review`?(0,x.jsx)(Se,{className:v.touch,label:`Back`,onClick:()=>{Ge(`text`),f(null)},disabled:u}):(0,x.jsx)(Se,{className:v.touch,label:`Not now`,onClick:oe,disabled:u})]})]})}function y({open:e,onClose:t,className:n,...ee}){let r=(0,b.useRef)(!1);return(0,x.jsx)(he,{open:e,onClose:()=>{r.current||t()},title:`Add a step`,className:n,children:(0,x.jsx)(dt,{...ee,onClose:()=>!r.current&&t(),onBusy:e=>{r.current=e}})})}var b,x,ft,pt;function mt(){return(mt=e((()=>{b=t(),ee(),i(),ne(),oe(),me(),ce(),ye(),ge(),ue(),xe(),ie(),Ee(),pe(),a(),lt(),x=n(),ft=`2000-01-01`,pt=`2100-12-31`,y.__docgenInfo={description:`Add a step sheet — Add a step, Part B (2026-11-04), built from \`design-briefs/stage-advance.md\`
(sections 2 to 5, 9, 10), \`design-briefs/copy-stage-advance.md\` (every string, curly apostrophes)
and \`briefs/stage-advance.md\` section 4 ("One field decides the path", "Thinking moment", "Typed
text is kept as a draft"). On \`ConfirmationSheet\`, the way \`ReasonSheet\` is. Code-only: the canvas
page "Add a step" was not opened here, and no Linear ticket was checked.

One field. Chips fill it (", " between). About 400 ms after she stops typing the text is read on the
phone (\`app/splitSteps.ts\`): ONE step shows a required "When" (today), TWO OR MORE show "N steps
found · dates can wait" and "Review N steps", then a review list in the same sheet. Over 20 says so
and the primary stays disabled. While the pause runs, "Reading what you wrote…" shows with three
pulsing dots (static under reduced motion), announced through the sheet's one \`role="status"\`
region, which also carries the found line, the notes and the failure line.

Failure: the sheet stays, everything typed stays, the line for the error shows. Archived and gone
disable the primary ("Not now" is the way out). A second press while saving does nothing (\`busy\`).
Like ReasonSheet, the form is a child of the sheet, so its state resets every time the sheet closes
and reopens; the caller hands the kept draft back as \`initialText\`.

Calls I made (judgment, easy to change; the briefs were silent): a row's type word is left out when it
would only repeat the row's own label ("Interview" beside "Interview"); the sheet's title stays "Add a
step" and the review list has its own "Check your steps" heading under it (focus lands there); in the
review list the secondary button reads "Back" instead of "Not now" (Escape and the scrim still
close, and the text is kept as a draft); "Add date" is the native date field itself, laid
transparently over the words "Add date" (a tap opens the phone's date picker at once; no extra
tap), and a dated row gets a "Clear date" button; the remove button is a trash icon, the date clear
an X; a chip tap reads at once (no pause); tapping a chip whose word is already in the field adds
it again ("interview, interview" is two rounds); the stage change cross-fades by fading the new
stage IN only (no fade out); the When field fades in and disappears instantly (opacity only, no
height animation, as asked); a row's date outside 2000 to 2100 disables "Add N steps" (the data
layer would refuse it) with no message; the multiline field keeps its 96px minimum (the design says
two lines; the component's token is three); the notes use an info icon, the failure line the
warning triangle. NOT verified on a phone: the keyboard over the sheet, the native date picker
opened from the overlay, Safari's form bar.`,methods:[],displayName:`AddStepSheet`,props:{open:{required:!0,tsType:{name:`boolean`},description:``},companyName:{required:!0,tsType:{name:`string`},description:`Shown under the title, clamped to one line with an ellipsis.`},today:{required:!0,tsType:{name:`string`},description:`Today as 'YYYY-MM-DD' (the When field starts here, and "ahead of today" is judged against it).`},appliedIso:{required:!1,tsType:{name:`string`},description:`The day she applied, 'YYYY-MM-DD', for the "before the day you applied" note.`},remembered:{required:!1,tsType:{name:`unknown`},description:"Her remembered own-step names, newest first (`rememberedStepNames`); the chips show up to 5."},initialText:{required:!1,tsType:{name:`string`},description:`A kept draft for this position. Read once when the sheet opens; it is read at once, with no
pause.`},onTextChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(text: string) => void`,signature:{arguments:[{type:{name:`string`},name:`text`}],return:{name:`void`}}},description:`Called with the whole text on every change she makes (a typed letter, a chip). The caller keeps
it as the draft. Not called for the text the sheet opened with.`},onSubmit:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(steps: NewStep[]) => Promise<AddStepOutcome> | AddStepOutcome`,signature:{arguments:[{type:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ type: StepType; label?: string; date?: string | null }`,signature:{properties:[{key:`type`,value:{name:`unknown[number]`,raw:`(typeof STEP_TYPES)[number]`,required:!0}},{key:`label`,value:{name:`string`,required:!1}},{key:`date`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}}]}}],raw:`NewStep[]`},name:`steps`}],return:{name:`union`,raw:`Promise<AddStepOutcome> | AddStepOutcome`,elements:[{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true } | { ok: false; error: Exclude<StepErrorKind, 'remove' | 'changed'> }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: Exclude<StepErrorKind, 'remove' | 'changed'> }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`Exclude`,elements:[{name:`union`,raw:`'save' | 'archived' | 'gone' | 'dup' | 'changed' | 'remove'`,elements:[{name:`literal`,value:`'save'`},{name:`literal`,value:`'archived'`},{name:`literal`,value:`'gone'`},{name:`literal`,value:`'dup'`},{name:`literal`,value:`'changed'`},{name:`literal`,value:`'remove'`}]},{name:`union`,raw:`'remove' | 'changed'`,elements:[{name:`literal`,value:`'remove'`},{name:`literal`,value:`'changed'`}]}],raw:`Exclude<StepErrorKind, 'remove' | 'changed'>`,required:!0}}]}}]}],raw:`Promise<AddStepOutcome>`},{name:`union`,raw:`{ ok: true } | { ok: false; error: Exclude<StepErrorKind, 'remove' | 'changed'> }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: Exclude<StepErrorKind, 'remove' | 'changed'> }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`Exclude`,elements:[{name:`union`,raw:`'save' | 'archived' | 'gone' | 'dup' | 'changed' | 'remove'`,elements:[{name:`literal`,value:`'save'`},{name:`literal`,value:`'archived'`},{name:`literal`,value:`'gone'`},{name:`literal`,value:`'dup'`},{name:`literal`,value:`'changed'`},{name:`literal`,value:`'remove'`}]},{name:`union`,raw:`'remove' | 'changed'`,elements:[{name:`literal`,value:`'remove'`},{name:`literal`,value:`'changed'`}]}],raw:`Exclude<StepErrorKind, 'remove' | 'changed'>`,required:!0}}]}}]}]}}},description:`"Add step" / "Add N steps". Resolve with the outcome; the sheet ignores a second press while
one is running.`},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`"Not now", Escape and a tap on the scrim (all ignored while saving).`},readPauseMs:{required:!1,tsType:{name:`number`},description:`How long after the last key the text is read. Default 400 ms; a test can shorten it.`},defaultStage:{required:!1,tsType:{name:`union`,raw:`'text' | 'review'`,elements:[{name:`literal`,value:`'text'`},{name:`literal`,value:`'review'`}]},description:"Story/demo conveniences, like the other sheets' `default*` props. In the app, never pass them."},defaultError:{required:!1,tsType:{name:`union`,raw:`'save' | 'archived' | 'gone' | 'dup' | 'changed' | 'remove'`,elements:[{name:`literal`,value:`'save'`},{name:`literal`,value:`'archived'`},{name:`literal`,value:`'gone'`},{name:`literal`,value:`'dup'`},{name:`literal`,value:`'changed'`},{name:`literal`,value:`'remove'`}]},description:``},defaultSaving:{required:!1,tsType:{name:`boolean`},description:``},holdThinking:{required:!1,tsType:{name:`boolean`},description:`Hold the "Reading what you wrote…" state on screen.`},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}var S,C,w,T,E,D,ht,gt,_t,O,k,A,vt,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,yt,bt,xt,X,Z,Q,$,St;function Ct(){return(Ct=e((()=>{mt(),Ue(),We(),S=n(),{expect:C,fireEvent:w,fn:T,userEvent:E,waitFor:D,within:ht}=__STORYBOOK_MODULE_TEST__,gt=`2026-11-04`,_t={title:`Molecules/Add Step Sheet`,component:y,parameters:{layout:`fullscreen`},args:{open:!0,companyName:`Alder Works`,today:gt,appliedIso:`2026-10-01`,onSubmit:T(async()=>({ok:!0})),onClose:T(),onTextChange:T()},render:e=>(0,S.jsxs)(`div`,{style:s,children:[(0,S.jsx)(o,{records:[{...Ge,defaultExpanded:!0,onAddStep:()=>{}}]}),(0,S.jsx)(y,{...e})]})},O=async()=>ht(await ht(document.body).findByRole(`dialog`)),k=e=>e.getByLabelText(`What happened, or what’s next?`),A=`Phone call, interview, then a home task`,vt=Array.from({length:21},(e,t)=>`Step number ${t+1}`).join(`, `),j={play:async()=>{let e=await O();await C(k(e)).toHaveFocus(),await C(k(e)).toHaveAttribute(`placeholder`,`Phone call, interview, then a home task`),await C(e.getByRole(`button`,{name:`Add step`})).toBeDisabled(),await C(e.queryByLabelText(`When`)).toBeNull();for(let t of[`Call`,`Interview`,`Assignment`,`Offer`]){let n=e.getByRole(`button`,{name:t});await C(n.getBoundingClientRect().height).toBeGreaterThanOrEqual(44),await C(n).not.toHaveAttribute(`aria-pressed`)}await C(e.getByRole(`button`,{name:`Not now`})).toBeEnabled();for(let t of[`Add step`,`Not now`])await C(e.getByRole(`button`,{name:t}).getBoundingClientRect().height).toBeGreaterThanOrEqual(44)}},M={args:{initialText:`Phone call, interview`,holdThinking:!0},play:async()=>{let e=await O();await C(e.getByRole(`status`)).toHaveTextContent(`Reading what you wrote…`),await C(e.getByRole(`button`,{name:`Add step`})).toBeDisabled(),await C(e.queryByLabelText(`When`)).toBeNull()}},N={play:async({args:e})=>{let t=await O();await E.type(k(t),`Interview`),await C(t.getByRole(`status`)).toHaveTextContent(`Reading what you wrote…`),await C(t.getByRole(`button`,{name:`Add step`})).toBeDisabled(),await D(()=>C(t.getByLabelText(`When`)).toBeInTheDocument(),{timeout:2e3}),await C(t.queryByText(`Reading what you wrote…`)).toBeNull(),await C(t.getByLabelText(`When`)).toHaveValue(gt),await C(e.onTextChange).toHaveBeenLastCalledWith(`Interview`),await E.click(t.getByRole(`button`,{name:`Add step`})),await C(e.onSubmit).toHaveBeenCalledTimes(1),await C(e.onSubmit).toHaveBeenCalledWith([{type:`interview`,date:gt}])}},P={args:{initialText:`Interview`},play:async({args:e})=>{let t=await O();await w.change(t.getByLabelText(`When`),{target:{value:`2026-11-12`}}),await C(t.getByText(`Ahead of today, so it will show as upcoming.`)).toBeInTheDocument(),await E.click(t.getByRole(`button`,{name:`Add step`})),await C(e.onSubmit).toHaveBeenCalledWith([{type:`interview`,date:`2026-11-12`}])}},F={args:{initialText:`Recruiter call`},play:async({args:e})=>{let t=await O();await w.change(t.getByLabelText(`When`),{target:{value:`2026-09-20`}}),await C(t.getByText(`That’s before the day you applied.`)).toBeInTheDocument(),await C(t.getByRole(`button`,{name:`Add step`})).toBeEnabled(),await E.click(t.getByRole(`button`,{name:`Add step`})),await C(e.onSubmit).toHaveBeenCalledWith([{type:`recruiter-call`,date:`2026-09-20`}])}},I={args:{initialText:`Offer`},play:async()=>{let e=await O();await w.change(e.getByLabelText(`When`),{target:{value:``}}),await C(e.getByRole(`button`,{name:`Add step`})).toBeDisabled()}},L={args:{initialText:A},play:async()=>{let e=await O();await C(e.queryByText(`Reading what you wrote…`)).toBeNull(),await C(e.getByText(`3 steps found · dates can wait`)).toBeInTheDocument(),await C(e.queryByLabelText(`When`)).toBeNull(),await C(e.queryByText(`Home assignment`)).toBeNull(),await C(e.getByRole(`button`,{name:`Review 3 steps`})).toBeEnabled()}},R={args:{initialText:vt},play:async()=>{let e=await O();await C(e.getByText(`That’s more than 20 steps. Add the rest after.`)).toBeInTheDocument(),await C(e.getByRole(`button`,{name:/^Review/})).toBeDisabled()}},z={play:async({args:e})=>{let t=await O();await E.click(t.getByRole(`button`,{name:`Call`})),await C(k(t)).toHaveValue(`Call`),await C(t.getByRole(`button`,{name:`Call`})).not.toHaveAttribute(`aria-pressed`),await C(t.getByLabelText(`When`)).toBeInTheDocument(),await E.click(t.getByRole(`button`,{name:`Interview`})),await C(k(t)).toHaveValue(`Call, Interview`),await E.click(t.getByRole(`button`,{name:`Offer`})),await C(k(t)).toHaveValue(`Call, Interview, Offer`),await E.click(t.getByRole(`button`,{name:`Interview`})),await C(k(t)).toHaveValue(`Call, Interview, Offer, Interview`),await C(t.getByText(`4 steps found · dates can wait`)).toBeInTheDocument(),await C(e.onTextChange).toHaveBeenLastCalledWith(`Call, Interview, Offer, Interview`)}},B={args:{remembered:[`Portfolio review`,`Team lunch`,`Case study`,`Reference check`,`Coffee chat`,`Skills test`,`Old one`]},play:async()=>{let e=await O(),t=Array.from(e.getByRole(`button`,{name:`Call`}).parentElement?.querySelectorAll(`button`)??[]);await C(t.map(e=>e.textContent)).toEqual([`Call`,`Interview`,`Assignment`,`Offer`,`Portfolio review`,`Team lunch`,`Case study`,`Reference check`,`Coffee chat`]),await E.click(e.getByRole(`button`,{name:`Team lunch`})),await C(k(e)).toHaveValue(`Team lunch`)}},V={args:{initialText:`Phone call, second interview, Portfolio review, then a home task`,defaultStage:`review`},play:async()=>{let e=await O();await C(e.getByRole(`heading`,{name:`Check your steps`})).toBeInTheDocument(),await C(e.getByText(`Dates are optional. Add them now or when you know.`)).toBeInTheDocument(),await C(e.getByRole(`button`,{name:`Rename Portfolio review`})).toBeInTheDocument(),await C(e.getByText(`Interview`)).toBeInTheDocument(),await C(e.getByRole(`button`,{name:`Rename second interview`})).toBeInTheDocument(),await C(e.getByRole(`button`,{name:`Add 4 steps`})).toBeEnabled(),await C(e.getByRole(`button`,{name:`Back`})).toBeEnabled();for(let t of[`Remove Portfolio review`,`Rename Recruiter call`])await C(e.getByRole(`button`,{name:t}).getBoundingClientRect().height).toBeGreaterThanOrEqual(44);await C(e.getByLabelText(`Add date for Portfolio review`)).toBeInTheDocument()}},H={args:{initialText:A},play:async()=>{let e=await O();await E.click(e.getByRole(`button`,{name:`Review 3 steps`})),await D(()=>C(e.getByRole(`heading`,{name:`Check your steps`})).toHaveFocus()),await E.click(e.getByRole(`button`,{name:`Back`})),await D(()=>C(k(e)).toHaveValue(A)),await C(k(e)).toHaveFocus()}},U={args:{initialText:A,defaultStage:`review`},play:async({args:e})=>{let t=await O();await E.click(t.getByRole(`button`,{name:`Rename Interview`}));let n=t.getByRole(`textbox`,{name:`Rename Interview`});await E.clear(n),await E.type(n,`Final round{Enter}`),await C(t.getByRole(`button`,{name:`Rename Final round`})).toBeInTheDocument(),await E.click(t.getByRole(`button`,{name:`Rename Recruiter call`})),await E.clear(t.getByRole(`textbox`,{name:`Rename Recruiter call`})),await E.keyboard(`{Enter}`),await C(t.getByRole(`button`,{name:`Rename Recruiter call`})).toBeInTheDocument(),await w.change(t.getByLabelText(`Add date for Home assignment`),{target:{value:`2026-11-20`}}),await C(t.getByText(`Upcoming`)).toBeInTheDocument(),await E.click(t.getByRole(`button`,{name:`Add 3 steps`})),await C(e.onSubmit).toHaveBeenCalledWith([{type:`recruiter-call`,date:null},{type:`interview`,label:`Final round`,date:null},{type:`home-assignment`,date:`2026-11-20`}])}},W={args:{initialText:A,defaultStage:`review`},play:async({args:e})=>{let t=await O();await E.click(t.getByRole(`button`,{name:`Rename Interview`})),await E.type(t.getByRole(`textbox`,{name:`Rename Interview`}),`xyz{Escape}`),await C(t.getByRole(`button`,{name:`Rename Interview`})).toBeInTheDocument(),await C(e.onClose).not.toHaveBeenCalled()}},G={args:{initialText:A,defaultStage:`review`},play:async({args:e})=>{let t=await O();await E.click(t.getByRole(`button`,{name:`Remove Home assignment`})),await E.click(t.getByRole(`button`,{name:`Rename Interview`}));let n=t.getByRole(`textbox`,{name:`Rename Interview`});await E.clear(n),await E.type(n,`Final round{Enter}`),await E.click(t.getByRole(`button`,{name:`Back`})),await D(()=>C(k(t)).toHaveValue(`Recruiter call, Final round`)),await C(e.onTextChange).toHaveBeenLastCalledWith(`Recruiter call, Final round`),await C(t.getByRole(`button`,{name:`Review 2 steps`})).toBeEnabled()}},K={args:{initialText:`Call, Offer`,defaultStage:`review`},play:async()=>{let e=await O();await E.click(e.getByRole(`button`,{name:`Remove Recruiter call`})),await E.click(e.getByRole(`button`,{name:`Remove Offer`})),await D(()=>C(e.getByText(`Nothing left to add.`)).toBeInTheDocument()),await C(k(e)).toHaveValue(``),await C(k(e)).toHaveFocus(),await C(e.queryByText(/steps found/)).not.toBeInTheDocument(),await C(e.queryByRole(`button`,{name:/Review/})).not.toBeInTheDocument()}},q={args:{initialText:`Call, Offer`,defaultStage:`review`},play:async({args:e})=>{let t=await O();await w.change(t.getByLabelText(`Add date for Offer`),{target:{value:`2026-11-03`}}),await C(t.getByLabelText(`Date for Offer`)).toHaveValue(`2026-11-03`),await E.click(t.getByRole(`button`,{name:`Clear date for Offer`})),await C(t.getByLabelText(`Add date for Offer`)).toHaveValue(``),await E.click(t.getByRole(`button`,{name:`Add 2 steps`})),await C(e.onSubmit).toHaveBeenCalledWith([{type:`recruiter-call`,date:null},{type:`offer`,date:null}])}},J={args:{initialText:`Interview`,defaultSaving:!0},play:async()=>{let e=await O();await C(e.getByRole(`button`,{name:`Add step`})).toHaveAttribute(`aria-busy`,`true`),await C(e.getByRole(`button`,{name:`Not now`})).toBeDisabled()}},Y={args:{initialText:`Interview`,defaultError:`save`},play:async()=>{let e=await O();await C(e.getByText(`Couldn’t save that. Nothing was changed, try again.`)).toBeInTheDocument(),await C(k(e)).toHaveValue(`Interview`),await C(e.getByRole(`button`,{name:`Add step`})).toBeEnabled()}},yt={args:{initialText:`Interview`,defaultError:`archived`},play:async()=>{let e=await O();await C(e.getByText(`This position is in the Archive now. Nothing was added.`)).toBeInTheDocument(),await C(e.getByRole(`button`,{name:`Add step`})).toBeDisabled(),await C(e.getByRole(`button`,{name:`Not now`})).toBeEnabled()}},bt={args:{initialText:A,defaultError:`gone`},play:async()=>{let e=await O();await C(e.getByText(`This position is no longer in your saved positions.`)).toBeInTheDocument(),await C(e.getByRole(`button`,{name:`Review 3 steps`})).toBeDisabled()}},xt={args:{initialText:`Interview`,defaultError:`dup`},play:async()=>{let e=await O();await C(e.getByText(`That step is already there.`)).toBeInTheDocument()}},X={args:{initialText:`Interview, Offer`,onSubmit:(()=>{let e=0;return T(async()=>(e+=1,e===1?{ok:!1,error:`save`}:{ok:!0}))})()},play:async({args:e})=>{let t=await O();await E.click(t.getByRole(`button`,{name:`Review 2 steps`})),await E.click(t.getByRole(`button`,{name:`Add 2 steps`})),await D(()=>C(t.getByText(`Couldn’t save that. Nothing was changed, try again.`)).toBeInTheDocument()),await E.click(t.getByRole(`button`,{name:`Back`})),await C(k(t)).toHaveValue(`Interview, Offer`),await E.click(t.getByRole(`button`,{name:`Review 2 steps`})),await E.click(t.getByRole(`button`,{name:`Add 2 steps`})),await D(()=>C(e.onSubmit).toHaveBeenCalledTimes(2))}},Z={args:{initialText:`Interview`,onSubmit:T(()=>new Promise(e=>setTimeout(()=>e({ok:!0}),300)))},play:async({args:e})=>{let t=(await O()).getByRole(`button`,{name:`Add step`});await E.click(t),await E.click(t),await E.dblClick(t),await D(()=>C(e.onSubmit).toHaveBeenCalledTimes(1)),await new Promise(e=>setTimeout(e,400)),await C(e.onSubmit).toHaveBeenCalledTimes(1)}},Q={args:{initialText:`Interview`},play:async({args:e})=>{let t=await O();await E.click(t.getByRole(`button`,{name:`Not now`})),await C(e.onClose).toHaveBeenCalledTimes(1),await E.keyboard(`{Escape}`),await C(e.onClose).toHaveBeenCalledTimes(2)}},$={args:{companyName:`Northwind Orchard Holdings International Group of Companies Limited`,remembered:[`A remembered step with a very long name that goes on and on and on past the edge of the sheet`],initialText:`Meet the whole extended product leadership team for an informal conversation about the role and the roadmap, Interview, Offer`},play:async()=>{let e=await O();await C(e.getByText(`3 steps found · dates can wait`)).toBeInTheDocument()}},St=`Empty.Thinking.TypeOneStep.OneStepFutureDate.OneStepBeforeApplied.OneStepDateCleared.SeveralSteps.OverTwenty.ChipsFillAndAppend.RememberedChips.ReviewList.ReviewThenBack.ReviewEdits.EscapeCancelsRename.RemoveRowUpdatesField.RemoveAllRows.ReviewDateAddedAndCleared.Saving.SaveFailed.ArchivedElsewhere.PositionGone.AlreadyThere.FailsThenWorks.DoubleTapDoesNothing.NotNowCloses.LongContent`.split(`.`),j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  play: async () => {
    const d = await dialog();
    await expect(field(d)).toHaveFocus();
    await expect(field(d)).toHaveAttribute('placeholder', 'Phone call, interview, then a home task');
    await expect(d.getByRole('button', {
      name: 'Add step'
    })).toBeDisabled();
    await expect(d.queryByLabelText('When')).toBeNull();
    for (const chip of ['Call', 'Interview', 'Assignment', 'Offer']) {
      const button = d.getByRole('button', {
        name: chip
      });
      await expect(button.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
      await expect(button).not.toHaveAttribute('aria-pressed');
    }
    await expect(d.getByRole('button', {
      name: 'Not now'
    })).toBeEnabled();
    for (const name of ['Add step', 'Not now']) {
      await expect(d.getByRole('button', {
        name
      }).getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    }
  }
}`,...j.parameters?.docs?.source},description:{story:`Nothing typed: the field with its placeholder, the four chips, "Add step" disabled, no When.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: 'Phone call, interview',
    holdThinking: true
  },
  play: async () => {
    const d = await dialog();
    await expect(d.getByRole('status')).toHaveTextContent('Reading what you wrote…');
    await expect(d.getByRole('button', {
      name: 'Add step'
    })).toBeDisabled();
    await expect(d.queryByLabelText('When')).toBeNull();
  }
}`,...M.parameters?.docs?.source},description:{story:`The ~400 ms pause: "Reading what you wrote…" with three dots; the primary stays disabled. (Held
on screen here; under reduced motion the dots stand still.)`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  play: async ({
    args
  }) => {
    const d = await dialog();
    await userEvent.type(field(d), 'Interview');
    await expect(d.getByRole('status')).toHaveTextContent('Reading what you wrote…'); // inside the pause
    await expect(d.getByRole('button', {
      name: 'Add step'
    })).toBeDisabled();
    await waitFor(() => expect(d.getByLabelText('When')).toBeInTheDocument(), {
      timeout: 2000
    });
    await expect(d.queryByText('Reading what you wrote…')).toBeNull();
    await expect(d.getByLabelText('When')).toHaveValue(TODAY);
    await expect(args.onTextChange).toHaveBeenLastCalledWith('Interview');
    await userEvent.click(d.getByRole('button', {
      name: 'Add step'
    }));
    await expect(args.onSubmit).toHaveBeenCalledTimes(1);
    await expect(args.onSubmit).toHaveBeenCalledWith([{
      type: 'interview',
      date: TODAY
    }]);
  }
}`,...N.parameters?.docs?.source},description:{story:`Typing waits ~400 ms, then the one-step path: When appears (today), "Add step" enables and hands
over the step with today's date.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: 'Interview'
  },
  play: async ({
    args
  }) => {
    const d = await dialog();
    await fireEvent.change(d.getByLabelText('When'), {
      target: {
        value: '2026-11-12'
      }
    });
    await expect(d.getByText('Ahead of today, so it will show as upcoming.')).toBeInTheDocument();
    await userEvent.click(d.getByRole('button', {
      name: 'Add step'
    }));
    await expect(args.onSubmit).toHaveBeenCalledWith([{
      type: 'interview',
      date: '2026-11-12'
    }]);
  }
}`,...P.parameters?.docs?.source},description:{story:`A future date: the note says it will show as upcoming. Still saves.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: 'Recruiter call'
  },
  play: async ({
    args
  }) => {
    const d = await dialog();
    await fireEvent.change(d.getByLabelText('When'), {
      target: {
        value: '2026-09-20'
      }
    });
    await expect(d.getByText('That’s before the day you applied.')).toBeInTheDocument();
    await expect(d.getByRole('button', {
      name: 'Add step'
    })).toBeEnabled();
    await userEvent.click(d.getByRole('button', {
      name: 'Add step'
    }));
    await expect(args.onSubmit).toHaveBeenCalledWith([{
      type: 'recruiter-call',
      date: '2026-09-20'
    }]);
  }
}`,...F.parameters?.docs?.source},description:{story:`A date before the applied day: a soft note, and it still saves.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: 'Offer'
  },
  play: async () => {
    const d = await dialog();
    await fireEvent.change(d.getByLabelText('When'), {
      target: {
        value: ''
      }
    });
    await expect(d.getByRole('button', {
      name: 'Add step'
    })).toBeDisabled();
  }
}`,...I.parameters?.docs?.source},description:{story:`The date cleared: "Add step" is disabled.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: MANY
  },
  play: async () => {
    const d = await dialog();
    await expect(d.queryByText('Reading what you wrote…')).toBeNull();
    await expect(d.getByText('3 steps found · dates can wait')).toBeInTheDocument();
    await expect(d.queryByLabelText('When')).toBeNull();
    await expect(d.queryByText('Home assignment')).toBeNull(); // no list of found steps on the text stage (2026-11-05)
    await expect(d.getByRole('button', {
      name: 'Review 3 steps'
    })).toBeEnabled();
  }
}`,...L.parameters?.docs?.source},description:{story:`A kept draft is read at once: no pause, no "Reading…". Several steps found: no date field, the
found steps listed (they appear one by one), "3 steps found · dates can wait" and "Review 3 steps".`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: TWENTY_ONE
  },
  play: async () => {
    const d = await dialog();
    await expect(d.getByText('That’s more than 20 steps. Add the rest after.')).toBeInTheDocument();
    await expect(d.getByRole('button', {
      name: /^Review/
    })).toBeDisabled();
  }
}`,...R.parameters?.docs?.source},description:{story:`Over 20 steps: said plainly, the primary stays disabled.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  play: async ({
    args
  }) => {
    const d = await dialog();
    await userEvent.click(d.getByRole('button', {
      name: 'Call'
    }));
    await expect(field(d)).toHaveValue('Call');
    await expect(d.getByRole('button', {
      name: 'Call'
    })).not.toHaveAttribute('aria-pressed');
    await expect(d.getByLabelText('When')).toBeInTheDocument();
    await userEvent.click(d.getByRole('button', {
      name: 'Interview'
    }));
    await expect(field(d)).toHaveValue('Call, Interview');
    await userEvent.click(d.getByRole('button', {
      name: 'Offer'
    }));
    await expect(field(d)).toHaveValue('Call, Interview, Offer');
    await userEvent.click(d.getByRole('button', {
      name: 'Interview'
    }));
    await expect(field(d)).toHaveValue('Call, Interview, Offer, Interview');
    await expect(d.getByText('4 steps found · dates can wait')).toBeInTheDocument();
    await expect(args.onTextChange).toHaveBeenLastCalledWith('Call, Interview, Offer, Interview');
  }
}`,...z.parameters?.docs?.source},description:{story:`Chips fill the empty field, then add with ", "; tapping one again adds it again. No selected state
(2026-11-05: the chip flashes and its word flies into the field). The text is read at once (no
pause), so the several-steps path shows straight away.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    remembered: ['Portfolio review', 'Team lunch', 'Case study', 'Reference check', 'Coffee chat', 'Skills test', 'Old one']
  },
  play: async () => {
    const d = await dialog();
    const chips = Array.from(d.getByRole('button', {
      name: 'Call'
    }).parentElement?.querySelectorAll('button') ?? []);
    await expect(chips.map(b => b.textContent)).toEqual(['Call', 'Interview', 'Assignment', 'Offer', 'Portfolio review', 'Team lunch', 'Case study', 'Reference check', 'Coffee chat']);
    await userEvent.click(d.getByRole('button', {
      name: 'Team lunch'
    }));
    await expect(field(d)).toHaveValue('Team lunch');
  }
}`,...B.parameters?.docs?.source},description:{story:`Her own remembered names after the four defaults, at most five, newest first (seven were given).`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: 'Phone call, second interview, Portfolio review, then a home task',
    defaultStage: 'review'
  },
  play: async () => {
    const d = await dialog();
    await expect(d.getByRole('heading', {
      name: 'Check your steps'
    })).toBeInTheDocument();
    await expect(d.getByText('Dates are optional. Add them now or when you know.')).toBeInTheDocument();
    await expect(d.getByRole('button', {
      name: 'Rename Portfolio review'
    })).toBeInTheDocument();
    await expect(d.getByText('Interview')).toBeInTheDocument(); // the type word beside her own wording, "second interview"
    await expect(d.getByRole('button', {
      name: 'Rename second interview'
    })).toBeInTheDocument();
    await expect(d.getByRole('button', {
      name: 'Add 4 steps'
    })).toBeEnabled();
    await expect(d.getByRole('button', {
      name: 'Back'
    })).toBeEnabled();
    for (const name of ['Remove Portfolio review', 'Rename Recruiter call']) {
      await expect(d.getByRole('button', {
        name
      }).getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    }
    await expect(d.getByLabelText('Add date for Portfolio review')).toBeInTheDocument();
  }
}`,...V.parameters?.docs?.source},description:{story:`The review list: heading (focus lands on it), hint, a row per step with its type word (none for her
own step), "Add date" and a remove button; "Add 4 steps" and Back.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: MANY
  },
  play: async () => {
    const d = await dialog();
    await userEvent.click(d.getByRole('button', {
      name: 'Review 3 steps'
    }));
    await waitFor(() => expect(d.getByRole('heading', {
      name: 'Check your steps'
    })).toHaveFocus());
    await userEvent.click(d.getByRole('button', {
      name: 'Back'
    }));
    await waitFor(() => expect(field(d)).toHaveValue(MANY));
    await expect(field(d)).toHaveFocus();
  }
}`,...H.parameters?.docs?.source},description:{story:`Reached from the text: "Review 3 steps" opens the list with focus on its heading; Back returns to the
text with what she typed.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: MANY,
    defaultStage: 'review'
  },
  play: async ({
    args
  }) => {
    const d = await dialog();
    // Rename the interview, then try to rename the call to nothing: it keeps its label.
    await userEvent.click(d.getByRole('button', {
      name: 'Rename Interview'
    }));
    const input = d.getByRole('textbox', {
      name: 'Rename Interview'
    });
    await userEvent.clear(input);
    await userEvent.type(input, 'Final round{Enter}');
    await expect(d.getByRole('button', {
      name: 'Rename Final round'
    })).toBeInTheDocument();
    await userEvent.click(d.getByRole('button', {
      name: 'Rename Recruiter call'
    }));
    await userEvent.clear(d.getByRole('textbox', {
      name: 'Rename Recruiter call'
    }));
    await userEvent.keyboard('{Enter}');
    await expect(d.getByRole('button', {
      name: 'Rename Recruiter call'
    })).toBeInTheDocument();
    // A future date: "Upcoming".
    await fireEvent.change(d.getByLabelText('Add date for Home assignment'), {
      target: {
        value: '2026-11-20'
      }
    });
    await expect(d.getByText('Upcoming')).toBeInTheDocument();
    await userEvent.click(d.getByRole('button', {
      name: 'Add 3 steps'
    }));
    await expect(args.onSubmit).toHaveBeenCalledWith([{
      type: 'recruiter-call',
      date: null
    }, {
      type: 'interview',
      label: 'Final round',
      date: null
    }, {
      type: 'home-assignment',
      date: '2026-11-20'
    }]);
  }
}`,...U.parameters?.docs?.source},description:{story:'Edits in the review list: rename in place (an empty rename reverts), a date in the future shows the\nword "Upcoming", and what is handed over is exactly the rows (undated ones as `date: null`).',...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: MANY,
    defaultStage: 'review'
  },
  play: async ({
    args
  }) => {
    const d = await dialog();
    await userEvent.click(d.getByRole('button', {
      name: 'Rename Interview'
    }));
    await userEvent.type(d.getByRole('textbox', {
      name: 'Rename Interview'
    }), 'xyz{Escape}');
    await expect(d.getByRole('button', {
      name: 'Rename Interview'
    })).toBeInTheDocument();
    await expect(args.onClose).not.toHaveBeenCalled();
  }
}`,...W.parameters?.docs?.source},description:{story:`Escape while renaming cancels the rename only; it does not close the sheet.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: MANY,
    defaultStage: 'review'
  },
  play: async ({
    args
  }) => {
    const d = await dialog();
    await userEvent.click(d.getByRole('button', {
      name: 'Remove Home assignment'
    }));
    await userEvent.click(d.getByRole('button', {
      name: 'Rename Interview'
    }));
    const input = d.getByRole('textbox', {
      name: 'Rename Interview'
    });
    await userEvent.clear(input);
    await userEvent.type(input, 'Final round{Enter}');
    await userEvent.click(d.getByRole('button', {
      name: 'Back'
    }));
    await waitFor(() => expect(field(d)).toHaveValue('Recruiter call, Final round'));
    await expect(args.onTextChange).toHaveBeenLastCalledWith('Recruiter call, Final round');
    await expect(d.getByRole('button', {
      name: 'Review 2 steps'
    })).toBeEnabled();
  }
}`,...G.parameters?.docs?.source},description:{story:`Removing or renaming a row changes the field too: Back shows only what is left in the list
(Shoham 2026-11-09: removed steps stayed in the field).`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: 'Call, Offer',
    defaultStage: 'review'
  },
  play: async () => {
    const d = await dialog();
    await userEvent.click(d.getByRole('button', {
      name: 'Remove Recruiter call'
    }));
    await userEvent.click(d.getByRole('button', {
      name: 'Remove Offer'
    }));
    await waitFor(() => expect(d.getByText('Nothing left to add.')).toBeInTheDocument());
    await expect(field(d)).toHaveValue('');
    await expect(field(d)).toHaveFocus();
    // No contradicting "2 steps found" / enabled "Review 2 steps" beside it (QA finding 3).
    await expect(d.queryByText(/steps found/)).not.toBeInTheDocument();
    await expect(d.queryByRole('button', {
      name: /Review/
    })).not.toBeInTheDocument();
  }
}`,...K.parameters?.docs?.source},description:{story:`Removing every row goes back to the text, now empty, with "Nothing left to add."`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: 'Call, Offer',
    defaultStage: 'review'
  },
  play: async ({
    args
  }) => {
    const d = await dialog();
    await fireEvent.change(d.getByLabelText('Add date for Offer'), {
      target: {
        value: '2026-11-03'
      }
    });
    await expect(d.getByLabelText('Date for Offer')).toHaveValue('2026-11-03');
    await userEvent.click(d.getByRole('button', {
      name: 'Clear date for Offer'
    }));
    await expect(d.getByLabelText('Add date for Offer')).toHaveValue('');
    await userEvent.click(d.getByRole('button', {
      name: 'Add 2 steps'
    }));
    await expect(args.onSubmit).toHaveBeenCalledWith([{
      type: 'recruiter-call',
      date: null
    }, {
      type: 'offer',
      date: null
    }]);
  }
}`,...q.parameters?.docs?.source},description:{story:`A date in the past or today, a date cleared again.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: 'Interview',
    defaultSaving: true
  },
  play: async () => {
    const d = await dialog();
    await expect(d.getByRole('button', {
      name: 'Add step'
    })).toHaveAttribute('aria-busy', 'true');
    await expect(d.getByRole('button', {
      name: 'Not now'
    })).toBeDisabled();
  }
}`,...J.parameters?.docs?.source},description:{story:`Saving: the primary shows its loading look and cannot be pressed again; "Not now" is off.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: 'Interview',
    defaultError: 'save'
  },
  play: async () => {
    const d = await dialog();
    await expect(d.getByText('Couldn’t save that. Nothing was changed, try again.')).toBeInTheDocument();
    await expect(field(d)).toHaveValue('Interview');
    await expect(d.getByRole('button', {
      name: 'Add step'
    })).toBeEnabled();
  }
}`,...Y.parameters?.docs?.source}}},yt.parameters={...yt.parameters,docs:{...yt.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: 'Interview',
    defaultError: 'archived'
  },
  play: async () => {
    const d = await dialog();
    await expect(d.getByText('This position is in the Archive now. Nothing was added.')).toBeInTheDocument();
    await expect(d.getByRole('button', {
      name: 'Add step'
    })).toBeDisabled();
    await expect(d.getByRole('button', {
      name: 'Not now'
    })).toBeEnabled();
  }
}`,...yt.parameters?.docs?.source}}},bt.parameters={...bt.parameters,docs:{...bt.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: MANY,
    defaultError: 'gone'
  },
  play: async () => {
    const d = await dialog();
    await expect(d.getByText('This position is no longer in your saved positions.')).toBeInTheDocument();
    await expect(d.getByRole('button', {
      name: 'Review 3 steps'
    })).toBeDisabled();
  }
}`,...bt.parameters?.docs?.source}}},xt.parameters={...xt.parameters,docs:{...xt.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: 'Interview',
    defaultError: 'dup'
  },
  play: async () => {
    const d = await dialog();
    await expect(d.getByText('That step is already there.')).toBeInTheDocument();
  }
}`,...xt.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: 'Interview, Offer',
    onSubmit: (() => {
      let calls = 0;
      return fn(async (): Promise<AddStepOutcome> => {
        calls += 1;
        return calls === 1 ? {
          ok: false,
          error: 'save'
        } : {
          ok: true
        };
      });
    })()
  },
  play: async ({
    args
  }) => {
    const d = await dialog();
    await userEvent.click(d.getByRole('button', {
      name: 'Review 2 steps'
    }));
    await userEvent.click(d.getByRole('button', {
      name: 'Add 2 steps'
    }));
    await waitFor(() => expect(d.getByText('Couldn’t save that. Nothing was changed, try again.')).toBeInTheDocument());
    await userEvent.click(d.getByRole('button', {
      name: 'Back'
    }));
    await expect(field(d)).toHaveValue('Interview, Offer');
    await userEvent.click(d.getByRole('button', {
      name: 'Review 2 steps'
    }));
    await userEvent.click(d.getByRole('button', {
      name: 'Add 2 steps'
    }));
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledTimes(2));
  }
}`,...X.parameters?.docs?.source},description:{story:`The first save fails: the line shows, the sheet stays, the text is exactly as it was; the second
attempt goes through.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: 'Interview',
    onSubmit: fn(() => new Promise<AddStepOutcome>(resolve => setTimeout(() => resolve({
      ok: true
    }), 300)))
  },
  play: async ({
    args
  }) => {
    const d = await dialog();
    const primary = d.getByRole('button', {
      name: 'Add step'
    });
    await userEvent.click(primary);
    await userEvent.click(primary);
    await userEvent.dblClick(primary);
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledTimes(1));
    await new Promise(r => setTimeout(r, 400));
    await expect(args.onSubmit).toHaveBeenCalledTimes(1);
  }
}`,...Z.parameters?.docs?.source},description:{story:`A second tap while the save runs does nothing: one call.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    initialText: 'Interview'
  },
  play: async ({
    args
  }) => {
    const d = await dialog();
    await userEvent.click(d.getByRole('button', {
      name: 'Not now'
    }));
    await expect(args.onClose).toHaveBeenCalledTimes(1);
    await userEvent.keyboard('{Escape}');
    await expect(args.onClose).toHaveBeenCalledTimes(2);
  }
}`,...Q.parameters?.docs?.source},description:{story:`Escape, the scrim and "Not now" all close (the caller keeps the text as a draft).`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    companyName: 'Northwind Orchard Holdings International Group of Companies Limited',
    remembered: ['A remembered step with a very long name that goes on and on and on past the edge of the sheet'],
    initialText: 'Meet the whole extended product leadership team for an informal conversation about the role and the roadmap, Interview, Offer'
  },
  play: async () => {
    const d = await dialog();
    await expect(d.getByText('3 steps found · dates can wait')).toBeInTheDocument();
  }
}`,...$.parameters?.docs?.source},description:{story:`A long company (one line, ellipsis), a long own step name and a long remembered chip. The chip row wraps
and every row clamps at two lines.`,...$.parameters?.docs?.description}}}})))()}Ct();export{xt as AlreadyThere,yt as ArchivedElsewhere,z as ChipsFillAndAppend,Z as DoubleTapDoesNothing,j as Empty,W as EscapeCancelsRename,X as FailsThenWorks,$ as LongContent,Q as NotNowCloses,F as OneStepBeforeApplied,I as OneStepDateCleared,P as OneStepFutureDate,R as OverTwenty,bt as PositionGone,B as RememberedChips,K as RemoveAllRows,G as RemoveRowUpdatesField,q as ReviewDateAddedAndCleared,U as ReviewEdits,V as ReviewList,H as ReviewThenBack,Y as SaveFailed,J as Saving,L as SeveralSteps,M as Thinking,N as TypeOneStep,St as __namedExportsOrder,_t as default};