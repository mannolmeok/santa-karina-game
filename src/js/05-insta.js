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
  reset(){$('#idm-list').innerHTML=`<div class="idm-prof"><span class="av" style="background-image:url(${gfAvatar()})"></span><b>자기♥</b><small>jagi_heart · 인싸그램</small><span class="btn">프로필 보기</span></div><div class="idm-t">오늘 ${krTime()}</div>`;
    this.lastWho=null;$('#idm-av').style.backgroundImage=`url(${gfAvatar()})`},
  add(who,text,html){const L=$('#idm-list');const r=document.createElement('div');r.className='idm-row '+who;
    if(who==='gf'){const prev=L.lastElementChild;if(prev&&prev.classList.contains('gf'))prev.querySelector('.av').classList.add('blank');r.innerHTML=`<span class="av" style="background-image:url(${gfAvatar()})"></span>`}
    const b=document.createElement('div');b.className=html?'idm-raw':'idm-b';if(html)b.innerHTML=html;else b.textContent=text;r.appendChild(b);$$('.idm-seen',L).forEach(x=>x.remove());L.appendChild(r);
    while(L.children.length>42)L.children[2].remove();
    r.animate([{transform:'translateY(14px)',opacity:0},{transform:'none',opacity:1}],{duration:220});if(who==='gf')SFX.pop();else SFX.send();return r},
  addHTML(who,html){return this.add(who,'',html)},
  /* his replies (he types them himself: the banter) */
  async me(lines){for(const l of lines){await w(clamp(500+l.length*55,700,1600));this.add('me',l)}},
  seen(){const s=document.createElement('div');s.className='idm-seen';s.textContent='읽음';$('#idm-list').appendChild(s)},
  async say(lines){for(const l of lines){await w(clamp(420+l.length*45,550,1400));this.add('gf',l)}}
};

/* ================= explore grid ================= */
/* Every tile and reel is a real YouTube Short: YouTube's own thumbnail (loaded from YouTube, never copied)
   and the official embed when you open it. Titles/channels come from YouTube when reachable. */
const kId=v=>K_IDS[v%K_IDS.length];
const K_TT=Object.fromEntries(SHORTS.map(v=>[v.id,v.tt]));
const OTH_V={dog:[['4V1F_tQDzsw','🥰 Cutest Puppy Ever! 🐶❤️'],['qYyQH44igPQ','This Puppy Is Too Cute! 😍🐶'],['xqod6Yic5pQ','Cute dog']],
  car:[['ZYTZUISsDIU','Satisfying Muddy Car Pressure Washing'],['Lv5jvPDABfQ','Satisfying Car Detail']],
  soccer:[['hcmI1HH4hHY','⚽ 100% Skill, 0% Luck 🔥⚽'],['6cXWExdasjI','INSANE Football Skills 🤯🔥']],
  game:[['nIwcAl6aTK4','Minecraft gameplay 😈'],['pfvALzLd5yw','Cinematic interaction in Minecraft']],
  food:[['Pp3ibE-XCMI','Instant Ramen Lifehack from a Chef'],['Smr6JxCt93E','RAMEN in a COFFEE Maker?!']]};
const OTHER=Object.keys(OTH_V);
const othV=(o,n=0)=>OTH_V[o][n%OTH_V[o].length];
const views=()=>`${randi(8,260)}.${randi(0,9)}만`;
function tileHTML(t,i){const id=t.k?kId(t.v):othV(t.o,t.n)[0];
  return `<button class="ex-t" data-i="${i}">${thumbImg(id,'loading="lazy"')}<span class="vw">${ic('eye')}${views()}</span></button>`}
const EX_N=18;
const Explore={tiles:[],
  render(tiles){this.tiles=tiles;const g=$('#ex-grid');g.innerHTML=tiles.map(tileHTML).join('');g.scrollTop=0},
  initial(){const t=[];let n=0;for(let i=0;i<EX_N;i++)t.push([4,11,15].includes(i)?{o:OTHER[n%OTHER.length],n:n++}:{k:1,v:i});this.render(t)},
  result(kLeft){const t=[];const kPos=shuffle([...Array(EX_N).keys()]).slice(0,kLeft);let n=0;
    for(let i=0;i<EX_N;i++)t.push(kPos.includes(i)?{k:1,v:i}:{o:OTHER[n%OTHER.length],n:Math.floor(n++/OTHER.length)});this.render(t)}
};

