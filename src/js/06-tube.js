/* ================= Phase 3: 너튜브 watch history ================= */
const NT_K=[['산타 카리나 직캠 4K 세로캠','직캠맛집 · 조회수 120만회'],['카리나 산타 의상 팬미팅 풀버전','덕질기록 · 조회수 88만회'],['산타걸 카리나 엔딩 요정 모음','엔딩요정 · 조회수 64만회'],['산타 카리나 0.5배속 슬로우','슬로우캠 · 조회수 31만회'],
  ['산타 카리나 10시간 반복','무한반복러 · 조회수 9.8만회'],['[직캠] 산타 카리나 정면 고화질','정면캠 · 조회수 210만회'],['산타 카리나 보고 우는 팬 리액션','리액션왕 · 조회수 47만회'],['산타 카리나 모먼트 모음.zip','모음집 · 조회수 152만회']];
const NT_O=[['dog','강아지가 산책 가자고 조르는 영상','멍멍TV · 조회수 34만회'],['car','첫 차 셀프 세차 브이로그','세차하는남자 · 조회수 5.1만회'],['soccer','조기축구 결승골 모음','일요FC · 조회수 2.3만회'],
  ['game','보스전 노데스 공략','겜고수 · 조회수 18만회'],['food','자취생 김치찌개 레시피','혼밥셰프 · 조회수 76만회'],['cat','고양이 츄르 먹방 ASMR','냥냥 · 조회수 41만회']];
const Tube={rows:[],y:0,max:0,
  build(){const ks=NT_K.map((t,i)=>({k:1,i,t:t[0],m:t[1]}));const os=shuffle(NT_O).map(([o,t,m])=>({o,t,m}));
    const order=[ks[0],os[0],ks[1],ks[2],os[1],ks[3],ks[4],os[2],ks[5],os[3],ks[6],os[4],ks[7],os[5]];this.rows=order;
    const L=$('#nt-list');let h='<div class="nt-day">오늘</div>';
    order.forEach((r,n)=>{if(n===8)h+='<div class="nt-day">어제</div>';const [im,pos,f]=r.k?KTILE[(r.i*5)%KTILE.length]:[null];
      const th=r.k?`<img src="${A(im)}" style="object-position:${pos};filter:${f}" alt="">`:r.o==='cat'?`<span class="catth"><img src="${A('ob_cat')}" alt=""></span>`:`<img src="${A('th_'+r.o)}" style="object-position:50% 40%" alt="">`;
      h+=`<div class="nt-row" data-n="${n}"><div class="nt-bg">${ic('trash')}삭제</div><div class="nt-fg"><div class="nt-th">${th}<span class="dur">${r.k?pick(['0:32','0:59','10:00:00','3:12','0:45']):pick(['8:21','12:04','4:37','15:50'])}</span></div><div class="nt-mt"><b>${esc(r.t)}</b><small>${esc(r.m)}</small></div><button class="nt-more" aria-label="작업 메뉴">${ic('more')}</button></div></div>`});
    L.innerHTML=h;this.y=0;L.style.transform='translateY(0)';this.measure()},
  measure(){this.max=Math.max(0,$('#nt-list').offsetHeight-$('#nt-scroll').clientHeight+24)},
  scrollTo(y){this.y=clamp(y,-this.max,0);$('#nt-list').style.transform=`translateY(${this.y}px)`},
  del(row){if(!row||row.dataset.gone)return;row.dataset.gone=1;const fg=row.querySelector('.nt-fg');fg.style.transition='transform .2s ease-in';fg.style.transform=`translateX(${-scrW()}px)`;
    row.classList.add('del');SFX.del();igToast('시청 기록에서 삭제됨');setTimeout(()=>this.measure(),450);this.onDel&&this.onDel(this.rows[+row.dataset.n])},
  menuRow:null,
  init(){const sc=$('#nt-scroll');let sx=0,sy=0,mode=null,row=null,y0=0,last=0,vel=0;
    const k=()=>$('#screen').getBoundingClientRect().width/scrW()||1;
    sc.addEventListener('pointerdown',e=>{if(e.target.closest('.nt-more'))return;sx=e.clientX;sy=e.clientY;mode=null;row=e.target.closest('.nt-row');y0=this.y;last=e.clientY;vel=0;try{sc.setPointerCapture(e.pointerId)}catch(x){}});
    sc.addEventListener('pointermove',e=>{if(sx===0&&sy===0)return;const dx=(e.clientX-sx)/k(),dy=(e.clientY-sy)/k();
      if(!mode){if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)&&row&&!row.dataset.gone)mode='x';else if(Math.abs(dy)>8)mode='y'}
      if(mode==='y'){this.scrollTo(y0+dy);vel=(e.clientY-last)/k();last=e.clientY}
      if(mode==='x'){const fg=row.querySelector('.nt-fg');fg.style.transition='none';fg.style.transform=`translateX(${Math.min(0,dx)}px)`}});
    const up=e=>{if(sx===0&&sy===0)return;const dx=(e.clientX-sx)/k();
      if(mode==='x'&&row){const fg=row.querySelector('.nt-fg');if(dx<-scrW()*.3)this.del(row);else{fg.style.transition='transform .2s';fg.style.transform='none'}}
      if(mode==='y'&&Math.abs(vel)>4){const v0=vel*14;const from=this.y;const L=$('#nt-list');const to=clamp(from+v0,-this.max,0);L.animate([{transform:`translateY(${from}px)`},{transform:`translateY(${to}px)`}],{duration:380,easing:'cubic-bezier(.2,.8,.3,1)'});this.scrollTo(to)}
      sx=sy=0;mode=null;row=null};
    sc.addEventListener('pointerup',up);sc.addEventListener('pointercancel',up);
    sc.addEventListener('wheel',e=>{this.scrollTo(this.y-e.deltaY)},{passive:true});
    sc.addEventListener('click',e=>{const b=e.target.closest('.nt-more');if(!b)return;SFX.tap();this.menuRow=b.closest('.nt-row');const m=$('#nt-menu');m.classList.add('on');requestAnimationFrame(()=>m.classList.add('open'))});
    const close=()=>{const m=$('#nt-menu');m.classList.remove('open');setTimeout(()=>m.classList.remove('on'),250)};
    $('#nt-menu .dim').onclick=close;
    $$('#nt-menu .it').forEach(b=>b.onclick=()=>{SFX.tap();close();if(b.dataset.act==='del')setTimeout(()=>this.del(this.menuRow),200);else igToast(b.textContent.trim()==='공유'?'링크가 복사되었습니다':'저장되었습니다')});
    onResize.push(()=>this.measure())}
};

