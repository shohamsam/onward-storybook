import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./LogoTile-CFRQQa_w.js";var i,a,o,s,c,l;function u(){return(u=e((()=>{i=`_row_xplwy_2`,a=`_text_xplwy_36`,o=`_name_xplwy_44`,s=`_secondary_xplwy_57`,c=`_reason_xplwy_70`,l={row:i,text:a,name:o,secondary:s,reason:c}})))()}function d({companyName:e,secondary:t,reason:n,logoUrl:i,logoTone:a,onOpen:o,className:s}){return(0,f.jsxs)(`button`,{type:`button`,className:[l.row,s].filter(Boolean).join(` `),onClick:o,"aria-expanded":`false`,children:[(0,f.jsx)(r,{companyName:e,logoUrl:i,tone:a}),(0,f.jsxs)(`span`,{className:l.text,children:[(0,f.jsx)(`span`,{className:l.name,children:e}),t&&(0,f.jsx)(`span`,{className:l.secondary,children:t})]}),n&&(0,f.jsx)(`span`,{className:l.reason,children:n})]})}var f;function p(){return(p=e((()=>{n(),u(),f=t(),d.__docgenInfo={description:`Archive Row — built 2026-10-19 for the Archive tab (briefs/archive.md decision 5). The List
Item exists in Figma (SHO-21) but not in code, so this is a small row of its own that reuses
\`LogoTile\` (48px) rather than a translation of that component; the Linear ticket was not
checked (no Linear access in this environment), so a locked SHO-21 spec could differ.

Logo tile, company name (\`type/heading\`, 15/500), an optional secondary line, and on the right the reason
as quiet text: 13px, weight 500 (\`type/label\`; 600 before the 2026-11-17 type scale), \`color/text/secondary\`, no fill — 25 of 37 archived positions
are Rejected and a coloured chip repeated down the list was too loud (Shoham, 2026-10-19).
Minimum height 64px (\`--size-list-row-min-height\`, a token added with this row). The name and
the secondary line are one line each with an ellipsis; the reason never wraps, so the name
truncates first.

Guessed, not from the brief: the 16px gap between the tile, the text and the reason; that a
very long reason is capped at 40% of the row and ellipsised (the brief says only that it never
wraps); the pressed fill (\`color/bg/surface-sunken\`), with the same fill on hover behind
\`(hover: hover) and (pointer: fine)\`; the 2px accent focus ring, copied from Bottom Nav.
Separators between rows are drawn by the list that holds the rows (ArchiveScreen), not here.`,methods:[],displayName:`ArchiveRow`,props:{companyName:{required:!0,tsType:{name:`string`},description:``},secondary:{required:!1,tsType:{name:`string`},description:`One optional line under the name: the role if known, otherwise a one-line note such as the
applied date. The caller chooses; the row only truncates it to one line.`},reason:{required:!1,tsType:{name:`string`},description:`The stored reason, as is, shown on the right as quiet text (not a chip). Any non-empty
string; omit when the record holds none.`},logoUrl:{required:!1,tsType:{name:`string`},description:``},logoTone:{required:!1,tsType:{name:`literal`,value:`'light'`},description:`'light': a nearly all white logo, shown on a dark tile (2026-11-17).`},onOpen:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`The whole row is this one button. The screen swaps the row for the full Card.`},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}export{p as n,d as t};