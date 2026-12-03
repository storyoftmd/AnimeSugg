const fs=require('fs');const src=fs.readFileSync('beta/index.html','utf8');
const grab=n=>{const m=src.match(new RegExp('const '+n+' = `([\\s\\S]*?)`;'));return m[1];};
const CARD=grab('CARD');const Q={};for(const n of ['Q_TAGS','Q_DESC','Q_SEED','Q_DCHAR','Q_HINT','Q_FIND'])Q[n]=eval('`'+grab(n)+'`');
const tests=[['Q_TAGS',{}],['Q_HINT',{s:'Death Note'}],['Q_SEED',{s:'Berserk'}],['Q_DCHAR',{q:'turns into fox'}],['Q_FIND',{q:'turns into fox'}],
 ['Q_DESC',{page:1,genres:null,tags:['Iyashikei','Camping'],not:null,sort:['POPULARITY_DESC'],minScore:null,popMax:null,formats:['TV','TV_SHORT','MOVIE','ONA','OVA']}],
 ['Q_DESC',{page:1,genres:['Sports'],tags:['Volleyball'],not:null,sort:['SCORE_DESC'],minScore:69,popMax:60000,formats:['TV','TV_SHORT','MOVIE','ONA','OVA']}],
 ['Q_DESC',{page:1,genres:['Romance','Drama'],tags:null,not:null,sort:['POPULARITY_DESC'],minScore:null,popMax:null,formats:['TV','TV_SHORT','ONA'],epMax:14}]];
(async()=>{for(const [n,v] of tests){await new Promise(r=>setTimeout(r,1500));
 const r=await fetch('https://graphql.anilist.co',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({query:Q[n],variables:v})});
 const t=await r.text();let j={};try{j=JSON.parse(t)}catch{}
 const sum=j.errors?'ERR '+JSON.stringify(j.errors).slice(0,300):JSON.stringify(j.data).slice(0,160);
 console.log(`::notice title=${n} ${r.status}::${sum.replace(/\n/g,' ')}`);}})();
