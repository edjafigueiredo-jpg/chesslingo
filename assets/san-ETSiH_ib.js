const n={N:"C",B:"B",R:"T",Q:"D",K:"R"};function t(e,c){return c==="en"?e:e.replace(/^[NBRQK]/,r=>n[r]).replace(/=([NBRQ])/,(r,l)=>`=${n[l]}`)}export{t as l};
