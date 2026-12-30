import{c as fs,I as Qs,T as as,u as As,a as Ws,b as zs,r as G,j as e,A as _s,k as Ns,C as Us,B as Ze,S as ys,f as Gs,Z as Fs,g as Ks,P as es,R as Vs,L as qs,U as ss,J as Hs}from"./index-Bc08USk3.js";import{OPENINGS as us}from"./openings-ByOYl61u.js";import{C as Re,D as Bs,m as Js,a as Xs}from"./chessRules-BwhOPpM2.js";import{u as Ys,a as Os,o as Ve,T as os,O as Zs}from"./openingVerdict-ScIVCoIG.js";import{l as ns}from"./san-ETSiH_ib.js";import{E as ws,T as et,b as st}from"./trainingLab-jIzirWHI.js";import{e as Fe}from"./fallbackEngine-CX0xeAL4.js";import{matchGameToOpening as tt,bookMovesOf as at}from"./openingMatcher-BGgawV2l.js";import{B as cs,w as ps}from"./winChance-D8w-lSEh.js";import{M as Cs}from"./InteractiveBoard-CJJY6R2C.js";import{S as rs}from"./sparkles-BDOvFZM8.js";import{U as nt,T as it}from"./upload-DKGQqHKh.js";import{E as ot}from"./eye-CG5p16QK.js";import"./answerKey-ByPH7xPf.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ct=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]],rt=fs("chart-column",ct);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lt=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],ks=fs("file-text",lt);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dt=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],mt=fs("globe",dt);function $s(t){const s=(t??"").trim();return s==="1-0"||s==="0-1"||s==="1/2-1/2"?s:void 0}const ut=new Set(["bullet","blitz","rapid","classical","daily"]);function vs(t){const s=(t??"").toLowerCase();return s.includes("bullet")||s.includes("ultrabullet")?"bullet":s.includes("blitz")?"blitz":s.includes("rapid")?"rapid":s.includes("classical")?"classical":s.includes("daily")||s.includes("correspondence")?"daily":"other"}function pt(t){const s=(t.TimeControl??"").trim();if(/^1\/\d+$/.test(s))return"daily";const n=/^(?:\d+\/)?(\d+)(?:\+(\d+))?/.exec(s);if(!n)return;const o=Number(n[1])+40*Number(n[2]??0);return o<180?"bullet":/chess\.com/i.test(t.Site??"")?o<600?"blitz":"rapid":o<480?"blitz":o<1500?"rapid":"classical"}function hs(t){return t.toLowerCase().normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").split(/[^\p{L}\p{N}]+/u).filter(Boolean)}const is=t=>hs(t).sort().join(" ");function ht(t,s){const n=hs(t),o=hs(s);return o.length===0?0:is(t)===is(s)?3:o.every(l=>n.includes(l))?2:n.join("").includes(o.join(""))?1:0}function gt(t,s){const n=new Map;for(const{headers:o}of t)for(const l of[o.White??"",o.Black??""]){const m=is(l);if(!m)continue;const f=n.get(m)??{key:m,name:l.trim(),games:0,match:s?ht(l,s):1};f.games+=1,n.set(m,f)}return[...n.values()].filter(({match:o})=>o>0).sort((o,l)=>l.match-o.match||l.games-o.games)}function Ss(t){if(!t)return;const s=t.slice(t.lastIndexOf("/")+1);let n;try{n=decodeURIComponent(s)}catch{return}const o=n.replace(/\.+$/,"").replace(/[-_]+/g," ").replace(/\s+/g," ").trim();return o.length>0?o:void 0}function ft(t){const s=t.trim();if(!s)return;if(s.startsWith("#")){const o=Number.parseInt(s.slice(1),10);return!Number.isFinite(o)||o===0?void 0:o>0?1e5-Math.min(99,o):-1e5+Math.min(99,Math.abs(o))}const n=Number.parseFloat(s);if(Number.isFinite(n))return Math.round(n*100)}function vt(t){const s={},n=/\[([A-Za-z0-9_]+)\s+"((?:\\.|[^"\\])*)"\]/g;let o;for(;(o=n.exec(t))!==null;)s[o[1]]=o[2].replace(/\\"/g,'"').replace(/\\\\/g,"\\");return s}function xt(t){let s;const n=[];let o=0,l=0;const m=t.length;for(;o<m;){const d=t[o];if(d===";"){for(;o<m&&t[o]!==`
`;)o+=1;continue}if(d==="{"){const R=o+1;let O=R;for(;O<m&&t[O]!=="}";)O+=1;if(l===0){const q=t.slice(R,O),F=/\[%eval\s+(#?[+-]?\d+(?:\.\d+)?)(?:,\d+)?\]/.exec(q);F&&n.push({type:"eval",value:F[1]})}o=O+1;continue}if(d==="("){l+=1,o+=1;continue}if(d===")"){l>0&&(l-=1),o+=1;continue}if(l>0){o+=1;continue}if(/\s/.test(d)){o+=1;continue}const g=o;for(;o<m&&!/[\s{}();]/.test(t[o]);)o+=1;const c=t.slice(g,o);if(!c)continue;const B=$s(c);if(B){s=B;continue}if(c==="*")continue;const w=c.replace(/^\d+(?:[.…]+|$)/,"").replace(/(?:[!?]+|\$\d+|e\.p\.)+$/,"");w&&n.push({type:"move",value:w})}const f=new Re,b=[],N=[];let j=!1;for(const d of n){if(d.type==="eval"){const g=ft(d.value);g!==void 0&&b.length>0&&(N[b.length-1]=g,j=!0);continue}try{const g=f.move(d.value,{strict:!1});if(!g)break;b.push(`${g.from}${g.to}${g.promotion??""}`),N.push(void 0)}catch{break}}const k=f.isCheckmate();let y;k?y=f.turn()==="w"?"0-1":"1-0":(f.isStalemate()||f.isInsufficientMaterial())&&(y="1/2-1/2");const V={movesUci:b,writtenResult:s,boardResult:y,endsInMate:k};if(!j)return V;const U=[];let h=0;for(let d=0;d<b.length;d+=1){const g=N[d];g!==void 0?(h=g,U.push(g)):U.push(h)}return{...V,cloudEvalsCp:U}}const bt=/^\[[A-Za-z0-9_]+\s+".*"\]$/;function Ls(t){const s=[];for(const n of t.split(/\r\n?|\n/)){const o=bt.test(n.trim());let l=s[s.length-1];(!l||o&&l.body.length>0)&&(l={headers:[],body:[]},s.push(l)),o?l.headers.push(n.trim()):n.trim()&&l.body.push(n)}return s.map(({headers:n,body:o})=>({headers:vt(n.join(`
`)),movetext:o.join(`
`)})).filter(({movetext:n})=>/[a-h][1-8]/.test(n))}function Ps({Variant:t="Standard",FEN:s=Bs}){const n=o=>o.trim().split(/\s+/).slice(0,4).join(" ");return/^(?:standard|chess)$/i.test(t.trim())&&n(s)===n(Bs)}function Ts({headers:t,movetext:s}){const n=xt(s);return n.movesUci.length<2?null:{headers:t,...n}}const Nt=[[/by checkmate/i,"checkmate"],[/won on time|time forfeit/i,"timeout"],[/by resignation/i,"resign"],[/game abandoned|^abandoned$/i,"abandoned"]];function yt({headers:{Termination:t=""},endsInMate:s},n){var o;return n==="draw"?/by stalemate/i.test(t)?"stalemate":"draw":s?"checkmate":((o=Nt.find(([l])=>l.test(t.trim())))==null?void 0:o[1])??"unknown"}function Bt(t){const s=(t??"").toLowerCase();return s==="win"?{result:"win",termination:"unknown"}:s==="agreed"||s==="stalemate"||s==="repetition"||s==="insufficient"||s==="50move"||s==="timevsinsufficient"?{result:"draw",termination:s==="stalemate"?"stalemate":"draw"}:s==="checkmated"?{result:"loss",termination:"checkmate"}:s==="timeout"?{result:"loss",termination:"timeout"}:s==="resigned"?{result:"loss",termination:"resign"}:s==="abandoned"?{result:"loss",termination:"abandoned"}:{result:"loss",termination:"unknown"}}function wt(t){const s=(t??"").toLowerCase();return s==="checkmated"?"checkmate":s==="timeout"?"timeout":s==="resigned"?"resign":s==="abandoned"?"abandoned":"unknown"}function xs(t){if(typeof t=="number"&&Number.isFinite(t)){const s=t>1e12?t:t*1e3;return new Date(s).toISOString()}if(typeof t=="string"&&t.trim()){const s=t.trim().replace(/\./g,"-"),n=Date.parse(s);if(Number.isFinite(n))return new Date(n).toISOString()}return new Date().toISOString()}function Ye(t,s,n){return s===404?new Error(`${t}: usuário "${n}" não encontrado (404).|${t}: user "${n}" not found (404).`):s===429?new Error(`${t}: limite temporário de requisições (429). Aguarde alguns segundos.|${t}: rate limit hit (429). Please wait a few seconds.`):new Error(`${t}: erro HTTP ${s} ao buscar perfil.|${t}: HTTP ${s} while fetching profile.`)}const Is=t=>new Error(`O ${t} não respondeu. Confira a internet e tente de novo em um minuto.|${t} did not respond. Check your connection and try again in a minute.`);function Ds(t,s){return async(n,o)=>{try{const l=await s(n,o);if(!l.ok)return l;const m=await l.text();if(m.trimStart().startsWith("<"))throw new Error("Página no lugar dos dados");return new Response(m,{status:l.status})}catch{throw Is(t)}}}async function ts(t,s){try{return await s.json()}catch{throw Is(t)}}const Ct=(t,s)=>{const n=t===1?"um dos meses":`${t} dos ${s} meses`,o=t===1?"one of the months":`${t} of the ${s} months`;return{pt:`O Chess.com não entregou as partidas de ${n}. A análise usa as outras.`,en:`Chess.com did not deliver the games of ${o}. The analysis uses the others.`}};async function kt(t,s={}){var R,O,q,F,ce,H,z,J,Y,re,ue,pe,le,ve,se,he,ge,Z,te;const n=t.trim().toLowerCase();if(!n)throw new Error("Usuário Chess.com inválido.|Invalid Chess.com username.");const o=Ds("Chess.com",s.fetchImpl??fetch),l=Math.max(1,Math.min(200,s.maxGames??60)),m=s.timeClass??"all",f={method:"GET",headers:{Accept:"application/json"}};(R=s.onProgress)==null||R.call(s,{pt:`Buscando perfil Chess.com de ${n}...`,en:`Fetching Chess.com profile for ${n}...`},8);const b=await o(`https://api.chess.com/pub/player/${encodeURIComponent(n)}`,f);if(!b.ok)throw Ye("Chess.com",b.status,n);const N=await ts("Chess.com",b),j=(N.username??n).trim();let k,y,V,U,h;try{const D=await o(`https://api.chess.com/pub/player/${encodeURIComponent(n)}/stats`,f);if(D.ok){const _=await D.json();k=(q=(O=_.chess_rapid)==null?void 0:O.last)==null?void 0:q.rating,y=(ce=(F=_.chess_blitz)==null?void 0:F.last)==null?void 0:ce.rating,V=(z=(H=_.chess_bullet)==null?void 0:H.last)==null?void 0:z.rating,U=(Y=(J=_.chess_daily)==null?void 0:J.last)==null?void 0:Y.rating,h=(ue=(re=_.tactics)==null?void 0:re.highest)==null?void 0:ue.rating}}catch{}(pe=s.onProgress)==null||pe.call(s,{pt:"Carregando arquivos de partidas do Chess.com...",en:"Loading Chess.com game archives..."},18);const d=await o(`https://api.chess.com/pub/player/${encodeURIComponent(n)}/games/archives`,f);if(!d.ok)throw Ye("Chess.com",d.status,n);const g=await ts("Chess.com",d),c=Array.isArray(g.archives)?g.archives.slice(-4).reverse():[],B=[],w=[];for(let D=0;D<c.length&&B.length<l;D+=1){const _=c[D];(le=s.onProgress)==null||le.call(s,{pt:`Baixando partidas Chess.com (${B.length}/${l})...`,en:`Downloading Chess.com games (${B.length}/${l})...`},20+Math.round((D+1)/Math.max(1,c.length)*22));let p;try{const v=await o(_,f);if(!v.ok)throw Ye("Chess.com",v.status,n);p=await ts("Chess.com",v)}catch(v){w.push(v);continue}const be=Array.isArray(p==null?void 0:p.games)?[...p.games].reverse():[];for(const v of be){if(B.length>=l)break;if(v.rules&&v.rules!=="chess")continue;const Ce=vs(v.time_class);if(m!=="all"&&Ce!==m||!v.pgn)continue;const[ae]=Ls(v.pgn);if(!ae||!Ps(ae.headers))continue;const P=Ts(ae);if(!P)continue;const M=(((ve=v.white)==null?void 0:ve.username)??P.headers.White??"").trim(),ne=(((se=v.black)==null?void 0:se.username)??P.headers.Black??"").trim(),$=M.toLowerCase()===n||ne.toLowerCase()!==n,Ne=$?"w":"b",ee=$?v.white:v.black,Q=$?v.black:v.white,X=Bt(ee==null?void 0:ee.result),ie=X.result==="win"?wt(Q==null?void 0:Q.result):X.termination,de=((he=P.headers.ECO)==null?void 0:he.trim())||void 0,A=((ge=P.headers.Opening)==null?void 0:ge.trim())||Ss(P.headers.ECOUrl),T=$?(Z=v.accuracies)==null?void 0:Z.white:(te=v.accuracies)==null?void 0:te.black;B.push({id:v.uuid||v.url||`cc-${v.end_time??B.length}-${B.length}`,platform:"chesscom",url:v.url,playedAt:xs(v.end_time??P.headers.Date),timeClass:Ce,rated:!!v.rated,playerColor:Ne,opponentName:($?ne:M)||"Opponent",opponentRating:Q==null?void 0:Q.rating,playerRating:ee==null?void 0:ee.rating,result:X.result,termination:ie,eco:de,openingName:A,playerAccuracy:typeof T=="number"&&Number.isFinite(T)?Math.round(T*10)/10:void 0,movesUci:P.movesUci,cloudEvalsCp:P.cloudEvalsCp})}}if(B.length===0&&w.length>0)throw w[0];return{notice:w.length>0?Ct(w.length,c.length):void 0,summary:{platform:"chesscom",username:j,profileUrl:N.url||`https://www.chess.com/member/${encodeURIComponent(j)}`,rapid:k,blitz:y,bullet:V,daily:U,puzzleRating:h,totalGamesAnalyzed:B.length,fetchedAt:new Date().toISOString()},games:B}}const jt=new Set(["created","started","aborted","noStart","unknownFinish"]);function Rt(t,s){const n=(t??"").toLowerCase();return s==="draw"?n==="stalemate"?"stalemate":"draw":n==="mate"?"checkmate":n==="resign"?"resign":n==="outoftime"?"timeout":["timeout","cheat","nostart"].includes(n)?"abandoned":"unknown"}const Me=t=>(t==null?void 0:t.games)===0||t==null?void 0:t.rating;async function Et(t,s={}){var c,B,w,R,O,q,F,ce,H,z,J,Y,re,ue,pe,le,ve,se,he,ge,Z,te,D;const n=t.trim();if(!n)throw new Error("Usuário Lichess inválido.|Invalid Lichess username.");const o=Ds("Lichess",s.fetchImpl??fetch),l=Math.max(1,Math.min(200,s.maxGames??60)),m=s.timeClass??"all";(c=s.onProgress)==null||c.call(s,{pt:`Buscando perfil Lichess de ${n}...`,en:`Fetching Lichess profile for ${n}...`},12);const f=await o(`https://lichess.org/api/user/${encodeURIComponent(n)}`,{method:"GET",headers:{Accept:"application/json"}});if(!f.ok)throw Ye("Lichess",f.status,n);const b=await ts("Lichess",f),N=(b.username??n).trim(),j=N.toLowerCase(),k=b.perfs??{};let y="bullet,blitz,rapid,classical,correspondence";m!=="all"&&ut.has(m)&&(y=m==="daily"?"correspondence":m),(B=s.onProgress)==null||B.call(s,{pt:`Baixando partidas Lichess (máx. ${l})...`,en:`Downloading Lichess games (max ${l})...`},28);const V=`https://lichess.org/api/games/user/${encodeURIComponent(N)}?max=${l}&opening=true&evals=true&accuracy=true&pgnInJson=false&perfType=${y}`,U=await o(V,{method:"GET",headers:{Accept:"application/x-ndjson"}});if(!U.ok)throw Ye("Lichess",U.status,n);const d=(await U.text()).split(`
`).map(_=>_.trim()).filter(_=>_.length>0),g=[];for(const _ of d){if(g.length>=l)break;let p;try{p=JSON.parse(_)}catch{continue}if(p.variant&&p.variant!=="standard")continue;const be=vs(p.speed);if(m!=="all"&&be!==m||!p.winner&&jt.has(p.status??""))continue;const v=(p.moves??"").trim().split(/\s+/).filter(Boolean);if(v.length<2)continue;const Ce=new Re,ae=[];for(const de of v)try{const A=Ce.move(de,{strict:!1});if(!A)break;ae.push(`${A.from}${A.to}${A.promotion??""}`)}catch{break}if(ae.length<2)continue;const P=(((O=(R=(w=p.players)==null?void 0:w.white)==null?void 0:R.user)==null?void 0:O.id)??((ce=(F=(q=p.players)==null?void 0:q.white)==null?void 0:F.user)==null?void 0:ce.name)??"").toLowerCase(),M=(((J=(z=(H=p.players)==null?void 0:H.black)==null?void 0:z.user)==null?void 0:J.id)??((ue=(re=(Y=p.players)==null?void 0:Y.black)==null?void 0:re.user)==null?void 0:ue.name)??"").toLowerCase(),ne=P===j||M!==j,$=ne?"w":"b";let Ne="draw";p.winner==="white"?Ne=ne?"win":"loss":p.winner==="black"&&(Ne=ne?"loss":"win");let ee;if(Array.isArray(p.analysis)&&p.analysis.length>0){let de=0;ee=[];for(let A=0;A<ae.length;A+=1){const T=p.analysis[A];T&&typeof T.eval=="number"&&Number.isFinite(T.eval)?de=Math.round(T.eval):T&&typeof T.mate=="number"&&Number.isFinite(T.mate)&&(de=T.mate>0?1e5-Math.min(99,T.mate):-1e5+Math.min(99,Math.abs(T.mate))),ee.push(de)}}const Q=ne?(pe=p.players)==null?void 0:pe.black:(le=p.players)==null?void 0:le.white,X=ne?(ve=p.players)==null?void 0:ve.white:(se=p.players)==null?void 0:se.black,ie=(he=X==null?void 0:X.analysis)==null?void 0:he.accuracy;g.push({id:p.id?`li-${p.id}`:`li-${g.length}`,platform:"lichess",url:p.id?`https://lichess.org/${p.id}`:void 0,playedAt:xs(p.lastMoveAt??p.createdAt),timeClass:be,rated:!!p.rated,playerColor:$,opponentName:((ge=Q==null?void 0:Q.user)==null?void 0:ge.name)||"Opponent",opponentRating:Q==null?void 0:Q.rating,playerRating:Me({rating:X==null?void 0:X.rating,games:(Z=k[p.speed??""])==null?void 0:Z.games}),result:Ne,termination:Rt(p.status,Ne),eco:(te=p.opening)==null?void 0:te.eco,openingName:(D=p.opening)==null?void 0:D.name,playerAccuracy:typeof ie=="number"&&Number.isFinite(ie)?Math.round(ie*10)/10:void 0,movesUci:ae,cloudEvalsCp:ee})}return{summary:{platform:"lichess",username:N,profileUrl:b.url||`https://lichess.org/@/${encodeURIComponent(N)}`,rapid:Me(k.rapid),blitz:Me(k.blitz),bullet:Me(k.bullet),classical:Me(k.classical),daily:Me(k.correspondence),puzzleRating:Me(k.puzzle),totalGamesAnalyzed:g.length,fetchedAt:new Date().toISOString()},games:g}}function Ot(t,s){const n=[{count:t.otherRules,pt:"de variante ou posição montada",en:"variant or set-up"},{count:t.withoutResult,pt:"sem resultado",en:"without a result"},{count:t.unreadable,pt:"vazias ou ilegíveis",en:"empty or unreadable"}].filter(({count:m})=>m>0),o=m=>n.map(({count:f,...b})=>`${f} ${b[m]}`).join(", "),l=[...s?[{pt:`Usei só as ${s} primeiras partidas.`,en:`I used only the first ${s} games.`}]:[],...n.length>0?[{pt:`Ficaram de fora: ${o("pt")}.`,en:`Left out: ${o("en")}.`}]:[]];if(l.length!==0)return{pt:l.map(({pt:m})=>m).join(" "),en:l.map(({en:m})=>m).join(" ")}}function js({otherRules:t,otherSpeeds:s,withoutResult:n}){return s>0?"Nenhuma partida deste arquivo é do ritmo escolhido.|No game in this file has the chosen time control.":t>0?"As partidas deste arquivo são de variantes ou começam de uma posição montada. O Raio-X só lê xadrez normal.|The games in this file are variants or start from a set-up position. The Scout only reads standard chess.":n>0?"As partidas deste arquivo estão sem resultado (1-0, 0-1 ou 1/2-1/2).|The games in this file have no result (1-0, 0-1 or 1/2-1/2).":"Nenhuma partida PGN válida encontrada. Verifique o formato e tente novamente.|No valid PGN games found. Check the format and try again."}function $t(t,s){const[n,o]=gt(t,s);if(!s)return n??null;if(!n)throw new Error(`O nome "${s}" não aparece nas partidas. Escreva como está no arquivo.|The name "${s}" is not in these games. Type it as it appears in the file.`);if(o&&o.match===n.match&&o.games===n.games)throw new Error(`"${s}" pode ser "${n.name}" ou "${o.name}". Escreva o nome completo.|"${s}" could be "${n.name}" or "${o.name}". Type the full name.`);return n}function Ms(t,s={}){var k,y,V;const n=Ls(t),o={otherRules:0,otherSpeeds:0,withoutResult:0,unreadable:0};if(n.length===0)throw new Error(js(o));const l=$t(n,(s.preferredPlayerName??"").trim()),m=Math.max(1,Math.min(200,s.maxGames??100)),f=s.timeClass??"all",b=[],N={};let j=null;for(const[U,h]of n.entries()){const d=h.headers,[g,c]=[d.White??"",d.Black??""].map(Y=>is(Y)===(l==null?void 0:l.key));if(l&&!g&&!c)continue;const B=c&&!g?"b":"w";if(!Ps(d)){o.otherRules+=1;continue}const w=pt(d)??vs(d.Event);if(f!=="all"&&w!==f){o.otherSpeeds+=1;continue}if(b.length===m){j=m;break}const R=Ts(h);if(!R){o.unreadable+=1;continue}const O=$s(d.Result)??R.writtenResult??R.boardResult;if(!O){o.withoutResult+=1;continue}let q="draw";O!=="1/2-1/2"&&(q=O==="1-0"==(B==="w")?"win":"loss");const F={name:(d.White??"White").trim(),rating:Number.parseInt(d.WhiteElo??"",10)},ce={name:(d.Black??"Black").trim(),rating:Number.parseInt(d.BlackElo??"",10)},[H,z]=B==="w"?[F,ce]:[ce,F],J=({rating:Y})=>Number.isFinite(Y)?Y:void 0;N[w]??(N[w]=J(H)),b.push({id:`pgn-${U+1}-${(d.Date??"").replace(/\W+/g,"")}`,platform:"pgn",url:(k=d.Site)!=null&&k.startsWith("http")?d.Site:void 0,playedAt:xs(d.UTCDate?`${d.UTCDate}T${d.UTCTime??"00:00:00"}Z`:d.Date),timeClass:w,rated:!1,playerColor:B,opponentName:z.name,opponentRating:J(z),playerRating:J(H),result:q,termination:yt(R,q),eco:((y=d.ECO)==null?void 0:y.trim())||void 0,openingName:((V=d.Opening)==null?void 0:V.trim())||Ss(d.ECOUrl),movesUci:R.movesUci,cloudEvalsCp:R.cloudEvalsCp})}if(b.length===0)throw new Error(js(o));return{summary:{platform:"pgn",username:s.labelUsername||(l==null?void 0:l.name)||"PGN Local",rapid:N.rapid??N.other,blitz:N.blitz,bullet:N.bullet,classical:N.classical,daily:N.daily,totalGamesAnalyzed:b.length,fetchedAt:new Date().toISOString()},games:b,notice:Ot(o,j)}}const St=`[Event "Live Chess"]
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

1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. e5 Qe7 7. Qe2 Nd5 8. c4 Ba6 9. b3 g6 10. f4 Bg7 11. Qf2 Nb6 12. Ba3 d6 13. Be2 O-O 14. O-O c5 15. Nc3 Bb7 16. Rad1 Rad8 17. Bf3 Bxf3 18. Qxf3 1-0`,gs=[{id:"club-1150-chesscom",label:{pt:"Lucas_BR · Clube 1150",en:"Lucas_BR · Club 1150"},subtitle:{pt:"Italiana & Londres de Brancas · Siciliana & Caro-Kann de Pretas",en:"Italian & London as White · Sicilian & Caro-Kann as Black"},platformBadge:"Chess.com",ratingLabel:"1152 Rapid",playerName:"Lucas_BR",summary:{platform:"chesscom",username:"Lucas_BR",rapid:1152,blitz:1045,bullet:980,puzzleRating:1380},pgn:St},{id:"tactical-1480-lichess",label:{pt:"Sofia_Tatica · Lichess 1480",en:"Sofia_Tatica · Lichess 1480"},subtitle:{pt:"Ruy López & Gambito da Dama · Francesa & Caro-Kann (com [%eval])",en:"Ruy Lopez & QG · French & Caro-Kann (with [%eval])"},platformBadge:"Lichess",ratingLabel:"1482 Rapid",playerName:"Sofia_Tatica",summary:{platform:"lichess",username:"Sofia_Tatica",rapid:1482,blitz:1390,classical:1525,puzzleRating:1710},pgn:Lt},{id:"beginner-780-both",label:{pt:"Pedro_Iniciante · 780",en:"Pedro_Iniciante · 780"},subtitle:{pt:"Italiana & Escocesa · Escandinava & Philidor (foco em fundamentos)",en:"Italian & Scotch · Scandinavian & Philidor (foundations focus)"},platformBadge:"Chess.com + Lichess",ratingLabel:"785 Rapid",playerName:"Pedro_Iniciante",summary:{platform:"chesscom",username:"Pedro_Iniciante",rapid:785,blitz:710,puzzleRating:920},pgn:Pt}];function Tt(t){const s=gs.find(m=>m.id===t)??gs[0],n=Ms(s.pgn,{preferredPlayerName:s.playerName,labelUsername:s.playerName}),o=new Date().toISOString();if(s.id==="beginner-780-both"){const m=Math.ceil(n.games.length/2),f=n.games.slice(0,m).map(N=>({...N,platform:"chesscom"})),b=n.games.slice(m).map(N=>({...N,platform:"lichess"}));return{demo:s,sources:[{platform:"chesscom",username:s.playerName,rapid:s.summary.rapid,blitz:s.summary.blitz,puzzleRating:s.summary.puzzleRating,totalGamesAnalyzed:f.length,fetchedAt:o},{platform:"lichess",username:s.playerName,rapid:805,blitz:740,totalGamesAnalyzed:b.length,fetchedAt:o}],games:[...f,...b]}}const l=n.games.map(m=>({...m,platform:s.summary.platform,playerAccuracy:s.id==="tactical-1480-lichess"?m.result==="win"?84.5:m.result==="draw"?79.2:67.4:void 0}));return{demo:s,sources:[{...s.summary,totalGamesAnalyzed:l.length,fetchedAt:o}],games:l}}const It=.04,Dt=6,Mt=9e4,Qt=1200;function we(t){return Math.abs(t)>=Mt?Math.sign(t)*Qt:Math.max(-1200,Math.min(1200,t))}function Ke(t,s,n){return n<=0?0:Math.round((t+s*.5)/n*100)}function At(t,s){const n=[];for(const l of t)l.rapid?n.push(l.rapid):l.classical?n.push(l.classical):l.blitz?n.push(l.blitz):l.bullet?n.push(l.bullet):l.daily&&n.push(l.daily);if(n.length>0){const l=n.reduce((m,f)=>m+f,0)/n.length;return Math.max(400,Math.min(2400,Math.round(l)))}const o=s.map(l=>l.playerRating).filter(l=>typeof l=="number"&&Number.isFinite(l));if(o.length>0){const l=o.reduce((m,f)=>m+f,0)/o.length;return Math.max(400,Math.min(2400,Math.round(l)))}}function Wt(t){return t<800?"bia":t<1200?"mateus":t<1600?"sofia":"viktor"}function zt(t){return t<1e3?"easy":t<1550?"medium":t<2e3?"hard":"master"}function Le(){return{games:0,wins:0,draws:0,losses:0,scorePct:0}}function ls(t,s){t.games+=1,s==="win"?t.wins+=1:s==="draw"?t.draws+=1:t.losses+=1,t.scorePct=Ke(t.wins,t.draws,t.games)}function _t(t){return t.trim().split(/\s+/).slice(0,4).join(" ")}function Ut(t,s){if(!s||s.length<4)return null;try{const o=new Re(t).move({from:s.slice(0,2),to:s.slice(2,4),promotion:s.length>=5?s[4]:void 0});return o?o.san:null}catch{return null}}function Gt(t){return t<18?"opening":t<52?"middlegame":"endgame"}function Rs(t,s){const n=new Re(t),o=n.turn();if(!Xs(n,s))return-1;const{evalCp:l}=Fe(n.fen(),2);return ps(o==="w"?l:-l)}function Ft(t,s){const n=Rs(t,s)-It;return new Re(t).moves({verbose:!0}).map(Js).filter(o=>o!==s&&Rs(t,o)>=n)}function Kt(t,s,n,o,l,m,f,b){const N=ns(m,"pt"),j=ns(b,"pt");return{id:t,kind:"tactic-line",fen:s,orientation:n,title:{pt:`Erro vs ${o} (lance ${l})`,en:`Mistake vs ${o} (move ${l})`},prompt:{pt:`Nesta partida você jogou ${N}. Que lance era melhor?`,en:`In this game you played ${m}. Which move was better?`},principle:{pt:"Antes de jogar, cheque capturas, xeques e peças desprotegidas do adversário.",en:"Before committing, scan checks, captures, and undefended pieces for both sides."},coachSuccess:{pt:`${j} era o lance certo no lugar de ${N}.`,en:`${b} was the right move instead of ${m}.`},solutionLine:[f],answers:[{equal:Ft(s,f),close:[]}],moveBadge:"great"}}function ds(t){return!t||!t.guided?"guided":t.plansTraps?"memory-drill":"plans-traps"}function Vt(t,s){let n=2;t==="opening"?n=s<1e3?2:s<1500?18:29:t==="tactics"?n=s<950?3:s<1400?7:14:t==="middlegame"?n=s<1050?5:s<1500?9:21:n=s<1e3?6:s<1500?11:23;const o=as.find(m=>m.order===n)??as[0],l=o.lessons[0];return{unitId:o.id,lessonId:l.id,title:o.title}}function qt(t){const s=t<1100?"drill-opposition":t<1500?"drill-lucena":"drill-philidor",n=ws.find(o=>o.id===s)??ws[0];return{drillId:n.id,title:n.title}}function Ht(t,s){return t>=3&&t/s>=.14}async function Jt(t,s,n,o={}){const{onProgress:l,isDemo:m,demoId:f,skipYield:b}=o;l==null||l({pt:`Mapeando aberturas de ${s.length} partidas...`,en:`Mapping openings across ${s.length} games...`},45);const N={bullet:Le(),blitz:Le(),rapid:Le(),classical:Le(),daily:Le(),other:Le()},j=Le(),k=Le(),y={checkmateWon:0,checkmateLost:0,resignWon:0,resignLost:0,timeoutWon:0,timeoutLost:0,draws:0,other:0};let V=0,U=0,h=0,d=0,g=0,c=0,B=0,w=0,R=0,O=0,q=0,F=0,ce=0,H=0,z=0,J=0,Y=0;const re=new Map,ue=new Map;for(const i of s){if(F+=i.movesUci.length,i.result==="win"?V+=1:i.result==="draw"?U+=1:h+=1,i.playerColor==="w")d+=1,i.result==="win"?g+=1:i.result==="draw"?c+=1:B+=1;else{w+=1,i.result==="win"?R+=1:i.result==="draw"?O+=1:q+=1;const L=i.movesUci[0];L==="e2e4"?ls(j,i.result):L==="d2d4"&&ls(k,i.result)}ls(N[i.timeClass]??N.other,i.result),typeof i.playerAccuracy=="number"&&Number.isFinite(i.playerAccuracy)&&(ce+=i.playerAccuracy,H+=1),i.movesUci.length>=56&&(z+=1,i.result==="win"?J+=1:i.result==="draw"&&(Y+=1)),i.result==="draw"?y.draws+=1:i.termination==="checkmate"?i.result==="win"?y.checkmateWon+=1:y.checkmateLost+=1:i.termination==="resign"?i.result==="win"?y.resignWon+=1:y.resignLost+=1:i.termination==="timeout"?i.result==="win"?y.timeoutWon+=1:y.timeoutLost+=1:y.other+=1;const r=tt(i.playerColor,i.movesUci,i.eco,i.openingName);if(r){ue.set(i.id,r.opening.id);const L=`${i.playerColor}:${r.opening.id}`;let C=re.get(L);C||(C={openingId:r.opening.id,eco:r.opening.eco,color:i.playerColor,name:r.opening.name,games:0,wins:0,draws:0,losses:0,accSum:0,accCount:0,variationIds:new Set,exitPlies:[],sampleGameUrl:i.url},re.set(L,C)),C.games+=1,i.result==="win"?C.wins+=1:i.result==="draw"?C.draws+=1:C.losses+=1,typeof i.playerAccuracy=="number"&&Number.isFinite(i.playerAccuracy)&&(C.accSum+=i.playerAccuracy,C.accCount+=1),r.variationId&&C.variationIds.add(r.variationId),r.exitPly&&C.exitPlies.push(r.exitPly)}}const pe=[];for(const i of re.values()){const r=Ke(i.wins,i.draws,i.games),L=Ys(i.exitPlies,i.games);pe.push({openingId:i.openingId,eco:i.eco,color:i.color,name:i.name,games:i.games,wins:i.wins,draws:i.draws,losses:i.losses,scorePct:r,avgAccuracy:i.accCount>0?Math.round(i.accSum/i.accCount*10)/10:void 0,matchedVariationIds:Array.from(i.variationIds),status:Ve({games:i.games,scorePct:r}),reason:Os({games:i.games,scorePct:r,color:i.color,usualExitMove:L}),sampleGameUrl:i.sampleGameUrl,usualExitMove:L})}const le=[...pe].sort((i,r)=>{const L=C=>C.status==="priority-fix"?0:1;return L(i)-L(r)||r.games-i.games}).slice(0,6),ve=i=>pe.filter(r=>r.color===i).sort((r,L)=>L.games-r.games),se=ve("w"),he=ve("b");l==null||l({pt:"Buscando erros táticos nas suas partidas reais...",en:"Scanning your real games for tactical mistakes..."},62);const ge=(i,r)=>ps(i)-ps(r),Z=i=>Math.max(Dt,at(i.movesUci).length),te=[],D=new Set(le.slice(0,4).map(i=>i.openingId)),_=[...s].sort((i,r)=>{const L=i.cloudEvalsCp&&i.cloudEvalsCp.length>=i.movesUci.length?1:0,C=r.cloudEvalsCp&&r.cloudEvalsCp.length>=r.movesUci.length?1:0;if(L!==C)return C-L;const K=i.result==="loss"?1:0,xe=r.result==="loss"?1:0;if(K!==xe)return xe-K;const ze=D.has(ue.get(i.id)??"")?1:0;return(D.has(ue.get(r.id)??"")?1:0)-ze});let p=0,be=0,v=0;const Ce=12,ae=135;for(let i=0;i<_.length;i+=1){const r=_[i];if(Array.isArray(r.cloudEvalsCp)&&r.cloudEvalsCp.length>=r.movesUci.length&&r.cloudEvalsCp){p+=1;const fe=Z(r),$e=new Re;for(let I=0;I<r.movesUci.length&&I<64;I+=1){const Ue=$e.fen(),ye=r.movesUci[I],Ge=I%2===0&&r.playerColor==="w"||I%2===1&&r.playerColor==="b";let Be="";try{const bs=$e.move({from:ye.slice(0,2),to:ye.slice(2,4),promotion:ye.length>=5?ye[4]:void 0});if(!bs)break;Be=bs.san}catch{break}if(!Ge||I<fe)continue;const Se=we(I===0?20:r.cloudEvalsCp[I-1]),Ie=we(r.cloudEvalsCp[I]),je=r.playerColor==="w"?Se:-Se,Je=r.playerColor==="w"?Ie:-Ie,De=ge(je,Je);De>=cs&&te.push({game:r,plyIdx:I,fenBefore:Ue,playedUci:ye,playedSan:Be,drop:De,prelimLoss:Math.round(je-Je)})}continue}if(be>=Ce||v>=ae)continue;be+=1,p+=1;const C=new Re,K=Math.min(r.movesUci.length,56),xe=K>32?2:1,ze=Z(r);let _e=0;for(let fe=0;fe<K&&!(v>=ae);fe+=1){const $e=C.fen(),I=r.movesUci[fe],Ue=fe%2===0&&r.playerColor==="w"||fe%2===1&&r.playerColor==="b";let ye="";try{const De=C.move({from:I.slice(0,2),to:I.slice(2,4),promotion:I.length>=5?I[4]:void 0});if(!De)break;ye=De.san}catch{break}const Ge=C.fen();if(!Ue||fe<ze||(_e+=1,xe>1&&_e%xe===0))continue;const Be=Fe($e,2),Se=Fe(Ge,1);v+=1;const Ie=r.playerColor==="w"?we(Be.evalCp):-we(Be.evalCp),je=r.playerColor==="w"?we(Se.evalCp):-we(Se.evalCp),Je=ge(Ie,je);Je>=cs&&Be.bestMoveUci&&Be.bestMoveUci!==I&&te.push({game:r,plyIdx:fe,fenBefore:$e,playedUci:I,playedSan:ye,drop:Je,prelimLoss:Math.round(Ie-je),hintBestUci:Be.bestMoveUci}),!b&&v%12===0&&await new Promise(De=>setTimeout(De,0))}}l==null||l({pt:"Validando correções táticas em profundidade...",en:"Verifying tactical corrections..."},82),te.sort((i,r)=>r.drop-i.drop);const P=new Set,M=[],ne=Math.min(te.length,32);for(let i=0;i<ne&&M.length<12;i+=1){const r=te[i],L=_t(r.fenBefore);if(P.has(L))continue;const K=Fe(r.fenBefore,3).bestMoveUci||r.hintBestUci||"";if(!K||K===r.playedUci)continue;const xe=Ut(r.fenBefore,K);if(!xe)continue;const ze=new Re(r.fenBefore);try{if(!ze.move({from:r.playedUci.slice(0,2),to:r.playedUci.slice(2,4),promotion:r.playedUci.length>=5?r.playedUci[4]:void 0}))continue}catch{continue}const _e=Fe(ze.fen(),2),fe=new Re(r.fenBefore);try{if(!fe.move({from:K.slice(0,2),to:K.slice(2,4),promotion:K.length>=5?K[4]:void 0}))continue}catch{continue}const $e=Fe(fe.fen(),2),I=r.game.playerColor==="w"?we(_e.evalCp):-we(_e.evalCp),Ue=r.game.playerColor==="w"?we($e.evalCp):-we($e.evalCp),ye=Math.round(Ue-I);if(ge(Ue,I)<cs)continue;P.add(L);const Ge=Math.floor(r.plyIdx/2)+1,Be=Gt(r.plyIdx),Se=`rm-${r.game.id}-${r.plyIdx}`,Ie=Kt(Se,r.fenBefore,r.game.playerColor,r.game.opponentName,Ge,r.playedSan,K,xe);M.push({id:Se,gameId:r.game.id,gameUrl:r.game.url,opponentName:r.game.opponentName,playedAt:r.game.playedAt,timeClass:r.game.timeClass,moveNumber:Ge,phase:Be,openingName:r.game.openingName,fen:r.fenBefore,orientation:r.game.playerColor,playedUci:r.playedUci,playedSan:r.playedSan,bestUci:K,bestSan:xe,cpLoss:Math.max(ye,r.prelimLoss),step:Ie}),!b&&i%4===3&&await new Promise(je=>setTimeout(je,0))}const $=s.length,Ne=Ke(V,U,$),ee=Ke(g,c,d),Q=Ke(R,O,w),X=$>0?Math.round(F/$):0,ie=H>0?Math.round(ce/H*10)/10:void 0,de=Ke(J,Y,z),A=At(t,s),T=A??1e3,Qe=(i,r)=>A===void 0?r:i,Ae=Wt(T),qe={totalGames:$,wins:V,draws:U,losses:h,scorePct:Ne,avgAccuracy:ie,avgPlies:X,whiteGames:d,whiteWins:g,whiteDraws:c,whiteLosses:B,whiteScorePct:ee,blackGames:w,blackWins:R,blackDraws:O,blackLosses:q,blackScorePct:Q,blackVsE4:j,blackVsD4:k,byTimeClass:N,terminations:y,endgameGames:z,endgameScorePct:de},He=i=>M.filter(r=>r.phase===i).length,ke={opening:He("opening"),middlegame:He("middlegame"),endgame:He("endgame")},We=i=>({pt:i===1?"1 erro encontrado":`${i} erros encontrados`,en:i===1?"1 mistake found":`${i} mistakes found`}),Pe=[{id:"opening",label:{pt:"Abertura",en:"Opening"},metricLabel:We(ke.opening)},{id:"tactics",label:{pt:"Tática & Precisão",en:"Tactics & Accuracy"},metricLabel:ie===void 0?We(M.length):{pt:`Precisão média de ${ie}%`,en:`${ie}% average accuracy`}},{id:"middlegame",label:{pt:"Meio-Jogo",en:"Middlegame"},metricLabel:We(ke.middlegame)},{id:"endgame",label:{pt:"Finais",en:"Endgames"},metricLabel:z>0?{pt:`${de}% dos pontos em ${z} ${z===1?"final":"finais"}`,en:`${de}% of the points in ${z} ${z===1?"endgame":"endgames"}`}:{pt:"Poucos finais longos",en:"Few long endgames"}},{id:"time-management",label:{pt:"Gestão do Tempo",en:"Time Management"},metricLabel:{pt:`${y.timeoutLost} ${y.timeoutLost===1?"derrota":"derrotas"} por tempo em ${$} partidas`,en:`${y.timeoutLost} ${y.timeoutLost===1?"loss":"losses"} on time in ${$} games`}}],a=[];let u=1;for(const i of le.slice(0,2)){const r=n[i.openingId],L=r&&r.masteryPct>=100,C=ds(r),K=C==="guided"?"Linha Guiada":C==="plans-traps"?"Planos & Armadilhas":"Memória Ativa",xe=C==="guided"?"Guided Line":C==="plans-traps"?"Plans & Traps":"Memory Drill";L?a.push({id:`rec-op-spar-${i.openingId}`,priority:u++,category:"sparring",target:"opening-spar",openingId:i.openingId,variationId:i.matchedVariationIds[0],botId:Ae,badge:{pt:`${i.eco} • Sparring`,en:`${i.eco} • Sparring`},title:{pt:`Sparring: ${i.name.pt}`,en:`Sparring: ${i.name.en}`},reason:i.reason}):a.push({id:`rec-op-${i.openingId}`,priority:u++,category:"opening",target:"opening-stage",openingId:i.openingId,openingStage:C,badge:{pt:`${i.eco} • ${K}`,en:`${i.eco} • ${xe}`},title:{pt:`Treinar ${i.name.pt}`,en:`Train the ${i.name.en}`},reason:i.reason})}if(Ve(j)==="priority-fix"){const i=us.find(r=>r.id==="caro-kann"&&r.color==="b");i&&!a.some(r=>r.openingId===i.id)&&a.push({id:"rec-black-vs-e4",priority:u++,category:"opening",target:"opening-stage",openingId:i.id,openingStage:ds(n[i.id]),badge:{pt:"Pretas vs 1.e4",en:"Black vs 1.e4"},title:{pt:`Reforço contra 1.e4: ${i.name.pt}`,en:`Fix vs 1.e4: ${i.name.en}`},reason:{pt:`Você fez ${j.scorePct}% contra 1.e4 em ${j.games} partidas. Uma defesa sólida reduz riscos imediatos.`,en:`You scored ${j.scorePct}% vs 1.e4 in ${j.games} games. A solid reply reduces early risks.`}})}else if(Ve(k)==="priority-fix"){const i=us.find(r=>r.id==="slav"&&r.color==="b");i&&!a.some(r=>r.openingId===i.id)&&a.push({id:"rec-black-vs-d4",priority:u++,category:"opening",target:"opening-stage",openingId:i.id,openingStage:ds(n[i.id]),badge:{pt:"Pretas vs 1.d4",en:"Black vs 1.d4"},title:{pt:`Reforço contra 1.d4: ${i.name.pt}`,en:`Fix vs 1.d4: ${i.name.en}`},reason:{pt:`Você fez ${k.scorePct}% contra 1.d4 em ${k.games} partidas. Construa uma estrutura firme no centro.`,en:`You scored ${k.scorePct}% vs 1.d4 in ${k.games} games. Build a resilient central wall.`}})}M.length>0&&a.push({id:"rec-game-mistakes",priority:u++,category:"blunder",target:"game-mistakes",badge:{pt:M.length===1?"1 erro real":`${M.length} erros reais`,en:M.length===1?"1 real mistake":`${M.length} real mistakes`},title:{pt:"Corrigir seus erros das partidas reais",en:"Fix mistakes from your real games"},reason:{pt:"Posições das suas partidas em que havia um lance bem melhor.",en:"Positions from your own games where a much better move was available."}});const x={opening:{pt:"na abertura",en:"in the opening"},middlegame:{pt:"no meio-jogo",en:"in the middlegame"},endgame:{pt:"no final",en:"in the endgame"}},S=["opening","middlegame","endgame"].reduce((i,r)=>ke[r]>ke[i]?r:i),W=ke[S]>=3?S:null,oe=Vt(W??"tactics",T);a.push({id:`rec-lesson-${oe.lessonId}`,priority:u++,category:W==="endgame"||W==="opening"?W:"strategy",target:"lesson",unitId:oe.unitId,lessonId:oe.lessonId,badge:{pt:"Trilha Guiada",en:"Guided Path"},title:{pt:`Estudar: ${oe.title.pt}`,en:`Study: ${oe.title.en}`},reason:W?{pt:`${ke[W]} dos ${M.length} erros encontrados foram ${x[W].pt}.`,en:`${ke[W]} of the ${M.length} mistakes found were ${x[W].en}.`}:Qe({pt:`Lição para a faixa de ${A} de rating.`,en:`A lesson for the ${A} rating range.`},{pt:"As partidas não dizem a sua nota. Esta lição de tática é um bom começo.",en:"The games do not show your rating. This tactics lesson is a good start."})});const Te=zt(T),me={easy:{pt:"Iniciante",en:"Beginner"},medium:{pt:"Intermediário",en:"Intermediate"},hard:{pt:"Avançado",en:"Advanced"},master:{pt:"Mestre",en:"Master"}};a.push({id:`rec-rush-${Te}`,priority:u++,category:"tactics",target:"puzzle-rush",rushTier:Te,badge:{pt:"Corrida Tática",en:"Puzzle Rush"},title:Qe({pt:"Tática no seu nível",en:"Tactics at your level"},{pt:"Tática misturada",en:"Mixed tactics"}),reason:{pt:`Quebra-cabeças misturados do nível ${me[Te].pt}.`,en:`Mixed puzzles from the ${me[Te].en} tier.`}});const Ee=qt(T);a.push({id:`rec-drill-${Ee.drillId}`,priority:u++,category:"endgame",target:"lab-drill",drillId:Ee.drillId,badge:{pt:"Drill vs Motor",en:"Engine Drill"},title:{pt:`Drill: ${Ee.title.pt}`,en:`Drill: ${Ee.title.en}`},reason:Qe({pt:"Um final básico para a sua faixa, jogado até o fim contra o motor.",en:"A basic endgame for your range, played to the end against the engine."},{pt:"Um final básico, jogado até o fim contra o motor.",en:"A basic endgame, played to the end against the engine."})});const Oe=Ht(y.timeoutLost,$);if(a.push({id:`rec-vision-${Oe?"coords":"hanging"}`,priority:u++,category:"vision",target:"lab-vision",visionMode:Oe?"coords":"hanging",badge:{pt:"Visão Rápida",en:"Board Vision"},title:Oe?{pt:"Visão: Coordenadas (30s)",en:"Vision: Coordinates (30s)"}:{pt:"Visão: Peças Penduradas",en:"Vision: Hanging Pieces"},reason:Oe?{pt:`Você perdeu ${y.timeoutLost} de ${$} partidas no relógio. Ler o tabuleiro mais rápido poupa tempo.`,en:`You lost ${y.timeoutLost} of ${$} games on time. Reading the board faster saves time.`}:{pt:"Ache peças sem defesa antes de mover.",en:"Spot undefended pieces before you move."}}),le[0]){const i=le[0];a.push({id:`rec-spar-${i.openingId}`,priority:u++,category:"sparring",target:"coach-spar",openingId:i.openingId,variationId:i.matchedVariationIds[0],botId:Ae,badge:{pt:`${i.eco} • Bot`,en:`${i.eco} • Bot`},title:{pt:`Jogar ${i.name.pt} vs Coach`,en:`Play ${i.name.en} vs Coach`},reason:Qe({pt:`Uma partida que começa nesta abertura, contra o Coach indicado para ${A} de rating.`,en:`A game that starts from this opening, against the Coach suggested for a ${A} rating.`},{pt:"Uma partida que começa nesta abertura, contra um dos Coaches.",en:"A game that starts from this opening, against one of the Coaches."})})}return l==null||l({pt:"Plano de treino pronto!",en:"Training plan ready!"},100),{version:Qs,sources:t,analyzedAt:new Date().toISOString(),calibratedElo:A,recommendedBotId:Ae,stats:qe,openingsWhite:se,openingsBlack:he,priorityOpenings:le,phaseDiagnostics:Pe,gamesSearched:p,mistakeDrills:M,recommendations:a,isDemo:m,demoId:f}}const Xt=new Hs,ms=({pt:t,en:s})=>new Error(`${t}|${s}`);function Xe(t){const[s,n=s]=(t instanceof Error?t.message:String(t)).split("|");return{pt:s,en:n}}const Es=t=>({pt:t.map(({pt:s})=>s).join(" • "),en:t.map(({en:s})=>s).join(" • ")});function Yt(t,s){const n=s[t];return!n||!n.guided?"guided":n.plansTraps?"memory-drill":"plans-traps"}function Zt(t,s){const n=[...as].sort((m,f)=>m.order-f.order),o=[];for(const m of n)o.push(...[...m.lessons].sort((f,b)=>f.order-b.order));const l=o.findIndex(m=>m.id===t);return l<=0||s[t]?!0:!!s[o[l-1].id]}function ea(t){for(const s of as){const n=s.lessons.find(o=>o.id===t);if(n)return n}}const ga=()=>{const{progress:t,startSession:s,startSparVsCoach:n,openRushWithFocus:o,openLabWithFocus:l,openOpeningsWithFocus:m,saveExternalProfileAnalysis:f,clearExternalProfileAnalysis:b,syncCalibratedElo:N,queueRealMistakesToReview:j}=As(),{openLesson:k,openOpening:y,status:V,dismissFailure:U}=Ws(),{lang:h,t:d,text:g}=zs(t.settings.language),c=t.externalProfile,B=c==null?void 0:c.calibratedElo,[w,R]=G.useState("online"),[O,q]=G.useState(""),[F,ce]=G.useState(""),[H,z]=G.useState(60),[J,Y]=G.useState("all"),[re,ue]=G.useState(""),[pe,le]=G.useState(""),ve=G.useRef(null),[se,he]=G.useState(!1),[ge,Z]=G.useState(0),[te,D]=G.useState(null),[_,p]=G.useState(null),[be,v]=G.useState(null),[Ce,ae]=G.useState(null),[P,M]=G.useState("plan"),[ne,$]=G.useState("w"),[Ne,ee]=G.useState({}),Q=a=>{ae(a),window.setTimeout(()=>{ae(u=>u===a?null:u)},3200)},X=()=>(p(null),v(null),he(!0),Xt.begin()),ie=async(a,u,x,E)=>{if(x.length===0)throw ms(ss.scoutNoGamesError);const S=await Jt(u,x,t.openingMastery,{isDemo:E==null?void 0:E.isDemo,demoId:E==null?void 0:E.demoId,onProgress:(W,oe)=>{D(W),Z(oe)}});if(!a.aborted){if(!f(S,t.resetAt))throw ms(ss.scoutErasedError);M("plan"),S.openingsBlack.some(W=>Ve(W)==="priority-fix")&&!S.openingsWhite.some(W=>Ve(W)==="priority-fix")?$("b"):$("w"),Q({pt:`Raio-X concluído: ${S.stats.totalGames} partidas analisadas!`,en:`Scout complete: ${S.stats.totalGames} games analyzed!`})}},de=async a=>{a.preventDefault();const u=O.trim(),x=F.trim();if(!u&&!x){p(ss.scoutMissingUserError);return}const E=X();Z(5),D({pt:"Conectando às APIs públicas...",en:"Connecting to public APIs..."});try{const S=[],W=[],oe=[];let Te;if(u)try{const me=await kt(u,{maxGames:H,timeClass:J,onProgress:(Ee,Oe)=>{D(Ee),Z(Oe)}});S.push(me.summary),W.push(...me.games),Te=me.notice}catch(me){oe.push(Xe(me))}if(x)try{const me=await Et(x,{maxGames:H,timeClass:J,onProgress:(Ee,Oe)=>{D(Ee),Z(Oe)}});S.push(me.summary),W.push(...me.games)}catch(me){oe.push(Xe(me))}if(W.length===0&&oe.length>0)throw ms(Es(oe));await ie(E,S,W),v(Te??null),oe.length>0&&p(Es(oe))}catch(S){p(Xe(S))}finally{he(!1)}},A=async a=>{if(a.preventDefault(),!re.trim()){p({pt:"Cole pelo menos uma partida PGN ou carregue um arquivo .pgn.",en:"Paste at least one PGN game or upload a .pgn file."});return}const u=X();Z(15),D({pt:"Lendo partidas PGN...",en:"Parsing PGN games..."});try{await new Promise(E=>setTimeout(E,0));const x=Ms(re,{preferredPlayerName:pe});await ie(u,[x.summary],x.games),v(x.notice??null)}catch(x){p(Xe(x))}finally{he(!1)}},T=async a=>{var x;const u=(x=a.target.files)==null?void 0:x[0];if(a.target.value="",!!u){p(null);try{ue(await u.text()),Q({pt:`Arquivo ${u.name} carregado!`,en:`Loaded ${u.name}!`})}catch{p(ss.fileUnreadable)}}},Qe=async a=>{const u=X();Z(25),D({pt:"Carregando perfil demo offline...",en:"Loading offline demo profile..."});try{const{demo:x,sources:E,games:S}=Tt(a);await ie(u,E,S,{isDemo:!0,demoId:x.id})}catch(x){p(Xe(x))}finally{he(!1)}},Ae=(a,u)=>{const x=u??Yt(a,t.openingMastery);y(a,x)},qe=a=>{a.length!==0&&s({mode:"practice",title:{pt:"Corrigir Erros das Partidas Reais",en:"Fix Real-Game Mistakes"},subtitle:{pt:`${a.length} posições críticas da sua análise`,en:`${a.length} critical positions from your scout`},steps:a.map(u=>u.step),xpReward:Math.max(20,a.length*6)})},He=a=>{switch(a.target){case"opening-stage":a.openingId&&Ae(a.openingId,a.openingStage);return;case"opening-spar":case"coach-spar":n(a.openingId,a.botId??(c==null?void 0:c.recommendedBotId),a.variationId);return;case"game-mistakes":c!=null&&c.mistakeDrills.length&&qe(c.mistakeDrills);return;case"lesson":if(a.lessonId){const u=ea(a.lessonId);if(!u)return;const x=Zt(u.id,t.completedLessons);k(u.id,x?{subtitle:void 0}:{mode:"practice",subtitle:{pt:"Prática livre via Raio-X (não pula a Trilha)",en:"Free practice via Scout (preserves Path lock)"},xpReward:15})}return;case"puzzle-rush":o(a.motif,a.rushTier??"all",a.reason);return;case"lab-drill":l({tab:"drills",drillId:a.drillId});return;case"lab-vision":l({tab:"vision",visionMode:a.visionMode??"hanging"});return}},ke=G.useMemo(()=>{const a=new Map;for(const u of us)a.set(u.id,u);return a},[]),We=c?ne==="w"?c.openingsWhite:c.openingsBlack:[],Pe=(a,u,x)=>{const E=a+u+x;return E<=0?null:e.jsxs("div",{className:"scout-wdl-bar","aria-label":`${a}W ${u}D ${x}L`,children:[e.jsx("span",{className:"wdl-w",style:{width:`${a/E*100}%`}}),e.jsx("span",{className:"wdl-d",style:{width:`${u/E*100}%`}}),e.jsx("span",{className:"wdl-l",style:{width:`${x/E*100}%`}})]})};return e.jsxs("div",{className:"scout-page",children:[e.jsxs("section",{className:"surface-card scout-hero-card",children:[e.jsxs("div",{className:"scout-hero-head",children:[e.jsxs("div",{className:"scout-hero-title-block",children:[e.jsxs("div",{className:"scout-kicker",children:[e.jsx(_s,{size:15}),e.jsx("span",{children:"Chess.com • Lichess • PGN"})]}),e.jsx("h1",{className:"scout-title",children:d("scoutTitle")}),e.jsx("p",{className:"scout-subtitle",children:d("scoutSubtitle")})]}),e.jsxs("div",{className:"scout-mode-switch",role:"tablist","aria-label":"Import mode",children:[e.jsxs("button",{type:"button",role:"tab","aria-selected":w==="online",className:`scout-mode-btn ${w==="online"?"is-active":""}`,onClick:()=>R("online"),children:[e.jsx(mt,{size:15}),e.jsx("span",{children:d("scoutModeOnline")})]}),e.jsxs("button",{type:"button",role:"tab","aria-selected":w==="pgn",className:`scout-mode-btn ${w==="pgn"?"is-active":""}`,onClick:()=>R("pgn"),children:[e.jsx(ks,{size:15}),e.jsx("span",{children:d("scoutModePgn")})]})]})]}),w==="online"?e.jsxs("form",{className:"scout-form",onSubmit:de,children:[e.jsxs("div",{className:"scout-form-grid",children:[e.jsxs("label",{className:"scout-field",children:[e.jsx("span",{children:d("scoutChessComLabel")}),e.jsx("input",{type:"text",className:"scout-input",value:O,onChange:a=>q(a.target.value),placeholder:"ex: hikaru, rafael_br",autoComplete:"off"})]}),e.jsxs("label",{className:"scout-field",children:[e.jsx("span",{children:d("scoutLichessLabel")}),e.jsx("input",{type:"text",className:"scout-input",value:F,onChange:a=>ce(a.target.value),placeholder:"ex: DrNykterstein",autoComplete:"off"})]}),e.jsxs("label",{className:"scout-field",children:[e.jsx("span",{children:d("scoutGameCountLabel")}),e.jsxs("select",{className:"scout-select",value:H,onChange:a=>z(Number(a.target.value)),children:[e.jsx("option",{value:30,children:"30"}),e.jsx("option",{value:60,children:"60"}),e.jsx("option",{value:100,children:"100"})]})]}),e.jsxs("label",{className:"scout-field",children:[e.jsx("span",{children:d("scoutTimeControlLabel")}),e.jsxs("select",{className:"scout-select",value:J,onChange:a=>Y(a.target.value),children:[e.jsx("option",{value:"all",children:d("filterAll")}),e.jsx("option",{value:"rapid",children:"Rapid"}),e.jsx("option",{value:"blitz",children:"Blitz"}),e.jsx("option",{value:"bullet",children:"Bullet"}),e.jsx("option",{value:"classical",children:"Classical"})]})]})]}),e.jsx("div",{className:"scout-form-actions",children:e.jsxs("button",{type:"submit",className:"btn-3d btn-3d-primary scout-submit-btn",disabled:se,children:[se?e.jsx(Ns,{size:16,className:"spin"}):e.jsx(rs,{size:16}),e.jsx("span",{children:d("scoutAnalyzeBtn")})]})})]}):e.jsx("form",{className:"scout-form",onSubmit:A,children:e.jsxs("div",{className:"scout-form-grid is-pgn",children:[e.jsxs("label",{className:"scout-field scout-pgn-area-field",children:[e.jsx("span",{children:"PGN"}),e.jsx("textarea",{className:"scout-textarea mono",rows:5,value:re,onChange:a=>ue(a.target.value),placeholder:d("scoutPgnPlaceholder")})]}),e.jsxs("div",{className:"scout-pgn-side-controls",children:[e.jsxs("label",{className:"scout-field",children:[e.jsx("span",{children:d("scoutPgnPlayerLabel")}),e.jsx("input",{type:"text",className:"scout-input",value:pe,onChange:a=>le(a.target.value),placeholder:"ex: Lucas_BR"})]}),e.jsxs("button",{type:"button",className:"btn-3d btn-3d-secondary",onClick:()=>{var a;return(a=ve.current)==null?void 0:a.click()},children:[e.jsx(nt,{size:15}),e.jsx("span",{children:d("scoutUploadPgnBtn")})]}),e.jsx("input",{ref:ve,type:"file",accept:".pgn,text/plain",style:{display:"none"},onChange:a=>void T(a)}),e.jsxs("button",{type:"submit",className:"btn-3d btn-3d-primary",disabled:se,children:[se?e.jsx(Ns,{size:16,className:"spin"}):e.jsx(rs,{size:16}),e.jsx("span",{children:d("scoutAnalyzePgnBtn")})]})]})]})}),se&&te&&e.jsxs("div",{className:"scout-progress-box",role:"status","aria-live":"polite",children:[e.jsxs("div",{className:"scout-progress-head",children:[e.jsx("span",{children:g(te)}),e.jsxs("span",{className:"mono",children:[ge,"%"]})]}),e.jsx("div",{className:"progress-track",children:e.jsx("div",{className:"progress-fill",style:{width:`${ge}%`}})})]}),_&&e.jsxs("div",{className:"scout-error-banner",role:"alert",children:[e.jsxs("div",{className:"scout-error-text",children:[e.jsx(os,{size:17}),e.jsx("span",{children:g(_)})]}),w==="online"&&e.jsxs("button",{type:"button",className:"btn-3d btn-3d-secondary scout-inline-btn",onClick:()=>{R("pgn"),p(null)},children:[e.jsx(ks,{size:14}),e.jsx("span",{children:d("scoutSwitchOfflinePgnBtn")})]})]}),be&&e.jsx("p",{className:"scout-notice",role:"status",children:g(be)}),t.scoutExpired&&!c&&e.jsx("p",{className:"scout-notice",children:h==="pt"?"As regras do Raio-X mudaram, e o relatório antigo não vale mais. Analise suas partidas de novo.":"The Scout has new rules, so your old report no longer applies. Analyze your games again."}),Ce&&e.jsxs("div",{className:"scout-toast-inline",role:"status",children:[e.jsx(Us,{size:15}),e.jsx("span",{children:g(Ce)})]}),e.jsxs("div",{className:"scout-demo-strip",children:[e.jsx("span",{className:"scout-demo-label",children:d("scoutDemoHeading")}),e.jsx("div",{className:"scout-demo-grid",children:gs.map(a=>e.jsxs("button",{type:"button",className:"scout-demo-card",disabled:se,onClick:()=>void Qe(a.id),children:[e.jsxs("div",{className:"scout-demo-top",children:[e.jsx("span",{className:"pill-badge",style:{fontSize:"0.68rem"},children:a.platformBadge}),e.jsx("span",{className:"mono scout-demo-rating",children:a.ratingLabel})]}),e.jsx("strong",{children:g(a.label)}),e.jsx("span",{children:g(a.subtitle)})]},a.id))})]})]}),c&&e.jsxs(e.Fragment,{children:[e.jsxs("section",{className:"surface-card scout-summary-card",children:[e.jsxs("div",{className:"scout-sources-row",children:[c.sources.map((a,u)=>e.jsxs("div",{className:"scout-source-pill",children:[e.jsx("span",{className:"scout-platform-tag",children:a.platform==="chesscom"?"Chess.com":a.platform==="lichess"?"Lichess":"PGN"}),e.jsx("strong",{children:a.username}),a.rapid&&e.jsxs("span",{className:"mono",children:["R:",a.rapid]}),a.blitz&&e.jsxs("span",{className:"mono",children:["B:",a.blitz]}),a.classical&&e.jsxs("span",{className:"mono",children:["C:",a.classical]})]},`${a.platform}-${a.username}-${u}`)),c.isDemo&&e.jsx("span",{className:"pill-badge",style:{color:"var(--accent-cyan)"},children:"Demo Offline"})]}),e.jsxs("div",{className:"scout-kpi-grid",children:[e.jsxs("div",{className:"scout-kpi-tile",children:[e.jsx("span",{className:"scout-kpi-val mono",children:c.stats.totalGames}),e.jsx("span",{className:"scout-kpi-lbl",children:h==="pt"?"Partidas":"Games"})]}),e.jsxs("div",{className:"scout-kpi-tile",children:[e.jsxs("span",{className:"scout-kpi-val mono",children:[c.stats.scorePct,"%"]}),e.jsx("span",{className:"scout-kpi-lbl",children:h==="pt"?`${c.stats.wins}V / ${c.stats.draws}E / ${c.stats.losses}D`:`${c.stats.wins}W / ${c.stats.draws}D / ${c.stats.losses}L`}),Pe(c.stats.wins,c.stats.draws,c.stats.losses)]}),e.jsxs("div",{className:"scout-kpi-tile",children:[e.jsxs("span",{className:"scout-kpi-val mono",children:[c.stats.whiteScorePct,"% / ",c.stats.blackScorePct,"%"]}),e.jsx("span",{className:"scout-kpi-lbl",children:h==="pt"?"Brancas / Pretas":"White / Black"})]}),(c.stats.avgAccuracy??B)!==void 0&&e.jsxs("div",{className:"scout-kpi-tile",children:[e.jsx("span",{className:"scout-kpi-val mono",children:c.stats.avgAccuracy!==void 0?`${c.stats.avgAccuracy}%`:`${B}`}),e.jsx("span",{className:"scout-kpi-lbl",children:c.stats.avgAccuracy!==void 0?h==="pt"?"Precisão Média":"Avg Accuracy":h==="pt"?"Elo Calibrado":"Calibrated Elo"})]})]}),e.jsxs("div",{className:"scout-summary-actions",children:[B!==void 0&&e.jsxs("button",{type:"button",className:"btn-3d btn-3d-primary scout-inline-btn",onClick:()=>{N(B),Q({pt:`Elo calibrado para ${B}!`,en:`Elo calibrated to ${B}!`})},children:[e.jsx(et,{size:15}),e.jsxs("span",{children:[d("scoutCalibrateEloBtn")," (",B,")"]})]}),e.jsxs("button",{type:"button",className:"btn-3d btn-3d-secondary scout-inline-btn",onClick:()=>m({onlyMyRepertoire:!0}),children:[e.jsx(Ze,{size:15}),e.jsxs("span",{children:[d("scoutMyRepertoireFilter")," (",c.openingsWhite.length+c.openingsBlack.length,")"]})]}),e.jsxs("button",{type:"button",className:"btn-3d btn-3d-danger scout-inline-btn",onClick:()=>{b(),ee({})},children:[e.jsx(it,{size:14}),e.jsx("span",{children:d("scoutClearBtn")})]})]})]}),e.jsx("div",{className:"scout-tabs-row",role:"tablist","aria-label":"Scout report sections",children:[{id:"plan",label:d("scoutTabPlan"),icon:e.jsx(rs,{size:15})},{id:"openings",label:`${d("scoutTabOpenings")} (${c.openingsWhite.length+c.openingsBlack.length})`,icon:e.jsx(Ze,{size:15})},{id:"mistakes",label:`${d("scoutTabMistakes")} (${c.mistakeDrills.length})`,icon:e.jsx(os,{size:15})},{id:"stats",label:d("scoutTabStats"),icon:e.jsx(rt,{size:15})}].map(a=>e.jsxs("button",{type:"button",role:"tab","aria-selected":P===a.id,className:`scout-tab-btn ${P===a.id?"is-active":""}`,onClick:()=>M(a.id),children:[a.icon,e.jsx("span",{children:a.label})]},a.id))}),P==="plan"&&e.jsxs("div",{className:"scout-tab-content",children:[e.jsx("div",{className:"scout-phase-grid",children:c.phaseDiagnostics.map(a=>e.jsxs("article",{className:"surface-card scout-phase-card",children:[e.jsx("strong",{children:g(a.label)}),e.jsx("span",{className:"scout-phase-metric mono",children:g(a.metricLabel)})]},a.id))}),e.jsx("div",{className:"scout-recs-grid",children:c.recommendations.map(a=>{const u=a.target==="opening-stage"?Ze:a.target==="opening-spar"||a.target==="coach-spar"?ys:a.target==="game-mistakes"?os:a.target==="lesson"?Gs:a.target==="puzzle-rush"?Fs:Ks;return e.jsxs("article",{className:"surface-card scout-rec-card",children:[e.jsxs("div",{className:"scout-rec-top",children:[e.jsxs("span",{className:"pill-badge scout-rec-priority mono",children:["#",a.priority]}),e.jsx("span",{className:"pill-badge",children:g(a.badge)})]}),e.jsxs("div",{className:"scout-rec-body",children:[e.jsx(u,{size:18,className:"scout-rec-icon"}),e.jsxs("div",{children:[e.jsx("strong",{children:g(a.title)}),e.jsx("p",{children:g(a.reason)})]})]}),e.jsxs("button",{type:"button",className:"btn-3d btn-3d-primary scout-rec-cta",onClick:()=>He(a),children:[e.jsx(es,{size:14,fill:"currentColor"}),e.jsx("span",{children:h==="pt"?"Iniciar Treino":"Start Training"})]})]},a.id)})})]}),P==="openings"&&e.jsxs("div",{className:"scout-tab-content",children:[e.jsxs("div",{className:"surface-card scout-openings-toolbar",children:[e.jsxs("div",{className:"filter-seg-group",role:"group","aria-label":"Repertoire side",children:[e.jsxs("button",{type:"button",className:`filter-seg-btn ${ne==="w"?"is-active":""}`,onClick:()=>$("w"),children:[e.jsx("span",{className:"color-swatch-dot is-white"}),e.jsxs("span",{children:[d("filterWhite")," (",c.openingsWhite.length,")"]})]}),e.jsxs("button",{type:"button",className:`filter-seg-btn ${ne==="b"?"is-active":""}`,onClick:()=>$("b"),children:[e.jsx("span",{className:"color-swatch-dot is-black"}),e.jsxs("span",{children:[d("filterBlack")," (",c.openingsBlack.length,")"]})]})]}),e.jsxs("div",{className:"scout-black-vs-strip mono",children:[e.jsxs("span",{children:[h==="pt"?"Pretas vs 1.e4:":"Black vs 1.e4:"," ",e.jsxs("strong",{children:[c.stats.blackVsE4.scorePct,"%"]})," (",c.stats.blackVsE4.games,")"]}),e.jsx("span",{children:"•"}),e.jsxs("span",{children:[h==="pt"?"Pretas vs 1.d4:":"Black vs 1.d4:"," ",e.jsxs("strong",{children:[c.stats.blackVsD4.scorePct,"%"]})," (",c.stats.blackVsD4.games,")"]})]})]}),We.length===0?e.jsx("div",{className:"surface-card scout-empty-box",children:e.jsx("p",{children:h==="pt"?"Nenhuma abertura catalogada para essa cor nesta amostra.":"No catalogued openings matched for this color in this sample."})}):e.jsx("div",{className:"scout-openings-grid",children:We.map(a=>{var S;const u=ke.get(a.openingId),x=((S=t.openingMastery[a.openingId])==null?void 0:S.masteryPct)??0,E=Ve(a);return e.jsxs("article",{className:"surface-card scout-opening-card",children:[e.jsxs("div",{className:"scout-opening-main",children:[u&&e.jsx("div",{className:"scout-opening-board",children:e.jsx(Cs,{fen:u.previewFen,orientation:u.color,boardTheme:t.settings.boardTheme,pieceSet:t.settings.pieceSet})}),e.jsxs("div",{className:"scout-opening-meta",children:[e.jsxs("div",{className:"scout-opening-badges",children:[e.jsx("span",{className:"eco-pill",children:a.eco}),e.jsx("span",{className:`scout-status-badge is-${E}`,children:g(Zs[E])}),e.jsxs("span",{className:"mono scout-opening-games",children:[a.games," ",h==="pt"?"jg":"gm"," • ",a.scorePct,"%"]})]}),e.jsx("strong",{className:"scout-opening-name",children:g(a.name)}),Pe(a.wins,a.draws,a.losses),e.jsx("p",{className:"scout-opening-reason",children:g(Os(a))}),e.jsxs("div",{className:"scout-mastery-row mono",children:[e.jsxs("span",{children:[d("masteryLabel"),": ",x,"%"]}),e.jsx("div",{className:"progress-track",children:e.jsx("div",{className:"progress-fill",style:{width:`${x}%`}})})]})]})]}),e.jsxs("div",{className:"scout-opening-actions",children:[e.jsxs("button",{type:"button",className:"btn-3d btn-3d-primary scout-inline-btn",onClick:()=>Ae(a.openingId),children:[e.jsx(es,{size:13,fill:"currentColor"}),e.jsx("span",{children:d("scoutTrainNextStageBtn")})]}),e.jsxs("button",{type:"button",className:"btn-3d btn-3d-secondary scout-inline-btn",onClick:()=>n(a.openingId,c.recommendedBotId,a.matchedVariationIds[0]),children:[e.jsx(ys,{size:13}),e.jsx("span",{children:d("practiceVsCoachBtn")})]}),e.jsxs("button",{type:"button",className:"btn-3d btn-3d-secondary scout-inline-btn",onClick:()=>m({searchQuery:a.eco,color:a.color}),children:[e.jsx(Ze,{size:13}),e.jsx("span",{children:d("scoutViewInAcademyBtn")})]})]})]},`${a.color}-${a.openingId}`)})})]}),P==="mistakes"&&e.jsxs("div",{className:"scout-tab-content",children:[e.jsxs("div",{className:"surface-card scout-mistakes-bar",children:[e.jsxs("div",{children:[e.jsx("strong",{children:h==="pt"?`${c.mistakeDrills.length} erros críticos extraídos`:`${c.mistakeDrills.length} critical mistakes extracted`}),e.jsx("p",{children:h==="pt"?"Pratique direto das suas próprias posições ou envie tudo para a fila SRS.":"Drill straight from your own positions or send them all to your SRS queue."})]}),e.jsxs("div",{className:"scout-mistakes-actions",children:[e.jsxs("button",{type:"button",className:"btn-3d btn-3d-primary scout-inline-btn",disabled:c.mistakeDrills.length===0,onClick:()=>qe(c.mistakeDrills),children:[e.jsx(es,{size:14,fill:"currentColor"}),e.jsxs("span",{children:[d("scoutTrainAllMistakesBtn")," (",c.mistakeDrills.length,")"]})]}),e.jsxs("button",{type:"button",className:"btn-3d btn-3d-secondary scout-inline-btn",disabled:c.mistakeDrills.length===0,onClick:()=>{const a=j(c.mistakeDrills);Q(a>0?{pt:`${a} erro(s) enviados para Revisão SRS!`,en:`${a} mistake(s) sent to SRS Review!`}:{pt:"Esses erros já estão na sua Revisão SRS.",en:"These mistakes are already in your SRS Review."})},children:[e.jsx(Vs,{size:14}),e.jsx("span",{children:d("scoutSendToReviewBtn")})]})]})]}),c.mistakeDrills.length===0?e.jsx("div",{className:"surface-card scout-empty-box",children:e.jsx("p",{children:h==="pt"?`Não encontrei erros grandes ${c.gamesSearched===1?"na partida":`nas ${c.gamesSearched} partidas`} em que procurei. A busca é rápida e deixa passar erros, então isso ainda diz pouco.`:`I found no big mistakes in the ${c.gamesSearched===1?"game":`${c.gamesSearched} games`} I searched. The search is quick and misses some, so this does not say much yet.`})}):e.jsx("div",{className:"scout-mistakes-grid",children:c.mistakeDrills.map(a=>{const u=!!Ne[a.id],x=ns(a.playedSan,h),E=ns(a.bestSan,h);return e.jsxs("article",{className:"surface-card scout-mistake-card",children:[e.jsxs("div",{className:"scout-mistake-top",children:[e.jsx("div",{className:"scout-mistake-board",children:e.jsx(Cs,{fen:a.fen,orientation:a.orientation,boardTheme:t.settings.boardTheme,pieceSet:t.settings.pieceSet})}),e.jsxs("div",{className:"scout-mistake-meta",children:[e.jsxs("div",{className:"scout-opening-badges",children:[e.jsx("span",{className:"pill-badge mono",children:h==="pt"?`l. ${a.moveNumber}`:`m. ${a.moveNumber}`}),e.jsx("span",{className:"pill-badge",children:a.phase==="opening"?d("catOpening"):a.phase==="endgame"?d("catEndgame"):h==="pt"?"Meio-Jogo":"Middlegame"})]}),e.jsxs("strong",{children:["vs ",a.opponentName]}),e.jsxs("span",{className:"scout-mistake-played mono",children:[h==="pt"?"Jogado:":"Played:"," ",e.jsx("span",{className:"is-blunder",children:x})]}),u&&e.jsxs("span",{className:"scout-mistake-best mono",children:[h==="pt"?"Melhor:":"Best:"," ",e.jsx("span",{className:"is-best",children:E})]})]})]}),e.jsxs("div",{className:"scout-opening-actions",children:[e.jsxs("button",{type:"button",className:"btn-3d btn-3d-primary scout-inline-btn",onClick:()=>qe([a]),children:[e.jsx(es,{size:13,fill:"currentColor"}),e.jsx("span",{children:d("scoutPracticePositionBtn")})]}),e.jsxs("button",{type:"button",className:"btn-3d btn-3d-secondary scout-inline-btn",onClick:()=>ee(S=>({...S,[a.id]:!S[a.id]})),children:[u?e.jsx(st,{size:13}):e.jsx(ot,{size:13}),e.jsx("span",{children:u?h==="pt"?"Ocultar":"Hide":h==="pt"?"Ver Lance":"Reveal"})]})]})]},a.id)})})]}),P==="stats"&&e.jsxs("div",{className:"scout-stats-grid",children:[e.jsxs("article",{className:"surface-card scout-stat-panel",children:[e.jsx("h3",{children:h==="pt"?"Desempenho por Cor":"Performance by Color"}),e.jsxs("div",{className:"scout-split-row",children:[e.jsx("span",{children:d("filterWhite")}),e.jsxs("span",{className:"mono",children:[h==="pt"?`${c.stats.whiteWins}V / ${c.stats.whiteDraws}E / ${c.stats.whiteLosses}D`:`${c.stats.whiteWins}W / ${c.stats.whiteDraws}D / ${c.stats.whiteLosses}L`," ","(",c.stats.whiteScorePct,"%)"]})]}),Pe(c.stats.whiteWins,c.stats.whiteDraws,c.stats.whiteLosses),e.jsxs("div",{className:"scout-split-row",style:{marginTop:10},children:[e.jsx("span",{children:d("filterBlack")}),e.jsxs("span",{className:"mono",children:[h==="pt"?`${c.stats.blackWins}V / ${c.stats.blackDraws}E / ${c.stats.blackLosses}D`:`${c.stats.blackWins}W / ${c.stats.blackDraws}D / ${c.stats.blackLosses}L`," ","(",c.stats.blackScorePct,"%)"]})]}),Pe(c.stats.blackWins,c.stats.blackDraws,c.stats.blackLosses)]}),e.jsxs("article",{className:"surface-card scout-stat-panel",children:[e.jsx("h3",{children:h==="pt"?"Ritmos de Jogo":"Time Controls"}),e.jsx("div",{className:"scout-tc-list",children:Object.entries(c.stats.byTimeClass).filter(([,a])=>a.games>0).map(([a,u])=>e.jsxs("div",{className:"scout-tc-item",children:[e.jsxs("div",{className:"scout-split-row",children:[e.jsx("span",{style:{textTransform:"capitalize"},children:a}),e.jsxs("span",{className:"mono",children:[u.games," • ",u.scorePct,"%"]})]}),Pe(u.wins,u.draws,u.losses)]},a))})]}),e.jsxs("article",{className:"surface-card scout-stat-panel",children:[e.jsx("h3",{children:h==="pt"?"Desfechos das Partidas":"Game Terminations"}),e.jsxs("div",{className:"scout-term-grid mono",children:[e.jsxs("div",{children:[e.jsx("span",{children:h==="pt"?"Mate (V/D)":"Mate (W/L)"}),e.jsxs("strong",{children:[c.stats.terminations.checkmateWon," /"," ",c.stats.terminations.checkmateLost]})]}),e.jsxs("div",{children:[e.jsx("span",{children:h==="pt"?"Abandono (V/D)":"Resign (W/L)"}),e.jsxs("strong",{children:[c.stats.terminations.resignWon," /"," ",c.stats.terminations.resignLost]})]}),e.jsxs("div",{children:[e.jsx("span",{children:h==="pt"?"Tempo (V/D)":"Timeout (W/L)"}),e.jsxs("strong",{children:[c.stats.terminations.timeoutWon," /"," ",c.stats.terminations.timeoutLost]})]}),e.jsxs("div",{children:[e.jsx("span",{children:h==="pt"?"Empates":"Draws"}),e.jsx("strong",{children:c.stats.terminations.draws})]})]})]}),e.jsxs("article",{className:"surface-card scout-stat-panel",children:[e.jsx("h3",{children:h==="pt"?"Conversão em Finais":"Endgame Conversion"}),e.jsxs("div",{className:"scout-endgame-summary",children:[e.jsx("span",{className:"scout-kpi-val mono",children:c.stats.endgameGames>0?`${c.stats.endgameScorePct}%`:"—"}),e.jsx("p",{children:h==="pt"?`${c.stats.endgameGames} partida(s) chegaram a 28+ lances. Duração média: ${Math.round(c.stats.avgPlies/2)} lances.`:`${c.stats.endgameGames} game(s) reached move 28+. Average game length: ${Math.round(c.stats.avgPlies/2)} moves.`})]})]})]})]}),e.jsx(qs,{lang:h,status:V,onClose:U})]})};export{ga as ProfileScoutPage};
