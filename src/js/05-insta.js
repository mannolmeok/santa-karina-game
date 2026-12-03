/* ================= home screen + app open/close ================= */
const HOME_APPS=[['clock','시계'],['weather','날씨'],['map','지도'],['photos','사진'],['camera','카메라'],['memo','메모'],['settings','설정'],['shop','쿠빵'],['insta','인싸그램'],['tube','너튜브']];
const DOCK_APPS=[['phone','전화'],['safari','인터넷'],['talk','꺄톡'],['music','음악']];
const Home={
  build(){$('#hm-grid').innerHTML=HOME_APPS.map(([k,n])=>`<div class="app" data-app="${k}"><span class="wrap">${APPIC[k]}<b class="bdg" hidden></b></span>${n}</div>`).join('');
    $('#hm-dock').innerHTML=DOCK_APPS.map(([k])=>`<div class="app" data-app="${k}"><span class="wrap">${APPIC[k]}<b class="bdg" hidden></b></span></div>`).join('')},
  badge(app,n){const b=$(`#s-home [data-app="${app}"] .bdg`);if(!b)return;b.hidden=!n;b.textContent=n||''}
};
/* close the current app to the home screen (shrinks toward its icon) */
async function appClose(fromApp){const cur=$('#'+CUR);const ic=$(`#s-home [data-app="${fromApp}"] .appic`);
  show('s-home');cur.classList.add('on');cur.style.zIndex=5;
  const r=ic?rectIn(ic):{x:scrW()/2-30,y:scrH()/2-30,w:60,h:60};const W=scrW(),H=scrH();
  const sx=r.w/W,sy=r.h/H,tx=r.x+r.w/2-W/2,ty=r.y+r.h/2-H/2;
  await cur.animate([{transform:'none',borderRadius:'0px',opacity:1},{transform:`translate(${tx}px,${ty}px) scale(${sx},${sy})`,borderRadius:'60px',opacity:0}],{duration:380,easing:'cubic-bezier(.3,.7,.2,1)'}).finished.catch(()=>{});
  cur.classList.remove('on');cur.style.zIndex='';SFX.swoosh()}
