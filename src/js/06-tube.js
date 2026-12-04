/* ================= Phase 3: 너튜브 — watch history, search history, subscriptions, watch later ================= */
/* Every video row is a real YouTube Short (YouTube's own thumbnail, title from YouTube when reachable).
   Channel names are made up. Rows are deleted the native way: swipe left, or the ⋮ / long-press menu. */
const NT_K=[['산타 카리나 직캠 4K 세로캠','직캠맛집 · 조회수 120만회'],['카리나 산타 의상 팬미팅 풀버전','덕질기록 · 조회수 88만회'],['산타걸 카리나 엔딩 요정 모음','엔딩요정 · 조회수 64만회'],['산타 카리나 0.5배속 슬로우','슬로우캠 · 조회수 31만회'],
  ['산타 카리나 10시간 반복','무한반복러 · 조회수 9.8만회'],['[직캠] 산타 카리나 정면 고화질','정면캠 · 조회수 210만회'],['산타 카리나 보고 우는 팬 리액션','리액션왕 · 조회수 47만회'],['산타 카리나 모먼트 모음.zip','모음집 · 조회수 152만회']];
const NT_O=OTHER.map(o=>[o,0]).concat([['dog',1]]);
const NT_LATER_K=[['산타 카리나 직캠 풀버전 (이따 봐야지)','직캠맛집 · 조회수 77만회'],['산타 카리나 팬미팅 비하인드','덕질기록 · 조회수 41만회'],['산타 카리나 엔딩 4K','엔딩요정 · 조회수 93만회']];
const NT_SEARCH=[{k:1,t:'산타 카리나'},{t:'축구 하이라이트'},{k:1,t:'카리나 산타 직캠'},{t:'강아지 훈련'},{k:1,t:'산타걸 카리나 4k'},{t:'라면 레시피'},{k:1,t:'카리나 무보정'},{t:'마인크래프트 집 짓기'}];
const NT_SUBS=[{k:1,t:'산타카리나직캠',e:'🎅',m:'구독자 12.4만명'},{t:'축구 하이라이트 TV',e:'⚽',m:'구독자 88만명'},{t:'오늘의 강아지',e:'🐶',m:'구독자 31만명'},{k:1,t:'카리나 모먼트',e:'🎄',m:'구독자 5.2만명'},
  {t:'라면왕',e:'🍜',m:'구독자 9.1만명'},{t:'마크 건축가',e:'⛏️',m:'구독자 47만명'},{k:1,t:'덕질기록',e:'⭐',m:'구독자 3.3만명'},{t:'세차 ASMR',e:'🚗',m:'구독자 21만명'},{t:'침착한 요리',e:'🍳',m:'구독자 64만명'}];
const NT_TITLE={hist:'시청 기록',later:'나중에 볼 동영상',subs:'모든 구독',search:''};
const NT_MENU={hist:[['clock','나중에 볼 동영상에 저장'],['list','재생목록에 저장'],['share','공유'],['trash','시청 기록에서 삭제','del']],
  later:[['list','재생목록에 저장'],['share','공유'],['trash','나중에 볼 동영상에서 삭제','del']],
  search:[['trash','검색 기록에서 삭제','del']],subs:[['bell','알림 설정'],['x','구독 취소','del']]};
const NT_TOAST={hist:'시청 기록에서 삭제됨',later:'나중에 볼 동영상에서 삭제됨',search:'',subs:'구독 취소됨'};
const dur=()=>pick(['0:32','0:59','0:45','0:21','0:38','0:27']);
function ntNav(on){return [['home','홈','home'],['shorts','Shorts','shorts'],['plus','','plus'],['subs','구독','subs'],['me','나','']].map(([k,n,i])=>
  `<span data-t="${k}" class="${k===on?'on':''}${k==='plus'?' plus':''}">${k==='me'?'<i class="me"></i>':ic(i)}${n?`<b>${n}</b>`:''}</span>`).join('')}

