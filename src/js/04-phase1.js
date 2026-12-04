/* ================= Phase 1: "are you focused on me or on the video?" =================
   The link video floats over the chat and keeps playing. She tests whether you are really reading her chat,
   ten tests of eight kinds, in a new order every run (the gorilla always last). No counting, nothing over the player. */
const hasJong=s=>{const c=s.charCodeAt(s.length-1)-0xAC00;return c>=0&&c<11172&&c%28!==0};
const iEo=s=>s+(hasJong(s)?'이었어':'였어');
const raGo=s=>s+(hasJong(s)?'이라고':'라고');

/* the gorilla walks behind the player and across the chat: drawn with the phone's own emoji + a vector Santa hat */
const KINDS={gorilla:{n:'고릴라',emoji:'🦍',w:104,h:118}};
const HAT='<svg class="hat" viewBox="0 0 60 44" aria-hidden="true"><path d="M8 34 C14 14 30 2 50 8 C42 12 40 22 44 34 Z" fill="#e01e37"/><rect x="4" y="31" width="46" height="11" rx="5.5" fill="#fff"/><circle cx="51" cy="8" r="6" fill="#fff"/></svg>';
const Walk={live:new Set(),
  reset(){this.stop()},
  stop(){this.live.forEach(o=>{try{o.anim.cancel()}catch(e){}o.el.remove()});this.live.clear()},
  spawn(kind,o={}){const L=$('#fl-layer');const W=scrW(),LH=L.clientHeight||300;const K=KINDS[kind];
    const el=document.createElement('div');el.className='walker emo';const sc=clamp(W/390,.85,1.1),wd=K.w*sc,ht=K.h*sc;
    el.innerHTML=`<div class="in" style="width:${wd}px;height:${ht}px;font-size:${Math.round(84*sc)}px">${HAT}<span>${K.emoji}</span></div>`;L.appendChild(el);
    const dir=o.dir||-1;const lt=rectIn(L).y;const pr=FL.on?FL.rect():null;
    /* lane at the player's height, so it disappears behind the video and comes out into the chat */
    let y=pr?clamp(pr.y-lt+pr.h*.45,8,LH-ht-8):rand(8,Math.max(10,LH-ht-8));
    const x0=dir>0?-wd-12:W+12,x1=dir>0?W+12:-wd-12;const dur=o.dur||5200*(W+wd)/(390+110);
    if(dir>0)el.querySelector('.in').style.transform='scaleX(-1)';
    const anim=el.animate([{transform:`translate(${x0}px,${y}px)`},{transform:`translate(${x1}px,${y}px)`}],{duration:dur,easing:'linear',fill:'forwards'});
    const rec={el,anim};this.live.add(rec);
    return new Promise(res=>{const end=()=>{if(!this.live.has(rec))return res();this.live.delete(rec);el.remove();res()};anim.onfinish=end;anim.oncancel=end})}
};

const CHIT=[
  {g:'아 배고파',r:['나도','뭐 먹을래?','ㅋㅋㅋ']},
  {g:'크리스마스 때 뭐 할까',r:['너 하고 싶은 거','케이크 먹자','글쎄']},
  {g:'오늘 팀장님이 또 야근하래',r:['헐','고생했어','ㅠㅠ']},
  {g:'아 맞다 엄마가 김장 김치 가져가래',r:['오 좋아','감사하다고 전해줘','ㅇㅇ']},
  {g:'주말에 영화 볼래?',r:['좋아','뭐 볼까','ㅇㅇ']},
  {g:'붕어빵 먹고 싶다',r:['사갈까?','팥? 슈크림?','ㅋㅋㅋ']},
  {g:'근데 오늘 진짜 춥다',r:['따뜻하게 입어','ㅇㅇ 춥네','ㅠㅠ']},
  {g:'나 요즘 살찐 것 같아',r:['전혀','그대로야','귀여워']},
  {g:'오빠 오늘 뭐 먹었어?',r:['라면','아직 안 먹었어','편의점']}
];
const RIGHT=['ㅇㅋ 맞아','오 집중했네','통과','흠 맞네','ㅇㅇ 맞음'];

