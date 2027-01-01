import{c as r,ah as n,j as e,a4 as b,b1 as h,a2 as N}from"./index-CPi7wlCJ.js";import{S as v}from"./scrollBehavior-C0EMg2xY.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],C=r("circle-alert",g);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],_=r("circle-check",S);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],A=r("lightbulb",f),z=({text:d,mood:o="neutral",principle:s,avatar:i="/avatars/coach_mestre.jpg",speakerName:x,classification:l,lang:c,compact:m=!1,turn:p})=>{const t=x??(c==="pt"?"Mestre Coach":"Master Coach"),a=l?b[l]:null,j=N(i),u=s!=null&&s.endsWith("?")?n.askYourself:n.keyPrinciple,y=()=>{switch(o){case"brilliant":return e.jsx(v,{size:14});case"happy":return e.jsx(_,{size:14});case"warning":return e.jsx(C,{size:14});default:return e.jsx(A,{size:14})}};return e.jsxs("div",{className:`coach-bubble-wrap mood-${o} ${m?"is-compact":""}`,children:[e.jsxs("div",{className:"coach-avatar-col",children:[e.jsx("div",{className:"coach-avatar-ring",children:e.jsx("img",{src:j,alt:t,className:"coach-avatar-img",onError:k=>{k.currentTarget.style.display="none"}})}),e.jsx("span",{className:"coach-speaker-name",children:t})]}),e.jsxs("div",{className:"coach-speech-card",children:[e.jsx("div",{className:"coach-speech-arrow","aria-hidden":"true"}),(s||a)&&e.jsxs("div",{className:"coach-speech-meta",children:[s&&e.jsxs("span",{className:"coach-principle-tag",children:[y(),e.jsxs("span",{children:[e.jsxs("strong",{children:[h(u,c),":"]})," ",s]})]}),a&&e.jsxs("span",{className:"coach-class-pill",style:{backgroundColor:`${a.color}22`,color:a.textColor,borderColor:`${a.color}55`},children:[e.jsx("span",{className:"mono",children:a.symbol}),e.jsx("span",{children:h(a.label,c)})]})]}),e.jsx("p",{className:"coach-speech-text",children:d})]},p)]})};export{z as C,A as L,_ as a};
