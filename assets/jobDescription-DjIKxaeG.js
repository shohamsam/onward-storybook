import{n as e}from"./rolldown-runtime-DkW27tQK.js";function t(e){return e>=8203&&e<=8207||e>=8234&&e<=8238||e>=8288&&e<=8297||e===65279}function n(e){if(typeof e!=`string`)return;let n=(e.length>8e4?e.slice(0,r*4):e).replace(/\r\n?/g,`
`),i=``;for(let e of n){let n=e.codePointAt(0)??0;if(n===10)i+=`
`;else if(t(n))continue;else i+=n<=31||n>=127&&n<=159||n===160||n===8232||n===8233?` `:e}let a=[],o=!0;for(let e of i.split(`
`)){let t=e.replace(/ {2,}/g,` `).trim();t===``?(o||a.push(``),o=!0):(a.push(t),o=!1)}for(;a.length>0&&a[a.length-1]===``;)a.pop();let s=a.join(`
`);if(s.length>2e4){let e=s.slice(0,r),t=e.lastIndexOf(`
`);s=(t>0?e.slice(0,t):e).trimEnd()}return/\p{L}|\p{N}/u.test(s)?s:void 0}var r;function i(){return(i=e((()=>{r=2e4})))()}export{i as n,n as t};