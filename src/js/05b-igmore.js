/* ================= 인싸그램: search history, following list, saved posts ================= */
/* All handles are made up. Karina-related ones are fan accounts invented for the game (no real account names). */
const IGS=[
  {k:1,t:'산타 카리나'},
  {h:'daily_puppy_kr',n:'오늘의 강아지',e:'🐶'},
  {k:1,h:'santa.karina.zip',n:'산타 카리나 모음',e:'🎅'},
  {t:'마라탕 맛집'},
  {k:1,t:'카리나 산타 직캠'},
  {h:'jagi_heart',n:'자기♥',gf:1},
  {t:'강아지 미용'},
  {k:1,h:'karina_4k_cam',n:'카리나 직캠 4K',e:'🎄'},
  {k:1,t:'카리나 무보정'},
  {t:'축구 하이라이트'}];
const IGF=[
  {h:'jagi_heart',n:'자기♥',gf:1},
  {h:'minsu_0412',n:'김민수',e:'🧢'},
  {k:1,h:'santa.karina.zip',n:'산타 카리나 모음',e:'🎅'},
  {h:'daily_puppy_kr',n:'오늘의 강아지',e:'🐶'},
  {h:'football_kr_daily',n:'축구 하이라이트',e:'⚽'},
  {k:1,h:'karina_4k_cam',n:'카리나 직캠 4K',e:'🎄'},
  {h:'jh.park_',n:'박재현',e:'🎧'},
  {h:'seoul_mukbang',n:'서울 먹방',e:'🍜'},
  {k:1,h:'karina.daily.moment',n:'카리나 데일리',e:'❄️'},
  {h:'cat_lover.kr',n:'고양이 집사',e:'🐱'},
  {h:'travel_jeju',n:'제주 여행',e:'🌊'},
  {k:1,h:'my_santa_k',n:'나만의 산타 🎅',e:'⭐'},
  {h:'car_wash_asmr',n:'세차 ASMR',e:'🚗'}];
const IG_SAVED=[{k:1,v:4},{o:'dog',n:2},{k:1,v:5},{o:'car',n:1},{o:'food',n:0},{k:1,v:0},{o:'soccer',n:1},{k:1,v:2},{o:'game',n:0}];
const AV_COLS=[['#dff3ff','#9bd2f5'],['#fff1d6','#ffc879'],['#e5f8e8','#9fdcaa'],['#f1e6ff','#c7a6f5'],['#ffe6ee','#f5a3bd']];
const IgMore={search:[],follow:[],saved:[],onChange:null,onBack:null,onOpenSaved:null,
  reset(){this.search=IGS.map(x=>({...x}));this.follow=IGF.map(x=>({...x,on:true}));
    this.saved=IG_SAVED.map(t=>{const r={...t,saved:true};if(r.k){r.id=kId(r.v);r.tt=K_TT[r.id]||'산타 카리나 🎅'}else{const [id,tt]=othV(r.o,r.n);r.id=id;r.tt=tt}return r});
    this.renderSearch();this.renderFollow();this.renderSaved()},
  av(x){if(x.gf)return gfAvatar();if(x.k)return emoAv(x.e,'#ffe1e1','#e63946');const c=AV_COLS[x.h.length%AV_COLS.length];return emoAv(x.e,c[0],c[1])},
  searchLeft(){return this.search.filter(x=>x.k&&!x.gone)},
  fansLeft(){return this.follow.filter(x=>x.k&&x.on)},
  savedLeft(){return this.saved.filter(x=>x.k&&x.saved)},
  renderSearch(){$('#igs-list').innerHTML=this.search.map((x,i)=>x.gone?'':`<div class="igs-row" data-i="${i}">${x.h
      ?`<span class="av" style="background-image:url(${this.av(x)})"></span><span class="tx"><b>${esc(x.h)}</b><small>${esc(x.n)} · 팔로잉</small></span>`
      :`<span class="av kw">${ic('search')}</span><span class="tx"><b class="n">${esc(x.t)}</b></span>`}<button class="x" aria-label="삭제">${ic('x')}</button></div>`).join('')},
  cnt(){$('#igf-n').textContent=200+this.follow.filter(x=>x.on).length},
  renderFollow(){this.cnt();$('#igf-list').innerHTML=this.follow.map((x,i)=>`<div class="igf-row" data-i="${i}"><span class="av" style="background-image:url(${this.av(x)})"></span><span class="tx"><b>${esc(x.h)}</b><small>${esc(x.n)}</small></span><button class="fb${x.on?'':' blue'}">${x.on?'팔로잉':'팔로우'}</button><span class="mo">${ic('moreh')}</span></div>`).join('')},
  renderSaved(){const items=this.saved.filter(x=>x.saved);
    $('#igv-grid').innerHTML=items.map((r,j)=>`<button class="igv-t" data-j="${j}">${thumbImg(r.id,'loading="lazy"')}</button>`).join('')||'<div class="igv-empty">저장된 게시물이 없습니다</div>'},
  openSearch(){this.renderSearch();show('s-igsearch',true)},
  openFollow(){this.renderFollow();show('s-igfollow',true);$('#igf-list').scrollTop=0},
  openSaved(){this.renderSaved();show('s-igsaved',true);$('#igv-grid').scrollTop=0},
  init(){
    $('#igs-list').addEventListener('click',e=>{const b=e.target.closest('.x');if(!b)return;SFX.tap();const row=b.closest('.igs-row');const x=this.search[+row.dataset.i];if(!x||x.gone)return;
      x.gone=true;row.classList.add('del');setTimeout(()=>row.remove(),260);this.onChange&&this.onChange('delsearch',x)});
    $('#igf-list').addEventListener('click',e=>{const b=e.target.closest('.fb');if(!b)return;SFX.tap();const x=this.follow[+b.closest('.igf-row').dataset.i];
      x.on=!x.on;b.textContent=x.on?'팔로잉':'팔로우';b.classList.toggle('blue',!x.on);this.cnt();this.onChange&&this.onChange(x.on?'refollow':'unfollow',x)});
    $('#igv-grid').addEventListener('click',e=>{const t=e.target.closest('.igv-t');if(!t)return;SFX.tap();this.onOpenSaved&&this.onOpenSaved(this.saved.filter(x=>x.saved),+t.dataset.j)});
    ['#igs-back','#igf-back','#igv-back'].forEach(s=>$(s).onclick=()=>{SFX.tap();this.onBack&&this.onBack()})}
};

/* what she shares in the DM: a meme post (text + emoji only) */
function memePost(){return `<div class="idm-post"><div class="hd"><span class="pav" style="background-image:url(${emoAv('😂','#fff3b0','#ffc857')})"></span><b>meme_daily_kr</b></div>
  <div class="img"><p>산타 카리나 영상<br>딱 한 번 본 남친의<br>인스타 탐색 탭 상태</p><div class="g">${'<i>🎅</i>'.repeat(9)}</div></div>
  <div class="ft"><b>meme_daily_kr</b> 뜨끔하면 공유 ㅋㅋㅋ</div></div>`}
/* what he sends back: his own capture of the explore tab (the tiles as they are now) */
function igCapture(n){const t=Explore.tiles.slice(0,9);
  return `<div class="idm-cap"><div class="g">${t.map(x=>thumbImg(x.k?kId(x.v):othV(x.o,x.n)[0],'')).join('')}</div><span class="n">1/${n}</span></div>`}
