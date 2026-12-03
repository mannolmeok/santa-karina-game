/* ================= STAGE 3 : 너튜브 시청 기록 스와이프 ================= */
const NT_BAD=[
  {t:'산타 카리나 레전드 직캠 (4K 60fps)',ch:'xmas_stage_cam',v:'조회수 312만회',d:'3:41'},
  {t:'[Shorts] 산타 카리나 0.25배속',ch:'slowmo_idol',v:'조회수 98만회',d:'0:58',sh:1},
  {t:'산타 카리나 보고 우는 외국인 반응 모음',ch:'react_world',v:'조회수 77만회',d:'12:05'},
  {t:'팬미팅 산타 무대 교차편집 (1일차+2일차)',ch:'edit_master',v:'조회수 154만회',d:'4:12'},
  {t:'산타 카리나 양갈래 vs 생머리 비교',ch:'idol_compare',v:'조회수 61만회',d:'8:30'},
  {t:'에스파 팬미팅 산타 의상 비하인드',ch:'idol_behind',v:'조회수 45만회',d:'6:02'},
  {t:'[Shorts] #산타카리나 챌린지',ch:'challenge_kr',v:'조회수 230만회',d:'0:31',sh:1},
  {t:'산타 카리나 10시간 반복 재생',ch:'loop_forever',v:'조회수 19만회',d:'10:00:00'},
  {t:'카리나발 산타랠리 밈 정리',ch:'meme_factory',v:'조회수 52만회',d:'5:47'},
  {t:'산타 카리나 직캠 화질 개선 버전',ch:'upscale_lab',v:'조회수 33만회',d:'3:40'},
  {t:'[Shorts] 산타 모자 쓰는 순간',ch:'xmas_stage_cam',v:'조회수 188만회',d:'0:15',sh:1},
  {t:'산타 무대 관객석 시점 풀캠',ch:'fan_seat_cam',v:'조회수 27만회',d:'4:55'},
  {t:'산타 카리나 사진 정리 (스크롤 주의)',ch:'idol_archive',v:'조회수 40만회',d:'7:18'}
];
const NT_GOOD=[
  {t:'신형 산타페 풀체인지 시승기 | 연비 실화?',ch:'카리뷰',v:'조회수 84만회',d:'18:22',em:'🚗',c1:'#d7e1ec',c2:'#5f7a95'},
  {t:'산타 옷 입은 강아지 모음 🎅🐶',ch:'멍멍TV',v:'조회수 120만회',d:'6:10',em:'🐕',c1:'#ff9a9e',c2:'#e63946'},
  {t:'EPL 크리스마스 매치 하이라이트',ch:'풋볼나우',v:'조회수 230만회',d:'9:58',em:'⚽',c1:'#7ee8a2',c2:'#1d976c'},
  {t:'자취 10년차 김치찌개 레시피',ch:'혼밥연구소',v:'조회수 51만회',d:'11:03',em:'🍲',c1:'#f8b500',c2:'#fceabb'},
  {t:'여자친구 크리스마스 선물 추천 TOP 10',ch:'선물고민끝',v:'조회수 66만회',d:'13:27',em:'🎁',c1:'#fbd3e9',c2:'#bb377d'},
  {t:'크리스마스 캐롤 1시간 (작업용)',ch:'카페뮤직',v:'조회수 410만회',d:'1:00:12',em:'🎄',c1:'#56ab2f',c2:'#a8e063'},
  {t:'롤 매드무비 | 1:5 펜타킬',ch:'게임클립',v:'조회수 39만회',d:'4:44',em:'🎮',c1:'#667eea',c2:'#764ba2'},
  {t:'나스닥 산타랠리 올까? 10분 정리',ch:'3분경제',v:'조회수 28만회',d:'10:31',em:'📈',c1:'#43cea2',c2:'#185a9d'},
  {t:'공구함 정리 꿀팁: 칼이나 망치 어디 둬?',ch:'DIY장인',v:'조회수 12만회',d:'7:40',em:'🔨',c1:'#e0c3fc',c2:'#8ec5fc'},
  {t:'겨울 등산 초보 코스 (산 타러 가요)',ch:'산타는청년',v:'조회수 9.8만회',d:'15:12',em:'⛰️',c1:'#89f7fe',c2:'#66a6ff'},
  {t:'고양이가 박스를 좋아하는 이유',ch:'냥과학',v:'조회수 74만회',d:'8:08',em:'🐱',c1:'#fbd3e9',c2:'#bb377d'}
];
function ntDeck(){const bad=shuffle(NT_BAD).map((x,i)=>({...x,bad:1,vv:i})),good=shuffle(NT_GOOD);const out=[bad[0],good[0]];let b=1,g=1;
  while(out.length<24&&(b<bad.length||g<good.length)){const useBad=b<bad.length&&(g>=good.length||Math.random()<.55);out.push(useBad?bad[b++]:good[g++])}return out}
