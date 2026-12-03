/* ================= STAGE 2 : 인싸그램 알고리즘 세탁 ================= */
const IG_SEARCH=[
  {t:'산타 카리나',s:'최근 검색',i:'search',bad:1},
  {t:'#산타카리나',s:'게시물 12.4만개',i:'hash',bad:1},
  {t:'강남역 데이트 맛집',s:'최근 검색',i:'search'},
  {t:'카리나 산타 직캠',s:'최근 검색',i:'search',bad:1},
  {t:'신형 산타페 가격',s:'최근 검색',i:'search'},
  {t:'@xmas_stage_cam',s:'산타 무대 직캠 모음 · 팔로잉',i:'user',bad:1},
  {t:'여자친구 크리스마스 선물',s:'최근 검색',i:'search'},
  {t:'산타 카리나 4k 고화질',s:'최근 검색',i:'search',bad:1},
  {t:'#강아지산타옷',s:'게시물 3.1만개',i:'hash'},
  {t:'카리나 양갈래 산타',s:'최근 검색',i:'search',bad:1},
  {t:'축구 하이라이트',s:'최근 검색',i:'search'},
  {t:'에스파 팬미팅 산타 무대',s:'최근 검색',i:'search',bad:1}
];
const RL_GOOD=[
  {em:'🐶',c1:'#a8e063',c2:'#56ab2f',user:'daily_mungmung',cap:'산책 가자니까 춤추는 강아지 🐾',music:'멍멍 리믹스'},
  {em:'🚗',c1:'#d7e1ec',c2:'#5f7a95',user:'car_review_kr',cap:'신형 산타페 풀체인지 실물 리뷰 (산타 아님 주의)',music:'오리지널 오디오'},
  {em:'⚽',c1:'#7ee8a2',c2:'#1d976c',user:'football_now',cap:'크리스마스 매치 극장골 하이라이트 🔥',music:'관중 함성'},
  {em:'🎮',c1:'#667eea',c2:'#764ba2',user:'game_clip',cap:'1:5 역전 펜타킬 하이라이트',music:'게임 BGM'},
  {em:'🐱',c1:'#fbd3e9',c2:'#bb377d',user:'cat_lab',cap:'고양이 액체설 증명 영상 3탄',music:'야옹 사운드'},
  {em:'🍜',c1:'#f8b500',c2:'#fceabb',user:'cook_alone',cap:'자취생 라면 레시피 3가지',music:'보글보글'},
  {em:'🐕',c1:'#ff9a9e',c2:'#e63946',user:'puppy_xmas',cap:'산타 옷 입은 강아지 모음 🎅 (강아지임)',music:'징글벨 멍멍'},
  {em:'📈',c1:'#43cea2',c2:'#185a9d',user:'stock_3min',cap:'나스닥 산타랠리 올까? 3분 정리',music:'경제 뉴스'},
  {em:'🔨',c1:'#e0c3fc',c2:'#8ec5fc',user:'diy_master',cap:'공구함 정리 꿀팁 (칼이나 망치 어디 둠?)',music:'뚝딱뚝딱'},
  {em:'🏀',c1:'#f6d365',c2:'#fda085',user:'hoops_daily',cap:'하프라인 버저비터 실화냐',music:'오리지널 오디오'},
  {em:'⛰️',c1:'#89f7fe',c2:'#66a6ff',user:'hiking_club',cap:'겨울 등산 초보 코스 추천 (산 타러 가자)',music:'자연의 소리'},
  {em:'🎸',c1:'#f093fb',c2:'#f5576c',user:'guitar_101',cap:'기타 초보 캐롤 연주',music:'징글벨 기타'}
];
const RL_BAD=[
  {cap:'산타 카리나 레전드 직캠 4K 🎅',user:'xmas_stage_cam',badge:'4K'},
  {cap:'카리나 산타 무대 0.5배속',user:'slowmo_idol',badge:'0.5x'},
  {cap:'산타 카리나 보고 놀란 외국인 반응',user:'react_world',badge:'REACT'},
  {cap:'팬미팅 산타 무대 교차편집',user:'edit_master',badge:'교차편집'},
  {cap:'산타 카리나 양갈래 버전 모음',user:'xmas_stage_cam',badge:'DAY2'},
  {cap:'에스파 팬미팅 산타 의상 비하인드',user:'idol_behind',badge:'비하인드'},
  {cap:'#산타카리나 챌린지 따라 해봄',user:'challenge_kr',badge:'챌린지'},
  {cap:'카리나발 산타랠리 왔다 📈🎅',user:'meme_factory',badge:'밈'}
];
function igView(v){['search','explore','reels'].forEach(k=>$('#ig-'+k).classList.toggle('on',k===v));$('#s-insta').classList.toggle('dark',v==='reels');root.style.setProperty('--sbc',v==='reels'?'#fff':'#111');
  $('#ig-nav-search').querySelector('.ic').classList.toggle('cur',v!=='reels');$('#ig-nav-reels').querySelector('.ic').classList.toggle('cur',v==='reels')}