/* ================= reels ================= */
/* Like the real viewer: pages follow your finger, and the reel you land on plays right away (official embed,
   with sound like the Shorts feed). Header above the player, buttons beside it, caption and comment bar below it. */
const Reels={deck:[],k:0,yt:null,feed:null,
  build(deck){this.deck=deck;const T=$('#rl-track');
    T.innerHTML=deck.map((r,n)=>`<div class="rl${r.hidden?' hidden':''}" data-n="${n}"><div class="rl-box">${LOADER}${thumbImg(r.id,'class="th" loading="lazy"')}</div><div class="gone">이런 릴스가 더 적게 표시됩니다</div>
      <div class="rl-rail"><button class="lk${r.liked?' liked':''}" aria-label="좋아요">${ic('heart')}<span>${r.lkn||(r.lkn=`${r.k?randi(3,40):randi(1,9)}.${randi(1,9)}만`)}</span></button><button aria-label="댓글">${ic('comment')}<span>${randi(80,990)}</span></button><button aria-label="리포스트">${ic('repost')}<span>${randi(1,9)},${randi(100,999)}</span></button><button aria-label="공유">${ic('igsend')}<span>${randi(1,30)}.${randi(1,9)}만</span></button><button class="sv${r.saved?' on':''}" aria-label="저장">${ic('bookmark')}</button><button class="mo" aria-label="옵션 더 보기">${ic('more2')}</button></div>
      <div class="rl-cap"><div class="who"><span class="av"></span><b class="nm"></b><button class="fol">팔로우</button></div><p class="tt">${esc(r.tt)}</p></div></div>`).join('');
    deck.forEach((r,n)=>{r.el=T.children[n];ytMeta(r.id).then(m=>{if(!m||!r.el)return;if(m.title)r.el.querySelector('.tt').textContent=m.title;if(m.ch)r.el.querySelector('.nm').textContent=m.ch.replace(/^@/,'')})});
    this.k=0;this.feed.set(0)},
  jump(n){this.feed.set(n);this.k=n;this.play()},
  play(){this.unembed();const r=this.deck[this.k];$('#rl-pbar').style.width='0';if(!r||r.hidden||CUR!=='s-reels')return;bgmStop();
    this.yt=new YTP(r.el.querySelector('.rl-box'),{id:r.id,sound:true,title:'YouTube Shorts',timeout:8000,onFail:()=>{this.yt=null}})},
  unembed(){if(this.yt){this.yt.destroy();this.yt=null}},
  like(){const r=this.deck[this.k];if(!r||r.hidden)return;const b=r.el.querySelector('.lk');
    if(r.liked){r.liked=false;b.classList.remove('liked');return}
    r.liked=true;b.classList.add('liked');b.querySelector('svg').animate([{transform:'scale(1)'},{transform:'scale(1.3)'},{transform:'scale(1)'}],{duration:300});SFX.like();vib(15);this.onAct&&this.onAct('like',r)},
  save(){const r=this.deck[this.k];if(!r||r.hidden)return;r.saved=!r.saved;r.el.querySelector('.sv').classList.toggle('on',r.saved);
    if(r.saved)igToast('저장되었습니다');this.onAct&&this.onAct(r.saved?'save':'unsave',r)},
  sheet(on){const s=$('#rl-sheet');if(on){s.classList.add('on');requestAnimationFrame(()=>s.classList.add('open'))}else{s.classList.remove('open');setTimeout(()=>s.classList.remove('on'),260)}},
  hide(r){r.hidden=true;this.unembed();r.el.classList.add('hidden')},
  init(){const T=$('#rl-track');this.feed=snapFeed(T,k=>{this.k=k;this.play()});
    onResize.push(()=>{if(CUR==='s-reels')this.feed.sync()});
    addEventListener('keydown',e=>{if(CUR!=='s-reels'||$('#rl-sheet').classList.contains('on'))return;if(e.key==='ArrowDown'){e.preventDefault();this.feed.to(this.k+1)}if(e.key==='ArrowUp'){e.preventDefault();this.feed.to(Math.max(0,this.k-1))}});
    loopOn('rlprog',()=>{if(CUR!=='s-reels')return;const y=this.yt;const p=y&&y.dur&&y.t!=null?clamp(y.t/y.dur,0,1):0;$('#rl-pbar').style.width=(p*100)+'%'});
    T.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;SFX.tap();
      if(b.classList.contains('lk'))this.like();else if(b.classList.contains('sv'))this.save();else if(b.classList.contains('mo'))this.sheet(true);else if(b.classList.contains('fol')){const on=b.classList.toggle('on');b.textContent=on?'팔로잉':'팔로우'}});
    $('#rl-sheet .dim').onclick=()=>this.sheet(false);
    $$('#rl-sheet .it').forEach(b=>b.onclick=()=>{SFX.tap();const a=b.dataset.act;const r=this.deck[this.k];this.sheet(false);if(!r)return;
      if(a==='no'){this.hide(r);igToast('앞으로 이런 릴스가 더 적게 표시됩니다');this.onAct&&this.onAct('no',r);setTimeout(()=>{if(this.deck[this.k]===r&&this.k<this.deck.length-1)this.feed.to(this.k+1)},750)}
      else if(a==='int'){r.int=true;igToast('앞으로 이런 릴스가 더 많이 표시됩니다');this.onAct&&this.onAct('int',r)}
      else if(a==='why')igToast('회원님이 최근 비슷한 릴스를 자주 시청했습니다',undefined,2400);
      else igToast('신고해 주셔서 감사합니다')});
    $('#rl-back').onclick=()=>{SFX.tap();this.onBack&&this.onBack()}}
};

