import{c as r,ac as n,j as e,$ as k,aX as h,W as N}from"./index-6difdztZ.js";import{S as b}from"./scrollBehavior-wqldV-CY.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],g=r("circle-alert",v);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],S=r("circle-check",C);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],f=r("lightbulb",_),M=({text:d,mood:o="neutral",principle:a,avatar:i="/avatars/coach_mestre.jpg",speakerName:m,classification:l,lang:c,compact:x=!1})=>{const t=m??(c==="pt"?"Mestre Coach":"Master Coach"),s=l?k[l]:null,p=N(i),j=a!=null&&a.endsWith("?")?n.askYourself:n.keyPrinciple,u=()=>{switch(o){case"brilliant":return e.jsx(b,{size:14});case"happy":return e.jsx(S,{size:14});case"warning":return e.jsx(g,{size:14});default:return e.jsx(f,{size:14})}};return e.jsxs("div",{className:`coach-bubble-wrap mood-${o} ${x?"is-compact":""}`,children:[e.jsxs("div",{className:"coach-avatar-col",children:[e.jsx("div",{className:"coach-avatar-ring",children:e.jsx("img",{src:p,alt:t,className:"coach-avatar-img",onError:y=>{y.currentTarget.style.display="none"}})}),e.jsx("span",{className:"coach-speaker-name",children:t})]}),e.jsxs("div",{className:"coach-speech-card",children:[e.jsx("div",{className:"coach-speech-arrow","aria-hidden":"true"}),(a||s)&&e.jsxs("div",{className:"coach-speech-meta",children:[a&&e.jsxs("span",{className:"coach-principle-tag",children:[u(),e.jsxs("span",{children:[e.jsxs("strong",{children:[h(j,c),":"]})," ",a]})]}),s&&e.jsxs("span",{className:"coach-class-pill",style:{backgroundColor:`${s.color}22`,color:s.color,borderColor:`${s.color}55`},children:[e.jsx("span",{className:"mono",children:s.symbol}),e.jsx("span",{children:h(s.label,c)})]})]}),e.jsx("p",{className:"coach-speech-text",children:d})]})]})};export{M as C,f as L,S as a};