/* tap an icon: icon dims, then the app zooms open from it */
async function appLaunch(app,target){const ic=$(`#s-home [data-app="${app}"] .appic`);const L=$('#launch');
  if(ic){ic.animate([{filter:'brightness(1)'},{filter:'brightness(.55)'},{filter:'brightness(1)'}],{duration:260});await w(240)}
  const r=ic?rectIn(ic):{x:scrW()/2-30,y:scrH()/2-30,w:60,h:60};const W=scrW(),H=scrH();
  L.style.background=APPCOL[app]||'#fff';L.innerHTML=APPIC[app]||'';L.classList.add('on');SFX.tap();
  await L.animate([{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px',borderRadius:'15px'},{left:'0px',top:'0px',width:W+'px',height:H+'px',borderRadius:'0px'}],{duration:360,easing:'cubic-bezier(.2,.8,.25,1)',fill:'forwards'}).finished.catch(()=>{});
  show(target);await w(80);await L.animate([{opacity:1},{opacity:0}],{duration:200,fill:'forwards'}).finished.catch(()=>{});
  L.getAnimations().forEach(a=>a.cancel());L.classList.remove('on');L.innerHTML=''}

/* ================= 인싸그램 DM ================= */
const IDM={lastWho:null,
  reset(){$('#idm-list').innerHTML='<div class="idm-t">오늘 '+krTime()+'</div>';this.lastWho=null;$('#idm-av').style.backgroundImage=$('#idm-pav').style.backgroundImage=`url(${gfAvatar()})`},
  add(who,text){const L=$('#idm-list');const r=document.createElement('div');r.className='idm-row '+who;
    if(who==='gf'){const prev=L.lastElementChild;if(prev&&prev.classList.contains('gf'))prev.querySelector('.av').classList.add('blank');r.innerHTML=`<span class="av" style="background-image:url(${gfAvatar()})"></span>`}
    const b=document.createElement('div');b.className='idm-b';b.textContent=text;r.appendChild(b);$$('.idm-seen',L).forEach(x=>x.remove());L.appendChild(r);
    r.animate([{transform:'translateY(14px)',opacity:0},{transform:'none',opacity:1}],{duration:220});if(who==='gf')SFX.pop();else SFX.send()},
  seen(){const s=document.createElement('div');s.className='idm-seen';s.textContent='읽음';$('#idm-list').appendChild(s)},
  async say(lines){for(const l of lines){await w(clamp(420+l.length*45,550,1400));this.add('gf',l)}}
};

/* ================= explore grid ================= */
/* Karina tiles are crops of the drawn pixel stage (not photos), varied by crop and stage-light tint */
const KTILE=[['hd_a','50% 22%','none'],['hd_b','50% 40%','hue-rotate(25deg)'],['px_a','50% 30%','none'],['hd_a','50% 60%','hue-rotate(-30deg)'],['px_b','50% 50%','saturate(1.2)'],['hd_b','50% 15%','hue-rotate(50deg)'],
  ['hd_a','45% 35%','brightness(1.1)'],['px_a','50% 70%','hue-rotate(-50deg)'],['hd_b','55% 70%','none'],['px_b','50% 20%','hue-rotate(30deg)'],['hd_a','50% 85%','hue-rotate(80deg)'],['hd_b','50% 30%','brightness(.9)']];
const OTHER=['dog','car','soccer','game','food'];
const OTH_TT={dog:['멍멍이 산책 브이로그','@daily_mung'],car:['첫 차 세차 ASMR','@car_wash_kim'],soccer:['조기축구 결승골 ⚽','@sunday_fc'],game:['보스전 노데스 클리어','@game_gosu'],food:['자취생 김치찌개 레시피','@honbap_chef'],cat:['고양이 츄르 먹방','@nyang_nyang']};
function tileHTML(t,i){const tall=[2,9].includes(i%10);
  if(t.k){const [im,pos,f]=KTILE[t.v%KTILE.length];return `<button class="ex-t ${tall?'tall':''}" data-i="${i}"><img src="${A(im)}" style="object-position:${pos};filter:${f}" alt=""><span class="rl">${ic('reels')}</span></button>`}
  return `<button class="ex-t ${tall?'tall':''}" data-i="${i}"><img src="${A('th_'+t.o)}" alt=""><span class="rl">${ic('reels')}</span></button>`}
const Explore={tiles:[],
  render(tiles){this.tiles=tiles;$('#ex-grid').innerHTML=tiles.map(tileHTML).join('')},
  initial(){const t=[];for(let i=0;i<15;i++)t.push([4,11].includes(i)?{o:OTHER[i%5]}:{k:1,v:i});this.render(t)},
  result(kLeft){const others=shuffle([...OTHER,...OTHER,'dog','car','soccer']);const t=[];const kPos=shuffle([...Array(15).keys()]).slice(0,kLeft);
    for(let i=0;i<15;i++)t.push(kPos.includes(i)?{k:1,v:i}:{o:others[i%others.length]});this.render(t)}
};

/* ================= reels ================= */
const Reels={deck:[],i:0,yt:null,restT:null,busy:false,st:null,
  build(deck){this.deck=deck;const T=$('#rl-track');T.innerHTML='';T.style.transform='translateY(0)';
    deck.forEach((r,k)=>{const el=document.createElement('div');el.className='rl';el.style.top=(k*100)+'%';r.el=el;
      const art=r.k?`${paImg(r.k%2?'hd_a':'hd_b',r.k%2?'hd_b':'hd_a','full')}`:`<img class="full" src="${A('th_'+r.o)}" alt=""><img class="spr bob" src="${A('ob_'+(r.o==='food'?'snowman':r.o==='soccer'?'dog':r.o==='game'?'penguin':r.o))}" alt="" style="left:50%;bottom:22%;width:46%;margin-left:-23%">`;
      const [tt,who]=r.k?[pick(['산타 카리나 직캠 🎅','산타걸 레전드 #카리나','이 영상 무한반복 중 🎄','팬미팅 산타 의상 ❤️']),pick(['@fancam_lover','@santa_fan_','@merry_cam','@xmas_stage'])]:OTH_TT[r.o];
      el.innerHTML=`<div class="art" style="${r.k?'filter:'+KTILE[r.v%KTILE.length][2]:''}">${art}</div><div class="rl-embed"></div><div class="gone">이런 릴스가 더 적게 표시됩니다</div>
        <div class="rl-rail"><button class="lk" aria-label="좋아요">${ic('heart')}<span>${randi(2,98)}.${randi(1,9)}만</span></button><button aria-label="댓글">${ic('comment')}<span>${randi(120,980)}</span></button><button aria-label="공유">${ic('send')}<span>${randi(1,9)}천</span></button><button class="mo" aria-label="옵션 더 보기">${ic('moreh')}</button></div>
        <div class="rl-cap"><div class="who"><span class="av" style="background:${r.k?'#c9364f':'#3b7ddd'}"></span>${esc(who)}<button class="fol">팔로우</button></div><p>${esc(tt)}</p></div>`;
      if(!r.k)el.querySelector('.rl-embed').remove();
      T.appendChild(el)});
    this.i=0},
  go(d){const n=clamp(this.i+d,0,this.deck.length-1);if(n===this.i){if(d>0&&this.onEnd)this.onEnd();return}this.unembed();this.i=n;SFX.swoosh();
    $('#rl-track').animate([{transform:`translateY(${-(n-d)*100}%)`},{transform:`translateY(${-n*100}%)`}],{duration:300,easing:'cubic-bezier(.2,.8,.3,1)',fill:'forwards'});
    $('#rl-track').style.transform=`translateY(${-n*100}%)`;this.rest()},
  jump(n){this.unembed();this.i=n;const T=$('#rl-track');T.getAnimations().forEach(a=>a.cancel());T.style.transform=`translateY(${-n*100}%)`;this.rest()},
  /* only the reel you stop on gets the real (muted) official embed, in a box clear of the rail and caption */
  rest(){clearTimeout(this.restT);const r=this.deck[this.i];if(!r||!r.k||r.hidden)return;const me=this.i;
    this.restT=setTimeout(()=>{if(me!==this.i||CUR!=='s-reels'||r.hidden)return;const box=r.el.querySelector('.rl-embed');if(!box)return;
      this.yt=new YTP(box,{id:SHORTS[r.v%SHORTS.length].id,sound:false,title:'YouTube Shorts',timeout:7000,onFail:()=>{this.yt=null}})},1500)},
  unembed(){clearTimeout(this.restT);if(this.yt){this.yt.destroy();this.yt=null}},
  like(fromRail){const r=this.deck[this.i];if(!r||r.hidden)return;const b=r.el.querySelector('.lk');
    if(r.liked&&fromRail){r.liked=false;b.classList.remove('liked');return}
    const h=document.createElement('div');h.className='burst';h.innerHTML=ic('heart');h.querySelector('svg').setAttribute('fill','currentColor');r.el.appendChild(h);setTimeout(()=>h.remove(),850);
    if(r.liked)return;r.liked=true;b.classList.add('liked');SFX.like();vib(15);this.onAct&&this.onAct('like',r)},
  sheet(on){const s=$('#rl-sheet');if(on){s.classList.add('on');requestAnimationFrame(()=>s.classList.add('open'))}else{s.classList.remove('open');setTimeout(()=>s.classList.remove('on'),260)}},
  hide(r){r.hidden=true;this.unembed();r.el.classList.add('hidden')},
  init(){const sc=$('#s-reels');let y0=null,x0=0,t0=0,lastTap=0,moved=false;
    sc.addEventListener('pointerdown',e=>{if(e.target.closest('button,#rl-sheet'))return;y0=e.clientY;x0=e.clientX;t0=performance.now();moved=false});
    sc.addEventListener('pointermove',e=>{if(y0!=null&&Math.abs(e.clientY-y0)>12)moved=true});
    sc.addEventListener('pointerup',e=>{if(y0==null)return;const dy=e.clientY-y0;y0=null;
      if(Math.abs(dy)>40&&performance.now()-t0<900){this.go(dy<0?1:-1);return}
      if(!moved&&e.target.closest('.rl')){const n=performance.now();if(n-lastTap<330){this.like(false);lastTap=0}else lastTap=n}});
    let lw=0;sc.addEventListener('wheel',e=>{if($('#rl-sheet').classList.contains('on'))return;const n=performance.now();if(Math.abs(e.deltaY)>25&&n-lw>500){lw=n;this.go(e.deltaY>0?1:-1)}},{passive:true});
    addEventListener('keydown',e=>{if(CUR!=='s-reels'||$('#rl-sheet').classList.contains('on'))return;if(e.key==='ArrowDown'){e.preventDefault();this.go(1)}if(e.key==='ArrowUp'){e.preventDefault();this.go(-1)}});
    $('#rl-track').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;SFX.tap();if(b.classList.contains('lk'))this.like(true);else if(b.classList.contains('mo'))this.sheet(true)});
    $('#rl-sheet .dim').onclick=()=>this.sheet(false);
    $$('#rl-sheet .it').forEach(b=>b.onclick=()=>{SFX.tap();const a=b.dataset.act;const r=this.deck[this.i];this.sheet(false);if(!r)return;
      if(a==='no'){this.hide(r);igToast('앞으로 이런 릴스가 더 적게 표시됩니다');this.onAct&&this.onAct('no',r);setTimeout(()=>{if(this.deck[this.i]===r)this.go(1)},750)}
      else if(a==='int'){r.int=true;igToast('앞으로 이런 릴스가 더 많이 표시됩니다');this.onAct&&this.onAct('int',r)}
      else if(a==='why')igToast('회원님이 최근 비슷한 릴스를 자주 시청했습니다',undefined,2400);
      else igToast('신고해 주셔서 감사합니다')});
    $('#rl-back').onclick=()=>{SFX.tap();this.onBack&&this.onBack()}}
};

/* ================= Phase 2: clean the explore tab before she gets the screenshot ================= */
async function phase2(retry){
  /* her DM */
  IDM.reset();
  if(!retry){Home.badge('insta',1);
    await hold(res=>{Noti.push('insta','jagi_heart','오빠 인스타 돋보기 탭 캡처해서 보내',res,{stay:1});
      const t=setTimeout(()=>Noti.push('insta','jagi_heart','빨리 확인해',res,{stay:1}),7000);return()=>clearTimeout(t)});
    await appClose('talk');await w(350);Home.badge('insta',0);await appLaunch('insta','s-idm');
    IDM.add('gf','오빠');IDM.add('gf','인스타 돋보기 탭 캡처해서 보내')}
  else{show('s-idm');await IDM.say(['다시 해','이번엔 진짜 깨끗하게 🙂'])}
  await IDM.say(['지금 바로','1분 줄게']);await w(700);IDM.seen();await w(500);
  IDM.add('me','ㅇㅋ 잠깐만 ㅋㅋ');await w(1100);
  /* explore */
  Explore.initial();show('s-explore',true);bgmStart('phone');
  const S2={no:0,good:0,badLike:0,badInt:0,strikes:0};
  const deck=[];let kv=0;const ks=Array.from({length:10},()=>({k:1+(kv%2),v:kv++}));const os=shuffle(['dog','car','soccer','game','food','cat']).map(o=>({o}));
  const order=[ks.shift(),ks.shift(),os.shift(),ks.shift(),ks.shift(),os.shift(),ks.shift(),os.shift(),ks.shift(),ks.shift(),os.shift(),ks.shift(),os.shift(),ks.shift(),os.shift()];
  order.forEach(r=>{if(r)deck.push(r)});Reels.build(deck);
  let over=false,struck=null;const tok=RUN;
  Reels.onAct=(a,r)=>{if(r.k){if(a==='no')S2.no++;if(a==='int')S2.badInt++;if(a==='like'){S2.badLike++;S2.strikes++;
        const m=['방금 카리나 릴스 좋아요 눌렀지? 🙂','또 눌렀어?','진짜 너무하네'][Math.min(2,S2.strikes-1)];Noti.push('insta','jagi_heart',m,null);if(S2.strikes>=3)struck&&struck()}}
    else if(a==='like')S2.good++;else if(a==='no')S2.good=Math.max(0,S2.good-1)};
  Reels.onBack=()=>{Reels.unembed();show('s-explore')};
  Reels.onEnd=()=>{Reels.unembed();show('s-explore')};
  $('#ex-grid').onclick=e=>{const t=e.target.closest('.ex-t');if(!t||over)return;SFX.tap();const isK=!!(Explore.tiles[+t.dataset.i]||{}).k;const st=+t.dataset.i%deck.length;let j=st;for(let q=0;q<deck.length;q++){const c=(st+q)%deck.length;if(!!deck[c].k===isK&&!deck[c].hidden){j=c;break}}
    show('s-reels',true);Reels.jump(j)};
  /* hidden timer; pressure only through her DM banners */
  const T0=performance.now(),LIMIT=42000;
  const nags=[[14000,'아직이야?'],[26000,'왜 이렇게 오래 걸려'],[34000,'10초 준다'],[39000,'🙂']];
  const res=await hold(done=>{struck=()=>done('strikes');let ni=0;
    const iv=setInterval(()=>{if(RUN!==tok){clearInterval(iv);return}const el=performance.now()-T0;while(ni<nags.length&&el>=nags[ni][0]){Noti.push('insta','jagi_heart',nags[ni][1],null);ni++}
      if(el>=LIMIT){clearInterval(iv);done('time')}},250);return()=>clearInterval(iv)});
  over=true;Reels.unembed();Reels.sheet(false);
  if(res==='strikes'){await w(1200);bgmStop();return 'fail'}
  Noti.push('insta','jagi_heart','시간 끝. 지금 캡처해',null);await w(1300);
  const prog=clamp((S2.no+.5*S2.good-.5*S2.badInt-S2.badLike)/8,0,1);const kLeft=Math.round(12*(1-prog));
  Explore.result(kLeft);show('s-explore');$('#ex-grid').scrollTop=0;await w(900);await shutter();await w(900);
  if(kLeft<=3){Noti.push('insta','jagi_heart',kLeft?'흠 아직 좀 있긴 한데':'오 강아지 자동차 축구… 건전하네 ㅋㅋ',null,{stay:1});await w(2200);
    Noti.push('insta','jagi_heart','인스타는 통과. 이제 유튜브 시청 기록',null,{stay:1});await w(2400);Noti.clear();return 'ok'}
  Noti.push('insta','jagi_heart','탐색 탭이 왜 아직도 카리나 천지야?',null,{stay:1});await w(2400);Noti.clear();bgmStop();return 'fail';
}