/* 1. a message she deletes 2 seconds later */
const DEL=[{t:'나 사실 아까 오빠 집 앞이었어',a:'집 앞이었다고'},{t:'오빠 생일선물 벌써 샀다 ㅎㅎ',a:'선물 샀다고'},
  {t:'나 오늘 머리 엄청 짧게 잘랐어',a:'머리 잘랐다고'},{t:'나 어제 오빠 폰 비번 알아냈어',a:'폰 비번 안다고'},{t:'나 다음 주에 회사 그만둘 수도',a:'회사 그만둔다고'}];
/* 2. something she says in passing, asked again later */
const RECALL=[
  {say:'아 맞다 나 오늘 점심 {x} 먹었어',q:'아까 나 점심 뭐 먹었다고 했지?',pool:['마라탕','김치찌개','쌀국수','돈까스','짜장면','초밥'],r:['맛있었어?','오 좋다','ㅋㅋ']},
  {say:'나 내일 {x}랑 약속 있어',q:'아까 나 내일 누구랑 약속 있다고 했지?',pool:['지민이','수진이','엄마','회사 동기들','대학 친구들'],r:['ㅇㅋ','재밌게 놀아','몇 시에?']},
  {say:'나 오늘 {x} 퇴근이야',q:'나 오늘 몇 시 퇴근이라고 했지?',pool:['6시','7시','8시','9시'],r:['고생했어','ㅠㅠ','데리러 갈까?']}];
/* 5. a photo she sends: real photos (assets/scarf_<colour>.jpg). Drop in more files and add a line here to add colours.
   Without photos it falls back to a drawn scarf. */
const SCARF=[{n:'빨간색',img:'scarf_red',c:'#d62839'},{n:'분홍색',img:'scarf_pink',c:'#f19bb8'},{n:'보라색',img:'scarf_purple',c:'#8a5bd6'},
  {n:'초록색',img:'scarf_green',c:'#2a8c55'},{n:'남색',img:'scarf_navy',c:'#26375e'},{n:'베이지',img:'scarf_beige',c:'#d9c2a0'},{n:'노란색',img:'scarf_yellow',c:'#f0c43c'}];
