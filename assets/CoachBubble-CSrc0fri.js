import{c as r,j as e,x as y,V as n,U as u,w as k}from"./index-Bc08USk3.js";import{S as N}from"./sparkles-BDOvFZM8.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],b=r("circle-alert",v);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],C=r("circle-check",g);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],_=r("lightbulb",S),f=({text:i,mood:l="neutral",principle:s,avatar:h="/avatars/coach_mestre.jpg",speakerName:d,classification:o,lang:a,compact:p=!1})=>{const t=d??(a==="pt"?"Mestre Coach":"Master Coach"),c=o?y[o]:null,x=k(h),m=()=>{switch(l){case"brilliant":return e.jsx(N,{size:14});case"happy":return e.jsx(C,{size:14});case"warning":return e.jsx(b,{size:14});default:return e.jsx(_,{size:14})}};return e.jsxs("div",{className:`coach-bubble-wrap mood-${l} ${p?"is-compact":""}`,children:[e.jsxs("div",{className:"coach-avatar-col",children:[e.jsx("div",{className:"coach-avatar-ring",children:e.jsx("img",{src:x,alt:t,className:"coach-avatar-img",onError:j=>{j.currentTarget.style.display="none"}})}),e.jsx("span",{className:"coach-speaker-name",children:t})]}),e.jsxs("div",{className:"coach-speech-card",children:[e.jsx("div",{className:"coach-speech-arrow","aria-hidden":"true"}),(s||c)&&e.jsxs("div",{className:"coach-speech-meta",children:[s&&e.jsxs("span",{className:"coach-principle-tag",children:[m(),e.jsxs("span",{children:[e.jsxs("strong",{children:[n(u.keyPrinciple,a),":"]})," ",s]})]}),c&&e.jsxs("span",{className:"coach-class-pill",style:{backgroundColor:`${c.color}22`,color:c.color,borderColor:`${c.color}55`},children:[e.jsx("span",{className:"mono",children:c.symbol}),e.jsx("span",{children:n(c.label,a)})]})]}),e.jsx("p",{className:"coach-speech-text",children:i})]})]})};export{C,_ as L,f as a};