const Tube={mode:'hist',prev:'hist',data:{},y:0,max:0,
  reset(){const ks=NT_K.map((t,i)=>({k:1,id:K_IDS[(i+3)%K_IDS.length],t:t[0],m:t[1],d:dur()}));
    const os=shuffle(NT_O).map(([o,n])=>{const [id,tt]=othV(o,n);return{o,id,t:tt,m:`조회수 ${randi(2,90)}만회`,d:dur()}});
    this.data.hist=[ks[0],os[0],ks[1],ks[2],os[1],ks[3],ks[4],os[2],ks[5],os[3],ks[6],os[4],ks[7],os[5]];
    const lo=shuffle(['dog','food','game']).map(o=>{const [id,tt]=othV(o,o==='dog'?2:1);return{o,id,t:tt,m:`조회수 ${randi(2,90)}만회`,d:dur()}});
    const lk=NT_LATER_K.map((t,i)=>({k:1,id:K_IDS[(i+1)%K_IDS.length],t:t[0],m:t[1],d:dur()}));
    this.data.later=[lk[0],lo[0],lo[1],lk[1],lo[2],lk[2]];
    this.data.search=NT_SEARCH.map(x=>({...x}));this.data.subs=NT_SUBS.map(x=>({...x}));
    [...this.data.hist,...this.data.later].forEach(r=>ytMeta(r.id).then(m=>{if(!m)return;if(m.title)r.t=m.title;if(m.ch&&!r.k)r.m=`${m.ch} · ${r.m}`;
      const el=r.el;if(el&&el.isConnected){el.querySelector('.nt-mt b').textContent=r.t;el.querySelector('.nt-mt small').textContent=r.m}}))},
  left(m){return this.data[m].filter(r=>r.k&&!r.gone)},
  rowHTML(r,n){const m=this.mode;
    if(m==='search')return `<div class="nt-row kw" data-n="${n}"><div class="nt-bg">${ic('trash')}삭제</div><div class="nt-fg"><span class="ci">${ic('clock')}</span><b class="kt">${esc(r.t)}</b><span class="ar">${ic('arrowul')}</span></div></div>`;
    if(m==='subs')return `<div class="nt-row ch" data-n="${n}"><div class="nt-bg">구독 취소</div><div class="nt-fg"><span class="cav" style="background-image:url(${r.k?emoAv(r.e,'#ffe1e1','#e63946'):emoAv(r.e,...AV_COLS[r.t.length%AV_COLS.length])})"></span><div class="nt-mt"><b>${esc(r.t)}</b><small>${esc(r.m)}</small></div><span class="bell">${ic('bell')}</span></div></div>`;
    return `<div class="nt-row" data-n="${n}"><div class="nt-bg">${ic('trash')}삭제</div><div class="nt-fg"><div class="nt-th">${thumbImg(r.id,'class="yt"')}<span class="dur">${r.d}</span></div><div class="nt-mt"><b>${esc(r.t)}</b><small>${esc(r.m)}</small></div><button class="nt-more" aria-label="작업 메뉴">${ic('more')}</button></div></div>`},
  render(){const m=this.mode,list=this.data[m],L=$('#nt-list');let h='',day=0;
    if(m==='hist')h+='<div class="nt-day">오늘</div>';if(m==='search')h+='<div class="nt-day sm">최근 검색</div>';
    list.forEach((r,n)=>{if(r.gone)return;if(m==='hist'&&n>=8&&!day){day=1;h+='<div class="nt-day">어제</div>'}h+=this.rowHTML(r,n)});
    L.innerHTML=h;$$('.nt-row',L).forEach(el=>{list[+el.dataset.n].el=el});
    $('#s-tube').classList.toggle('srch',m==='search');$('#nt-title').textContent=NT_TITLE[m];
    $('#s-tube .nt-nav').innerHTML=ntNav(m==='subs'?'subs':'me');this.y=0;L.style.transform='translateY(0)';this.measure()},
  setMode(m){if(m==='search'&&this.mode!=='search')this.prev=this.mode;this.mode=m;this.closeMenu(true);this.render();if(CUR!=='s-tube')show('s-tube')},
  /* the "나" tab: history row, watch later playlist */
  hub(){const hs=this.data.hist.filter(r=>!r.gone).slice(0,4),lt=this.data.later.filter(r=>!r.gone);
    $('#tm-hist').innerHTML=hs.map(r=>`<span class="hc">${thumbImg(r.id,'')}<b>${esc(r.t)}</b></span>`).join('')||'<p class="em">시청 기록이 없습니다</p>';
    $('#tm-lth').innerHTML=lt[0]?thumbImg(lt[0].id,''):'';$('#tm-ln').textContent=`비공개 · 동영상 ${lt.length}개`;
    $('#s-tme .nt-nav').innerHTML=ntNav('me');show('s-tme')},
  measure(){this.max=Math.max(0,$('#nt-list').offsetHeight-$('#nt-scroll').clientHeight+24)},
  scrollTo(y){this.y=clamp(y,-this.max,0);$('#nt-list').style.transform=`translateY(${this.y}px)`},
  del(row){if(!row||row.dataset.gone)return;const m=this.mode,r=this.data[m][+row.dataset.n];if(!r)return;row.dataset.gone=1;r.gone=true;const fg=row.querySelector('.nt-fg');fg.style.transition='transform .2s ease-in';fg.style.transform=`translateX(${-scrW()}px)`;
    row.classList.add('del');SFX.del();if(NT_TOAST[m])igToast(NT_TOAST[m]);setTimeout(()=>this.measure(),450);this.onDel&&this.onDel(r,m)},
  menuRow:null,
  openMenu(row){this.menuRow=row;const m=$('#nt-menu');m.querySelector('.pn').innerHTML=NT_MENU[this.mode].map(([i,t,a])=>`<button class="it"${a?` data-act="${a}"`:''}>${ic(i)}${t}</button>`).join('');
    m.classList.add('on');requestAnimationFrame(()=>m.classList.add('open'));vib(12)},
  closeMenu(now){const m=$('#nt-menu');m.classList.remove('open');if(now)m.classList.remove('on');else setTimeout(()=>m.classList.remove('on'),250)},
  init(){const sc=$('#nt-scroll');let sx=0,sy=0,mode=null,row=null,y0=0,last=0,vel=0,lp=null;
    const k=()=>$('#screen').getBoundingClientRect().width/scrW()||1;
    sc.addEventListener('pointerdown',e=>{if(e.target.closest('.nt-more'))return;sx=e.clientX;sy=e.clientY;mode=null;row=e.target.closest('.nt-row');y0=this.y;last=e.clientY;vel=0;try{sc.setPointerCapture(e.pointerId)}catch(x){}
      clearTimeout(lp);const rr=row;if(rr&&!rr.dataset.gone&&(this.mode==='search'||this.mode==='subs'))lp=setTimeout(()=>{if(!mode){mode='lp';this.openMenu(rr)}},550)});
    sc.addEventListener('pointermove',e=>{if(sx===0&&sy===0)return;const dx=(e.clientX-sx)/k(),dy=(e.clientY-sy)/k();
      if(!mode){if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)&&row&&!row.dataset.gone){mode='x';clearTimeout(lp)}else if(Math.abs(dy)>8){mode='y';clearTimeout(lp)}}
      if(mode==='y'){this.scrollTo(y0+dy);vel=(e.clientY-last)/k();last=e.clientY}
      if(mode==='x'){const fg=row.querySelector('.nt-fg');fg.style.transition='none';fg.style.transform=`translateX(${Math.min(0,dx)}px)`}});
    const up=e=>{clearTimeout(lp);if(sx===0&&sy===0)return;const dx=(e.clientX-sx)/k();
      if(mode==='x'&&row){const fg=row.querySelector('.nt-fg');if(dx<-scrW()*.3)this.del(row);else{fg.style.transition='transform .2s';fg.style.transform='none'}}
      if(mode==='y'&&Math.abs(vel)>4){const v0=vel*14;const from=this.y;const L=$('#nt-list');const to=clamp(from+v0,-this.max,0);L.animate([{transform:`translateY(${from}px)`},{transform:`translateY(${to}px)`}],{duration:380,easing:'cubic-bezier(.2,.8,.3,1)'});this.scrollTo(to)}
      sx=sy=0;mode=null;row=null};
    sc.addEventListener('pointerup',up);sc.addEventListener('pointercancel',up);
    sc.addEventListener('wheel',e=>{this.scrollTo(this.y-e.deltaY)},{passive:true});
    sc.addEventListener('contextmenu',e=>e.preventDefault());
    sc.addEventListener('click',e=>{const b=e.target.closest('.nt-more');if(b){SFX.tap();this.openMenu(b.closest('.nt-row'));return}
      if(e.target.closest('.bell')){SFX.tap();igToast('알림: 맞춤설정')}});
    $('#nt-menu .dim').onclick=()=>this.closeMenu();
    $('#nt-menu .pn').addEventListener('click',e=>{const b=e.target.closest('.it');if(!b)return;SFX.tap();this.closeMenu();
      if(b.dataset.act==='del')setTimeout(()=>this.del(this.menuRow),200);else igToast(/공유/.test(b.textContent)?'링크가 복사되었습니다':/알림/.test(b.textContent)?'알림: 맞춤설정':'저장되었습니다')});
    $('#nt-back').onclick=()=>{SFX.tap();if(this.mode==='search')this.setMode(this.prev);else this.hub()};
    $('#nt-sback').onclick=()=>{SFX.tap();this.setMode(this.prev)};
    $('#nt-sbtn').onclick=()=>{SFX.tap();this.setMode('search')};
    $('#tm-sbtn').onclick=()=>{SFX.tap();this.setMode('search')};
    $('#tm-hall').onclick=$('#tm-hist').onclick=()=>{SFX.tap();this.setMode('hist')};
    $('#tm-later').onclick=()=>{SFX.tap();this.setMode('later')};
    const nav=e=>{const t=e.target.closest('[data-t]');if(!t)return;SFX.tap();if(t.dataset.t==='subs')this.setMode('subs');else if(t.dataset.t==='me')this.hub()};
    $$('.nt-nav').forEach(n=>n.addEventListener('click',nav));
    onResize.push(()=>this.measure())}
};