/* ================= Phase 2: she shares a meme, he brags his feed is clean, then cleans it before sending proof ================= */
async function phase2(retry){
  IDM.reset();
  if(!retry){Home.badge('insta',1);
    await hold(res=>{Noti.push('insta','jagi_heart','게시물을 보냈습니다.',res,{stay:1});
      const t=setTimeout(()=>Noti.push('insta','jagi_heart','ㅋㅋㅋㅋ 이거 봐 봐',res,{stay:1}),6500);return()=>clearTimeout(t)});
    await appClose('talk');await w(350);Home.badge('insta',0);await appLaunch('insta','s-idm');
    IDM.addHTML('gf',memePost());await w(600);
    await IDM.say(['ㅋㅋㅋㅋㅋ 이거 완전 오빠 아니야?','오빠 탐색 탭도 지금 카리나 천지지? 🙂']);
    await IDM.me(['아니거든?','내 탐색 탭 강아지밖에 없음 ㅋㅋ']);
    await IDM.say(['ㅋㅋㅋ 진짜?','검색 기록이랑 팔로잉도? 🙂']);
    await IDM.me(['ㅇㅇ 다 깨끗함','캡처해서 보여줄 수도 있음 😎']);
    await IDM.say(['오 자신감 뭐야 ㅋㅋㅋ','기다린다 🙂'])}
  else{show('s-idm');IDM.addHTML('gf',memePost());await IDM.say(['ㅋㅋㅋ 다시 보내 봐','이번엔 진짜 강아지만 있는 걸로 🙂']);await IDM.me(['ㅇㅋ 기다려 봐'])}
  await w(700);IDM.seen();await w(900);
  /* explore + the three other places she'll look at */
  Explore.initial();IgMore.reset();show('s-explore',true);bgmStart('phone');
  const S2={no:0,good:0,badLike:0,badInt:0,strikes:0,gfUnf:0};
  const deck=[];let kv=0;const ks=Array.from({length:10},()=>({k:1,v:kv++}));const os=shuffle(OTHER.map(o=>({o,n:0})).concat([{o:'dog',n:1}]));
  const order=[ks.shift(),ks.shift(),os.shift(),ks.shift(),ks.shift(),os.shift(),ks.shift(),os.shift(),ks.shift(),ks.shift(),os.shift(),ks.shift(),os.shift(),ks.shift(),os.shift()];
  order.forEach(r=>{if(!r)return;if(r.k){r.id=kId(r.v);r.tt=K_TT[r.id]||'산타 카리나 🎅'}else{const [id,tt]=othV(r.o,r.n);r.id=id;r.tt=tt}deck.push(r)});
  Reels.from='explore';Reels.build(deck);
  const kLeft=()=>Math.round(12*(1-clamp((S2.no+.5*S2.good-.5*S2.badInt-S2.badLike)/8,0,1)));
  const left=()=>({ex:kLeft(),se:IgMore.searchLeft().length,fo:IgMore.fansLeft().length,sv:IgMore.savedLeft().length});
  let over=false,struck=null,finish=null;const tok=RUN;
  const check=()=>{const L=left();if(!L.ex&&!L.se&&!L.fo&&!L.sv&&finish)finish('clean')};
  const strike=m=>{S2.strikes++;Noti.push('insta','jagi_heart',m,null);if(S2.strikes>=3)struck&&struck()};
  Reels.onAct=(a,r)=>{if(r.k){if(a==='like'){S2.badLike++;strike(['오빠 방금 카리나 릴스 좋아요 눌렀지? ㅋㅋㅋ 다 보여','또 눌렀어? 🙂','ㅋㅋㅋㅋ 됐다 전화할게'][Math.min(2,S2.strikes)])}
      if(Reels.from==='explore'){if(a==='no')S2.no++;if(a==='int')S2.badInt++}}
    else if(Reels.from==='explore'){if(a==='like')S2.good++;else if(a==='no')S2.good=Math.max(0,S2.good-1)}
    check()};
  IgMore.onChange=(a,x)=>{if(x.gf){if(a==='unfollow'){S2.gfUnf=1;strike('오빠 방금 나 언팔했어? 🙂')}
      else if(a==='refollow')Noti.push('insta','jagi_heart','다시 팔로우하면 모를 줄 알았지 ㅋㅋ',null);
      else if(a==='delsearch')Noti.push('insta','jagi_heart','내 계정은 검색 기록에서 왜 지워 ㅋㅋㅋ',null)}
    check()};
  const toExplore=()=>{Reels.unembed();show('s-explore');bgmStart('phone')};
  IgMore.onBack=toExplore;
  Reels.onBack=()=>{if(Reels.from==='saved'){Reels.unembed();IgMore.openSaved()}else toExplore()};
  IgMore.onOpenSaved=(items,j)=>{if(over)return;Reels.from='saved';Reels.build(items);show('s-reels',true);Reels.jump(j)};
  $('#s-explore .ig-search').onclick=()=>{if(over)return;SFX.tap();IgMore.openSearch()};
  $('#s-explore .ig-bm').onclick=()=>{if(over)return;SFX.tap();IgMore.openSaved()};
  $('#s-explore .ig-nav span:last-child').onclick=()=>{if(over)return;SFX.tap();IgMore.openFollow()};
  $('#ex-grid').onclick=e=>{const t=e.target.closest('.ex-t');if(!t||over)return;SFX.tap();const ti=Explore.tiles[+t.dataset.i]||{};const tid=ti.k?kId(ti.v):othV(ti.o,ti.n)[0];
    let j=deck.findIndex(r=>r.id===tid&&!r.hidden);if(j<0){const st=+t.dataset.i%deck.length;j=st;for(let q=0;q<deck.length;q++){const c=(st+q)%deck.length;if(!!deck[c].k===!!ti.k&&!deck[c].hidden){j=c;break}}}
    if(Reels.deck!==deck||Reels.from!=='explore'){Reels.from='explore';Reels.build(deck)}show('s-reels',true);Reels.jump(j)};
  /* hidden timer; she only teases (and drops hints) through DM banners */
  const T0=performance.now(),LIMIT=80000;
  const HINT=[['se','ㅋㅋ 근데 검색 기록도 깨끗해?'],['fo','팔로잉에 카리나 계정 몇 개야? 🙂'],['sv','저장한 릴스는? ㅋㅋㅋ'],['ex','탐색 탭 아직 카리나 천지 아니야? ㅋㅋ']];
  const GEN=['캡처 하나 보내는 데 왜 이렇게 오래 걸려 ㅋㅋ','지금 지우는 중이지? 다 알아 ㅋㅋㅋ','🙂'];
  const NAG_T=[13000,26000,39000,52000,64000,73000];
  const res=await hold(done=>{struck=()=>done('strikes');finish=done;let ni=0,gi=0;const said=new Set();
    const iv=setInterval(()=>{if(RUN!==tok){clearInterval(iv);return}const el=performance.now()-T0;
      if(ni<NAG_T.length&&el>=NAG_T[ni]){ni++;const L=left();const h=HINT.find(([k])=>L[k]>0&&!said.has(k));
        if(h){said.add(h[0]);Noti.push('insta','jagi_heart',h[1],null)}else if(gi<GEN.length)Noti.push('insta','jagi_heart',GEN[gi++],null)}
      if(el>=LIMIT){clearInterval(iv);done('time')}},250);return()=>clearInterval(iv)});
  const el=performance.now()-T0;
  over=true;Reels.unembed();Reels.sheet(false);IgMore.onChange=null;Reels.onAct=null;
  if(res==='strikes'){await w(1200);bgmStop();return 'fail'}
  /* he takes the captures himself */
  Noti.clear();const L=left();Explore.result(L.ex);await w(400);
  for(const go of [()=>{show('s-explore');$('#ex-grid').scrollTop=0},()=>{IgMore.renderSearch();show('s-igsearch')},()=>{IgMore.renderFollow();show('s-igfollow');$('#igf-list').scrollTop=0},()=>{IgMore.renderSaved();show('s-igsaved')}]){
    go();await w(700);await shutter();await w(350)}
  show('s-idm',true);await w(600);IDM.addHTML('me',igCapture(4));await w(900);IDM.add('me','봐 깨끗하지? 😎');await w(1300);
  const spot={ex:()=>'탐색 탭에 산타 카리나',se:()=>{const x=IgMore.searchLeft()[0];return `검색 기록에 「${x.t||x.h}」`},fo:()=>`팔로잉에 ${IgMore.fansLeft()[0].h}`,sv:()=>'저장됨에 카리나 릴스'};
  const bad=L.ex>3?'ex':L.se>1?'se':L.fo>1?'fo':L.sv>1?'sv':null;
  if(bad){await IDM.say(['ㅋㅋㅋㅋㅋㅋㅋ',`오빠 ${spot[bad]()} 그대로인데?`,'강아지밖에 없다며 🙂']);await w(1400);bgmStop();return 'fail'}
  const some=L.ex?'ex':L.se?'se':L.fo?'fo':L.sv?'sv':null;
  if(some)await IDM.say(['ㅋㅋㅋ 오',`근데 ${spot[some]()} 하나 남았더라 🙂`,'이번만 봐 준다 ㅋㅋ']);
  else await IDM.say(['ㅋㅋㅋㅋㅋ 뭐야','강아지 자동차 축구… 진짜 건전하네','방금 열심히 지운 거 다 알지만 봐 준다 😂']);
  SC.c2=.4*(1-L.ex/12)+.2*(1-L.se/5)+.2*(1-L.fo/4)+.2*(1-L.sv/4);SC.t2=res==='clean'?clamp(1-el/LIMIT,0,1):0;SC.likes=S2.badLike;SC.gfUnf=S2.gfUnf;
  await w(700);await IDM.say(['근데 유튜브는? 🙂']);await IDM.me(['유튜브는 진짜 축구만 봄 ㅋㅋ']);
  await IDM.say(['ㅋㅋㅋ 시청 기록도?']);await IDM.me(['ㅇㅇ 그것도 보여줄 수 있음 😎']);await IDM.say(['오 기다린다 ㅋㅋㅋ']);await w(1100);
  return 'ok';
}
phase2.call=['ㅋㅋㅋㅋㅋ 오빠','강아지밖에 없다며?','다시 정리하고 보내 봐 기다릴게 🙂'];
