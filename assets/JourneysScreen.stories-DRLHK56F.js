import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{v as t}from"./iframe-BR0I7feE.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./BottomNav-OYKoGKRa.js";import{n as a,t as o}from"./chevron-left-yUQp5nKv.js";import{n as s,o as c}from"./stackFixtures-DLE0JGwT.js";import{c as l,f as u,g as d,l as f,s as p,t as m,u as h}from"./dashboardFixtures-DG5jXcf8.js";import{c as g,i as _,n as v,o as y,r as b,s as x,t as S}from"./JourneyChart-CBE2Grlp.js";var C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{C=`_screen_122zh_3`,w=`_topbar_122zh_13`,T=`_back_122zh_16`,E=`_main_122zh_44`,D=`_head_122zh_53`,O=`_title_122zh_59`,k=`_sub_122zh_66`,A=`_card_122zh_75`,j=`_note_122zh_84`,M={screen:C,topbar:w,back:T,main:E,head:D,title:O,sub:k,card:A,note:j}})))()}function P({positions:e,today:t,onOpenJourney:n,onBack:r,onNavigate:a,className:s}){let c=(0,F.useMemo)(()=>_(e,t),[e,t]),l=(0,F.useMemo)(()=>{let{going:e,ended:t}=g(c),n=[];return e.length&&n.push({heading:`Still going · ${e.length}`,items:e}),t.length&&n.push({heading:`Ended · ${t.length}`,items:t}),n},[c]),u=[M.screen,s].filter(Boolean).join(` `);return(0,I.jsxs)(`div`,{className:u,children:[(0,I.jsx)(`div`,{className:M.topbar,children:(0,I.jsxs)(`button`,{type:`button`,className:M.back,onClick:r,"aria-label":`Back to Dashboard`,children:[(0,I.jsx)(o,{size:20,"aria-hidden":`true`}),(0,I.jsx)(`span`,{children:`Dashboard`})]})}),(0,I.jsxs)(`main`,{className:M.main,children:[(0,I.jsxs)(`header`,{className:M.head,children:[(0,I.jsx)(`h1`,{className:M.title,children:`Journeys`}),c.length>0&&(0,I.jsx)(`p`,{className:M.sub,children:x(c)})]}),(0,I.jsx)(`section`,{className:M.card,"aria-label":`All journeys`,children:c.length===0?(0,I.jsx)(`p`,{className:M.note,children:`Shows once a position has an applied date.`}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(S,{groups:l,today:t,monthNames:`top`,onOpen:n}),(0,I.jsx)(v,{})]})})]}),(0,I.jsx)(i,{active:`dashboard`,onNavigate:a})]})}var F,I;function L(){return(L=e((()=>{F=t(),a(),r(),b(),y(),N(),I=n(),P.__docgenInfo={description:`"Journeys" full-screen page, Dashboard slice 3 (built 2026-11-17 from \`briefs/dashboard-slice-3.md\` section 4,
"Full page"). Same frame as \`HowFarScreen\`: a back control ("Dashboard"), the title and a one-line sub (the
card's text equivalent, for all of them), then ONE white card holding the chart: every position with a valid
applied date, grouped under small headings "Still going · N" (still going and offer rows) and "Ended · N",
each group oldest start first, one shared axis for the whole page. Each row is a button that opens that
position's card. Reads only; props-driven; where Back goes and which card opens belong to the caller.

Calls I made (easy to change): the headings and the empty line ("Shows once a position has an applied
date.") are PROVISIONAL words; a group with no rows has no heading; the month names stick to the top of the
card while the page scrolls (200 rows are far taller than the screen); the page is one card, as How far they
get has stage rows in one card. Rows are 28px tall as the brief says (the whole row width is the tap target).

2026-11-25 (stage colours, \`design-briefs/dashboard-stage-colors.md\`): bars are coloured by the furthest stage reached
(see \`JourneyChart\`) and the page now ends with the same five-entry legend as the Dashboard card (the reference draws
it on the page too; before, the page had no legend). Rows, groups, counts and taps are unchanged.`,methods:[],displayName:`JourneysScreen`,props:{positions:{required:!0,tsType:{name:`unknown`},description:`The READABLE stored positions, active and archived (the caller leaves unreadable slots out).`},today:{required:!0,tsType:{name:`string`},description:`Today as the phone's local 'YYYY-MM-DD'.`},onOpenJourney:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(journey: Journey) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  /** The STORED id (what the Stack / Archive \`focusId\` takes). */
  id: string;
  company: string;
  /** The tile letter (first letter of the company, upper case), '?' with no company name. */
  initial: string;
  archived: boolean;
  kind: JourneyKind;
  /** The furthest stage the position reached (2026-11-25, stage colours): the bar's colour. Same rule as the flow and
   * the stage sheet (\`furthestStage\`, from the DONE steps as of today), so a home assignment counts as \`interview\` here
   * (teal is for Coming up only) and an own step never moves it. An archived position keeps what it reached,
   * an offer included (its \`kind\` is still \`ended\`). */
  stage: Stage;
  /** 'YYYY-MM-DD' */
  start: string;
  /** 'YYYY-MM-DD', never before \`start\`. */
  end: string;
  /** Whole days from start to end, never negative. */
  days: number;
  /** The stored ending reason ("Rejected"), '' when none or not archived. */
  reason: string;
  /** The stored company logo (a usable data URL), when there is one; the tile shows it instead of
   * the initial (2026-11-20, Shoham: Journeys was built before logos and only showed letters). */
  logo?: string;
  /** 'light': a nearly white logo, drawn on the dark tile. Only with \`logo\`. */
  logoTone?: 'light';
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0},description:"The STORED id (what the Stack / Archive `focusId` takes)."},{key:`company`,value:{name:`string`,required:!0}},{key:`initial`,value:{name:`string`,required:!0},description:`The tile letter (first letter of the company, upper case), '?' with no company name.`},{key:`archived`,value:{name:`boolean`,required:!0}},{key:`kind`,value:{name:`union`,raw:`'active' | 'offer' | 'ended'`,elements:[{name:`literal`,value:`'active'`},{name:`literal`,value:`'offer'`},{name:`literal`,value:`'ended'`}],required:!0}},{key:`stage`,value:{name:`union`,raw:`'offer' | 'interview' | 'call' | 'applied'`,elements:[{name:`literal`,value:`'offer'`},{name:`literal`,value:`'interview'`},{name:`literal`,value:`'call'`},{name:`literal`,value:`'applied'`}],required:!0},description:"The furthest stage the position reached (2026-11-25, stage colours): the bar's colour. Same rule as the flow and\nthe stage sheet (`furthestStage`, from the DONE steps as of today), so a home assignment counts as `interview` here\n(teal is for Coming up only) and an own step never moves it. An archived position keeps what it reached,\nan offer included (its `kind` is still `ended`)."},{key:`start`,value:{name:`string`,required:!0},description:`'YYYY-MM-DD'`},{key:`end`,value:{name:`string`,required:!0},description:"'YYYY-MM-DD', never before `start`."},{key:`days`,value:{name:`number`,required:!0},description:`Whole days from start to end, never negative.`},{key:`reason`,value:{name:`string`,required:!0},description:`The stored ending reason ("Rejected"), '' when none or not archived.`},{key:`logo`,value:{name:`string`,required:!1},description:`The stored company logo (a usable data URL), when there is one; the tile shows it instead of
the initial (2026-11-20, Shoham: Journeys was built before logos and only showed letters).`},{key:`logoTone`,value:{name:`literal`,value:`'light'`,required:!1},description:"'light': a nearly white logo, drawn on the dark tile. Only with `logo`."}]}},name:`journey`}],return:{name:`void`}}},description:`A row was tapped: the caller opens that position's card (the same way the stage sheet does).`},onBack:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`The top-left "Dashboard" control.`},onNavigate:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: BottomNavItemId) => void`,signature:{arguments:[{type:{name:`union`,raw:`'settings' | 'stack' | 'add' | 'dashboard' | 'search'`,elements:[{name:`literal`,value:`'settings'`},{name:`literal`,value:`'stack'`},{name:`literal`,value:`'add'`},{name:`literal`,value:`'dashboard'`},{name:`literal`,value:`'search'`}]},name:`item`}],return:{name:`void`}}},description:``},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{s(),p(),L(),R=n(),{expect:z,fn:B,userEvent:V,within:H}=__STORYBOOK_MODULE_TEST__,U={title:`Screens/Journeys`,component:P,parameters:{layout:`fullscreen`},args:{today:m,onBack:B(),onNavigate:B(),onOpenJourney:B()},decorators:[e=>(0,R.jsx)(`div`,{style:c,children:(0,R.jsx)(e,{})})]},W={args:{positions:f()},play:async({canvasElement:e,args:t})=>{let n=H(e);await z(n.getByRole(`heading`,{name:`Journeys`,level:1})).toBeInTheDocument(),await z(n.getByText(`7 journeys: 2 still going, 1 offer, 4 ended. Longest 42 days.`)).toBeInTheDocument(),await z(n.getByRole(`heading`,{name:`Still going · 3`})).toBeInTheDocument(),await z(n.getByRole(`heading`,{name:`Ended · 4`})).toBeInTheDocument(),await z(n.getByRole(`button`,{name:`Dashboard`})).toHaveAttribute(`aria-current`,`page`),await V.click(n.getByRole(`button`,{name:`Fernway, 24 days, ended: Ghosted`})),await z(t.onOpenJourney).toHaveBeenCalledWith(z.objectContaining({id:`j3`,archived:!0})),await V.click(n.getByRole(`button`,{name:`Back to Dashboard`})),await z(t.onBack).toHaveBeenCalledTimes(1)}},G={args:{positions:h()},play:async({canvasElement:e})=>{let t=H(e);await z(t.getByRole(`heading`,{name:`Still going · 5`})).toBeInTheDocument(),await z(t.getByRole(`heading`,{name:`Ended · 5`})).toBeInTheDocument();for(let e of[`Applied`,`Call`,`Interview`,`Offer`,`Ended`])await z(t.getByText(e,{selector:`span`})).toBeInTheDocument();let n=e=>getComputedStyle(t.getByRole(`button`,{name:e}).firstElementChild).backgroundColor;await z(n(/^Elmstead/)).toBe(n(/^Cairnhill/)),await z(n(/^Juneau/)).not.toBe(n(/^Dovecote/)),await z(n(/^Amberfield/)).not.toBe(n(/^Bluefin/))}},K=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAAAFklEQVR4nGPQq80mCTGMahjVMHw1AACO9xYQW8T50gAAAABJRU5ErkJggg==`,q={args:{positions:f().map((e,t)=>t<2?{...e,logo:K}:e)},play:async({canvasElement:e})=>{let t=e.querySelectorAll(`img`);await z(t.length).toBe(2);for(let e of t){let t=e.getBoundingClientRect();await z(Math.round(t.width)).toBeLessThanOrEqual(20),await z(Math.round(t.height)).toBeLessThanOrEqual(20)}}},J={args:{positions:u()},play:async({canvasElement:e})=>{let t=H(e).getAllByRole(`button`,{name:/, \d+ days?, /});await z(t.length).toBe(200);for(let e of t.slice(0,20))await z(e.getBoundingClientRect().height).toBeGreaterThanOrEqual(28);await z(e.scrollWidth).toBeLessThanOrEqual(e.clientWidth)}},Y={args:{positions:l()},play:async({canvasElement:e})=>{let t=H(e);await z(t.getByRole(`button`,{name:`Bramble, 0 days, ended: Withdrawn`})).toBeInTheDocument(),await z(t.getByRole(`button`,{name:`Paperlark, 0 days, still going`})).toBeInTheDocument(),await z(e.innerHTML).not.toMatch(/NaN|Infinity/)}},X={args:{positions:f()},render:e=>(0,R.jsx)(`div`,{style:{width:320,overflow:`hidden`},children:(0,R.jsx)(P,{...e})})},Z={args:{positions:d()},play:async({canvasElement:e})=>{await z(H(e).getByText(`Shows once a position has an applied date.`)).toBeInTheDocument()}},Q=[`Filled`,`StageColours`,`WithLogos`,`TwoHundred`,`ClampedDates`,`Narrow320`,`NoDates`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    positions: journeyPositions()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: 'Journeys',
      level: 1
    })).toBeInTheDocument();
    await expect(canvas.getByText('7 journeys: 2 still going, 1 offer, 4 ended. Longest 42 days.')).toBeInTheDocument();
    await expect(canvas.getByRole('heading', {
      name: 'Still going · 3'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('heading', {
      name: 'Ended · 4'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: 'Dashboard'
    })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Fernway, 24 days, ended: Ghosted'
    }));
    await expect(args.onOpenJourney).toHaveBeenCalledWith(expect.objectContaining({
      id: 'j3',
      archived: true
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Back to Dashboard'
    }));
    await expect(args.onBack).toHaveBeenCalledTimes(1);
  }
}`,...W.parameters?.docs?.source},description:{story:`Seven journeys under "Still going · 3" (two going and the offer) and "Ended · 4"; rows are buttons.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    positions: journeyStagePositions()
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: 'Still going · 5'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('heading', {
      name: 'Ended · 5'
    })).toBeInTheDocument();
    for (const w of ['Applied', 'Call', 'Interview', 'Offer', 'Ended']) await expect(canvas.getByText(w, {
      selector: 'span'
    })).toBeInTheDocument();
    const bg = (name: RegExp) => getComputedStyle(canvas.getByRole('button', {
      name
    }).firstElementChild as Element).backgroundColor;
    // A home assignment is purple like an interview; an archived offer is NOT the strong plum of a going one.
    await expect(bg(/^Elmstead/)).toBe(bg(/^Cairnhill/));
    await expect(bg(/^Juneau/)).not.toBe(bg(/^Dovecote/));
    await expect(bg(/^Amberfield/)).not.toBe(bg(/^Bluefin/));
  }
}`,...G.parameters?.docs?.source},description:{story:`Stage colours (2026-11-25): every colour on the page. Still going: Applied (light grey), Call (blue, ink label), Interview
(purple), Offer (plum), a home assignment (purple, not teal). Ended: the pale tint of the stage reached, including a pale
plum for the archived position that had an offer. Five-entry legend under the chart.`,...G.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    positions: journeyPositions().map((p, i) => i < 2 ? {
      ...p,
      logo: TEST_LOGO
    } : p)
  },
  play: async ({
    canvasElement
  }) => {
    const imgs = canvasElement.querySelectorAll('img');
    await expect(imgs.length).toBe(2);
    for (const img of imgs) {
      const box = img.getBoundingClientRect();
      await expect(Math.round(box.width)).toBeLessThanOrEqual(20);
      await expect(Math.round(box.height)).toBeLessThanOrEqual(20);
    }
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    positions: manyJourneyPositions()
  },
  play: async ({
    canvasElement
  }) => {
    const rows = within(canvasElement).getAllByRole('button', {
      name: /, \\d+ days?, /
    });
    await expect(rows.length).toBe(200);
    for (const r of rows.slice(0, 20)) await expect(r.getBoundingClientRect().height).toBeGreaterThanOrEqual(28);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(canvasElement.clientWidth);
  }
}`,...J.parameters?.docs?.source},description:{story:`200 positions over about a year: one axis, month names stuck to the top, every row at least 28px, no sideways scroll.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    positions: journeyClampPositions()
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', {
      name: 'Bramble, 0 days, ended: Withdrawn'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: 'Paperlark, 0 days, still going'
    })).toBeInTheDocument();
    await expect(canvasElement.innerHTML).not.toMatch(/NaN|Infinity/);
  }
}`,...Y.parameters?.docs?.source},description:{story:`Dates that must not break a bar: ended before it started, applied in the future, applied today. All 0 days, no NaN.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    positions: journeyPositions()
  },
  render: args => <div style={{
    width: 320,
    overflow: 'hidden'
  }}>
      <JourneysScreen {...args} />
    </div>
}`,...X.parameters?.docs?.source},description:{story:`320px wide: no sideways scroll.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    positions: undatedPositions()
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByText('Shows once a position has an applied date.')).toBeInTheDocument();
  }
}`,...Z.parameters?.docs?.source},description:{story:`No valid applied date anywhere: one line, no chart. (The card on the Dashboard shows the same line.)`,...Z.parameters?.docs?.description}}}})))()}$();export{Y as ClampedDates,W as Filled,X as Narrow320,Z as NoDates,G as StageColours,J as TwoHundred,q as WithLogos,Q as __namedExportsOrder,U as default};