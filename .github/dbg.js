const fs=require('fs');const src=fs.readFileSync('beta/index.html','utf8');
const grab=n=>src.match(new RegExp('const '+n+' = `([\\s\\S]*?)`;'))[1];
const CARD=grab('CARD');const base=eval('`'+grab('Q_DESC')+'`');
const V={page:1,genres:null,tags:['Iyashikei','Camping'],not:null,sort:['POPULARITY_DESC'],minScore:null,popMax:null,formats:['TV','TV_SHORT','MOVIE','ONA','OVA']};
const strip=(q,s)=>q.replace(s,'');
const variants={
 base:[base,V],
 noRel:[strip(base,' relations{edges{relationType(version:2) node{type}}}'),V],
 noTags:[strip(base,' tags{name rank}'),V],
 noStatus:[strip(base,',status_in:[FINISHED,RELEASING]'),V],
 noNotIn:[base.replace(',id_not_in:$not',''),V],
 noNullVars:[base,{page:1,tags:['Iyashikei','Camping'],sort:['POPULARITY_DESC'],formats:['TV','TV_SHORT','MOVIE','ONA','OVA']}],
 noDates:[base.replace('startDate_greater:$after,startDate_lesser:$before,',''),V],
 noEps:[base.replace('episodes_greater:$epMin,episodes_lesser:$epMax,',''),V],
 noScorePop:[base.replace('averageScore_greater:$minScore,popularity_lesser:$popMax,',''),V],
};
(async()=>{for(const [n,[q,v]] of Object.entries(variants)){await new Promise(r=>setTimeout(r,2000));
 const r=await fetch('https://graphql.anilist.co',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({query:q,variables:v})});
 const t=await r.text();let j={};try{j=JSON.parse(t)}catch{}
 const sum=j.errors?'ERR '+JSON.stringify(j.errors).slice(0,200):'OK '+(j.data?.Page?.media?.length)+' '+JSON.stringify(j.data?.Page?.media?.slice(0,2).map(m=>m.title.romaji));
 console.log(`::notice title=${n} ${r.status}::${sum}`);}})();
