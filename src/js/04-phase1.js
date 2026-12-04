/* ================= Phase 1: "are you focused on me or on the video?" =================
   The link video floats over the chat and keeps playing. She chats and checks whether you really read her:
   memory questions (something she said / deleted / sent earlier; she keeps chatting until it has scrolled out of view,
   and the chat can't be scrolled back), real-life moments that need a thoughtful reply, couple trap questions,
   and "you watched it, right?" probes where knowing anything about the video gives you away. Nothing covers the player. */
/* no walkers any more; kept as a stub because cleanup code calls it */
const Walk={reset(){},stop(){}};

/* 5. her new scarf: real photos (assets/scarf_<colour>.jpg); drawn fallback when no photo is bundled */
const SCARF=[{n:'빨간색',img:'scarf_red',c:'#d62839'},{n:'분홍색',img:'scarf_pink',c:'#f19bb8'},{n:'보라색',img:'scarf_purple',c:'#8a5bd6'}];
function scarfPhoto(C){if(A(C.img))return `<div class="k-photo ph"><img src="${A(C.img)}" alt=""></div>`;
  return `<div class="k-photo"><svg viewBox="0 0 200 240" width="100%" height="100%" aria-hidden="true"><rect width="200" height="240" fill="#efe6da"/><g transform="rotate(-8 100 120)"><rect x="58" y="22" width="84" height="170" rx="14" fill="${C.c}"/>${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${62+i*10.5}" y="190" width="5" height="22" rx="2.5" fill="${C.c}"/>`).join('')}</g></svg></div>`}

/* 센스: something happened to her. One reply shows you read it, the others are the classic half-asleep replies. */
const SENSE=[
  {g:['나 오늘 면접 떨어졌어 ㅠㅠ'],ok:'헐 괜찮아? 맛있는 거 먹자',bad:['그럴 수도 있지 뭐 ㅋㅋ','오 축하해'],good:['ㅠㅠ 고마워','역시 오빠밖에 없어']},
  {g:['나 머리 잘랐다'],ok:'사진 보여 줘 빨리',bad:['ㅇㅇ 잘 어울리네 ㅋㅋ','원래 머리가 낫던데'],good:['ㅋㅋ 이따 보여 줄게','궁금하지? 😏'],rev:'보지도 않고 잘 어울린대 ㅋㅋㅋ'},
  {g:['팀장님이 오늘 또 야근하래 ㅠ'],ok:'끝나면 데리러 갈까?',bad:['열심히 해 화이팅 ㅋㅋ','ㅇㅇ'],good:['헐 감동 🥹','진짜? 와 줘']},
  {g:['나 감기 걸린 것 같아…'],ok:'약은 먹었어? 죽 사 갈게',bad:['물 많이 마시고 푹 자','ㅋㅋ 바보'],good:['ㅠㅠ 응','오빠 최고'],rev:'물 많이 마시래 ㅋㅋㅋ 그게 다야? 🙂'},
  {g:['오늘 길에서 넘어졌어 ㅠㅠ'],ok:'헐 다친 데는 없어?',bad:['ㅋㅋㅋㅋ 영상 없어?','조심 좀 하지 그랬어'],good:['무릎 좀 까졌어 ㅠ','호 해 줘']},
  {g:['나 오늘 회사에서 칭찬받았다!!'],ok:'역시 우리 자기 👍',bad:['그거 원래 하는 거 아냐?','ㅇㅇ 잘했네'],good:['ㅎㅎ 그치?','더 칭찬해 줘']},
  {g:['배고파…'],ok:'뭐 먹고 싶어? 시켜 줄게',bad:['밥 먹어','ㅋㅋ 나도 배고픈데'],good:['떡볶이!!','역시 ㅎㅎ'],rev:'밥 먹어? ㅋㅋㅋ 고마워 몰랐네'},
  {g:['엄마랑 좀 싸웠어…'],ok:'무슨 일인데? 얘기해 봐',bad:['엄마 말 들어 ㅋㅋ','ㅇㅇ 그럴 때도 있지'],good:['이따 전화로 얘기할게','들어 줘서 고마워']},
  {g:['퇴근길 지하철 사람 너무 많아 ㅠ'],ok:'고생했다 ㅠ 도착하면 연락해',bad:['택시 타지 그랬어','ㅇㅇ'],good:['ㅠㅠ 응','오빠 목소리 듣고 싶다']},
  {g:['나 오늘 네일 했다 💅'],ok:'무슨 색이야? 보여 줘',bad:['얼마 줬어?','ㅇㅇ 예쁘겠네 ㅋㅋ'],good:['빨간색 🎄','크리스마스 느낌 ㅎㅎ']},
  {g:['오늘 진짜 너무 피곤하다'],ok:'오늘은 일찍 자 ㅠ',bad:['나도 피곤해','커피 마셔'],good:['응 오빠도 일찍 자','ㅎㅎ 알겠어']},
  {g:['붕어빵 사 먹었다 ㅎㅎ'],ok:'팥? 슈크림? 나도 사 줘',bad:['살쪄','ㅇㅇ 맛있겠다 ㅋㅋ'],good:['당연히 팥이지','다음엔 사 줄게 ㅋㅋ'],rev:'살쪄? 🙂🙂'},
  {g:['내일 비 온대 ㅠ'],ok:'우산 챙겨! 데리러 갈게',bad:['그래서?','ㅇㅇ 나도 봤어'],good:['오 진짜?','ㅎㅎ 기대할게']},
  {g:['길에서 고양이 만졌다 🐱'],ok:'헐 부럽다 사진 없어?',bad:['손은 씻었어?','ㅇㅇ'],good:['너무 빨리 가 버렸어 ㅠ','다음엔 찍을게']}
];
/* 함정: the couple meme questions, the sweet/witty answer wins */
const TRAP=[
  {g:['나랑 카리나 물에 빠지면','누구 구해?'],ok:'당연히 너지',bad:['카리나…?','둘 다 구해야지'],good:['ㅋㅋ 고민 안 했다?','합격'],rev:'둘 다? 🙂'},
  {g:['카리나가 예뻐 내가 예뻐?'],ok:'비교가 돼? 너지',bad:['음… 잠깐만','둘 다 예뻐'],good:['ㅋㅋㅋ 말은 잘해','인정 ㅎㅎ']},
  {g:['나 오늘 뭐 달라진 거 없어?'],ok:'오늘 더 예쁜데?',bad:['없는데?','머리 잘랐어?'],good:['ㅋㅋㅋ 빠져나갔네','센스 인정'],rev:'없어? 진짜? 🙂'},
  {g:['나 화났게 안 났게?'],ok:'…내가 뭐 잘못했어?',bad:['안 났잖아 ㅋㅋ','ㅋㅋㅋ'],good:['ㅋㅋㅋ 눈치는 있네','농담이야 ㅎㅎ']},
  {g:['오빠는 나 왜 좋아?'],ok:'그냥 다. 이유가 필요해?',bad:['착해서?','음 생각해 보고 말해 줄게'],good:['ㅎㅎ 오글거려','근데 좋다 ㅋㅋ'],rev:'생각해 본대 ㅋㅋㅋ'},
  {g:['나 만나기 전에','카리나 좋아했어?'],ok:'너 만나고 기억 안 나',bad:['응 엄청','지금도 좋아하는데'],good:['ㅋㅋㅋ 능구렁이','오 합격']},
  {g:['나 없으면 뭐 할 거야?'],ok:'너 생각하겠지',bad:['게임','카리나 영상 보기'],good:['ㅋㅋ 느끼해','좋아 ㅎㅎ']},
  {g:['크리스마스에 뭐 할래?'],ok:'너 하고 싶은 거 다',bad:['집에서 쉬자','아무거나 괜찮아'],good:['ㅎㅎ 계획 짜 둘게','기대해']},
  {g:['나 살찐 것 같아'],ok:'전혀. 지금이 제일 좋아',bad:['조금?','같이 운동 시작할까?'],good:['ㅋㅋ 거짓말인 거 알지만 좋아','합격'],rev:'조금? 🙂🙂🙂'},
  {g:['이 옷이랑 저 옷 중에','뭐가 나아?'],ok:'사진 보내 봐 둘 다',bad:['아무거나','첫 번째가 나은 듯'],good:['ㅋㅋ 사진 없는 거 눈치챘네','센스 있네'],rev:'사진도 안 보고 골랐네 ㅋㅋ'}
];
/* 떠보기: she casually brings up the video. Knowing anything about it means you were watching. */
const PROBE=[
  {g:['아 근데 그 영상에서','카리나 모자 빨간색이었지?'],ok:'무슨 영상? 너랑 카톡 중인데',bad:['응 빨간색','빨간 모자에 흰 털?'],rev:'오 모자 색까지 아네? 🙂'},
  {g:['그 영상 몇 초짜리였지?'],ok:'몰라 안 봤어 ㅋㅋ',bad:['30초쯤?','한 32초 정도 되던데'],rev:'초까지 세고 있었네 🙂'},
  {g:['그 영상 노래 좋지 않아?'],ok:'소리 꺼 놨는데?',bad:['응 중독성 있어','흥얼거리는 중 ㅋㅋ'],rev:'노래까지 듣고 있었구나 ㅋㅋㅋ'},
  {g:['아까 그 영상','링크 다시 보내 줄까?'],ok:'아니 너랑 얘기할래',bad:['응 보내 줘','이미 저장해 놨어'],rev:'저장까지? 🙂🙂'},
  {g:['방금 영상 몇 번 돌아갔어? ㅋㅋ'],ok:'안 보는데 어떻게 알아',bad:['세 번?','계속 돌아가는 중 ㅋㅋ'],rev:'세고 있었네 ㅋㅋㅋ'},
  {g:['영상 댓글 엄청 많던데 봤어?'],ok:'무슨 댓글? 난 너만 봄',bad:['응 웃기더라','좋아요도 눌렀어'],rev:'댓글까지 정독했어? 🙂'}
];
const P_GOOD=['흠 진짜 안 봤나 보네 ㅋㅋ','오 연기 잘하는데?','ㅋㅋ 그래 믿어 줄게'];
/* 기억: something she says, deletes or sends now, asked a few rounds later (by then it has scrolled out of view) */
const hasJong=t=>{const c=t.charCodeAt(t.length-1)-0xAC00;return c>=0&&c<11172&&c%28!==0};
const iEo=t=>t+(hasJong(t)?'이었어':'였어');
const raGo=t=>t+(hasJong(t)?'이라고':'라고');
const DEL=[{t:'나 사실 아까 오빠 집 앞이었어',a:'집 앞이었다고'},{t:'오빠 생일선물 벌써 샀다 ㅎㅎ',a:'선물 샀다고'},
  {t:'나 오늘 머리 엄청 짧게 잘랐어',a:'머리 잘랐다고'},{t:'나 어제 오빠 폰 비번 알아냈어',a:'폰 비번 안다고'},{t:'나 다음 주에 회사 그만둘 수도',a:'회사 그만둔다고'}];
const RECALL=[
  {say:'아 맞다 나 오늘 점심 {x} 먹었어',q:'아까 나 점심 뭐 먹었다고 했지?',pool:['마라탕','김치찌개','쌀국수','돈까스','짜장면','초밥'],r:['맛있었어?','오 좋다','ㅋㅋ']},
  {say:'나 내일 {x}랑 약속 있어',q:'아까 나 내일 누구랑 약속 있다고 했지?',pool:['지민이','수진이','엄마','회사 동기들','대학 친구들'],r:['ㅇㅋ','재밌게 놀아','몇 시에?']},
  {say:'나 오늘 {x} 퇴근이야',q:'나 오늘 몇 시 퇴근이라고 했지?',pool:['6시','7시','8시','9시'],r:['고생했어','ㅠㅠ','데리러 갈까?']}];
const STK=['🐻‍❄️','🦊','🐧','🐹','🦭','🐶','🐱','🐼','🐥'];
/* everyday chatter she keeps sending until the thing she'll ask about is off the screen */
const FILL=['아 맞다','회사 앞에 붕어빵 트럭 생겼어','근데 내일 뭐 입지','아 졸려','팀장님 오늘 또 늦게 옴 ㅋㅋ','이번 주말 날씨 좋대','언니가 오빠 안부 묻더라','크리스마스 트리 사고 싶다',
  '편의점 신상 과자 맛있더라','아 오늘 왜 이렇게 길지','ㅋㅋㅋㅋ 아 웃겨','요즘 볼 만한 드라마 없나','우리 언제 스키장 가?','오늘 하늘 예쁘더라'];
const CHIT=[
  {g:'아 오늘 진짜 춥다',r:['따뜻하게 입어','ㅇㅇ 춥네','ㅠㅠ']},
  {g:'주말에 영화 볼래?',r:['좋아','뭐 볼까','ㅇㅇ']},
  {g:'아 맞다 엄마가 김장 김치 가져가래',r:['오 좋아','감사하다고 전해 줘','ㅇㅇ']},
  {g:'오빠 저녁 뭐 먹었어?',r:['라면','아직','편의점']},
  {g:'나 다음 주에 휴가 낼까 봐',r:['오 어디 가?','좋다','같이 가자']}
];

async function phase1(retry){
  Walk.reset();FL.close();
  if(retry){show('s-chat');Chat.reset();KB.show(false);KB.field('',false);KB.sug([]);await w(600);
    await sendLink(['ㅋㅋㅋ 다시','이번엔 진짜 나한테 집중해 🙂'])}
  else await sendLink(['자 이거','이거 틀어 놓고 나랑 카톡해 ㅋㅋ','영상 보는지 나한테 집중하는지 볼 거야']);
  FL.open();await w(2300);
  Chat.gf('틀었지?');await w(1300);
  await Chat.say(['이제 나랑 카톡해','대충 답하면 바로 티 난다 ㅋㅋ']);
  KB.show(true);KB.idle(['ㅇㅋ','ㅋㅋㅋ','알겠어']);await w(1200);
  const tok=RUN;
  const others=(pool,x,n=2)=>shuffle(pool.filter(y=>y!==x)).slice(0,n);
  const lastGf=()=>$$('#k-list .k-row.gf').pop();
  const onScreen=row=>!!row&&row.isConnected&&row.getBoundingClientRect().bottom>$('#s-chat .k-head').getBoundingClientRect().bottom+2;
  let fi=randi(0,FILL.length-1);
  /* before a memory question she keeps chatting until the answer has scrolled out of view (the chat can't be scrolled back) */
  const pushOff=async rows=>{let i=0;while(rows.some(onScreen)&&RUN===tok&&i<16){Chat.readAll();Chat.gf(FILL[fi++%FILL.length]);if(i%3===1)KB.idle(['ㅋㅋㅋ','ㅇㅇ','그치']);await w(rand(750,1100));i++}};
  /* memory: planted now, asked a few rounds later */
  const MEM={
    async deleted(){const it=pick(DEL);Chat.readAll();const row=Chat.gf(it.t);await w(2300);
      const b=row.querySelector('.bub');b.classList.add('del');b.innerHTML=ic('info')+'삭제된 메시지입니다.';
      await w(800);await Chat.say([pick(['아 잘못 보냈다','아 아니야 ㅋㅋ','아무것도 아님'])]);KB.idle(['뭔데?','뭐 지웠어?','ㅋㅋㅋ']);
      return{rows:[],q:['근데 아까 내가 지운 거 봤어?','뭐라고 했게?'],ok:it.a,opts:[it.a,...others(DEL.map(d=>d.a),it.a)],rev:`"${it.t}" 였는데`}},
    async recall(){const R=pick(RECALL);const x=pick(R.pool);Chat.readAll();await Chat.say([R.say.replace('{x}',x)]);const row=lastGf();KB.idle(R.r);
      return{rows:[row],q:[R.q],ok:x,opts:[x,...others(R.pool,x)],rev:raGo(x)+' 했잖아'}},
    async photo(){const ph=SCARF.filter(c=>A(c.img)),P=ph.length>=3?ph:SCARF,C=pick(P);Chat.readAll();const row=Chat.gfHTML(scarfPhoto(C));await w(800);
      await Chat.say(['오늘 산 목도리 ㅎㅎ 어때?']);KB.idle(['예쁘다','잘 어울리겠다','얼마야?']);
      return{rows:[row],q:['아까 내 목도리 무슨 색이었게?'],ok:C.n,opts:[C.n,...others(P.map(c=>c.n),C.n)],rev:iEo(C.n)}},
    async sticker(){const e=pick(STK);Chat.readAll();const row=Chat.gfHTML(`<div class="k-stk">${e}</div>`);await w(700);await Chat.say(['이거 나 닮았지 ㅎㅎ']);KB.idle(['ㅋㅋㅋ 닮았다','귀여워','뭐야 ㅋㅋ']);
      return{rows:[row],q:['아까 내가 보낸 이모티콘 뭐였게?'],ok:e,opts:[e,...others(STK,e)],rev:`${e} 보냈잖아`}}
  };
  /* ten rounds: 3 memory questions (3 different kinds), 3 moments, 2 traps, 2 probes. Probes never first or back to back. */
  const memT=shuffle(Object.keys(MEM)).slice(0,3);
  const pick_=(arr,n)=>shuffle(arr.slice()).slice(0,n);
  const pool=[...pick_(SENSE,3).map(x=>({...x,t:'s'})),...pick_(TRAP,2).map(x=>({...x,t:'t'})),...pick_(PROBE,2).map(x=>({...x,t:'p'}))];
  let fl;do{fl=shuffle(pool)}while(fl[0].t==='p'||fl.some((x,i)=>i&&x.t==='p'&&fl[i-1].t==='p'));
  const a1=randi(2,3),a2=a1+3,slots=[];let q=0;
  for(let i=0;i<10;i++)slots.push(i===a1?{t:'m',k:0}:i===a2?{t:'m',k:1}:i===9?{t:'m',k:2}:fl[q++]);
  const planted=[];let wrong=0,ci=randi(0,CHIT.length-1);
  const ask=async(lines,opts,ok,ms)=>{if(window.__G)__G.ans=ok;await Chat.say(lines);return await KB.ask(shuffle(opts),ms)};
  planted[0]=await MEM[memT[0]]();await w(rand(1800,2600));
  for(let n=0;n<slots.length;n++){const R=slots[n];
    Chat.readAll();await w(rand(250,600));
    let r,okT,good,rev;const isP=R.t==='p';
    if(R.t==='m'){const M=planted[R.k];await pushOff(M.rows);Chat.readAll();await w(300);
      r=await ask(M.q,M.opts,M.ok,9000);okT=M.ok;good=[pick(['ㅇㅋ 맞아','오 집중했네','흠 맞네','ㅇㅇ 정답'])];rev=M.rev}
    else{r=await ask(R.g,[R.ok,...R.bad],R.ok,isP?6500:7500);okT=R.ok;good=[pick(isP?P_GOOD:R.good)];rev=R.rev}
    if(RUN!==tok)return 'fail';
    await w(450);Chat.readAll();
    if(r&&r.text===okT)await Chat.say(good);
    else{wrong++;const rv=!r?'왜 대답이 없어? 🙂':rev||(isP?'영상 보고 있었네 🙂':pick(['방금 내 말 읽긴 했어? ㅋㅋ',`${r.text}? 🙂`]));
      if(wrong===1)await Chat.say([rv,'오빠 영상 보느라 내 말 대충 읽었지 ㅋㅋㅋ','한 번만 더 그러면 전화한다 🙂']);
      else if(wrong===2)await Chat.say([rv,'또? 진짜 카리나 보고 있구나 🙂','진짜 마지막']);
      else{await Chat.say([rv,'안 되겠다 ㅋㅋ','전화 받아']);await w(900);return 'fail'}}
    /* the next memory item is planted right after the previous memory question */
    if(R.t==='m'&&R.k<2){await w(rand(700,1100));planted[R.k+1]=await MEM[memT[R.k+1]]();await w(rand(1600,2400))}
    else{KB.idle(['ㅋㅋㅋ','응응','ㅇㅇ']);await w(rand(900,1500))}
    if(n===4&&Math.random()<.6){const c=CHIT[ci++%CHIT.length];Chat.readAll();Chat.gf(c.g);KB.idle(c.r);await w(rand(2200,3000))}
  }
  SC.ok1=slots.length-wrong;SC.n1=slots.length;
  await w(500);await Chat.say(['흠','집중한 거 인정 ㅋㅋ','영상 꺼도 돼']);await w(800);FL.close();KB.sug([]);KB.show(false);
  await w(900);await Chat.say(['아 맞다 오빠','인스타 DM 봐 봐 ㅋㅋㅋ']);await w(1000);
  return 'ok';
}
phase1.call=['오빠 ㅋㅋㅋㅋㅋ','나한테 집중한다며?','다시 해 봐 ㅋㅋ 이번엔 진짜 나만 봐'];