/* the capture he sends: his watch history as it is now */
function tubeCapture(n){const rows=Tube.data.hist.filter(r=>!r.gone).slice(0,4);
  return `<div class="k-cap"><div class="hd">시청 기록</div>${rows.map(r=>`<div class="r">${thumbImg(r.id,'')}<span>${esc(r.t)}</span></div>`).join('')}<span class="n">1/${n}</span></div>`}

async function phase3(retry){
  Tube.reset();Tube.mode='hist';Tube.prev='hist';Tube.render();
  if(!retry){await appClose('insta');await w(300);await appLaunch('tube','s-tube')}
  else{show('s-tube');Noti.push('talk','자기♥','ㅋㅋㅋ 다시 해 봐 기다릴게',null)}
  bgmStart('tape');
  const tok=RUN;const S3={inno:0};
  const left=()=>({hi:Tube.left('hist').length,se:Tube.left('search').length,su:Tube.left('subs').length,la:Tube.left('later').length});
  const T0=performance.now(),LIMIT=80000;
  const HINT=[['se','ㅋㅋ 유튜브 검색 기록도 깨끗하지?'],['su','구독 목록에 카리나 채널 없지? 🙂'],['la','나중에 볼 동영상은? ㅋㅋㅋ'],['hi','시청 기록은 진짜 축구뿐이야? ㅋㅋ']];
  const GEN=['캡처 언제 와 ㅋㅋㅋ','지금 열심히 지우는 중이지? 🙂','다 알아 ㅋㅋㅋㅋ'];
  const NAG_T=[12000,25000,38000,51000,63000,72000];
  const res=await hold(done=>{
    Tube.onDel=r=>{if(!r.k){S3.inno++;if(S3.inno===2)Noti.push('talk','자기♥','근데 강아지 영상은 왜 지워? ㅋㅋㅋ',null)}
      const L=left();if(!L.hi&&!L.se&&!L.su&&!L.la)setTimeout(()=>done('clean'),700)};
    let ni=0,gi=0;const said=new Set();
    const iv=setInterval(()=>{if(RUN!==tok){clearInterval(iv);return}const el=performance.now()-T0;
      if(ni<NAG_T.length&&el>=NAG_T[ni]){ni++;const L=left();const h=HINT.find(([k])=>L[k]>0&&!said.has(k));
        if(h){said.add(h[0]);Noti.push('talk','자기♥',h[1],null)}else if(gi<GEN.length)Noti.push('talk','자기♥',GEN[gi++],null)}
      if(el>=LIMIT){clearInterval(iv);done('time')}},250);
    return()=>clearInterval(iv)});
  const el=performance.now()-T0;
  Tube.onDel=null;Tube.closeMenu(true);Noti.clear();
  /* his captures, then he sends them to her on 꺄톡 */
  for(const m of ['hist','search','subs','later']){Tube.setMode(m);await w(650);await shutter();await w(300)}
  Tube.setMode('hist');await w(300);
  await appClose('tube');await w(250);await appLaunch('talk','s-chat');
  Chat.reset();KB.show(false);KB.field('',false);KB.sug([]);
  Chat.gf('유튜브는? ㅋㅋㅋ',{dur:0,silent:1});await w(700);
  Chat.meHTML(tubeCapture(4));await w(900);Chat.me('봐 축구랑 강아지뿐임 ㅋㅋ');await w(1300);Chat.readAll();
  const L=left();
  const first=m=>Tube.left(m)[0];
  const spot={hi:()=>`「${first('hist').t}」 이건 뭐야? 🙂`,se:()=>`검색 기록에 「${first('search').t}」 있는데? ㅋㅋㅋ`,su:()=>`구독에 「${first('subs').t}」 그대로인데?`,la:()=>'나중에 볼 동영상에 카리나 있던데? 🙂'};
  const bad=L.hi>1?'hi':L.se>1?'se':L.su>1?'su':L.la>1?'la':null;
  if(bad||S3.inno>4){await Chat.say(['ㅋㅋㅋㅋㅋㅋㅋㅋ',bad?spot[bad]():'시청 기록이 왜 이렇게 텅 비었어? 다 지웠지? ㅋㅋㅋ','축구만 본다며 🙂']);await w(1400);bgmStop();return 'fail'}
  const some=L.hi?'hi':L.se?'se':L.su?'su':L.la?'la':null;
  SC.spot3=some?{hi:'근데 시청 기록에 카리나 하나 남았더라 🙂',se:'근데 검색 기록에 카리나 하나 남았더라 ㅋㅋ',su:'근데 카리나 채널 하나 아직 구독 중이더라 🙂',la:'나중에 볼 동영상에 카리나 하나 남았더라 ㅋㅋ'}[some]:'';
  SC.c3=.4*(1-L.hi/8)+.2*(1-L.se/4)+.2*(1-L.su/3)+.2*(1-L.la/3);SC.t3=res==='clean'?clamp(1-el/LIMIT,0,1):0;SC.inno=S3.inno;
  return 'ok';
}
phase3.call=['오빠 ㅋㅋㅋㅋ','축구만 본다며?','다시 해 봐 ㅋㅋ'];
