const fs=require('fs');const src=fs.readFileSync('beta/index.html','utf8');
const grab=n=>src.match(new RegExp('const '+n+' = `([\\s\\S]*?)`;'))[1];
const CARD=grab('CARD');const Q=eval('`'+grab('Q_DESC')+'`');
const F=['TV','TV_SHORT','MOVIE','ONA','OVA'];
const cases={camping:{page:1,tags:['Iyashikei','Camping'],sort:['POPULARITY_DESC'],formats:F},
 volleyGem:{page:1,genres:['Sports'],tags:['Volleyball'],sort:['SCORE_DESC'],minScore:69,popMax:60000,formats:F},
 shortSadRomance:{page:1,genres:['Romance','Drama'],sort:['POPULARITY_DESC'],formats:['TV','TV_SHORT','ONA'],epMax:14},
 bestNew:{page:1,genres:['Fantasy'],tags:['Dark Fantasy'],sort:['SCORE_DESC'],minScore:74,formats:F,after:20191231,not:[33]},
 nineties:{page:1,tags:['Space'],sort:['POPULARITY_DESC'],formats:F,after:19899999,before:20000000},
 longMovie:{page:1,genres:['Action'],sort:['POPULARITY_DESC'],formats:['TV','ONA'],epMin:49}};
(async()=>{for(const [n,v] of Object.entries(cases)){await new Promise(r=>setTimeout(r,2000));
 const r=await fetch('https://graphql.anilist.co',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({query:Q,variables:v})});
 const j=await r.json().catch(()=>({}));
 console.log(`::notice title=${n} ${r.status}::`+(j.errors?'ERR '+JSON.stringify(j.errors).slice(0,200):'OK '+j.data.Page.media.length+' '+JSON.stringify(j.data.Page.media.slice(0,3).map(m=>m.title.english||m.title.romaji))));}})();
