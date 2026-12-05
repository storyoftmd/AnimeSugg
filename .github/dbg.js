const fs=require('fs');const src=fs.readFileSync('beta/index.html','utf8');
const grab=n=>src.match(new RegExp('const '+n+' = `([\\s\\S]*?)`;'))[1];
const CARD=grab('CARD');const Q={};for(const n of ['Q_LSHOWS','Q_LNOW','Q_BANNERS','Q_MATCH','Q_CPULL'])Q[n]=eval('`'+grab(n)+'`');
const post=async(q,v)=>{await new Promise(r=>setTimeout(r,2600));const r=await fetch('https://graphql.anilist.co',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({query:q,variables:v})});const j=await r.json().catch(()=>({}));return [r.status,j];};
const out=[];
(async()=>{
 let [s,j]=await post(Q.Q_LSHOWS,{s:'WINTER',y:2027});out.push('LSHOWS '+s+' '+(j.errors?JSON.stringify(j.errors):j.data.Page.media.length+' shows: '+j.data.Page.media.slice(0,5).map(m=>(m.title.english||m.title.romaji)+'('+m.popularity+')').join('; ')));
 [s,j]=await post(Q.Q_LNOW,{ids:[113415,16498,21],p:1});out.push('LNOW '+s+' '+(j.errors?JSON.stringify(j.errors):j.data.Page.media.map(m=>m.id+':'+m.popularity+':'+m.averageScore).join(',')));
 [s,j]=await post(Q.Q_BANNERS,{ids:[113415,16498,21,1535]});out.push('BANNERS '+s+' '+(j.errors?JSON.stringify(j.errors):j.data.Page.media.map(m=>m.id+':'+(m.bannerImage?'yes':'no')).join(',')));
 [s,j]=await post(Q.Q_MATCH,{p:1});out.push('MATCH '+s+' '+(j.errors?JSON.stringify(j.errors):j.data.Page.media.length));
 console.log('::notice title=check::'+out.join(' || ').slice(0,3500));})();