function igBanner(text,good){$$('.ig-banner').forEach(b=>b.remove());const b=document.createElement('div');b.className='ig-banner'+(good?' good':'');b.textContent=text;$('#s-insta').appendChild(b);return b}
function buildGrid(kind){const g=$('#ig-grid');g.innerHTML='';
  const badL=['산타 카리나 직캠','4K 고화질','0.5배속','팬미팅 산타','#산타카리나','양갈래 산타','교차편집','반응 모음','산타 무대','비하인드','챌린지','산타 카리나','레전드 무대','직캠 모음','DAY 2'];
  const goodT=[['🐶','#a8e063','#56ab2f','산책 강아지'],['🚗','#d7e1ec','#5f7a95','신형 SUV 리뷰'],['⚽','#7ee8a2','#1d976c','극장골'],['🐱','#fbd3e9','#bb377d','고양이'],['🎮','#667eea','#764ba2','펜타킬'],['🍜','#f8b500','#fceabb','라면 레시피'],['🏀','#f6d365','#fda085','버저비터'],['🐕','#ff9a9e','#e63946','산타 강아지'],['⛰️','#89f7fe','#66a6ff','등산 코스'],['🎸','#f093fb','#f5576c','캐롤 기타'],['🏎️','#ffecd2','#fcb69f','F1 피트스톱'],['🐹','#fdfcfb','#e2d1c3','햄스터'],['☕','#d4a373','#6f4518','에스프레소'],['🛠️','#e0c3fc','#8ec5fc','공구 정리'],['🦮','#c1dfc4','#deecdd','리트리버'],['🏈','#f7797d','#fbd786','터치다운'],['🎄','#56ab2f','#a8e063','트리 만들기'],['🚙','#bdc3c7','#2c3e50','오프로드']];
  for(let i=0;i<18;i++){const t=document.createElement('div');const tall=(i===2||i===9||i===14);t.className='tile'+(tall?' tall':'');t.style.animationDelay=(kind==='good'?i*70:i*25)+'ms';
    if(kind==='bad'){t.innerHTML=santaArt(i,'')+`<span class="lbl">${badL[i%badL.length]}</span>`+(tall?`<span class="rlic">${ic('reels')}</span>`:'')}
    else{const [e,a,b,l]=goodT[i%goodT.length];t.innerHTML=emojiArt(e,a,b,tall?'72px':'50px')+`<span class="lbl">${l}</span>`+(tall?`<span class="rlic">${ic('reels')}</span>`:'')}
    g.appendChild(t)}}
