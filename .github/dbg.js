const fs=require('fs');const src=fs.readFileSync('beta/index.html','utf8');
const th=eval('['+src.match(/const BR_THEMES = \[([\s\S]*?)\n\];/)[1]+']');
const post=async(query,variables={})=>{await new Promise(r=>setTimeout(r,2600));const r=await fetch('https://graphql.anilist.co',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({query,variables})});if(r.status===429){await new Promise(r=>setTimeout(r,65000));return post(query,variables);}return [r.status,await r.json().catch(()=>({}))];};
(async()=>{for(const T of th){const out=[];
 for(const s of T.e){const q=T.k==='char'?'query($s:String){Page(perPage:3){characters(search:$s,sort:[SEARCH_MATCH,FAVOURITES_DESC]){id name{full} favourites}}}':'query($s:String){Page(perPage:3){media(search:$s,type:ANIME,isAdult:false,sort:[SEARCH_MATCH]){id title{romaji english} format popularity}}}';
  const [st,j]=await post(q,{s});const L=T.k==='char'?j.data?.Page?.characters:j.data?.Page?.media;
  out.push(s+'=>'+(L||[]).map(x=>x.id+':'+(x.name?.full||((x.title.english||x.title.romaji)+'/'+x.format+'/'+x.popularity))+(x.favourites!=null?'/'+x.favourites:'')).join(',')+(st!==200?'#'+st:''));}
 console.log(`::notice title=${T.t}::${out.join(' ; ').slice(0,4000)}`);}})();
