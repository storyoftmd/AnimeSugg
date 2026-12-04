const fs=require('fs');const src=fs.readFileSync('beta/index.html','utf8');
const grab=n=>src.match(new RegExp('const '+n+' = `([\\s\\S]*?)`;'))[1];
const CARD=grab('CARD');const Q_CPULL=grab('Q_CPULL'),Q_GEM=eval('`'+grab('Q_GEM')+'`');
const th=eval('['+src.match(/const BR_THEMES = \[([\s\S]*?)\n\];/)[1]+']');
const post=async(query,variables={})=>{await new Promise(r=>setTimeout(r,2100));const r=await fetch('https://graphql.anilist.co',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({query,variables})});return [r.status,await r.json().catch(()=>({}))];};
const note=(t,m)=>console.log(`::notice title=${t}::${String(m).replace(/\n/g,' ').slice(0,1000)}`);
const SU='https://uabpzbslixjjqhpfbubp.supabase.co',K='sb_publishable_ilnRv4r9j5z5aEd5Au_P4Q_8gAGymZD';
(async()=>{
 for(const [fn,b] of [['bracket_results',{w:0}],['hype_eps',{aid:1}],['hype_chart',{aid:1,e:1}],['bracket_now',{}]]){const r=await fetch(SU+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:K,'Content-Type':'application/json'},body:JSON.stringify(b)});note('supa '+fn+' '+r.status,(await r.text()).slice(0,300));}
 {const r=await fetch(SU+'/rest/v1/rpc/bracket_vote',{method:'POST',headers:{apikey:K,'Content-Type':'application/json'},body:JSON.stringify({m:0,p:0})});note('supa anon vote (should be refused) '+r.status,(await r.text()).slice(0,200));}
 for(const p of [1,2,10,60,120]){const [st,j]=await post(Q_CPULL,{p});note('pull p'+p+' '+st,j.errors?JSON.stringify(j.errors):j.data.Page.characters.slice(0,4).map(c=>c.name.full+'('+c.favourites+')/'+(c.media.nodes[0]?.title.romaji||'NO ANIME')).join(' | ')+' n='+j.data.Page.characters.length+' noanime='+j.data.Page.characters.filter(c=>!c.media.nodes[0]).length);}
 {const [st,j]=await post(Q_GEM,{p:3});note('gem '+st,j.errors?JSON.stringify(j.errors):j.data.Page.media.length+' '+j.data.Page.media.slice(0,3).map(m=>m.title.english||m.title.romaji).join(' | '));}
 for(const T of th){
  const f=T.k==='char'?'Character(search:$) {id name{full} image{large}}':'Media(search:$,type:ANIME,isAdult:false) {id title{romaji english} coverImage{large color}}';
  const q='query{'+T.e.map((s,i)=>`e${i}:${f.replace('$',JSON.stringify(s))}`).join(' ')+'}';
  const [st,j]=await post(q);const d=j.data||{};
  note(T.t+' '+st,(j.errors?'ERR '+JSON.stringify(j.errors).slice(0,200)+' || ':'')+T.e.map((s,i)=>{const x=d['e'+i];return s+'=>'+(x?(x.name?.full||x.title?.english||x.title?.romaji):'NULL');}).join(' ; '));
 }
})();
