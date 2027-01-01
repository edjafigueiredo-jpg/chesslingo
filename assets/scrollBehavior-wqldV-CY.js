import{c as r}from"./index-6difdztZ.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],m=r("sparkles",i),h=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";function p(t,o){const{top:a,bottom:s}=t.getBoundingClientRect(),{scrollMarginTop:c,scrollMarginBottom:l}=getComputedStyle(t),e=window.scrollY+a-parseFloat(c),n=window.scrollY+s+parseFloat(l)-window.innerHeight;return Math.min(Math.max(e,n),Math.max(Math.min(e,n),o))}function w(...t){let o=window.scrollY;for(const a of t)a&&(o=p(a,o));window.scrollTo({top:o,behavior:h()})}export{m as S,w as a,h as s};
