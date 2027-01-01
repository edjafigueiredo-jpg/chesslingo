import{c as gs,a4 as Qs,U as bs,u as As,a as Ws,b as zs,r as G,j as e,A as _s,k as Ns,C as Us,B as Ye,S as ys,f as Gs,Z as Fs,g as Ks,R as Vs,a5 as qs,L as Hs,a6 as Ze,a7 as Js}from"./index-BJLQYNeE.js";import{OPENINGS as ms}from"./openings-B_TN1umC.js";import{Chess as Ee,DEFAULT_POSITION as Bs}from"./chess-BGzXxzn0.js";import{u as Xs,a as Os,o as Ke,T as is,O as Ys}from"./openingVerdict-BCbS1sMs.js";import{l as ts}from"./san-ETSiH_ib.js";import{E as ws,b as Zs}from"./trainingLab-CGqcLy9q.js";import{m as et,a as st}from"./chessRules-C7ZgrkY6.js";import{e as Ge}from"./fallbackEngine-BJSp7we9.js";import{matchGameToOpening as tt,bookMovesOf as at}from"./openingMatcher-CxJjNXum.js";import{B as os,w as us}from"./winChance-D8w-lSEh.js";import{M as Cs}from"./InteractiveBoard-DkzJpdTe.js";import{S as cs}from"./sparkles-D9ZpF434.js";import{U as nt,T as it}from"./upload-CYRI8aef.js";import{P as es}from"./play-BNvuUC8T.js";import{E as ot}from"./eye-DFo9ACg6.js";import"./answerKey-B5EBCyiW.js";import"./pieceNames-CaU6DG00.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ct=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]],rt=gs("chart-column",ct);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lt=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],ks=gs("file-text",lt);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dt=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],mt=gs("globe",dt);function $s(t){const s=(t??"").trim();return s==="1-0"||s==="0-1"||s==="1/2-1/2"?s:void 0}const ut=new Set(["bullet","blitz","rapid","classical","daily"]);function fs(t){const s=(t??"").toLowerCase();return s.includes("bullet")||s.includes("ultrabullet")?"bullet":s.includes("blitz")?"blitz":s.includes("rapid")?"rapid":s.includes("classical")?"classical":s.includes("daily")||s.includes("correspondence")?"daily":"other"}function pt(t){const s=(t.TimeControl??"").trim();if(/^1\/\d+$/.test(s))return"daily";const n=/^(?:\d+\/)?(\d+)(?:\+(\d+))?/.exec(s);if(!n)return;const c=Number(n[1])+40*Number(n[2]??0);return c<180?"bullet":/chess\.com/i.test(t.Site??"")?c<600?"blitz":"rapid":c<480?"blitz":c<1500?"rapid":"classical"}function ps(t){return t.toLowerCase().normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").split(/[^\p{L}\p{N}]+/u).filter(Boolean)}const as=t=>ps(t).sort().join(" ");function ht(t,s){const n=ps(t),c=ps(s);return c.length===0?0:as(t)===as(s)?3:c.every(l=>n.includes(l))?2:n.join("").includes(c.join(""))?1:0}function gt(t,s){const n=new Map;for(const{headers:c}of t)for(const l of[c.White??"",c.Black??""]){const u=as(l);if(!u)continue;const v=n.get(u)??{key:u,name:l.trim(),games:0,match:s?ht(l,s):1};v.games+=1,n.set(u,v)}return[...n.values()].filter(({match:c})=>c>0).sort((c,l)=>l.match-c.match||l.games-c.games)}function Ss(t){if(!t)return;const s=t.slice(t.lastIndexOf("/")+1);let n;try{n=decodeURIComponent(s)}catch{return}const c=n.replace(/\.+$/,"").replace(/[-_]+/g," ").replace(/\s+/g," ").trim();return c.length>0?c:void 0}function ft(t){const s=t.trim();if(!s)return;if(s.startsWith("#")){const c=Number.parseInt(s.slice(1),10);return!Number.isFinite(c)||c===0?void 0:c>0?1e5-Math.min(99,c):-1e5+Math.min(99,Math.abs(c))}const n=Number.parseFloat(s);if(Number.isFinite(n))return Math.round(n*100)}function vt(t){const s={},n=/\[([A-Za-z0-9_]+)\s+"((?:\\.|[^"\\])*)"\]/g;let c;for(;(c=n.exec(t))!==null;)s[c[1]]=c[2].replace(/\\"/g,'"').replace(/\\\\/g,"\\");return s}function xt(t){let s;const n=[];let c=0,l=0;const u=t.length;for(;c<u;){const m=t[c];if(m===";"){for(;c<u&&t[c]!==`
`;)c+=1;continue}if(m==="{"){const $=c+1;let L=$;for(;L<u&&t[L]!=="}";)L+=1;if(l===0){const F=t.slice($,L),J=/\[%eval\s+(#?[+-]?\d+(?:\.\d+)?)(?:,\d+)?\]/.exec(F);J&&n.push({type:"eval",value:J[1]})}c=L+1;continue}if(m==="("){l+=1,c+=1;continue}if(m===")"){l>0&&(l-=1),c+=1;continue}if(l>0){c+=1;continue}if(/\s/.test(m)){c+=1;continue}const o=c;for(;c<u&&!/[\s{}();]/.test(t[c]);)c+=1;const O=t.slice(o,c);if(!O)continue;const B=$s(O);if(B){s=B;continue}if(O==="*")continue;const j=O.replace(/^\d+(?:[.…]+|$)/,"").replace(/(?:[!?]+|\$\d+|e\.p\.)+$/,"");j&&n.push({type:"move",value:j})}const v=new Ee,N=[],b=[];let E=!1;for(const m of n){if(m.type==="eval"){const o=ft(m.value);o!==void 0&&N.length>0&&(b[N.length-1]=o,E=!0);continue}try{const o=v.move(m.value,{strict:!1});if(!o)break;N.push(`${o.from}${o.to}${o.promotion??""}`),b.push(void 0)}catch{break}}const k=v.isCheckmate();let y;k?y=v.turn()==="w"?"0-1":"1-0":(v.isStalemate()||v.isInsufficientMaterial())&&(y="1/2-1/2");const H={movesUci:N,writtenResult:s,boardResult:y,endsInMate:k};if(!E)return H;const p=[];let h=0;for(let m=0;m<N.length;m+=1){const o=b[m];o!==void 0?(h=o,p.push(o)):p.push(h)}return{...H,cloudEvalsCp:p}}const bt=/^\[[A-Za-z0-9_]+\s+".*"\]$/;function Ls(t){const s=[];for(const n of t.split(/\r\n?|\n/)){const c=bt.test(n.trim());let l=s[s.length-1];(!l||c&&l.body.length>0)&&(l={headers:[],body:[]},s.push(l)),c?l.headers.push(n.trim()):n.trim()&&l.body.push(n)}return s.map(({headers:n,body:c})=>({headers:vt(n.join(`
`)),movetext:c.join(`
`)})).filter(({movetext:n})=>/[a-h][1-8]/.test(n))}function Ps({Variant:t="Standard",FEN:s=Bs}){const n=c=>c.trim().split(/\s+/).slice(0,4).join(" ");return/^(?:standard|chess)$/i.test(t.trim())&&n(s)===n(Bs)}function Ts({headers:t,movetext:s}){const n=xt(s);return n.movesUci.length<2?null:{headers:t,...n}}const Nt=[[/by checkmate/i,"checkmate"],[/won on time|time forfeit/i,"timeout"],[/by resignation/i,"resign"],[/game abandoned|^abandoned$/i,"abandoned"]];function yt({headers:{Termination:t=""},endsInMate:s},n){var c;return n==="draw"?/by stalemate/i.test(t)?"stalemate":"draw":s?"checkmate":((c=Nt.find(([l])=>l.test(t.trim())))==null?void 0:c[1])??"unknown"}function Bt(t){const s=(t??"").toLowerCase();return s==="win"?{result:"win",termination:"unknown"}:s==="agreed"||s==="stalemate"||s==="repetition"||s==="insufficient"||s==="50move"||s==="timevsinsufficient"?{result:"draw",termination:s==="stalemate"?"stalemate":"draw"}:s==="checkmated"?{result:"loss",termination:"checkmate"}:s==="timeout"?{result:"loss",termination:"timeout"}:s==="resigned"?{result:"loss",termination:"resign"}:s==="abandoned"?{result:"loss",termination:"abandoned"}:{result:"loss",termination:"unknown"}}function wt(t){const s=(t??"").toLowerCase();return s==="checkmated"?"checkmate":s==="timeout"?"timeout":s==="resigned"?"resign":s==="abandoned"?"abandoned":"unknown"}function vs(t){if(typeof t=="number"&&Number.isFinite(t)){const s=t>1e12?t:t*1e3;return new Date(s).toISOString()}if(typeof t=="string"&&t.trim()){const s=t.trim().replace(/\./g,"-"),n=Date.parse(s);if(Number.isFinite(n))return new Date(n).toISOString()}return new Date().toISOString()}function Je(t,s,n){return s===404?new Error(`${t}: usuário "${n}" não encontrado (404).|${t}: user "${n}" not found (404).`):s===429?new Error(`${t}: limite temporário de requisições (429). Aguarde alguns segundos.|${t}: rate limit hit (429). Please wait a few seconds.`):new Error(`${t}: erro HTTP ${s} ao buscar perfil.|${t}: HTTP ${s} while fetching profile.`)}const Is=t=>new Error(`O ${t} não respondeu. Confira a internet e tente de novo em um minuto.|${t} did not respond. Check your connection and try again in a minute.`);function Ds(t,s){return async(n,c)=>{try{const l=await s(n,c);if(!l.ok)return l;const u=await l.text();if(u.trimStart().startsWith("<"))throw new Error("Página no lugar dos dados");return new Response(u,{status:l.status})}catch{throw Is(t)}}}async function ss(t,s){try{return await s.json()}catch{throw Is(t)}}const Ct=(t,s)=>{const n=t===1?"um dos meses":`${t} dos ${s} meses`,c=t===1?"one of the months":`${t} of the ${s} months`;return{pt:`O Chess.com não entregou as partidas de ${n}. A análise usa as outras.`,en:`Chess.com did not deliver the games of ${c}. The analysis uses the others.`}};async function kt(t,s={}){var $,L,F,J,se,ie,P,oe,K,de,me,ge,ce,te,ue,Ne,X,fe,z;const n=t.trim().toLowerCase();if(!n)throw new Error("Usuário Chess.com inválido.|Invalid Chess.com username.");const c=Ds("Chess.com",s.fetchImpl??fetch),l=Math.max(1,Math.min(200,s.maxGames??60)),u=s.timeClass??"all",v={method:"GET",headers:{Accept:"application/json"}};($=s.onProgress)==null||$.call(s,{pt:`Buscando perfil Chess.com de ${n}...`,en:`Fetching Chess.com profile for ${n}...`},8);const N=await c(`https://api.chess.com/pub/player/${encodeURIComponent(n)}`,v);if(!N.ok)throw Je("Chess.com",N.status,n);const b=await ss("Chess.com",N),E=(b.username??n).trim();let k,y,H,p,h;try{const Y=await c(`https://api.chess.com/pub/player/${encodeURIComponent(n)}/stats`,v);if(Y.ok){const w=await Y.json();k=(F=(L=w.chess_rapid)==null?void 0:L.last)==null?void 0:F.rating,y=(se=(J=w.chess_blitz)==null?void 0:J.last)==null?void 0:se.rating,H=(P=(ie=w.chess_bullet)==null?void 0:ie.last)==null?void 0:P.rating,p=(K=(oe=w.chess_daily)==null?void 0:oe.last)==null?void 0:K.rating,h=(me=(de=w.tactics)==null?void 0:de.highest)==null?void 0:me.rating}}catch{}(ge=s.onProgress)==null||ge.call(s,{pt:"Carregando arquivos de partidas do Chess.com...",en:"Loading Chess.com game archives..."},18);const m=await c(`https://api.chess.com/pub/player/${encodeURIComponent(n)}/games/archives`,v);if(!m.ok)throw Je("Chess.com",m.status,n);const o=await ss("Chess.com",m),O=Array.isArray(o.archives)?o.archives.slice(-4).reverse():[],B=[],j=[];for(let Y=0;Y<O.length&&B.length<l;Y+=1){const w=O[Y];(ce=s.onProgress)==null||ce.call(s,{pt:`Baixando partidas Chess.com (${B.length}/${l})...`,en:`Downloading Chess.com games (${B.length}/${l})...`},20+Math.round((Y+1)/Math.max(1,O.length)*22));let g;try{const x=await c(w,v);if(!x.ok)throw Je("Chess.com",x.status,n);g=await ss("Chess.com",x)}catch(x){j.push(x);continue}const ve=Array.isArray(g==null?void 0:g.games)?[...g.games].reverse():[];for(const x of ve){if(B.length>=l)break;if(x.rules&&x.rules!=="chess")continue;const ke=fs(x.time_class);if(u!=="all"&&ke!==u||!x.pgn)continue;const[_]=Ls(x.pgn);if(!_||!Ps(_.headers))continue;const V=Ts(_);if(!V)continue;const T=(((te=x.white)==null?void 0:te.username)??V.headers.White??"").trim(),ae=(((ue=x.black)==null?void 0:ue.username)??V.headers.Black??"").trim(),A=T.toLowerCase()===n||ae.toLowerCase()!==n,xe=A?"w":"b",Z=A?x.white:x.black,W=A?x.black:x.white,ee=Bt(Z==null?void 0:Z.result),pe=ee.result==="win"?wt(W==null?void 0:W.result):ee.termination,re=((Ne=V.headers.ECO)==null?void 0:Ne.trim())||void 0,M=((X=V.headers.Opening)==null?void 0:X.trim())||Ss(V.headers.ECOUrl),I=A?(fe=x.accuracies)==null?void 0:fe.white:(z=x.accuracies)==null?void 0:z.black;B.push({id:x.uuid||x.url||`cc-${x.end_time??B.length}-${B.length}`,platform:"chesscom",url:x.url,playedAt:vs(x.end_time??V.headers.Date),timeClass:ke,rated:!!x.rated,playerColor:xe,opponentName:(A?ae:T)||"Opponent",opponentRating:W==null?void 0:W.rating,playerRating:Z==null?void 0:Z.rating,result:ee.result,termination:pe,eco:re,openingName:M,playerAccuracy:typeof I=="number"&&Number.isFinite(I)?Math.round(I*10)/10:void 0,movesUci:V.movesUci,cloudEvalsCp:V.cloudEvalsCp})}}if(B.length===0&&j.length>0)throw j[0];return{notice:j.length>0?Ct(j.length,O.length):void 0,summary:{platform:"chesscom",username:E,profileUrl:b.url||`https://www.chess.com/member/${encodeURIComponent(E)}`,rapid:k,blitz:y,bullet:H,daily:p,puzzleRating:h,totalGamesAnalyzed:B.length,fetchedAt:new Date().toISOString()},games:B}}const jt=new Set(["created","started","aborted","noStart","unknownFinish"]);function Rt(t,s){const n=(t??"").toLowerCase();return s==="draw"?n==="stalemate"?"stalemate":"draw":n==="mate"?"checkmate":n==="resign"?"resign":n==="outoftime"?"timeout":["timeout","cheat","nostart"].includes(n)?"abandoned":"unknown"}const Qe=t=>(t==null?void 0:t.games)===0||t==null?void 0:t.rating;async function Et(t,s={}){var O,B,j,$,L,F,J,se,ie,P,oe,K,de,me,ge,ce,te,ue,Ne,X,fe,z,Y;const n=t.trim();if(!n)throw new Error("Usuário Lichess inválido.|Invalid Lichess username.");const c=Ds("Lichess",s.fetchImpl??fetch),l=Math.max(1,Math.min(200,s.maxGames??60)),u=s.timeClass??"all";(O=s.onProgress)==null||O.call(s,{pt:`Buscando perfil Lichess de ${n}...`,en:`Fetching Lichess profile for ${n}...`},12);const v=await c(`https://lichess.org/api/user/${encodeURIComponent(n)}`,{method:"GET",headers:{Accept:"application/json"}});if(!v.ok)throw Je("Lichess",v.status,n);const N=await ss("Lichess",v),b=(N.username??n).trim(),E=b.toLowerCase(),k=N.perfs??{};let y="bullet,blitz,rapid,classical,correspondence";u!=="all"&&ut.has(u)&&(y=u==="daily"?"correspondence":u),(B=s.onProgress)==null||B.call(s,{pt:`Baixando partidas Lichess (máx. ${l})...`,en:`Downloading Lichess games (max ${l})...`},28);const H=`https://lichess.org/api/games/user/${encodeURIComponent(b)}?max=${l}&opening=true&evals=true&accuracy=true&pgnInJson=false&perfType=${y}`,p=await c(H,{method:"GET",headers:{Accept:"application/x-ndjson"}});if(!p.ok)throw Je("Lichess",p.status,n);const m=(await p.text()).split(`
`).map(w=>w.trim()).filter(w=>w.length>0),o=[];for(const w of m){if(o.length>=l)break;let g;try{g=JSON.parse(w)}catch{continue}if(g.variant&&g.variant!=="standard")continue;const ve=fs(g.speed);if(u!=="all"&&ve!==u||!g.winner&&jt.has(g.status??""))continue;const x=(g.moves??"").trim().split(/\s+/).filter(Boolean);if(x.length<2)continue;const ke=new Ee,_=[];for(const re of x)try{const M=ke.move(re,{strict:!1});if(!M)break;_.push(`${M.from}${M.to}${M.promotion??""}`)}catch{break}if(_.length<2)continue;const V=(((L=($=(j=g.players)==null?void 0:j.white)==null?void 0:$.user)==null?void 0:L.id)??((se=(J=(F=g.players)==null?void 0:F.white)==null?void 0:J.user)==null?void 0:se.name)??"").toLowerCase(),T=(((oe=(P=(ie=g.players)==null?void 0:ie.black)==null?void 0:P.user)==null?void 0:oe.id)??((me=(de=(K=g.players)==null?void 0:K.black)==null?void 0:de.user)==null?void 0:me.name)??"").toLowerCase(),ae=V===E||T!==E,A=ae?"w":"b";let xe="draw";g.winner==="white"?xe=ae?"win":"loss":g.winner==="black"&&(xe=ae?"loss":"win");let Z;if(Array.isArray(g.analysis)&&g.analysis.length>0){let re=0;Z=[];for(let M=0;M<_.length;M+=1){const I=g.analysis[M];I&&typeof I.eval=="number"&&Number.isFinite(I.eval)?re=Math.round(I.eval):I&&typeof I.mate=="number"&&Number.isFinite(I.mate)&&(re=I.mate>0?1e5-Math.min(99,I.mate):-1e5+Math.min(99,Math.abs(I.mate))),Z.push(re)}}const W=ae?(ge=g.players)==null?void 0:ge.black:(ce=g.players)==null?void 0:ce.white,ee=ae?(te=g.players)==null?void 0:te.white:(ue=g.players)==null?void 0:ue.black,pe=(Ne=ee==null?void 0:ee.analysis)==null?void 0:Ne.accuracy;o.push({id:g.id?`li-${g.id}`:`li-${o.length}`,platform:"lichess",url:g.id?`https://lichess.org/${g.id}`:void 0,playedAt:vs(g.lastMoveAt??g.createdAt),timeClass:ve,rated:!!g.rated,playerColor:A,opponentName:((X=W==null?void 0:W.user)==null?void 0:X.name)||"Opponent",opponentRating:W==null?void 0:W.rating,playerRating:Qe({rating:ee==null?void 0:ee.rating,games:(fe=k[g.speed??""])==null?void 0:fe.games}),result:xe,termination:Rt(g.status,xe),eco:(z=g.opening)==null?void 0:z.eco,openingName:(Y=g.opening)==null?void 0:Y.name,playerAccuracy:typeof pe=="number"&&Number.isFinite(pe)?Math.round(pe*10)/10:void 0,movesUci:_,cloudEvalsCp:Z})}return{summary:{platform:"lichess",username:b,profileUrl:N.url||`https://lichess.org/@/${encodeURIComponent(b)}`,rapid:Qe(k.rapid),blitz:Qe(k.blitz),bullet:Qe(k.bullet),classical:Qe(k.classical),daily:Qe(k.correspondence),puzzleRating:Qe(k.puzzle),totalGamesAnalyzed:o.length,fetchedAt:new Date().toISOString()},games:o}}function Ot(t,s){const n=[{count:t.otherRules,pt:"de variante ou posição montada",en:"variant or set-up"},{count:t.withoutResult,pt:"sem resultado",en:"without a result"},{count:t.unreadable,pt:"vazias ou ilegíveis",en:"empty or unreadable"}].filter(({count:u})=>u>0),c=u=>n.map(({count:v,...N})=>`${v} ${N[u]}`).join(", "),l=[...s?[{pt:`Usei só as ${s} primeiras partidas.`,en:`I used only the first ${s} games.`}]:[],...n.length>0?[{pt:`Ficaram de fora: ${c("pt")}.`,en:`Left out: ${c("en")}.`}]:[]];if(l.length!==0)return{pt:l.map(({pt:u})=>u).join(" "),en:l.map(({en:u})=>u).join(" ")}}function js({otherRules:t,otherSpeeds:s,withoutResult:n}){return s>0?"Nenhuma partida deste arquivo é do ritmo escolhido.|No game in this file has the chosen time control.":t>0?"As partidas deste arquivo são de variantes ou começam de uma posição montada. O Raio-X só lê xadrez normal.|The games in this file are variants or start from a set-up position. The Scout only reads standard chess.":n>0?"As partidas deste arquivo estão sem resultado (1-0, 0-1 ou 1/2-1/2).|The games in this file have no result (1-0, 0-1 or 1/2-1/2).":"Nenhuma partida PGN válida encontrada. Verifique o formato e tente novamente.|No valid PGN games found. Check the format and try again."}function $t(t,s){const[n,c]=gt(t,s);if(!s)return n??null;if(!n)throw new Error(`O nome "${s}" não aparece nas partidas. Escreva como está no arquivo.|The name "${s}" is not in these games. Type it as it appears in the file.`);if(c&&c.match===n.match&&c.games===n.games)throw new Error(`"${s}" pode ser "${n.name}" ou "${c.name}". Escreva o nome completo.|"${s}" could be "${n.name}" or "${c.name}". Type the full name.`);return n}function Ms(t,s={}){var k,y,H;const n=Ls(t),c={otherRules:0,otherSpeeds:0,withoutResult:0,unreadable:0};if(n.length===0)throw new Error(js(c));const l=$t(n,(s.preferredPlayerName??"").trim()),u=Math.max(1,Math.min(200,s.maxGames??100)),v=s.timeClass??"all",N=[],b={};let E=null;for(const[p,h]of n.entries()){const m=h.headers,[o,O]=[m.White??"",m.Black??""].map(K=>as(K)===(l==null?void 0:l.key));if(l&&!o&&!O)continue;const B=O&&!o?"b":"w";if(!Ps(m)){c.otherRules+=1;continue}const j=pt(m)??fs(m.Event);if(v!=="all"&&j!==v){c.otherSpeeds+=1;continue}if(N.length===u){E=u;break}const $=Ts(h);if(!$){c.unreadable+=1;continue}const L=$s(m.Result)??$.writtenResult??$.boardResult;if(!L){c.withoutResult+=1;continue}let F="draw";L!=="1/2-1/2"&&(F=L==="1-0"==(B==="w")?"win":"loss");const J={name:(m.White??"White").trim(),rating:Number.parseInt(m.WhiteElo??"",10)},se={name:(m.Black??"Black").trim(),rating:Number.parseInt(m.BlackElo??"",10)},[ie,P]=B==="w"?[J,se]:[se,J],oe=({rating:K})=>Number.isFinite(K)?K:void 0;b[j]??(b[j]=oe(ie)),N.push({id:`pgn-${p+1}-${(m.Date??"").replace(/\W+/g,"")}`,platform:"pgn",url:(k=m.Site)!=null&&k.startsWith("http")?m.Site:void 0,playedAt:vs(m.UTCDate?`${m.UTCDate}T${m.UTCTime??"00:00:00"}Z`:m.Date),timeClass:j,rated:!1,playerColor:B,opponentName:P.name,opponentRating:oe(P),playerRating:oe(ie),result:F,termination:yt($,F),eco:((y=m.ECO)==null?void 0:y.trim())||void 0,openingName:((H=m.Opening)==null?void 0:H.trim())||Ss(m.ECOUrl),movesUci:$.movesUci,cloudEvalsCp:$.cloudEvalsCp})}if(N.length===0)throw new Error(js(c));return{summary:{platform:"pgn",username:s.labelUsername||(l==null?void 0:l.name)||"PGN Local",rapid:b.rapid??b.other,blitz:b.blitz,bullet:b.bullet,classical:b.classical,daily:b.daily,totalGamesAnalyzed:N.length,fetchedAt:new Date().toISOString()},games:N,notice:Ot(c,E)}}const St=`[Event "Live Chess"]
[Site "https://www.chess.com/game/live/1001"]
[Date "2026.12.18"]
[White "Lucas_BR"]
[Black "RivalClub1"]
[Result "0-1"]
[ECO "C50"]
[Opening "Italian Game"]
[Termination "Normal"]
[WhiteElo "1152"]
[BlackElo "1178"]

1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. d3 Nf6 5. Nc3 d6 6. Bg5 h6 7. Bh4 g5 8. Bg3 a6 9. O-O h5 10. h4 Bg4 11. hxg5 h4 12. Bh2 Nh5 13. Qd2 Bxf3 14. gxf3 Nd4 15. Qd1 Qxg5+ 16. Kh1 Rg8 17. Rg1 Qxg1+ 18. Bxg1 Rxg1+ 19. Qxg1 0-1

[Event "Live Chess"]
[Site "https://www.chess.com/game/live/1002"]
[Date "2026.12.17"]
[White "Lucas_BR"]
[Black "RivalClub2"]
[Result "1-0"]
[ECO "C50"]
[Opening "Italian Game"]
[Termination "checkmate"]
[WhiteElo "1148"]
[BlackElo "1120"]

1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 exd4 6. cxd4 Bb4+ 7. Bd2 Bxd2+ 8. Nbxd2 d5 9. exd5 Nxd5 10. Qb3 Na5 11. Qa4+ c6 12. Bxd5 Qxd5 13. O-O O-O 14. Rfe1 b6 15. Re5 Qd6 16. Rae1 f6 17. Re7 Bd7 18. b4 Nb7 19. Qb3+ Kh8 20. Nc4 Qd5 21. Ne3 Qxb3 22. axb3 Rad8 23. d5 Rfe8 24. d6 Nxd6 25. Rxd7 Rxd7 26. Nf5 Rxe1+ 27. Nxe1 Nxf5 1-0

[Event "Live Chess"]
[Site "https://www.chess.com/game/live/1003"]
[Date "2026.12.16"]
[White "Lucas_BR"]
[Black "RivalClub3"]
[Result "0-1"]
[ECO "C50"]
[Opening "Italian Game"]
[Termination "resign"]
[WhiteElo "1140"]
[BlackElo "1185"]

1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. O-O Nf6 5. d3 O-O 6. Nc3 d6 7. Na4 Bb6 8. Nxb6 axb6 9. a3 h6 10. h3 d5 11. exd5 Nxd5 12. Re1 Re8 13. Bb5 Qd6 14. d4 e4 15. Ne5 Nf6 16. Nxc6 bxc6 17. Bf1 Bf5 18. c4 Rad8 19. Be3 c5 20. d5 c6 21. Qb3 cxd5 22. cxd5 Qxd5 23. Qxb6 Rb8 24. Qa5 Rxb2 25. Qc3 Reb8 0-1

[Event "Live Chess"]
[Site "https://www.chess.com/game/live/1004"]
[Date "2026.12.15"]
[White "Lucas_BR"]
[Black "RivalClub4"]
[Result "1-0"]
[ECO "D02"]
[Opening "London System"]
[Termination "resign"]
[WhiteElo "1160"]
[BlackElo "1135"]

1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nf3 Bd6 5. Bg3 O-O 6. Bd3 c5 7. c3 Nc6 8. Nbd2 b6 9. Ne5 Bb7 10. f4 Ne7 11. Qf3 Nf5 12. Bf2 Be7 13. g4 Nd6 14. g5 Nfe4 15. Qh3 c4 16. Bc2 b5 17. Nxe4 Nxe4 18. Bxe4 dxe4 19. Rg1 Bd5 20. Rg4 f6 21. Rh4 fxe5 22. Rxh7 Kf7 23. Qh5+ 1-0

[Event "Live Chess"]
[Site "https://www.chess.com/game/live/1005"]
[Date "2026.12.14"]
[White "Lucas_BR"]
[Black "RivalClub5"]
[Result "1-0"]
[ECO "D02"]
[Opening "London System"]
[Termination "checkmate"]
[WhiteElo "1156"]
[BlackElo "1128"]

1. d4 d5 2. Nf3 Nf6 3. Bf4 e6 4. e3 c5 5. c3 Nc6 6. Nbd2 Bd6 7. Bg3 O-O 8. Bd3 Qc7 9. dxc5 Bxg3 10. hxg3 e5 11. e4 Bg4 12. exd5 Nxd5 13. Bxh7+ Kh8 14. Bf5+ Kg8 15. Bxg4 1-0

[Event "Live Chess"]
[Site "https://www.chess.com/game/live/1006"]
[Date "2026.12.13"]
[White "Lucas_BR"]
[Black "RivalClub6"]
[Result "1/2-1/2"]
[ECO "D02"]
[Opening "London System"]
[Termination "draw"]
[WhiteElo "1155"]
[BlackElo "1162"]

1. d4 d5 2. Bf4 c5 3. e3 Nc6 4. c3 Nf6 5. Nd2 Bf5 6. Ngf3 e6 7. Be2 h6 8. O-O Bd6 9. Bxd6 Qxd6 10. dxc5 Qxc5 11. Nb3 Qd6 12. c4 O-O 13. cxd5 Qxd5 14. Qxd5 Nxd5 15. Rac1 Rac8 16. Rfd1 Rfd8 17. a3 Kf8 18. Nfd4 Nxd4 19. Nxd4 Rxc1 20. Rxc1 Ke7 1/2-1/2

[Event "Live Chess"]
[Site "https://www.chess.com/game/live/1007"]
[Date "2026.12.12"]
[White "OppE4One"]
[Black "Lucas_BR"]
[Result "1-0"]
[ECO "B20"]
[Opening "Sicilian Defense"]
[Termination "resign"]
[WhiteElo "1190"]
[BlackElo "1145"]

1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Bc4 e6 7. Bb3 b5 8. O-O Be7 9. Qf3 Qc7 10. e5 Bb7 11. exd6 Bxd6 12. Qh3 O-O 13. Bg5 Nbd7 14. Rad1 Nc5 15. Bxf6 gxf6 16. Qg4+ Kh8 17. Qh4 Be7 18. Rfe1 Rg8 19. g3 Rad8 1-0

[Event "Live Chess"]
[Site "https://www.chess.com/game/live/1008"]
[Date "2026.12.11"]
[White "OppE4Two"]
[Black "Lucas_BR"]
[Result "1-0"]
[ECO "B20"]
[Opening "Sicilian Defense"]
[Termination "timeout"]
[WhiteElo "1182"]
[BlackElo "1148"]

1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 g6 5. Nc3 Bg7 6. Be3 Nf6 7. Bc4 O-O 8. Bb3 d6 9. f3 Bd7 10. Qd2 Rc8 11. O-O-O Ne5 12. h4 h5 13. Bg5 Rc5 14. g4 hxg4 15. f4 Nc4 16. Qd3 b5 17. f5 Ne5 18. Qe3 b4 19. Nce2 a5 1-0

[Event "Live Chess"]
[Site "https://www.chess.com/game/live/1009"]
[Date "2026.12.10"]
[White "OppE4Three"]
[Black "Lucas_BR"]
[Result "1-0"]
[ECO "B20"]
[Opening "Sicilian Defense"]
[Termination "checkmate"]
[WhiteElo "1170"]
[BlackElo "1150"]

1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 Nc6 6. Bg5 e6 7. Qd2 a6 8. O-O-O Bd7 9. f4 Be7 10. Nf3 b5 11. Bxf6 gxf6 12. Kb1 Qb6 13. f5 O-O-O 14. g3 Kb8 15. Bh3 Bc8 16. Rhf1 Qc5 17. Ne2 e5 18. Nc3 1-0

[Event "Live Chess"]
[Site "https://www.chess.com/game/live/1010"]
[Date "2026.12.09"]
[White "OppD4One"]
[Black "Lucas_BR"]
[Result "0-1"]
[ECO "B10"]
[Opening "Caro-Kann Defense"]
[Termination "resign"]
[WhiteElo "1140"]
[BlackElo "1158"]

1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Bd3 Nc6 5. c3 Nf6 6. Bf4 Bg4 7. Qb3 Qd7 8. Nd2 e6 9. Ngf3 Bd6 10. Bxd6 Qxd6 11. Qxb7 O-O 12. Qb3 e5 13. dxe5 Nxe5 14. Nxe5 Qxe5+ 15. Kf1 Rab8 16. Qc2 Rfe8 17. h3 Be2+ 18. Kg1 Bxd3 19. Qxd3 Rxb2 0-1

[Event "Live Chess"]
[Site "https://www.chess.com/game/live/1011"]
[Date "2026.12.08"]
[White "OppD4Two"]
[Black "Lucas_BR"]
[Result "1-0"]
[ECO "D30"]
[Opening "Queen's Gambit Declined"]
[Termination "timeout"]
[WhiteElo "1168"]
[BlackElo "1146"]

1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 Nbd7 7. Rc1 c6 8. Bd3 dxc4 9. Bxc4 Nd5 10. Bxe7 Qxe7 11. O-O Nxc3 12. Rxc3 e5 13. dxe5 Nxe5 14. Nxe5 Qxe5 15. f4 Qe7 16. f5 Qf6 17. e4 Rd8 18. Rd3 Rxd3 19. Qxd3 Bd7 20. Qxd7 Rd8 21. Qxb7 1-0

[Event "Live Chess"]
[Site "https://www.chess.com/game/live/1012"]
[Date "2026.12.07"]
[White "Lucas_BR"]
[Black "RivalClub7"]
[Result "0-1"]
[ECO "C50"]
[Opening "Italian Game"]
[Termination "resign"]
[WhiteElo "1144"]
[BlackElo "1172"]

1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. d3 Nf6 5. O-O O-O 6. c3 d6 7. b4 Bb6 8. a4 a6 9. Nbd2 Ne7 10. Re1 Ng6 11. Nf1 c6 12. Be3 d5 13. Bxb6 Qxb6 14. exd5 cxd5 15. Bb3 Re8 16. a5 Qc7 17. c4 e4 18. dxe4 dxe4 19. Nd4 Bg4 20. Qc2 Rad8 21. Ne2 Ne5 0-1`,Lt=`[Event "Rated Rapid game"]
[Site "https://lichess.org/demo2001"]
[Date "2026.12.19"]
[White "Sofia_Tatica"]
[Black "LichessFoe1"]
[Result "1-0"]
[ECO "C60"]
[Opening "Ruy Lopez"]
[Termination "Normal"]
[WhiteElo "1482"]
[BlackElo "1475"]

1. e4 { [%eval 0.25] } 1... e5 { [%eval 0.30] } 2. Nf3 { [%eval 0.28] } 2... Nc6 { [%eval 0.25] } 3. Bb5 { [%eval 0.30] } 3... a6 { [%eval 0.32] } 4. Ba4 { [%eval 0.28] } 4... Nf6 { [%eval 0.30] } 5. O-O { [%eval 0.26] } 5... Be7 { [%eval 0.25] } 6. Re1 { [%eval 0.30] } 6... b5 { [%eval 0.35] } 7. Bb3 { [%eval 0.30] } 7... d6 { [%eval 0.35] } 8. c3 { [%eval 0.38] } 8... O-O { [%eval 0.40] } 9. h3 { [%eval 0.32] } 9... Na5 { [%eval 0.35] } 10. Bc2 { [%eval 0.32] } 10... c5 { [%eval 0.40] } 11. d4 { [%eval 0.45] } 11... Qc7 { [%eval 0.42] } 12. Nbd2 { [%eval 0.40] } 12... cxd4 { [%eval 0.48] } 13. cxd4 { [%eval 0.50] } 13... Nc6 { [%eval 0.52] } 14. Nb3 { [%eval 0.48] } 14... a5 { [%eval 0.55] } 15. Be3 { [%eval 0.50] } 15... a4 { [%eval 0.55] } 16. Nbd2 { [%eval 0.45] } 16... Nb4 { [%eval 0.48] } 17. Bb1 { [%eval 0.52] } 17... Bb7 { [%eval 0.58] } 18. Nf1 { [%eval 0.55] } 18... Rfc8 { [%eval 0.65] } 19. Ng3 { [%eval 0.68] } 19... g6 { [%eval 0.85] } 20. Qd2 { [%eval 0.90] } 20... Nc2 { [%eval 1.15] } 21. Bxc2 { [%eval 1.10] } 21... Qxc2 { [%eval 1.15] } 22. dxe5 { [%eval 1.40] } 22... Nxe4 { [%eval 2.10] } 23. Nxe4 { [%eval 2.05] } 23... Qxe4 { [%eval 3.20] } 24. exd6 { [%eval 3.30] } 1-0

[Event "Rated Rapid game"]
[Site "https://lichess.org/demo2002"]
[Date "2026.12.18"]
[White "Sofia_Tatica"]
[Black "LichessFoe2"]
[Result "0-1"]
[ECO "D06"]
[Opening "Queen's Gambit"]
[Termination "resign"]
[WhiteElo "1478"]
[BlackElo "1492"]

1. d4 { [%eval 0.25] } 1... d5 { [%eval 0.28] } 2. c4 { [%eval 0.30] } 2... e6 { [%eval 0.32] } 3. Nc3 { [%eval 0.35] } 3... Nf6 { [%eval 0.30] } 4. Bg5 { [%eval 0.35] } 4... Be7 { [%eval 0.32] } 5. e3 { [%eval 0.35] } 5... O-O { [%eval 0.35] } 6. Nf3 { [%eval 0.30] } 6... h6 { [%eval 0.35] } 7. Bh4 { [%eval 0.32] } 7... b6 { [%eval 0.40] } 8. cxd5 { [%eval 0.45] } 8... Nxd5 { [%eval 0.40] } 9. Bxe7 { [%eval 0.40] } 9... Qxe7 { [%eval 0.38] } 10. Nxd5 { [%eval 0.35] } 10... exd5 { [%eval 0.32] } 11. Bd3 { [%eval 0.28] } 11... c5 { [%eval 0.30] } 12. O-O { [%eval 0.35] } 12... Nc6 { [%eval 0.40] } 13. dxc5 { [%eval 0.38] } 13... bxc5 { [%eval 0.40] } 14. Qa4 { [%eval 0.10] } 14... Nb4 { [%eval -0.10] } 15. Rfd1 { [%eval -0.35] } 15... Nxd3 { [%eval -0.20] } 16. Rxd3 { [%eval -0.25] } 16... Be6 { [%eval -0.15] } 17. Rc1 { [%eval -0.20] } 17... Rab8 { [%eval -0.10] } 18. Qa3 { [%eval -0.40] } 18... Rb4 { [%eval -0.35] } 19. Rdc3 { [%eval -2.85] } 19... Rfb8 { [%eval -2.80] } 20. b3 { [%eval -2.95] } 20... c4 { [%eval -3.10] } 21. bxc4 { [%eval -3.05] } 21... dxc4 { [%eval -3.00] } 0-1

[Event "Rated Rapid game"]
[Site "https://lichess.org/demo2003"]
[Date "2026.12.17"]
[White "Sofia_Tatica"]
[Black "LichessFoe3"]
[Result "1-0"]
[ECO "C60"]
[Opening "Ruy Lopez"]
[Termination "checkmate"]
[WhiteElo "1488"]
[BlackElo "1460"]

1. e4 { [%eval 0.25] } 1... e5 { [%eval 0.28] } 2. Nf3 { [%eval 0.25] } 2... Nc6 { [%eval 0.22] } 3. Bb5 { [%eval 0.30] } 3... a6 { [%eval 0.32] } 4. Ba4 { [%eval 0.30] } 4... Nf6 { [%eval 0.28] } 5. O-O { [%eval 0.30] } 5... Nxe4 { [%eval 0.35] } 6. d4 { [%eval 0.40] } 6... b5 { [%eval 0.42] } 7. Bb3 { [%eval 0.38] } 7... d5 { [%eval 0.35] } 8. dxe5 { [%eval 0.40] } 8... Be6 { [%eval 0.42] } 9. c3 { [%eval 0.48] } 9... Be7 { [%eval 0.45] } 10. Nbd2 { [%eval 0.45] } 10... O-O { [%eval 0.50] } 11. Bc2 { [%eval 0.45] } 11... Nxd2 { [%eval 0.55] } 12. Qxd2 { [%eval 0.50] } 12... Qd7 { [%eval 0.60] } 13. Re1 { [%eval 0.65] } 13... Rad8 { [%eval 0.75] } 14. Qf4 { [%eval 0.85] } 14... Rfe8 { [%eval 1.10] } 15. Qg3 { [%eval 1.35] } 15... Kh8 { [%eval 1.60] } 16. Ng5 { [%eval 1.90] } 16... Bxg5 { [%eval 2.10] } 17. Bxg5 { [%eval 2.20] } 17... Ne7 { [%eval 3.10] } 18. Qh4 { [%eval 4.50] } 18... Ng6 { [%eval 4.90] } 19. Bxg6 { [%eval 5.20] } 19... fxg6 { [%eval 5.50] } 20. Bxd8 { [%eval 5.60] } 1-0

[Event "Rated Rapid game"]
[Site "https://lichess.org/demo2004"]
[Date "2026.12.16"]
[White "LichessFoe4"]
[Black "Sofia_Tatica"]
[Result "1-0"]
[ECO "C00"]
[Opening "French Defense"]
[Termination "resign"]
[WhiteElo "1510"]
[BlackElo "1480"]

1. e4 { [%eval 0.25] } 1... e6 { [%eval 0.30] } 2. d4 { [%eval 0.32] } 2... d5 { [%eval 0.28] } 3. e5 { [%eval 0.30] } 3... c5 { [%eval 0.28] } 4. c3 { [%eval 0.25] } 4... Nc6 { [%eval 0.28] } 5. Nf3 { [%eval 0.30] } 5... Qb6 { [%eval 0.30] } 6. a3 { [%eval 0.25] } 6... c4 { [%eval 0.35] } 7. Nbd2 { [%eval 0.30] } 7... Na5 { [%eval 0.32] } 8. Be2 { [%eval 0.35] } 8... Bd7 { [%eval 0.30] } 9. O-O { [%eval 0.32] } 9... Ne7 { [%eval 0.40] } 10. Rb1 { [%eval 0.45] } 10... h6 { [%eval 0.50] } 11. b4 { [%eval 0.48] } 11... cxb3 { [%eval 0.55] } 12. Nxb3 { [%eval 0.60] } 12... Ba4 { [%eval 0.45] } 13. Nxa5 { [%eval 0.35] } 13... Qxb1 { [%eval 3.80] } 14. Qxa4+ { [%eval 4.10] } 14... Nc6 { [%eval 4.30] } 15. Nxc6 { [%eval 4.50] } 1-0

[Event "Rated Rapid game"]
[Site "https://lichess.org/demo2005"]
[Date "2026.12.15"]
[White "LichessFoe5"]
[Black "Sofia_Tatica"]
[Result "1-0"]
[ECO "C00"]
[Opening "French Defense"]
[Termination "resign"]
[WhiteElo "1505"]
[BlackElo "1476"]

1. e4 { [%eval 0.25] } 1... e6 { [%eval 0.30] } 2. d4 { [%eval 0.35] } 2... d5 { [%eval 0.30] } 3. Nc3 { [%eval 0.32] } 3... Bb4 { [%eval 0.35] } 4. e5 { [%eval 0.30] } 4... c5 { [%eval 0.32] } 5. a3 { [%eval 0.30] } 5... Bxc3+ { [%eval 0.35] } 6. bxc3 { [%eval 0.35] } 6... Ne7 { [%eval 0.38] } 7. Qg4 { [%eval 0.45] } 7... O-O { [%eval 0.85] } 8. Bd3 { [%eval 0.90] } 8... Nbc6 { [%eval 1.10] } 9. Qh5 { [%eval 1.25] } 9... Ng6 { [%eval 1.35] } 10. Nf3 { [%eval 1.40] } 10... c4 { [%eval 2.40] } 11. Ng5 { [%eval 3.50] } 11... h6 { [%eval 3.60] } 12. Nxf7 { [%eval 4.10] } 12... Rxf7 { [%eval 4.30] } 13. Bxg6 { [%eval 4.50] } 1-0

[Event "Rated Rapid game"]
[Site "https://lichess.org/demo2006"]
[Date "2026.12.14"]
[White "LichessFoe6"]
[Black "Sofia_Tatica"]
[Result "0-1"]
[ECO "B10"]
[Opening "Caro-Kann Defense"]
[Termination "resign"]
[WhiteElo "1465"]
[BlackElo "1484"]

1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. h4 h6 7. Nf3 Nd7 8. h5 Bh7 9. Bd3 Bxd3 10. Qxd3 e6 11. Bd2 Ngf6 12. O-O-O Be7 13. Kb1 O-O 14. Ne4 Nxe4 15. Qxe4 Nf6 16. Qe2 Qd5 17. Be3 Nxh5 18. Ne5 Nf6 19. g4 Qe4 20. f3 Qd5 21. g5 hxg5 22. Bxg5 Rad8 0-1

[Event "Rated Rapid game"]
[Site "https://lichess.org/demo2007"]
[Date "2026.12.13"]
[White "Sofia_Tatica"]
[Black "LichessFoe7"]
[Result "1-0"]
[ECO "C60"]
[Opening "Ruy Lopez"]
[Termination "resign"]
[WhiteElo "1490"]
[BlackElo "1468"]

1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. d4 Nd6 6. Bxc6 dxc6 7. dxe5 Nf5 8. Qxd8+ Kxd8 9. Nc3 Ke8 10. h3 h5 11. Bf4 Be7 12. Rad1 Be6 13. b3 Rd8 14. Rxd8+ Kxd8 15. Rd1+ Kc8 16. Ng5 Bxg5 17. Bxg5 Re8 18. f3 b6 19. Kf2 Ne7 20. Bxe7 Rxe7 21. g4 hxg4 22. hxg4 f6 23. exf6 gxf6 24. Ne4 1-0

[Event "Rated Rapid game"]
[Site "https://lichess.org/demo2008"]
[Date "2026.12.12"]
[White "LichessFoe8"]
[Black "Sofia_Tatica"]
[Result "1/2-1/2"]
[ECO "B10"]
[Opening "Caro-Kann Defense"]
[Termination "draw"]
[WhiteElo "1485"]
[BlackElo "1480"]

1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Bd3 Nc6 5. c3 Nf6 6. Bf4 Bg4 7. Qb3 Qd7 8. Nd2 e6 9. Ngf3 Bd6 10. Bxd6 Qxd6 11. O-O O-O 12. Rae1 Bxf3 13. Nxf3 Rab8 14. Ne5 b5 15. a3 a5 16. Nxc6 Qxc6 17. Re3 b4 18. axb4 axb4 19. cxb4 Qb6 1/2-1/2

[Event "Rated Rapid game"]
[Site "https://lichess.org/demo2009"]
[Date "2026.12.11"]
[White "LichessFoe9"]
[Black "Sofia_Tatica"]
[Result "0-1"]
[ECO "D10"]
[Opening "Slav Defense"]
[Termination "resign"]
[WhiteElo "1470"]
[BlackElo "1486"]

1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 5. a4 Bf5 6. e3 e6 7. Bxc4 Bb4 8. O-O O-O 9. Qe2 Nbd7 10. e4 Bg6 11. Bd3 Bh5 12. e5 Nd5 13. Nxd5 cxd5 14. h3 Rc8 15. g4 Bg6 16. Bxg6 fxg6 17. Kg2 Nb6 18. Bg5 Qd7 19. a5 Nc4 20. a6 b5 0-1

[Event "Rated Rapid game"]
[Site "https://lichess.org/demo2010"]
[Date "2026.12.10"]
[White "Sofia_Tatica"]
[Black "LichessFoe10"]
[Result "1-0"]
[ECO "A10"]
[Opening "English Opening"]
[Termination "resign"]
[WhiteElo "1494"]
[BlackElo "1462"]

1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 d5 5. cxd5 Nxd5 6. Bg2 Nb6 7. O-O Be7 8. d3 O-O 9. Be3 Be6 10. a3 f6 11. b4 Nd4 12. Ne4 Nxf3+ 13. Bxf3 c6 14. Nc5 Bxc5 15. Bxc5 Re8 16. Qc2 Bd5 17. e4 Be6 18. Rfd1 Nd7 19. Be3 Nf8 20. d4 1-0`,Pt=`[Event "Live Chess"]
[Site "https://www.chess.com/game/live/3001"]
[Date "2026.12.18"]
[White "Pedro_Iniciante"]
[Black "BegOpp1"]
[Result "0-1"]
[ECO "C50"]
[Opening "Italian Game"]
[Termination "checkmate"]
[WhiteElo "785"]
[BlackElo "812"]

1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. d3 d6 5. Nc3 Nf6 6. O-O Bg4 7. h3 Bh5 8. Re1 Nd4 9. Be3 Nxf3+ 10. gxf3 Bxe3 11. fxe3 Qd7 12. Kh2 O-O-O 13. Rg1 g6 14. Qe2 c6 15. Rad1 d5 16. exd5 cxd5 17. Bb5 Qd6 18. Kg2 e4 19. dxe4 dxe4 20. Rxd6 exf3+ 21. Qxf3 Bxf3+ 22. Kxf3 Rxd6 0-1

[Event "Live Chess"]
[Site "https://www.chess.com/game/live/3002"]
[Date "2026.12.17"]
[White "Pedro_Iniciante"]
[Black "BegOpp2"]
[Result "1-0"]
[ECO "C45"]
[Opening "Scotch Game"]
[Termination "checkmate"]
[WhiteElo "792"]
[BlackElo "760"]

1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Be3 Qf6 6. c3 Nge7 7. Bc4 Ne5 8. Be2 d6 9. O-O O-O 10. f4 N5c6 11. Qd2 Bd7 12. Bf3 Rfe8 13. Na3 a6 14. Nac2 Rad8 15. Rae1 Bb6 16. Qf2 Ng6 17. g3 Bh3 18. Bg2 Bxg2 19. Qxg2 1-0

[Event "Live Chess"]
[Site "https://www.chess.com/game/live/3003"]
[Date "2026.12.16"]
[White "Pedro_Iniciante"]
[Black "BegOpp3"]
[Result "0-1"]
[ECO "C50"]
[Opening "Italian Game"]
[Termination "timeout"]
[WhiteElo "778"]
[BlackElo "805"]

1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Nxd5 6. Nxf7 Kxf7 7. Qf3+ Ke6 8. Nc3 Nb4 9. Bb3 c6 10. a3 Na6 11. d4 Qf6 12. Bxd5+ cxd5 13. Qxd5+ Kf5 14. g4+ Kxg4 15. Rg1+ Kh5 16. Rg5+ Qxg5 17. Bxg5 Kxg5 18. Qxe5+ 0-1

[Event "Live Chess"]
[Site "https://www.chess.com/game/live/3004"]
[Date "2026.12.15"]
[White "BegOpp4"]
[Black "Pedro_Iniciante"]
[Result "1-0"]
[ECO "B01"]
[Opening "Scandinavian Defense"]
[Termination "checkmate"]
[WhiteElo "820"]
[BlackElo "775"]

1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 c6 5. Nf3 Bg4 6. h3 Bh5 7. g4 Bg6 8. Ne5 e6 9. h4 f6 10. Nxg6 hxg6 11. Bd3 f5 12. Qe2 Kf7 13. Bd2 Qc7 14. O-O-O Nf6 15. Rdg1 Nbd7 16. gxf5 gxf5 17. Bc4 Re8 18. Qf3 g6 19. h5 Nxh5 20. Qxf5+ gxf5 1-0

[Event "Live Chess"]
[Site "https://www.chess.com/game/live/3005"]
[Date "2026.12.14"]
[White "BegOpp5"]
[Black "Pedro_Iniciante"]
[Result "1-0"]
[ECO "B01"]
[Opening "Scandinavian Defense"]
[Termination "resign"]
[WhiteElo "808"]
[BlackElo "780"]

1. e4 d5 2. exd5 Qxd5 3. Nc3 Qd8 4. d4 Nf6 5. Nf3 Bg4 6. h3 Bh5 7. g4 Bg6 8. Ne5 e6 9. Bg2 c6 10. h4 h6 11. Nxg6 fxg6 12. Qd3 Kf7 13. h5 gxh5 14. gxh5 Nbd7 15. Qg6+ Kg8 16. Bh3 Qe8 17. Rg1 Qxg6 18. Bxe6+ Kh7 19. hxg6# 1-0

[Event "Live Chess"]
[Site "https://www.chess.com/game/live/3006"]
[Date "2026.12.13"]
[White "BegOpp6"]
[Black "Pedro_Iniciante"]
[Result "0-1"]
[ECO "C41"]
[Opening "Philidor Defense"]
[Termination "resign"]
[WhiteElo "770"]
[BlackElo "788"]

1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Be7 6. Be2 O-O 7. O-O c5 8. Nf3 Nc6 9. Bf4 a6 10. a4 Be6 11. Qd2 Qc7 12. Rad1 Rad8 13. Rfe1 Ne5 14. Ng5 Bc4 15. Bxe5 Bxe2 16. Bxf6 Bxd1 17. Bxe7 Qxe7 18. Rxd1 h6 19. Nf3 0-1

[Event "Live Chess"]
[Site "https://www.chess.com/game/live/3007"]
[Date "2026.12.12"]
[White "BegOpp7"]
[Black "Pedro_Iniciante"]
[Result "1-0"]
[ECO "D02"]
[Opening "London System"]
[Termination "timeout"]
[WhiteElo "800"]
[BlackElo "774"]

1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nf3 e6 5. Nbd2 Bd6 6. Bg3 O-O 7. c3 Re8 8. Ne5 Bxe5 9. dxe5 Nd7 10. f4 f6 11. Bd3 fxe5 12. fxe5 Ndxe5 13. Bxe5 Nxe5 14. Bxh7+ Kxh7 15. Qh5+ Kg8 16. Qxe5 1-0

[Event "Live Chess"]
[Site "https://www.chess.com/game/live/3008"]
[Date "2026.12.11"]
[White "Pedro_Iniciante"]
[Black "BegOpp8"]
[Result "1-0"]
[ECO "C45"]
[Opening "Scotch Game"]
[Termination "resign"]
[WhiteElo "798"]
[BlackElo "762"]

1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. e5 Qe7 7. Qe2 Nd5 8. c4 Ba6 9. b3 g6 10. f4 Bg7 11. Qf2 Nb6 12. Ba3 d6 13. Be2 O-O 14. O-O c5 15. Nc3 Bb7 16. Rad1 Rad8 17. Bf3 Bxf3 18. Qxf3 1-0`,hs=[{id:"club-1150-chesscom",label:{pt:"Lucas_BR · Clube 1150",en:"Lucas_BR · Club 1150"},subtitle:{pt:"Italiana & Londres de Brancas · Siciliana & Caro-Kann de Pretas",en:"Italian & London as White · Sicilian & Caro-Kann as Black"},platformBadge:"Chess.com",ratingLabel:"1152 Rapid",playerName:"Lucas_BR",summary:{platform:"chesscom",username:"Lucas_BR",rapid:1152,blitz:1045,bullet:980,puzzleRating:1380},pgn:St},{id:"tactical-1480-lichess",label:{pt:"Sofia_Tatica · Lichess 1480",en:"Sofia_Tatica · Lichess 1480"},subtitle:{pt:"Ruy López & Gambito da Dama · Francesa & Caro-Kann (com [%eval])",en:"Ruy Lopez & QG · French & Caro-Kann (with [%eval])"},platformBadge:"Lichess",ratingLabel:"1482 Rapid",playerName:"Sofia_Tatica",summary:{platform:"lichess",username:"Sofia_Tatica",rapid:1482,blitz:1390,classical:1525,puzzleRating:1710},pgn:Lt},{id:"beginner-780-both",label:{pt:"Pedro_Iniciante · 780",en:"Pedro_Iniciante · 780"},subtitle:{pt:"Italiana & Escocesa · Escandinava & Philidor (foco em fundamentos)",en:"Italian & Scotch · Scandinavian & Philidor (foundations focus)"},platformBadge:"Chess.com + Lichess",ratingLabel:"785 Rapid",playerName:"Pedro_Iniciante",summary:{platform:"chesscom",username:"Pedro_Iniciante",rapid:785,blitz:710,puzzleRating:920},pgn:Pt}];function Tt(t){const s=hs.find(u=>u.id===t)??hs[0],n=Ms(s.pgn,{preferredPlayerName:s.playerName,labelUsername:s.playerName}),c=new Date().toISOString();if(s.id==="beginner-780-both"){const u=Math.ceil(n.games.length/2),v=n.games.slice(0,u).map(b=>({...b,platform:"chesscom"})),N=n.games.slice(u).map(b=>({...b,platform:"lichess"}));return{demo:s,sources:[{platform:"chesscom",username:s.playerName,rapid:s.summary.rapid,blitz:s.summary.blitz,puzzleRating:s.summary.puzzleRating,totalGamesAnalyzed:v.length,fetchedAt:c},{platform:"lichess",username:s.playerName,rapid:805,blitz:740,totalGamesAnalyzed:N.length,fetchedAt:c}],games:[...v,...N]}}const l=n.games.map(u=>({...u,platform:s.summary.platform,playerAccuracy:s.id==="tactical-1480-lichess"?u.result==="win"?84.5:u.result==="draw"?79.2:67.4:void 0}));return{demo:s,sources:[{...s.summary,totalGamesAnalyzed:l.length,fetchedAt:c}],games:l}}const It=.04,Dt=6,Mt=9e4,Qt=1200;function Ce(t){return Math.abs(t)>=Mt?Math.sign(t)*Qt:Math.max(-1200,Math.min(1200,t))}function Fe(t,s,n){return n<=0?0:Math.round((t+s*.5)/n*100)}function At(t,s){const n=[];for(const l of t)l.rapid?n.push(l.rapid):l.classical?n.push(l.classical):l.blitz?n.push(l.blitz):l.bullet?n.push(l.bullet):l.daily&&n.push(l.daily);if(n.length>0){const l=n.reduce((u,v)=>u+v,0)/n.length;return Math.max(400,Math.min(2400,Math.round(l)))}const c=s.map(l=>l.playerRating).filter(l=>typeof l=="number"&&Number.isFinite(l));if(c.length>0){const l=c.reduce((u,v)=>u+v,0)/c.length;return Math.max(400,Math.min(2400,Math.round(l)))}}function Wt(t){return t<800?"bia":t<1200?"mateus":t<1600?"sofia":"viktor"}function zt(t){return t<1e3?"easy":t<1550?"medium":t<2e3?"hard":"master"}function Pe(){return{games:0,wins:0,draws:0,losses:0,scorePct:0}}function rs(t,s){t.games+=1,s==="win"?t.wins+=1:s==="draw"?t.draws+=1:t.losses+=1,t.scorePct=Fe(t.wins,t.draws,t.games)}function _t(t){return t.trim().split(/\s+/).slice(0,4).join(" ")}function Ut(t,s){if(!s||s.length<4)return null;try{const c=new Ee(t).move({from:s.slice(0,2),to:s.slice(2,4),promotion:s.length>=5?s[4]:void 0});return c?c.san:null}catch{return null}}function Gt(t){return t<18?"opening":t<52?"middlegame":"endgame"}function Rs(t,s){const n=new Ee(t),c=n.turn();if(!st(n,s))return-1;const{evalCp:l}=Ge(n.fen(),2);return us(c==="w"?l:-l)}function Ft(t,s){const n=Rs(t,s)-It;return new Ee(t).moves({verbose:!0}).map(et).filter(c=>c!==s&&Rs(t,c)>=n)}function Kt(t,s,n,c,l,u,v,N){const b=ts(u,"pt"),E=ts(N,"pt");return{id:t,kind:"tactic-line",fen:s,orientation:n,title:{pt:`Erro vs ${c} (lance ${l})`,en:`Mistake vs ${c} (move ${l})`},prompt:{pt:`Nesta partida você jogou ${b}. Que lance era melhor?`,en:`In this game you played ${u}. Which move was better?`},principle:{pt:"Antes de jogar, cheque capturas, xeques e peças desprotegidas do adversário.",en:"Before committing, scan checks, captures, and undefended pieces for both sides."},coachSuccess:{pt:`${E} era o lance certo no lugar de ${b}.`,en:`${N} was the right move instead of ${u}.`},solutionLine:[v],answers:[{equal:Ft(s,v),close:[]}],moveBadge:"great"}}function ls(t){return!t||!t.guided?"guided":t.plansTraps?"memory-drill":"plans-traps"}function Vt(t,s){let n=2;t==="opening"?n=s<1e3?2:s<1500?18:29:t==="tactics"?n=s<950?3:s<1400?7:14:t==="middlegame"?n=s<1050?5:s<1500?9:21:n=s<1e3?6:s<1500?11:23;const c=bs.find(u=>u.order===n)??bs[0],l=c.lessons[0];return{unitId:c.id,lessonId:l.id,title:c.title}}function qt(t){const s=t<1100?"drill-opposition":t<1500?"drill-lucena":"drill-philidor",n=ws.find(c=>c.id===s)??ws[0];return{drillId:n.id,title:n.title}}function Ht(t,s){return t>=3&&t/s>=.14}async function Jt(t,s,n,c={}){const{onProgress:l,isDemo:u,demoId:v,skipYield:N}=c;l==null||l({pt:`Mapeando aberturas de ${s.length} partidas...`,en:`Mapping openings across ${s.length} games...`},45);const b={bullet:Pe(),blitz:Pe(),rapid:Pe(),classical:Pe(),daily:Pe(),other:Pe()},E=Pe(),k=Pe(),y={checkmateWon:0,checkmateLost:0,resignWon:0,resignLost:0,timeoutWon:0,timeoutLost:0,draws:0,other:0};let H=0,p=0,h=0,m=0,o=0,O=0,B=0,j=0,$=0,L=0,F=0,J=0,se=0,ie=0,P=0,oe=0,K=0;const de=new Map,me=new Map;for(const i of s){if(J+=i.movesUci.length,i.result==="win"?H+=1:i.result==="draw"?p+=1:h+=1,i.playerColor==="w")m+=1,i.result==="win"?o+=1:i.result==="draw"?O+=1:B+=1;else{j+=1,i.result==="win"?$+=1:i.result==="draw"?L+=1:F+=1;const S=i.movesUci[0];S==="e2e4"?rs(E,i.result):S==="d2d4"&&rs(k,i.result)}rs(b[i.timeClass]??b.other,i.result),typeof i.playerAccuracy=="number"&&Number.isFinite(i.playerAccuracy)&&(se+=i.playerAccuracy,ie+=1),i.movesUci.length>=56&&(P+=1,i.result==="win"?oe+=1:i.result==="draw"&&(K+=1)),i.result==="draw"?y.draws+=1:i.termination==="checkmate"?i.result==="win"?y.checkmateWon+=1:y.checkmateLost+=1:i.termination==="resign"?i.result==="win"?y.resignWon+=1:y.resignLost+=1:i.termination==="timeout"?i.result==="win"?y.timeoutWon+=1:y.timeoutLost+=1:y.other+=1;const r=tt(i.playerColor,i.movesUci,i.eco,i.openingName);if(r){me.set(i.id,r.opening.id);const S=`${i.playerColor}:${r.opening.id}`;let C=de.get(S);C||(C={openingId:r.opening.id,eco:r.opening.eco,color:i.playerColor,name:r.opening.name,games:0,wins:0,draws:0,losses:0,accSum:0,accCount:0,variationIds:new Set,exitPlies:[],sampleGameUrl:i.url},de.set(S,C)),C.games+=1,i.result==="win"?C.wins+=1:i.result==="draw"?C.draws+=1:C.losses+=1,typeof i.playerAccuracy=="number"&&Number.isFinite(i.playerAccuracy)&&(C.accSum+=i.playerAccuracy,C.accCount+=1),r.variationId&&C.variationIds.add(r.variationId),r.exitPly&&C.exitPlies.push(r.exitPly)}}const ge=[];for(const i of de.values()){const r=Fe(i.wins,i.draws,i.games),S=Xs(i.exitPlies,i.games);ge.push({openingId:i.openingId,eco:i.eco,color:i.color,name:i.name,games:i.games,wins:i.wins,draws:i.draws,losses:i.losses,scorePct:r,avgAccuracy:i.accCount>0?Math.round(i.accSum/i.accCount*10)/10:void 0,matchedVariationIds:Array.from(i.variationIds),status:Ke({games:i.games,scorePct:r}),reason:Os({games:i.games,scorePct:r,color:i.color,usualExitMove:S}),sampleGameUrl:i.sampleGameUrl,usualExitMove:S})}const ce=[...ge].sort((i,r)=>{const S=C=>C.status==="priority-fix"?0:1;return S(i)-S(r)||r.games-i.games}).slice(0,6),te=i=>ge.filter(r=>r.color===i).sort((r,S)=>S.games-r.games),ue=te("w"),Ne=te("b");l==null||l({pt:"Buscando erros táticos nas suas partidas reais...",en:"Scanning your real games for tactical mistakes..."},62);const X=(i,r)=>us(i)-us(r),fe=i=>Math.max(Dt,at(i.movesUci).length),z=[],Y=new Set(ce.slice(0,4).map(i=>i.openingId)),w=[...s].sort((i,r)=>{const S=i.cloudEvalsCp&&i.cloudEvalsCp.length>=i.movesUci.length?1:0,C=r.cloudEvalsCp&&r.cloudEvalsCp.length>=r.movesUci.length?1:0;if(S!==C)return C-S;const q=i.result==="loss"?1:0,be=r.result==="loss"?1:0;if(q!==be)return be-q;const We=Y.has(me.get(i.id)??"")?1:0;return(Y.has(me.get(r.id)??"")?1:0)-We});let g=0,ve=0,x=0;const ke=12,_=135;for(let i=0;i<w.length;i+=1){const r=w[i];if(Array.isArray(r.cloudEvalsCp)&&r.cloudEvalsCp.length>=r.movesUci.length&&r.cloudEvalsCp){g+=1;const he=fe(r),Se=new Ee;for(let D=0;D<r.movesUci.length&&D<64;D+=1){const _e=Se.fen(),Be=r.movesUci[D],Ue=D%2===0&&r.playerColor==="w"||D%2===1&&r.playerColor==="b";let we="";try{const xs=Se.move({from:Be.slice(0,2),to:Be.slice(2,4),promotion:Be.length>=5?Be[4]:void 0});if(!xs)break;we=xs.san}catch{break}if(!Ue||D<he)continue;const Le=Ce(D===0?20:r.cloudEvalsCp[D-1]),De=Ce(r.cloudEvalsCp[D]),Re=r.playerColor==="w"?Le:-Le,qe=r.playerColor==="w"?De:-De,Me=X(Re,qe);Me>=os&&z.push({game:r,plyIdx:D,fenBefore:_e,playedUci:Be,playedSan:we,drop:Me,prelimLoss:Math.round(Re-qe)})}continue}if(ve>=ke||x>=_)continue;ve+=1,g+=1;const C=new Ee,q=Math.min(r.movesUci.length,56),be=q>32?2:1,We=fe(r);let ze=0;for(let he=0;he<q&&!(x>=_);he+=1){const Se=C.fen(),D=r.movesUci[he],_e=he%2===0&&r.playerColor==="w"||he%2===1&&r.playerColor==="b";let Be="";try{const Me=C.move({from:D.slice(0,2),to:D.slice(2,4),promotion:D.length>=5?D[4]:void 0});if(!Me)break;Be=Me.san}catch{break}const Ue=C.fen();if(!_e||he<We||(ze+=1,be>1&&ze%be===0))continue;const we=Ge(Se,2),Le=Ge(Ue,1);x+=1;const De=r.playerColor==="w"?Ce(we.evalCp):-Ce(we.evalCp),Re=r.playerColor==="w"?Ce(Le.evalCp):-Ce(Le.evalCp),qe=X(De,Re);qe>=os&&we.bestMoveUci&&we.bestMoveUci!==D&&z.push({game:r,plyIdx:he,fenBefore:Se,playedUci:D,playedSan:Be,drop:qe,prelimLoss:Math.round(De-Re),hintBestUci:we.bestMoveUci}),!N&&x%12===0&&await new Promise(Me=>setTimeout(Me,0))}}l==null||l({pt:"Validando correções táticas em profundidade...",en:"Verifying tactical corrections..."},82),z.sort((i,r)=>r.drop-i.drop);const V=new Set,T=[],ae=Math.min(z.length,32);for(let i=0;i<ae&&T.length<12;i+=1){const r=z[i],S=_t(r.fenBefore);if(V.has(S))continue;const q=Ge(r.fenBefore,3).bestMoveUci||r.hintBestUci||"";if(!q||q===r.playedUci)continue;const be=Ut(r.fenBefore,q);if(!be)continue;const We=new Ee(r.fenBefore);try{if(!We.move({from:r.playedUci.slice(0,2),to:r.playedUci.slice(2,4),promotion:r.playedUci.length>=5?r.playedUci[4]:void 0}))continue}catch{continue}const ze=Ge(We.fen(),2),he=new Ee(r.fenBefore);try{if(!he.move({from:q.slice(0,2),to:q.slice(2,4),promotion:q.length>=5?q[4]:void 0}))continue}catch{continue}const Se=Ge(he.fen(),2),D=r.game.playerColor==="w"?Ce(ze.evalCp):-Ce(ze.evalCp),_e=r.game.playerColor==="w"?Ce(Se.evalCp):-Ce(Se.evalCp),Be=Math.round(_e-D);if(X(_e,D)<os)continue;V.add(S);const Ue=Math.floor(r.plyIdx/2)+1,we=Gt(r.plyIdx),Le=`rm-${r.game.id}-${r.plyIdx}`,De=Kt(Le,r.fenBefore,r.game.playerColor,r.game.opponentName,Ue,r.playedSan,q,be);T.push({id:Le,gameId:r.game.id,gameUrl:r.game.url,opponentName:r.game.opponentName,playedAt:r.game.playedAt,timeClass:r.game.timeClass,moveNumber:Ue,phase:we,openingName:r.game.openingName,fen:r.fenBefore,orientation:r.game.playerColor,playedUci:r.playedUci,playedSan:r.playedSan,bestUci:q,bestSan:be,cpLoss:Math.max(Be,r.prelimLoss),step:De}),!N&&i%4===3&&await new Promise(Re=>setTimeout(Re,0))}const A=s.length,xe=Fe(H,p,A),Z=Fe(o,O,m),W=Fe($,L,j),ee=A>0?Math.round(J/A):0,pe=ie>0?Math.round(se/ie*10)/10:void 0,re=Fe(oe,K,P),M=At(t,s),I=M??1e3,Te=(i,r)=>M===void 0?r:i,Ie=Wt(I),ns={totalGames:A,wins:H,draws:p,losses:h,scorePct:xe,avgAccuracy:pe,avgPlies:ee,whiteGames:m,whiteWins:o,whiteDraws:O,whiteLosses:B,whiteScorePct:Z,blackGames:j,blackWins:$,blackDraws:L,blackLosses:F,blackScorePct:W,blackVsE4:E,blackVsD4:k,byTimeClass:b,terminations:y,endgameGames:P,endgameScorePct:re},Ve=i=>T.filter(r=>r.phase===i).length,ye={opening:Ve("opening"),middlegame:Ve("middlegame"),endgame:Ve("endgame")},je=i=>({pt:i===1?"1 erro encontrado":`${i} erros encontrados`,en:i===1?"1 mistake found":`${i} mistakes found`}),a=[{id:"opening",label:{pt:"Abertura",en:"Opening"},metricLabel:je(ye.opening)},{id:"tactics",label:{pt:"Tática & Precisão",en:"Tactics & Accuracy"},metricLabel:pe===void 0?je(T.length):{pt:`Precisão média de ${pe}%`,en:`${pe}% average accuracy`}},{id:"middlegame",label:{pt:"Meio-Jogo",en:"Middlegame"},metricLabel:je(ye.middlegame)},{id:"endgame",label:{pt:"Finais",en:"Endgames"},metricLabel:P>0?{pt:`${re}% dos pontos em ${P} ${P===1?"final":"finais"}`,en:`${re}% of the points in ${P} ${P===1?"endgame":"endgames"}`}:{pt:"Poucos finais longos",en:"Few long endgames"}},{id:"time-management",label:{pt:"Gestão do Tempo",en:"Time Management"},metricLabel:{pt:`${y.timeoutLost} ${y.timeoutLost===1?"derrota":"derrotas"} por tempo em ${A} partidas`,en:`${y.timeoutLost} ${y.timeoutLost===1?"loss":"losses"} on time in ${A} games`}}],d=[];let f=1;for(const i of ce.slice(0,2)){const r=n[i.openingId],S=r&&r.masteryPct>=100,C=ls(r),q=C==="guided"?"Linha Guiada":C==="plans-traps"?"Planos & Armadilhas":"Memória Ativa",be=C==="guided"?"Guided Line":C==="plans-traps"?"Plans & Traps":"Memory Drill";S?d.push({id:`rec-op-spar-${i.openingId}`,priority:f++,category:"sparring",target:"opening-spar",openingId:i.openingId,variationId:i.matchedVariationIds[0],botId:Ie,badge:{pt:`${i.eco} • Sparring`,en:`${i.eco} • Sparring`},title:{pt:`Sparring: ${i.name.pt}`,en:`Sparring: ${i.name.en}`},reason:i.reason}):d.push({id:`rec-op-${i.openingId}`,priority:f++,category:"opening",target:"opening-stage",openingId:i.openingId,openingStage:C,badge:{pt:`${i.eco} • ${q}`,en:`${i.eco} • ${be}`},title:{pt:`Treinar ${i.name.pt}`,en:`Train the ${i.name.en}`},reason:i.reason})}if(Ke(E)==="priority-fix"){const i=ms.find(r=>r.id==="caro-kann"&&r.color==="b");i&&!d.some(r=>r.openingId===i.id)&&d.push({id:"rec-black-vs-e4",priority:f++,category:"opening",target:"opening-stage",openingId:i.id,openingStage:ls(n[i.id]),badge:{pt:"Pretas vs 1.e4",en:"Black vs 1.e4"},title:{pt:`Reforço contra 1.e4: ${i.name.pt}`,en:`Fix vs 1.e4: ${i.name.en}`},reason:{pt:`Você fez ${E.scorePct}% contra 1.e4 em ${E.games} partidas. Uma defesa sólida reduz riscos imediatos.`,en:`You scored ${E.scorePct}% vs 1.e4 in ${E.games} games. A solid reply reduces early risks.`}})}else if(Ke(k)==="priority-fix"){const i=ms.find(r=>r.id==="slav"&&r.color==="b");i&&!d.some(r=>r.openingId===i.id)&&d.push({id:"rec-black-vs-d4",priority:f++,category:"opening",target:"opening-stage",openingId:i.id,openingStage:ls(n[i.id]),badge:{pt:"Pretas vs 1.d4",en:"Black vs 1.d4"},title:{pt:`Reforço contra 1.d4: ${i.name.pt}`,en:`Fix vs 1.d4: ${i.name.en}`},reason:{pt:`Você fez ${k.scorePct}% contra 1.d4 em ${k.games} partidas. Construa uma estrutura firme no centro.`,en:`You scored ${k.scorePct}% vs 1.d4 in ${k.games} games. Build a resilient central wall.`}})}T.length>0&&d.push({id:"rec-game-mistakes",priority:f++,category:"blunder",target:"game-mistakes",badge:{pt:T.length===1?"1 erro real":`${T.length} erros reais`,en:T.length===1?"1 real mistake":`${T.length} real mistakes`},title:{pt:"Corrigir seus erros das partidas reais",en:"Fix mistakes from your real games"},reason:{pt:"Posições das suas partidas em que havia um lance bem melhor.",en:"Positions from your own games where a much better move was available."}});const R={opening:{pt:"na abertura",en:"in the opening"},middlegame:{pt:"no meio-jogo",en:"in the middlegame"},endgame:{pt:"no final",en:"in the endgame"}},le=["opening","middlegame","endgame"].reduce((i,r)=>ye[r]>ye[i]?r:i),U=ye[le]>=3?le:null,Oe=Vt(U??"tactics",I);d.push({id:`rec-lesson-${Oe.lessonId}`,priority:f++,category:U==="endgame"||U==="opening"?U:"strategy",target:"lesson",unitId:Oe.unitId,lessonId:Oe.lessonId,badge:{pt:"Trilha Guiada",en:"Guided Path"},title:{pt:`Estudar: ${Oe.title.pt}`,en:`Study: ${Oe.title.en}`},reason:U?{pt:`${ye[U]} dos ${T.length} erros encontrados foram ${R[U].pt}.`,en:`${ye[U]} of the ${T.length} mistakes found were ${R[U].en}.`}:Te({pt:`Lição para a faixa de ${M} de rating.`,en:`A lesson for the ${M} rating range.`},{pt:"As partidas não dizem a sua nota. Esta lição de tática é um bom começo.",en:"The games do not show your rating. This tactics lesson is a good start."})});const ne=zt(I),Ae={easy:{pt:"Iniciante",en:"Beginner"},medium:{pt:"Intermediário",en:"Intermediate"},hard:{pt:"Avançado",en:"Advanced"},master:{pt:"Mestre",en:"Master"}};d.push({id:`rec-rush-${ne}`,priority:f++,category:"tactics",target:"puzzle-rush",rushTier:ne,badge:{pt:"Corrida Tática",en:"Puzzle Rush"},title:Te({pt:"Tática no seu nível",en:"Tactics at your level"},{pt:"Tática misturada",en:"Mixed tactics"}),reason:{pt:`Quebra-cabeças misturados do nível ${Ae[ne].pt}.`,en:`Mixed puzzles from the ${Ae[ne].en} tier.`}});const $e=qt(I);d.push({id:`rec-drill-${$e.drillId}`,priority:f++,category:"endgame",target:"lab-drill",drillId:$e.drillId,badge:{pt:"Drill vs Motor",en:"Engine Drill"},title:{pt:`Drill: ${$e.title.pt}`,en:`Drill: ${$e.title.en}`},reason:Te({pt:"Um final básico para a sua faixa, jogado até o fim contra o motor.",en:"A basic endgame for your range, played to the end against the engine."},{pt:"Um final básico, jogado até o fim contra o motor.",en:"A basic endgame, played to the end against the engine."})});const Xe=Ht(y.timeoutLost,A);if(d.push({id:`rec-vision-${Xe?"coords":"hanging"}`,priority:f++,category:"vision",target:"lab-vision",visionMode:Xe?"coords":"hanging",badge:{pt:"Visão Rápida",en:"Board Vision"},title:Xe?{pt:"Visão: Coordenadas (30s)",en:"Vision: Coordinates (30s)"}:{pt:"Visão: Peças Penduradas",en:"Vision: Hanging Pieces"},reason:Xe?{pt:`Você perdeu ${y.timeoutLost} de ${A} partidas no relógio. Ler o tabuleiro mais rápido poupa tempo.`,en:`You lost ${y.timeoutLost} of ${A} games on time. Reading the board faster saves time.`}:{pt:"Ache peças sem defesa antes de mover.",en:"Spot undefended pieces before you move."}}),ce[0]){const i=ce[0];d.push({id:`rec-spar-${i.openingId}`,priority:f++,category:"sparring",target:"coach-spar",openingId:i.openingId,variationId:i.matchedVariationIds[0],botId:Ie,badge:{pt:`${i.eco} • Bot`,en:`${i.eco} • Bot`},title:{pt:`Jogar ${i.name.pt} vs Coach`,en:`Play ${i.name.en} vs Coach`},reason:Te({pt:`Uma partida que começa nesta abertura, contra o Coach indicado para ${M} de rating.`,en:`A game that starts from this opening, against the Coach suggested for a ${M} rating.`},{pt:"Uma partida que começa nesta abertura, contra um dos Coaches.",en:"A game that starts from this opening, against one of the Coaches."})})}return l==null||l({pt:"Plano de treino pronto!",en:"Training plan ready!"},100),{version:Qs,sources:t,analyzedAt:new Date().toISOString(),calibratedElo:M,recommendedBotId:Ie,stats:ns,openingsWhite:ue,openingsBlack:Ne,priorityOpenings:ce,phaseDiagnostics:a,gamesSearched:g,mistakeDrills:T,recommendations:d,isDemo:u,demoId:v}}const Xt=new Js,ds=({pt:t,en:s})=>new Error(`${t}|${s}`);function He(t){const[s,n=s]=(t instanceof Error?t.message:String(t)).split("|");return{pt:s,en:n}}const Es=t=>({pt:t.map(({pt:s})=>s).join(" • "),en:t.map(({en:s})=>s).join(" • ")});function Yt(t,s){const n=s[t];return!n||!n.guided?"guided":n.plansTraps?"memory-drill":"plans-traps"}const fa=()=>{const{progress:t,startSession:s,startSparVsCoach:n,openRushWithFocus:c,openLabWithFocus:l,openOpeningsWithFocus:u,saveExternalProfileAnalysis:v,clearExternalProfileAnalysis:N,queueRealMistakesToReview:b}=As(),{openLesson:E,openOpening:k,status:y,dismissFailure:H}=Ws(),{lang:p,t:h,text:m}=zs(t.settings.language),o=t.externalProfile,O=o==null?void 0:o.calibratedElo,[B,j]=G.useState("online"),[$,L]=G.useState(""),[F,J]=G.useState(""),[se,ie]=G.useState(60),[P,oe]=G.useState("all"),[K,de]=G.useState(""),[me,ge]=G.useState(""),ce=G.useRef(null),[te,ue]=G.useState(!1),[Ne,X]=G.useState(0),[fe,z]=G.useState(null),[Y,w]=G.useState(null),[g,ve]=G.useState(null),[x,ke]=G.useState(null),[_,V]=G.useState("plan"),[T,ae]=G.useState("w"),[A,xe]=G.useState({}),Z=a=>{ke(a),window.setTimeout(()=>{ke(d=>d===a?null:d)},3200)},W=()=>(w(null),ve(null),ue(!0),Xt.begin()),ee=async(a,d,f,R)=>{if(f.length===0)throw ds(Ze.scoutNoGamesError);const Q=await Jt(d,f,t.openingMastery,{isDemo:R==null?void 0:R.isDemo,demoId:R==null?void 0:R.demoId,onProgress:(le,U)=>{z(le),X(U)}});if(!a.aborted){if(!v(Q,t.resetAt))throw ds(Ze.scoutErasedError);V("plan"),Q.openingsBlack.some(le=>Ke(le)==="priority-fix")&&!Q.openingsWhite.some(le=>Ke(le)==="priority-fix")?ae("b"):ae("w"),Z({pt:`Raio-X concluído: ${Q.stats.totalGames} partidas analisadas!`,en:`Scout complete: ${Q.stats.totalGames} games analyzed!`})}},pe=async a=>{a.preventDefault();const d=$.trim(),f=F.trim();if(!d&&!f){w(Ze.scoutMissingUserError);return}const R=W();X(5),z({pt:"Conectando às APIs públicas...",en:"Connecting to public APIs..."});try{const Q=[],le=[],U=[];let Oe;if(d)try{const ne=await kt(d,{maxGames:se,timeClass:P,onProgress:(Ae,$e)=>{z(Ae),X($e)}});Q.push(ne.summary),le.push(...ne.games),Oe=ne.notice}catch(ne){U.push(He(ne))}if(f)try{const ne=await Et(f,{maxGames:se,timeClass:P,onProgress:(Ae,$e)=>{z(Ae),X($e)}});Q.push(ne.summary),le.push(...ne.games)}catch(ne){U.push(He(ne))}if(le.length===0&&U.length>0)throw ds(Es(U));await ee(R,Q,le),ve(Oe??null),U.length>0&&w(Es(U))}catch(Q){w(He(Q))}finally{ue(!1)}},re=async a=>{if(a.preventDefault(),!K.trim()){w({pt:"Cole pelo menos uma partida PGN ou carregue um arquivo .pgn.",en:"Paste at least one PGN game or upload a .pgn file."});return}const d=W();X(15),z({pt:"Lendo partidas PGN...",en:"Parsing PGN games..."});try{await new Promise(R=>setTimeout(R,0));const f=Ms(K,{preferredPlayerName:me});await ee(d,[f.summary],f.games),ve(f.notice??null)}catch(f){w(He(f))}finally{ue(!1)}},M=async a=>{var f;const d=(f=a.target.files)==null?void 0:f[0];if(a.target.value="",!!d){w(null);try{de(await d.text()),Z({pt:`Arquivo ${d.name} carregado!`,en:`Loaded ${d.name}!`})}catch{w(Ze.fileUnreadable)}}},I=async a=>{const d=W();X(25),z({pt:"Carregando perfil demo offline...",en:"Loading offline demo profile..."});try{const{demo:f,sources:R,games:Q}=Tt(a);await ee(d,R,Q,{isDemo:!0,demoId:f.id})}catch(f){w(He(f))}finally{ue(!1)}},Te=(a,d)=>{const f=d??Yt(a,t.openingMastery);k(a,f)},Ie=a=>{a.length!==0&&s({mode:"practice",title:{pt:"Corrigir Erros das Partidas Reais",en:"Fix Real-Game Mistakes"},steps:a.map(d=>d.step),xpReward:Math.max(20,a.length*6)})},ns=a=>{switch(a.target){case"opening-stage":a.openingId&&Te(a.openingId,a.openingStage);return;case"opening-spar":case"coach-spar":n(a.openingId,a.botId??(o==null?void 0:o.recommendedBotId),a.variationId);return;case"game-mistakes":o!=null&&o.mistakeDrills.length&&Ie(o.mistakeDrills);return;case"lesson":a.lessonId&&E(a.lessonId);return;case"puzzle-rush":c(a.motif,a.rushTier??"all",a.reason);return;case"lab-drill":l({tab:"drills",drillId:a.drillId});return;case"lab-vision":l({tab:"vision",visionMode:a.visionMode??"hanging"});return}},Ve=G.useMemo(()=>{const a=new Map;for(const d of ms)a.set(d.id,d);return a},[]),ye=o?T==="w"?o.openingsWhite:o.openingsBlack:[],je=(a,d,f)=>{const R=a+d+f;return R<=0?null:e.jsxs("div",{className:"scout-wdl-bar","aria-label":`${a}W ${d}D ${f}L`,children:[e.jsx("span",{className:"wdl-w",style:{width:`${a/R*100}%`}}),e.jsx("span",{className:"wdl-d",style:{width:`${d/R*100}%`}}),e.jsx("span",{className:"wdl-l",style:{width:`${f/R*100}%`}})]})};return e.jsxs("div",{className:"scout-page",children:[e.jsxs("section",{className:"surface-card scout-hero-card",children:[e.jsxs("div",{className:"scout-hero-head",children:[e.jsxs("div",{className:"scout-hero-title-block",children:[e.jsxs("div",{className:"scout-kicker",children:[e.jsx(_s,{size:15}),e.jsx("span",{children:"Chess.com • Lichess • PGN"})]}),e.jsx("h1",{className:"scout-title",children:h("scoutTitle")}),e.jsx("p",{className:"scout-subtitle",children:h("scoutSubtitle")})]}),e.jsxs("div",{className:"scout-mode-switch",role:"tablist","aria-label":"Import mode",children:[e.jsxs("button",{type:"button",role:"tab","aria-selected":B==="online",className:`scout-mode-btn ${B==="online"?"is-active":""}`,onClick:()=>j("online"),children:[e.jsx(mt,{size:15}),e.jsx("span",{children:h("scoutModeOnline")})]}),e.jsxs("button",{type:"button",role:"tab","aria-selected":B==="pgn",className:`scout-mode-btn ${B==="pgn"?"is-active":""}`,onClick:()=>j("pgn"),children:[e.jsx(ks,{size:15}),e.jsx("span",{children:h("scoutModePgn")})]})]})]}),B==="online"?e.jsxs("form",{className:"scout-form",onSubmit:pe,children:[e.jsxs("div",{className:"scout-form-grid",children:[e.jsxs("label",{className:"scout-field",children:[e.jsx("span",{children:h("scoutChessComLabel")}),e.jsx("input",{type:"text",className:"scout-input",value:$,onChange:a=>L(a.target.value),placeholder:"ex: hikaru, rafael_br",autoComplete:"off"})]}),e.jsxs("label",{className:"scout-field",children:[e.jsx("span",{children:h("scoutLichessLabel")}),e.jsx("input",{type:"text",className:"scout-input",value:F,onChange:a=>J(a.target.value),placeholder:"ex: DrNykterstein",autoComplete:"off"})]}),e.jsxs("label",{className:"scout-field",children:[e.jsx("span",{children:h("scoutGameCountLabel")}),e.jsxs("select",{className:"scout-select",value:se,onChange:a=>ie(Number(a.target.value)),children:[e.jsx("option",{value:30,children:"30"}),e.jsx("option",{value:60,children:"60"}),e.jsx("option",{value:100,children:"100"})]})]}),e.jsxs("label",{className:"scout-field",children:[e.jsx("span",{children:h("scoutTimeControlLabel")}),e.jsxs("select",{className:"scout-select",value:P,onChange:a=>oe(a.target.value),children:[e.jsx("option",{value:"all",children:h("filterAll")}),e.jsx("option",{value:"rapid",children:"Rapid"}),e.jsx("option",{value:"blitz",children:"Blitz"}),e.jsx("option",{value:"bullet",children:"Bullet"}),e.jsx("option",{value:"classical",children:"Classical"})]})]})]}),e.jsx("div",{className:"scout-form-actions",children:e.jsxs("button",{type:"submit",className:"btn-3d btn-3d-primary scout-submit-btn",disabled:te,children:[te?e.jsx(Ns,{size:16,className:"spin"}):e.jsx(cs,{size:16}),e.jsx("span",{children:h("scoutAnalyzeBtn")})]})})]}):e.jsx("form",{className:"scout-form",onSubmit:re,children:e.jsxs("div",{className:"scout-form-grid is-pgn",children:[e.jsxs("label",{className:"scout-field scout-pgn-area-field",children:[e.jsx("span",{children:"PGN"}),e.jsx("textarea",{className:"scout-textarea mono",rows:5,value:K,onChange:a=>de(a.target.value),placeholder:h("scoutPgnPlaceholder")})]}),e.jsxs("div",{className:"scout-pgn-side-controls",children:[e.jsxs("label",{className:"scout-field",children:[e.jsx("span",{children:h("scoutPgnPlayerLabel")}),e.jsx("input",{type:"text",className:"scout-input",value:me,onChange:a=>ge(a.target.value),placeholder:"ex: Lucas_BR"})]}),e.jsxs("button",{type:"button",className:"btn-3d btn-3d-secondary",onClick:()=>{var a;return(a=ce.current)==null?void 0:a.click()},children:[e.jsx(nt,{size:15}),e.jsx("span",{children:h("scoutUploadPgnBtn")})]}),e.jsx("input",{ref:ce,type:"file",accept:".pgn,text/plain",style:{display:"none"},onChange:a=>void M(a)}),e.jsxs("button",{type:"submit",className:"btn-3d btn-3d-primary",disabled:te,children:[te?e.jsx(Ns,{size:16,className:"spin"}):e.jsx(cs,{size:16}),e.jsx("span",{children:h("scoutAnalyzePgnBtn")})]})]})]})}),te&&fe&&e.jsxs("div",{className:"scout-progress-box",role:"status","aria-live":"polite",children:[e.jsxs("div",{className:"scout-progress-head",children:[e.jsx("span",{children:m(fe)}),e.jsxs("span",{className:"mono",children:[Ne,"%"]})]}),e.jsx("div",{className:"progress-track",children:e.jsx("div",{className:"progress-fill",style:{width:`${Ne}%`}})})]}),Y&&e.jsxs("div",{className:"scout-error-banner",role:"alert",children:[e.jsxs("div",{className:"scout-error-text",children:[e.jsx(is,{size:17}),e.jsx("span",{children:m(Y)})]}),B==="online"&&e.jsxs("button",{type:"button",className:"btn-3d btn-3d-secondary scout-inline-btn",onClick:()=>{j("pgn"),w(null)},children:[e.jsx(ks,{size:14}),e.jsx("span",{children:h("scoutSwitchOfflinePgnBtn")})]})]}),g&&e.jsx("p",{className:"scout-notice",role:"status",children:m(g)}),t.scoutExpired&&!o&&e.jsx("p",{className:"scout-notice",children:p==="pt"?"As regras do Raio-X mudaram, e o relatório antigo não vale mais. Analise suas partidas de novo.":"The Scout has new rules, so your old report no longer applies. Analyze your games again."}),x&&e.jsxs("div",{className:"scout-toast-inline",role:"status",children:[e.jsx(Us,{size:15}),e.jsx("span",{children:m(x)})]}),e.jsxs("div",{className:"scout-demo-strip",children:[e.jsx("span",{className:"scout-demo-label",children:h("scoutDemoHeading")}),e.jsx("div",{className:"scout-demo-grid",children:hs.map(a=>e.jsxs("button",{type:"button",className:"scout-demo-card",disabled:te,onClick:()=>void I(a.id),children:[e.jsxs("div",{className:"scout-demo-top",children:[e.jsx("span",{className:"pill-badge",style:{fontSize:"0.68rem"},children:a.platformBadge}),e.jsx("span",{className:"mono scout-demo-rating",children:a.ratingLabel})]}),e.jsx("strong",{children:m(a.label)}),e.jsx("span",{children:m(a.subtitle)})]},a.id))})]})]}),o&&e.jsxs(e.Fragment,{children:[e.jsxs("section",{className:"surface-card scout-summary-card",children:[e.jsxs("div",{className:"scout-sources-row",children:[o.sources.map((a,d)=>e.jsxs("div",{className:"scout-source-pill",children:[e.jsx("span",{className:"scout-platform-tag",children:a.platform==="chesscom"?"Chess.com":a.platform==="lichess"?"Lichess":"PGN"}),e.jsx("strong",{children:a.username}),a.rapid&&e.jsxs("span",{className:"mono",children:["R:",a.rapid]}),a.blitz&&e.jsxs("span",{className:"mono",children:["B:",a.blitz]}),a.classical&&e.jsxs("span",{className:"mono",children:["C:",a.classical]})]},`${a.platform}-${a.username}-${d}`)),o.isDemo&&e.jsx("span",{className:"pill-badge",style:{color:"var(--accent-cyan)"},children:"Demo Offline"})]}),e.jsxs("div",{className:"scout-kpi-grid",children:[e.jsxs("div",{className:"scout-kpi-tile",children:[e.jsx("span",{className:"scout-kpi-val mono",children:o.stats.totalGames}),e.jsx("span",{className:"scout-kpi-lbl",children:p==="pt"?"Partidas":"Games"})]}),e.jsxs("div",{className:"scout-kpi-tile",children:[e.jsxs("span",{className:"scout-kpi-val mono",children:[o.stats.scorePct,"%"]}),e.jsx("span",{className:"scout-kpi-lbl",children:p==="pt"?`${o.stats.wins}V / ${o.stats.draws}E / ${o.stats.losses}D`:`${o.stats.wins}W / ${o.stats.draws}D / ${o.stats.losses}L`}),je(o.stats.wins,o.stats.draws,o.stats.losses)]}),e.jsxs("div",{className:"scout-kpi-tile",children:[e.jsxs("span",{className:"scout-kpi-val mono",children:[o.stats.whiteScorePct,"% / ",o.stats.blackScorePct,"%"]}),e.jsx("span",{className:"scout-kpi-lbl",children:p==="pt"?"Brancas / Pretas":"White / Black"})]}),(o.stats.avgAccuracy??O)!==void 0&&e.jsxs("div",{className:"scout-kpi-tile",children:[e.jsx("span",{className:"scout-kpi-val mono",children:o.stats.avgAccuracy!==void 0?`${o.stats.avgAccuracy}%`:`${O}`}),e.jsx("span",{className:"scout-kpi-lbl",children:o.stats.avgAccuracy!==void 0?p==="pt"?"Precisão Média":"Avg Accuracy":p==="pt"?"Elo nas partidas":"Rating in games"})]})]}),e.jsxs("div",{className:"scout-summary-actions",children:[e.jsxs("button",{type:"button",className:"btn-3d btn-3d-secondary scout-inline-btn",onClick:()=>u({onlyMyRepertoire:!0}),children:[e.jsx(Ye,{size:15}),e.jsxs("span",{children:[h("scoutMyRepertoireFilter")," (",o.openingsWhite.length+o.openingsBlack.length,")"]})]}),e.jsxs("button",{type:"button",className:"btn-3d btn-3d-danger scout-inline-btn",onClick:()=>{N(),xe({})},children:[e.jsx(it,{size:14}),e.jsx("span",{children:h("scoutClearBtn")})]})]})]}),e.jsx("div",{className:"scout-tabs-row",role:"tablist","aria-label":"Scout report sections",children:[{id:"plan",label:h("scoutTabPlan"),icon:e.jsx(cs,{size:15})},{id:"openings",label:`${h("scoutTabOpenings")} (${o.openingsWhite.length+o.openingsBlack.length})`,icon:e.jsx(Ye,{size:15})},{id:"mistakes",label:`${h("scoutTabMistakes")} (${o.mistakeDrills.length})`,icon:e.jsx(is,{size:15})},{id:"stats",label:h("scoutTabStats"),icon:e.jsx(rt,{size:15})}].map(a=>e.jsxs("button",{type:"button",role:"tab","aria-selected":_===a.id,className:`scout-tab-btn ${_===a.id?"is-active":""}`,onClick:()=>V(a.id),children:[a.icon,e.jsx("span",{children:a.label})]},a.id))}),_==="plan"&&e.jsxs("div",{className:"scout-tab-content",children:[e.jsx("div",{className:"scout-phase-grid",children:o.phaseDiagnostics.map(a=>e.jsxs("article",{className:"surface-card scout-phase-card",children:[e.jsx("strong",{children:m(a.label)}),e.jsx("span",{className:"scout-phase-metric mono",children:m(a.metricLabel)})]},a.id))}),e.jsx("div",{className:"scout-recs-grid",children:o.recommendations.map(a=>{const d=a.target==="opening-stage"?Ye:a.target==="opening-spar"||a.target==="coach-spar"?ys:a.target==="game-mistakes"?is:a.target==="lesson"?Gs:a.target==="puzzle-rush"?Fs:Ks;return e.jsxs("article",{className:"surface-card scout-rec-card",children:[e.jsxs("div",{className:"scout-rec-top",children:[e.jsxs("span",{className:"pill-badge scout-rec-priority mono",children:["#",a.priority]}),e.jsx("span",{className:"pill-badge",children:m(a.badge)})]}),e.jsxs("div",{className:"scout-rec-body",children:[e.jsx(d,{size:18,className:"scout-rec-icon"}),e.jsxs("div",{children:[e.jsx("strong",{children:m(a.title)}),e.jsx("p",{children:m(a.reason)})]})]}),e.jsxs("button",{type:"button",className:"btn-3d btn-3d-primary scout-rec-cta",onClick:()=>ns(a),children:[e.jsx(es,{size:14,fill:"currentColor"}),e.jsx("span",{children:p==="pt"?"Iniciar Treino":"Start Training"})]})]},a.id)})})]}),_==="openings"&&e.jsxs("div",{className:"scout-tab-content",children:[e.jsxs("div",{className:"surface-card scout-openings-toolbar",children:[e.jsxs("div",{className:"filter-seg-group",role:"group","aria-label":"Repertoire side",children:[e.jsxs("button",{type:"button",className:`filter-seg-btn ${T==="w"?"is-active":""}`,onClick:()=>ae("w"),children:[e.jsx("span",{className:"color-swatch-dot is-white"}),e.jsxs("span",{children:[h("filterWhite")," (",o.openingsWhite.length,")"]})]}),e.jsxs("button",{type:"button",className:`filter-seg-btn ${T==="b"?"is-active":""}`,onClick:()=>ae("b"),children:[e.jsx("span",{className:"color-swatch-dot is-black"}),e.jsxs("span",{children:[h("filterBlack")," (",o.openingsBlack.length,")"]})]})]}),e.jsxs("div",{className:"scout-black-vs-strip mono",children:[e.jsxs("span",{children:[p==="pt"?"Pretas vs 1.e4:":"Black vs 1.e4:"," ",e.jsxs("strong",{children:[o.stats.blackVsE4.scorePct,"%"]})," (",o.stats.blackVsE4.games,")"]}),e.jsx("span",{children:"•"}),e.jsxs("span",{children:[p==="pt"?"Pretas vs 1.d4:":"Black vs 1.d4:"," ",e.jsxs("strong",{children:[o.stats.blackVsD4.scorePct,"%"]})," (",o.stats.blackVsD4.games,")"]})]})]}),ye.length===0?e.jsx("div",{className:"surface-card scout-empty-box",children:e.jsx("p",{children:p==="pt"?"Nenhuma abertura catalogada para essa cor nesta amostra.":"No catalogued openings matched for this color in this sample."})}):e.jsx("div",{className:"scout-openings-grid",children:ye.map(a=>{var Q;const d=Ve.get(a.openingId),f=((Q=t.openingMastery[a.openingId])==null?void 0:Q.masteryPct)??0,R=Ke(a);return e.jsxs("article",{className:"surface-card scout-opening-card",children:[e.jsxs("div",{className:"scout-opening-main",children:[d&&e.jsx("div",{className:"scout-opening-board",children:e.jsx(Cs,{fen:d.previewFen,orientation:d.color,boardTheme:t.settings.boardTheme,pieceSet:t.settings.pieceSet})}),e.jsxs("div",{className:"scout-opening-meta",children:[e.jsxs("div",{className:"scout-opening-badges",children:[e.jsx("span",{className:"eco-pill",children:a.eco}),e.jsx("span",{className:`scout-status-badge is-${R}`,children:m(Ys[R])}),e.jsxs("span",{className:"mono scout-opening-games",children:[a.games," ",p==="pt"?"jg":"gm"," • ",a.scorePct,"%"]})]}),e.jsx("strong",{className:"scout-opening-name",children:m(a.name)}),je(a.wins,a.draws,a.losses),e.jsx("p",{className:"scout-opening-reason",children:m(Os(a))}),e.jsxs("div",{className:"scout-mastery-row mono",children:[e.jsxs("span",{children:[h("masteryLabel"),": ",f,"%"]}),e.jsx("div",{className:"progress-track",children:e.jsx("div",{className:"progress-fill",style:{width:`${f}%`}})})]})]})]}),e.jsxs("div",{className:"scout-opening-actions",children:[e.jsxs("button",{type:"button",className:"btn-3d btn-3d-primary scout-inline-btn",onClick:()=>Te(a.openingId),children:[e.jsx(es,{size:13,fill:"currentColor"}),e.jsx("span",{children:h("scoutTrainNextStageBtn")})]}),e.jsxs("button",{type:"button",className:"btn-3d btn-3d-secondary scout-inline-btn",onClick:()=>n(a.openingId,o.recommendedBotId,a.matchedVariationIds[0]),children:[e.jsx(ys,{size:13}),e.jsx("span",{children:h("practiceVsCoachBtn")})]}),e.jsxs("button",{type:"button",className:"btn-3d btn-3d-secondary scout-inline-btn",onClick:()=>u({searchQuery:a.eco,color:a.color}),children:[e.jsx(Ye,{size:13}),e.jsx("span",{children:h("scoutViewInAcademyBtn")})]})]})]},`${a.color}-${a.openingId}`)})})]}),_==="mistakes"&&e.jsxs("div",{className:"scout-tab-content",children:[e.jsxs("div",{className:"surface-card scout-mistakes-bar",children:[e.jsxs("div",{children:[e.jsx("strong",{children:p==="pt"?`${o.mistakeDrills.length} erros críticos extraídos`:`${o.mistakeDrills.length} critical mistakes extracted`}),e.jsx("p",{children:p==="pt"?"Treine direto nas suas posições ou envie todas para a Revisão.":"Train straight from your own positions or send them all to Review."})]}),e.jsxs("div",{className:"scout-mistakes-actions",children:[e.jsxs("button",{type:"button",className:"btn-3d btn-3d-primary scout-inline-btn",disabled:o.mistakeDrills.length===0,onClick:()=>Ie(o.mistakeDrills),children:[e.jsx(es,{size:14,fill:"currentColor"}),e.jsxs("span",{children:[h("scoutTrainAllMistakesBtn")," (",o.mistakeDrills.length,")"]})]}),e.jsxs("button",{type:"button",className:"btn-3d btn-3d-secondary scout-inline-btn",disabled:o.mistakeDrills.length===0,onClick:()=>{const a=qs(t,o.mistakeDrills).length;b(o.mistakeDrills),Z(a>0?{pt:`${a===1?"1 erro foi":`${a} erros foram`} para a Revisão.`,en:`${a===1?"1 mistake":`${a} mistakes`} sent to Review.`}:{pt:"Esses erros já estão na sua Revisão.",en:"These mistakes are already in your Review."})},children:[e.jsx(Vs,{size:14}),e.jsx("span",{children:h("scoutSendToReviewBtn")})]})]})]}),o.mistakeDrills.length===0?e.jsx("div",{className:"surface-card scout-empty-box",children:e.jsx("p",{children:p==="pt"?`Não encontrei erros grandes ${o.gamesSearched===1?"na partida":`nas ${o.gamesSearched} partidas`} em que procurei. A busca é rápida e deixa passar erros, então isso ainda diz pouco.`:`I found no big mistakes in the ${o.gamesSearched===1?"game":`${o.gamesSearched} games`} I searched. The search is quick and misses some, so this does not say much yet.`})}):e.jsx("div",{className:"scout-mistakes-grid",children:o.mistakeDrills.map(a=>{const d=!!A[a.id],f=ts(a.playedSan,p),R=ts(a.bestSan,p);return e.jsxs("article",{className:"surface-card scout-mistake-card",children:[e.jsxs("div",{className:"scout-mistake-top",children:[e.jsx("div",{className:"scout-mistake-board",children:e.jsx(Cs,{fen:a.fen,orientation:a.orientation,boardTheme:t.settings.boardTheme,pieceSet:t.settings.pieceSet})}),e.jsxs("div",{className:"scout-mistake-meta",children:[e.jsxs("div",{className:"scout-opening-badges",children:[e.jsx("span",{className:"pill-badge mono",children:p==="pt"?`l. ${a.moveNumber}`:`m. ${a.moveNumber}`}),e.jsx("span",{className:"pill-badge",children:a.phase==="opening"?h("catOpening"):a.phase==="endgame"?h("catEndgame"):p==="pt"?"Meio-Jogo":"Middlegame"})]}),e.jsxs("strong",{children:["vs ",a.opponentName]}),e.jsxs("span",{className:"scout-mistake-played mono",children:[p==="pt"?"Jogado:":"Played:"," ",e.jsx("span",{className:"is-blunder",children:f})]}),d&&e.jsxs("span",{className:"scout-mistake-best mono",children:[p==="pt"?"Melhor:":"Best:"," ",e.jsx("span",{className:"is-best",children:R})]})]})]}),e.jsxs("div",{className:"scout-opening-actions",children:[e.jsxs("button",{type:"button",className:"btn-3d btn-3d-primary scout-inline-btn",onClick:()=>Ie([a]),children:[e.jsx(es,{size:13,fill:"currentColor"}),e.jsx("span",{children:h("scoutPracticePositionBtn")})]}),e.jsxs("button",{type:"button",className:"btn-3d btn-3d-secondary scout-inline-btn",onClick:()=>xe(Q=>({...Q,[a.id]:!Q[a.id]})),children:[d?e.jsx(Zs,{size:13}):e.jsx(ot,{size:13}),e.jsx("span",{children:d?p==="pt"?"Ocultar":"Hide":p==="pt"?"Ver Lance":"Reveal"})]})]})]},a.id)})})]}),_==="stats"&&e.jsxs("div",{className:"scout-stats-grid",children:[e.jsxs("article",{className:"surface-card scout-stat-panel",children:[e.jsx("h3",{children:p==="pt"?"Desempenho por Cor":"Performance by Color"}),e.jsxs("div",{className:"scout-split-row",children:[e.jsx("span",{children:h("filterWhite")}),e.jsxs("span",{className:"mono",children:[p==="pt"?`${o.stats.whiteWins}V / ${o.stats.whiteDraws}E / ${o.stats.whiteLosses}D`:`${o.stats.whiteWins}W / ${o.stats.whiteDraws}D / ${o.stats.whiteLosses}L`," ","(",o.stats.whiteScorePct,"%)"]})]}),je(o.stats.whiteWins,o.stats.whiteDraws,o.stats.whiteLosses),e.jsxs("div",{className:"scout-split-row",style:{marginTop:10},children:[e.jsx("span",{children:h("filterBlack")}),e.jsxs("span",{className:"mono",children:[p==="pt"?`${o.stats.blackWins}V / ${o.stats.blackDraws}E / ${o.stats.blackLosses}D`:`${o.stats.blackWins}W / ${o.stats.blackDraws}D / ${o.stats.blackLosses}L`," ","(",o.stats.blackScorePct,"%)"]})]}),je(o.stats.blackWins,o.stats.blackDraws,o.stats.blackLosses)]}),e.jsxs("article",{className:"surface-card scout-stat-panel",children:[e.jsx("h3",{children:p==="pt"?"Ritmos de Jogo":"Time Controls"}),e.jsx("div",{className:"scout-tc-list",children:Object.entries(o.stats.byTimeClass).filter(([,a])=>a.games>0).map(([a,d])=>e.jsxs("div",{className:"scout-tc-item",children:[e.jsxs("div",{className:"scout-split-row",children:[e.jsx("span",{style:{textTransform:"capitalize"},children:a}),e.jsxs("span",{className:"mono",children:[d.games," • ",d.scorePct,"%"]})]}),je(d.wins,d.draws,d.losses)]},a))})]}),e.jsxs("article",{className:"surface-card scout-stat-panel",children:[e.jsx("h3",{children:p==="pt"?"Desfechos das Partidas":"Game Terminations"}),e.jsxs("div",{className:"scout-term-grid mono",children:[e.jsxs("div",{children:[e.jsx("span",{children:p==="pt"?"Mate (V/D)":"Mate (W/L)"}),e.jsxs("strong",{children:[o.stats.terminations.checkmateWon," /"," ",o.stats.terminations.checkmateLost]})]}),e.jsxs("div",{children:[e.jsx("span",{children:p==="pt"?"Abandono (V/D)":"Resign (W/L)"}),e.jsxs("strong",{children:[o.stats.terminations.resignWon," /"," ",o.stats.terminations.resignLost]})]}),e.jsxs("div",{children:[e.jsx("span",{children:p==="pt"?"Tempo (V/D)":"Timeout (W/L)"}),e.jsxs("strong",{children:[o.stats.terminations.timeoutWon," /"," ",o.stats.terminations.timeoutLost]})]}),e.jsxs("div",{children:[e.jsx("span",{children:p==="pt"?"Empates":"Draws"}),e.jsx("strong",{children:o.stats.terminations.draws})]})]})]}),e.jsxs("article",{className:"surface-card scout-stat-panel",children:[e.jsx("h3",{children:p==="pt"?"Conversão em Finais":"Endgame Conversion"}),e.jsxs("div",{className:"scout-endgame-summary",children:[e.jsx("span",{className:"scout-kpi-val mono",children:o.stats.endgameGames>0?`${o.stats.endgameScorePct}%`:"—"}),e.jsx("p",{children:p==="pt"?`${o.stats.endgameGames} partida(s) chegaram a 28+ lances. Duração média: ${Math.round(o.stats.avgPlies/2)} lances.`:`${o.stats.endgameGames} game(s) reached move 28+. Average game length: ${Math.round(o.stats.avgPlies/2)} moves.`})]})]})]})]}),e.jsx(Hs,{lang:p,status:y,onClose:H})]})};export{fa as ProfileScoutPage};