const scarfPool=()=>{const ph=SCARF.filter(x=>A(x.img));return ph.length>=3?ph:SCARF};
function scarfPhoto(C){if(A(C.img))return `<div class="k-photo ph"><img src="${A(C.img)}" alt=""></div>`;const c=C.c;
  return `<div class="k-photo"><svg viewBox="0 0 200 240" width="100%" height="100%" aria-hidden="true">
<defs><linearGradient id="bgw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe6da"/><stop offset="1" stop-color="#d8cbb8"/></linearGradient>
<linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient></defs>
<rect width="200" height="240" fill="url(#bgw)"/><path d="M0 170 L200 150 L200 240 L0 240 Z" fill="#cbbba5" opacity=".5"/>
<g transform="rotate(-8 100 120)"><rect x="58" y="22" width="84" height="170" rx="14" fill="${c}"/><rect x="58" y="22" width="84" height="170" rx="14" fill="url(#sh)"/>
${[0,1,2,3,4,5,6,7,8,9,10].map(i=>`<line x1="${66+i*7}" y1="30" x2="${66+i*7}" y2="184" stroke="#000" stroke-opacity=".07" stroke-width="2"/>`).join('')}
<rect x="58" y="70" width="84" height="10" fill="#fff" opacity=".28"/><rect x="58" y="134" width="84" height="10" fill="#fff" opacity=".28"/>
${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${62+i*10.5}" y="190" width="5" height="22" rx="2.5" fill="${c}"/>`).join('')}</g></svg></div>`}
/* 7. a big emoticon she sends, asked later */
const STK=['🐻‍❄️','🦊','🐧','🐹','🦭','🐶','🐱','🐼','🐥'];
/* 6. an odd word slipped into a normal sentence: only someone reading it reacts */
const ODD=[{t:'오늘 퇴근하고 고릴라 먹으러 갈래?',ok:'고릴라를 왜 먹어 ㅋㅋ',rev:'고릴라 먹자는데 좋다고?'},{t:'주말에 펭귄이랑 영화 보러 가자',ok:'펭귄이랑? ㅋㅋㅋ',rev:'펭귄이랑 영화 보자는데 그냥 좋대'},
  {t:'나 오늘 지하철에서 루돌프 봤어',ok:'루돌프? ㅋㅋ 뭐야',rev:'지하철에서 루돌프 봤다는데 반응이 그게 다야?'},{t:'저녁에 눈사람 시켜 먹을까?',ok:'눈사람을 시켜? ㅋㅋㅋ',rev:'눈사람 시켜 먹자는데 좋다고?'}];
/* 4. reply within 3 seconds */
const FAST=[{q:'3초 안에 ㅋ 보내',a:'ㅋ',d:['ㅎ','?']},{q:'3초 안에 사랑해 보내',a:'사랑해',d:['ㅋㅋ','?']},{q:'지금 바로 하트 보내',a:'❤️',d:['👍','ㅇㅇ']}];

async function phase1(retry){
  Walk.reset();FL.close();
  if(retry){show('s-chat');Chat.reset();KB.show(false);KB.field('',false);KB.sug([]);await w(600);
    await sendLink(['ㅋㅋㅋ 다시','이번엔 진짜 나한테 집중해 🙂'])}
  else await sendLink(['자 이거','이거 틀어 놓고 나랑 카톡해 ㅋㅋ','영상 보는지 나한테 집중하는지 볼 거야']);
  FL.open();await w(2300);
  Chat.gf('틀었지?');await w(1300);
  await Chat.say(['이제 나랑 카톡해','영상 말고 나한테 집중 ㅋㅋ']);
  KB.show(true);KB.idle(['ㅇㅋ','ㅋㅋㅋ','알겠어']);await w(900);
  const tok=RUN;let ci=randi(0,CHIT.length-1);

  /* small talk between tests: she says something, harmless replies on the suggestion bar */
  const chit=async()=>{const c=CHIT[ci++%CHIT.length];Chat.readAll();Chat.gf(c.g);
    KB.idle(c.r,()=>{if(Math.random()<.45)setTimeout(()=>{if(RUN===tok)Chat.gf(pick(['ㅋㅋ','ㅇㅋ','그치?','ㅎㅎ']))},800)});await w(rand(2600,3600))};
  /* she asks; answer on the suggestion bar before time runs out */
  const ask=async(text,opts,ans,ms=9000)=>{if(window.__G)__G.ans=ans;Chat.readAll();await w(rand(250,600));if(text)Chat.gf(text);const r=await KB.ask(opts,ms);return{ok:!!r&&r.text===ans,r}};
  const others=(pool,x,n=2)=>shuffle(pool.filter(y=>y!==x)).slice(0,n);
  /* each kind of test can come twice in a run, never with the same content */
  const bag=arr=>{let b=[];return()=>{if(!b.length)b=shuffle(arr.slice());return b.pop()}};
  const nDel=bag(DEL),nRec=bag(RECALL),nOdd=bag(ODD),nFast=bag(FAST),nStk=bag(STK);

  const TESTS={
    async deleted(){const it=nDel();Chat.readAll();const row=Chat.gf(it.t);await w(2300);
      const b=row.querySelector('.bub');b.classList.add('del');b.innerHTML=ic('info')+'삭제된 메시지입니다.';
      await w(900);await Chat.say([pick(['아 잘못 보냈다','아 아니야 ㅋㅋ','아무것도 아님'])]);KB.idle(['뭔데?','뭐 지웠어?','ㅋㅋㅋ']);await w(rand(2200,3000));
      await chit();
      const res=await ask('근데 방금 내가 지운 거 봤어? 뭐라고 했게?',shuffle([it.a,...others(DEL.map(d=>d.a),it.a)]),it.a);
      res.rev=`"${it.t}" 였는데`;return res},
    async recall(){const R=nRec();const x=pick(R.pool);Chat.readAll();await Chat.say([R.say.replace('{x}',x)]);KB.idle(R.r);await w(rand(2400,3200));
      await chit();await chit();
      const res=await ask(R.q,shuffle([x,...others(R.pool,x)]),x);res.rev=raGo(x)+' 했잖아';return res},
    async change(){const v=pick(['pf','nm']);await chit();
      if(v==='pf')$('#k-list').classList.add('pf2');else Chat.rename('자기🎄');
      await chit();await chit();
      const ans=v==='pf'?'프사 바꿨네':'이름 바꿨네';const res=await ask('나 뭐 바뀐 거 없어?',shuffle(['프사 바꿨네','이름 바꿨네','없는데?']),ans);
      res.rev=v==='pf'?'프사 바꿨잖아':'이름 바꿨잖아';res.good=['오 바로 아네','감동 🥹'];return res},
    async fast(){const F=nFast();const res=await ask(F.q,shuffle([F.a,...F.d]),F.a,3200);res.rev=res.r?`${F.a} 보내랬잖아`:'3초 지났어';res.good=['오 빠르네','ㅋㅋ 합격'];return res},
    async photo(){const P=scarfPool(),C=pick(P);Chat.readAll();Chat.gfHTML(scarfPhoto(C));await w(900);await Chat.say([pick(['오늘 산 목도리 ㅎㅎ','새로 산 목도리 어때?'])]);
      KB.idle(['예쁘다','잘 어울리겠다','얼마야?']);await w(rand(2600,3400));
      await chit();await chit();
      const res=await ask('아까 내 목도리 무슨 색이었게?',shuffle([C.n,...others(P.map(s=>s.n),C.n)]),C.n);res.rev=iEo(C.n);return res},
    async odd(){const O=nOdd();const res=await ask(O.t,shuffle([O.ok,'ㅇㅇ 좋아','그래 ㅋㅋ']),O.ok);res.rev=O.rev;res.good=['ㅋㅋㅋ 오타','잘 읽고 있네'];return res},
    async sticker(){const e=nStk();Chat.readAll();Chat.gfHTML(`<div class="k-stk">${e}</div>`);await w(700);await Chat.say([pick(['이거 나 닮았지 ㅎㅎ','귀엽지','ㅎㅎ'])]);
      KB.idle(['ㅋㅋㅋ 닮았다','귀여워','뭐야 ㅋㅋ']);await w(rand(2400,3200));await chit();await chit();
      const res=await ask('아까 내가 보낸 이모티콘 뭐였게?',shuffle([e,...others(STK,e)]),e);res.rev=`${e} 보냈잖아`;res.good=['ㅋㅋ 잘 봤네','오 정답'];return res},
    async gorilla(){await chit();const p=Walk.spawn('gorilla');await w(1400);Chat.readAll();Chat.gf(pick(['근데 오빠','아 맞다']));await p;await w(700);
      const res=await ask(pick(['방금 고릴라 지나간 거 봤어?','방금 산타 모자 쓴 고릴라 봤어?']),['응 봤어','아니 없었는데'],'응 봤어');res.rev='산타 모자 쓴 고릴라 지나갔는데?';return res}
  };
  /* ten tests: every kind once, two kinds a second time, never the same kind twice in a row, the gorilla last */
  let order;do{order=shuffle(['deleted','recall','change','fast','photo','odd','sticker',...shuffle(['deleted','recall','fast','odd','sticker']).slice(0,2)])}
  while(order.some((x,i)=>i&&order[i-1]===x));order.push('gorilla');
  let wrong=0;
  for(const name of order){
    const res=await TESTS[name]();
    if(res.ok){await w(400);Chat.readAll();await Chat.say(res.good||[pick(RIGHT)]);if(Math.random()<.25)await Chat.say([pick(['근데 왜 이렇게 잘 알아? 🙂','흠…','계속 집중해'])])}
    else{wrong++;await w(400);Chat.readAll();const head=res.r?'땡':'왜 대답을 못 해?';
      if(wrong===1)await Chat.say([head,res.rev,'오빠 영상 보고 있었구나 ㅋㅋㅋ','한 번만 더 틀리면 전화한다 🙂']);
      else if(wrong===2)await Chat.say([res.r?'또 틀렸어 ㅋㅋ':head,res.rev,'나랑 카톡하면서 카리나 보고 있었네 🙂','진짜 마지막 기회']);
      else{await Chat.say([res.r?'와 ㅋㅋㅋㅋ':head,res.rev,'안 되겠다 ㅋㅋ','전화 받아']);await w(900);Walk.stop();return 'fail'}}
    KB.idle(['ㅋㅋㅋ','응응','ㅇㅇ']);await w(rand(700,1300));
  }
  SC.ok1=order.length-wrong;SC.n1=order.length;
  await w(500);await Chat.say(['흠','집중한 거 인정 ㅋㅋ','영상 꺼도 돼']);await w(800);FL.close();Walk.stop();KB.sug([]);KB.show(false);
  await w(900);await Chat.say(['아 맞다 오빠','인스타 DM 봐 봐 ㅋㅋㅋ']);await w(1000);
  return 'ok';
}

phase1.call=['오빠 ㅋㅋㅋㅋㅋ','나한테 집중한다며?','다시 해 봐 ㅋㅋ 이번엔 진짜 나만 봐'];