function igSearch(){return new Promise(res=>{const tok=RUN;const box=$('#ig-rec');box.innerHTML='';let left=0;
  IG_SEARCH.forEach(it=>{const r=document.createElement('div');r.className='ig-row';if(it.bad)left++;
    const ava=it.i==='user'?`<div class="ig-ava user"><span>🎅</span></div>`:`<div class="ig-ava">${ic(it.i)}</div>`;
    r.innerHTML=`${ava}<div class="ig-tx"><b></b><small></small></div><button class="ig-x" aria-label="삭제">${ic('x')}</button>`;r.querySelector('b').textContent=it.t;r.querySelector('small').textContent=it.s;
    r.querySelector('.ig-x').onclick=()=>{if(tok!==RUN||r.dataset.done)return;
      if(it.bad){r.dataset.done=1;r.classList.add('gone');SFX.del();addScore(100);S.deleted++;floatAt(r,'+100','good');left--;HUD.title(`검색 기록 삭제 ${total-left}/${total}`);setTimeout(()=>r.remove(),300);if(!left)finish()}
      else{SFX.bad();r.classList.add('err');shake(r);setTimeout(()=>r.classList.remove('err'),500);floatAt(r,'남겨둬야 돼!','bad');lifeLost(it.t.includes('산타')?'"산타"만 보고 지우면 안 돼! 평범한 기록은 남겨야 자연스러워':'평범한 기록은 남겨둬야 자연스럽지!','st2')}};
    box.appendChild(r)});
  const total=left;HUD.title(`검색 기록 삭제 0/${total}`);let T=24000,t0=performance.now();
  loopOn('igs',()=>{if(tok!==RUN){loopOff('igs');return}const p=(performance.now()-t0)/T;HUD.bar(1-p,true);
    if(p>=1){t0=performance.now();T=12000;SFX.bad();lifeLost('여친이 재촉한다! "캡처 언제 와?" ⏰','st2')}});
  function finish(){loopOff('igs');res()}})}
function reelEl(item){const el=document.createElement('div');el.className='reel next';
  const art=item.bad?santaArt(item.v||0,item.badge,true):emojiArt(item.em,item.c1,item.c2,'120px');
  el.innerHTML=`${art}<div class="shade"></div><div class="rl-top">릴스<span class="sp"></span>${ic('camera')}</div>
  <div class="rl-side"><span class="lk">${ic('heart')}${item.likes}</span><span>${ic('msg')}${item.cm}</span><span>${ic('send')}</span><span>${ic('moreh')}</span></div>
  <div class="rl-info"><div class="rl-user"><i>${item.bad?'🎅':item.em}</i><span></span><em>팔로우</em></div><div class="cap"></div><div style="opacity:.8;font-size:12px;margin-top:6px">♫ ${item.music||'원본 오디오'}</div></div>
  <div class="rl-prog"><i></i></div>`;
  el.querySelector('.rl-user span').textContent=item.user;el.querySelector('.cap').textContent=item.cap;return el}
function reelDeck(){const bad=shuffle(RL_BAD).map((x,i)=>({...x,bad:1,v:i})),good=shuffle(RL_GOOD);const out=[];let b=0,g=0;
  while(b<bad.length||g<good.length){const useBad=b<bad.length&&(g>=good.length||Math.random()<.47);out.push(useBad?bad[b++]:good[g++])}
  return out.map(x=>({...x,likes:(Math.floor(rand(2,98))/10).toFixed(1)+'만',cm:Math.floor(rand(120,9800)).toLocaleString()}))}