async function phase3(retry){
  if(!retry){await appClose('insta');await w(300);await appLaunch('tube','s-tube')}
  else{show('s-tube');Noti.push('talk','자기♥','다시. 이번엔 제대로 🙂',null)}
  Tube.build();Tube.measure();bgmStart('tape');
  const tok=RUN;const S3={k:0,inno:0};
  const res=await hold(done=>{
    Tube.onDel=r=>{if(r.k){S3.k++;if(S3.k>=NT_K.length)setTimeout(()=>done('clean'),700)}else{S3.inno++;if(S3.inno===2)Noti.push('talk','자기♥','지금 뭐 지우는 거 아니지? 🙂',null)}};
    const T0=performance.now(),LIMIT=34000;const nags=[[11000,'아직?'],[21000,'유튜브 캡처 언제 와'],[28000,'5초'],[31000,'🙂']];let ni=0;
    const iv=setInterval(()=>{if(RUN!==tok){clearInterval(iv);return}const el=performance.now()-T0;while(ni<nags.length&&el>=nags[ni][0]){Noti.push('talk','자기♥',nags[ni][1],null);ni++}if(el>=LIMIT){clearInterval(iv);done('time')}},250);
    return()=>clearInterval(iv)});
  Tube.onDel=null;$('#nt-menu').classList.remove('on','open');
  Tube.scrollTo(0);await w(500);await shutter();await w(800);
  const left=Tube.rows.filter(r=>r.k&&!$(`#nt-list .nt-row[data-n="${Tube.rows.indexOf(r)}"]`).dataset.gone);
  if(left.length){Noti.push('talk','자기♥',`「${left[0].t}」 이건 뭐야? 🙂`,null,{stay:1});await w(2600);Noti.clear();bgmStop();return 'fail'}
  if(S3.inno>2){Noti.push('talk','자기♥','시청 기록이 왜 이렇게 텅 비었어? 다 지웠지? 🙂',null,{stay:1});await w(2600);Noti.clear();bgmStop();return 'fail'}
  return 'ok';
}