function ntRowEl(it){const el=document.createElement('div');el.className='nt-row';
  const th=it.bad?santaArt(it.vv,''):emojiArt(it.em,it.c1,it.c2,'40px');
  el.innerHTML=`<div class="nt-bg"><span class="l">${ic('up')}좋아요</span><span class="r">삭제${ic('trash')}</span></div>
  <div class="nt-fg"><div class="nt-th">${th}${it.sh?'<span class="sht">Shorts</span>':''}<span class="dur">${it.d}</span></div><div class="nt-mt"><b></b><small></small><small></small></div><span style="color:#606060">${ic('more')}</span></div>`;
  el.querySelector('b').textContent=it.t;const sm=el.querySelectorAll('small');sm[0].textContent=it.ch;sm[1].textContent=it.v+' · 시청함';return el}
function tubeRun(){return new Promise(res=>{const tok=RUN;const list=$('#nt-list');$$('.nt-row,.nt-hand',list).forEach(x=>x.remove());
  const RH=100;list.style.setProperty('--rh',RH+'px');const deck=ntDeck(),total=deck.length;let rows=[],spawned=0,processed=0,hand=null,last=performance.now(),startAt=last+1400,done=false;
  const LH=()=>list.clientHeight;const k=()=>$('#screen').getBoundingClientRect().width/scrW();
  const finish=()=>{if(done)return;done=true;loopOff('nt');res()};
  const markProcessed=()=>{processed++;HUD.bar(processed/total);HUD.title(`시청 기록 삭제 ${processed}/${total}`)};
  const spawn=(y,pull=0)=>{const it=deck[spawned++];const el=ntRowEl(it);list.appendChild(el);const r={el,fg:el.querySelector('.nt-fg'),it,y,pull,state:'live'};rows.push(r);drag(r);el.style.transform=`translateY(${y}px)`;return r};
  const remove=r=>{const i=rows.indexOf(r);if(i>=0)rows.splice(i,1);r.el.remove()};
  const del=r=>{r.state='gone';markProcessed();if(hand){hand.remove();hand=null}
    r.fg.style.transition='transform .18s ease-in';r.fg.style.transform=`translateX(${-scrW()-20}px)`;
    if(r.it.bad){SFX.del();addScore(120);S.deleted++;floatAt(r.el,'+120','good')}else{SFX.bad();floatAt(r.el,'오삭제!','bad');if(lifeLost('카리나 영상 아닌데 지워버렸다! (오삭제)','st3'))return}
    setTimeout(()=>{const i=rows.indexOf(r);rows.slice(i+1).forEach(o=>o.pull+=RH);remove(r)},180)};
  const like=r=>{r.fg.style.transition='transform .22s cubic-bezier(.2,1.4,.4,1)';r.fg.style.transform='';
    if(r.it.bad){SFX.bad();floatAt(r.el,'좋아요?!','bad');lifeLost('카리나 영상에 좋아요를 누르면 어떡해!','st3');return}
    r.state='liked';r.el.classList.add('likedrow');markProcessed();SFX.like();addScore(80);S.liked++;floatAt(r.el,'👍 +80','good')};
  function drag(r){let x0=null,y0=0,dx=0,dragging=false;
    r.fg.onpointerdown=e=>{if(r.state!=='live'||tok!==RUN)return;x0=e.clientX;y0=e.clientY;dx=0;dragging=false;r.fg.style.transition='none';try{r.fg.setPointerCapture(e.pointerId)}catch(_){}};
    r.fg.onpointermove=e=>{if(x0==null)return;dx=(e.clientX-x0)/k();if(!dragging&&Math.abs(dx)>8)dragging=true;if(!dragging)return;r.fg.style.transform=`translateX(${dx}px)`;r.el.classList.toggle('dl',dx<0);r.el.classList.toggle('dr',dx>0)};
    const up=()=>{if(x0==null)return;x0=null;r.el.classList.remove('dl','dr');if(r.state!=='live')return;
      if(dx<-70){r.el.classList.add('dl');del(r)}else if(dx>70){r.el.classList.add('dr');like(r);setTimeout(()=>r.el.classList.remove('dr'),250)}
      else{r.fg.style.transition='transform .2s';r.fg.style.transform=''}};
    r.fg.onpointerup=up;r.fg.onpointercancel=up}
  let y=Math.round(LH()*.16);while(y<LH()+RH&&spawned<total){spawn(y);y+=RH}
  setTimeout(()=>{if(tok!==RUN||!rows[0])return;hand=document.createElement('div');hand.className='nt-hand';hand.textContent='👈';const r0=rows.find(r=>r.it.bad);if(!r0)return;hand.style.right='24px';hand.style.top=(r0.y+RH/2-26)+'px';list.appendChild(hand);
    setTimeout(()=>{if(hand){hand.remove();hand=null}},6000)},500);
  HUD.title(`시청 기록 삭제 0/${total}`);HUD.bar(0);
  loopOn('nt',now=>{if(tok!==RUN){loopOff('nt');return}const t=performance.now();const dt=Math.min(.05,(t-last)/1000);last=t;
    const sp=t<startAt?0:(24+86*(processed/total));
    for(const r of rows.slice()){r.y-=sp*dt;if(r.pull>0){const m=Math.min(r.pull,700*dt);r.y-=m;r.pull-=m}r.el.style.transform=`translateY(${r.y}px)`;
      if(r.state==='live'&&r.y+RH*.4<0){r.state='passed';markProcessed();if(r.it.bad){r.el.classList.add('missed');SFX.bad();floatText('기록 남음!',scrW()/2,($('#nt-list').offsetTop||0)+30,'bad');if(lifeLost('카리나 영상이 시청 기록에 남아버렸다!','st3'))return}}
      if(r.y+RH<-6)remove(r)}
    if(hand&&rows.length){const r0=rows.find(r=>r.it.bad&&r.state==='live');if(r0)hand.style.top=(r0.y+RH/2-26)+'px'}
    const lastR=rows[rows.length-1];if(spawned<total&&(!lastR||lastR.y+RH<LH()+RH))spawn(lastR?lastR.y+RH:LH(),lastR?lastR.pull:0);
    if(spawned>=total&&processed>=total&&!rows.some(r=>r.state==='live'))setTimeout(finish,500)});
})}
async function stage3(){
  snapStats();S.lives=3;HUD.on('시청 기록 삭제');
  if(CUR!=='s-tube'){await pixelInto('s-tube')}
  root.style.setProperty('--sbc','#111');
  await card({tag:'STAGE 3',title:'너튜브 시청 기록 삭제',msg:'인스타 확인 완료. 이제 유튜브 시청 기록 캡처 🙂',how:[['👈','카리나 영상은 <span class="no">왼쪽으로 쓱</span> 밀어서 삭제'],['👉','그 외 영상은 <span class="ok">오른쪽으로 쓱</span> 밀면 👍 보너스'],['⚠️','잘못 지우거나 카리나 영상이 위로 넘어가면 ♥ -1']],btn:'삭제 시작!'});
  await tubeRun();SFX.clear();toast('시청 기록 세탁 완료! 캡처 전송 📸',1600);await w(1800);
}