function igReels(){return new Promise(res=>{const tok=RUN;const stack=$('#rl-stack');stack.innerHTML='';let deck=reelDeck(),di=0;let meter=0,dur=3800,cur=null,busy=true,first=true;
  HUD.title('릴스 알고리즘 세탁');HUD.bar(0);
  const next=(how)=>{if(tok!==RUN)return;if(di>=deck.length){deck=reelDeck();di=0}const item=deck[di++];const el=reelEl(item);stack.appendChild(el);void el.offsetWidth;
    if(cur){const old=cur.el;old.classList.add(how==='left'?'left':'out');setTimeout(()=>old.remove(),420)}
    el.classList.remove('next');cur={el,item,t0:performance.now()+380,dur};busy=false;if(first){first=false}};
  const judge=(a)=>{if(busy||!cur||tok!==RUN)return;busy=true;const bad=!!cur.item.bad;let dead=false;const el=cur.el;
    if(a==='like'){const h=document.createElement('div');h.className='bigheart';h.innerHTML=ic('heart');el.appendChild(h);el.querySelector('.lk').classList.add('liked');
      if(!bad){meter+=10;addScore(150);S.liked++;SFX.like();floatAt($('#rl-like'),'+150 정화','good')}else{SFX.bad();meter=Math.max(0,meter-10);dead=lifeLost('카리나 영상에 좋아요를 눌러버렸다!','st2')}}
    else if(a==='no'){const n=document.createElement('div');n.className='nointer';n.innerHTML='<b>관심 없음</b>이런 게시물이 덜 표시됩니다';el.appendChild(n);
      if(bad){meter+=10;addScore(150);S.deleted++;SFX.del();floatAt($('#rl-no'),'+150 정화','good')}else{SFX.bad();meter=Math.max(0,meter-10);dead=lifeLost('평범한 영상에 관심 없음?! 그게 더 수상해','st2')}}
    else{if(bad){SFX.bad();meter=Math.max(0,meter-10);dead=lifeLost('끝까지 봐버렸다! 알고리즘 오염 +1','st2')}else{SFX.meh();toast('좋아요를 놓쳤다! 강아지는 좋아요 ♥',1100)}}
    HUD.bar(meter/100);if(dead)return;
    if(meter>=100){setTimeout(()=>{if(tok!==RUN)return;loopOff('rl');res()},700);return}
    setTimeout(()=>{if(tok!==RUN)return;dur=Math.max(1800,dur-130);next(a==='no'?'left':'up')},a==='timeout'||a==='skip'?250:620)};
  $('#rl-like').onclick=()=>judge('like');$('#rl-no').onclick=()=>judge('no');
  let p0=null,lastTap=0;
  stack.onpointerdown=e=>{p0={x:e.clientX,y:e.clientY}};
  stack.onpointerup=e=>{if(!p0)return;const k=$('#screen').getBoundingClientRect().width/scrW();const dx=(e.clientX-p0.x)/k,dy=(e.clientY-p0.y)/k;p0=null;
    if(dx<-60&&Math.abs(dy)<80)return judge('no');if(dy<-70&&Math.abs(dx)<80)return judge('skip');
    if(Math.abs(dx)<12&&Math.abs(dy)<12){const n=performance.now();if(n-lastTap<320){lastTap=0;judge('like')}else lastTap=n}};
  next('up');
  loopOn('rl',()=>{if(tok!==RUN){loopOff('rl');return}if(!cur||busy)return;const p=(performance.now()-cur.t0)/cur.dur;const bar=cur.el.querySelector('.rl-prog');bar.firstElementChild.style.width=clamp(p,0,1)*100+'%';bar.classList.toggle('warn',!!cur.item.bad&&p>.55);if(p>=1)judge('timeout')});
})}
async function stage2(){
  snapStats();S.lives=3;HUD.on('검색 기록 삭제');$('#rl-stack').innerHTML='';$$('.ig-banner').forEach(b=>b.remove());igView('search');
  if(CUR!=='s-insta')await pixelInto('s-insta');
  await card({tag:'STAGE 2',title:'인싸그램 알고리즘 세탁',msg:'흠… 일단 믿어줄게. 대신 인스타 탐색 탭 캡처 보내 🙂',how:[['🔍','먼저 <b>검색 기록</b>에서 카리나 관련만 <b>✕</b>로 삭제'],['🙂','평범한 기록까지 지우면 <span class="no">더 수상해!</span> (♥ -1)'],['⏰','노란 바가 다 차기 전에 끝내기']],btn:'지우기 시작!'});
  await igSearch();SFX.clear();toast('검색 기록 정리 완료! 근데 탐색 탭이…',1400);await w(900);
  igView('explore');buildGrid('bad');await w(700);igBanner('탐색 탭이 전부 산타다…😱\n알고리즘을 바꿔야 해!');await w(2200);$$('.ig-banner').forEach(b=>b.remove());
  await card({tag:'STAGE 2-2',title:'릴스로 알고리즘 바꾸기',how:[['🎅','카리나 릴스 → <span class="no">관심 없음</span> (← 스와이프도 OK)'],['🐶','강아지·자동차·축구 → <span class="ok">♥ 좋아요</span> (더블탭도 OK)'],['⚠️','"산타"가 들어가도 <b>강아지·자동차</b>면 좋아요!'],['⏳','카리나 릴스를 끝까지 보면 ♥ -1']],btn:'세탁 시작!'});
  igView('reels');await igReels();
  igView('explore');buildGrid('good');SFX.clear();await w(500);igBanner('알고리즘 세탁 완료 ✨\n이제 강아지랑 자동차뿐!',true);addScore(500);floatText('+500 보너스',scrW()/2,scrH()*.5,'gold');await w(2400);$$('.ig-banner').forEach(b=>b.remove());
}
