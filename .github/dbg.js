(async()=>{const out=[];for(const s of ['Sukuna','Pain','Ryoumen Sukuna']){await new Promise(r=>setTimeout(r,2500));
const r=await fetch('https://graphql.anilist.co',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({query:'query($s:String){Page(perPage:4){characters(search:$s,sort:[SEARCH_MATCH,FAVOURITES_DESC]){id name{full} favourites}}}',variables:{s}})});
const j=await r.json();out.push(s+'=>'+(j.data?.Page?.characters||[]).map(x=>x.id+':'+x.name.full+'/'+x.favourites).join(','));}
console.log('::notice title=ids::'+out.join(' ; '));})();
