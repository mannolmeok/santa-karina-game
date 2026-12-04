/* ================= Phase 1: "are you focused on me or on the video?" =================
   The link video floats over the chat and keeps playing. She chats and checks whether you really read her:
   real-life moments that need a thoughtful reply, classic couple trap questions, and casual "you watched it, right?" probes
   where knowing anything about the video gives you away. Nothing to memorise, nothing covers the player. */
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
  {g:['길에서 고양이 만졌다 🐱'],ok:'헐 부럽다 사진 없어?',bad:['손은 씻었어?','ㅇㅇ'],good:['너무 빨리 가 버렸어 ㅠ','다음엔 찍을게']},
  {photo:1,g:['오늘 산 목도리 어때?'],ok:'완전 잘 어울리겠다 😍',bad:['얼마야?','ㅇㅇ 괜찮네'],good:['그치? ㅎㅎ','데이트 때 하고 갈게']}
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
  /* ten rounds: 5 moments, 3 trap questions, 2 probes; never two probes in a row, never a probe first */
  const pick_=(arr,n)=>shuffle(arr.slice()).slice(0,n);
  const sense=pick_(SENSE,5).map(x=>({...x,t:'s'})),trap=pick_(TRAP,3).map(x=>({...x,t:'t'})),probe=pick_(PROBE,2).map(x=>({...x,t:'p'}));
  let rounds;do{rounds=shuffle([...sense,...trap,...probe])}while(rounds[0].t==='p'||rounds.some((x,i)=>i&&x.t==='p'&&rounds[i-1].t==='p'));
  let ci=randi(0,CHIT.length-1);
  const chit=async()=>{const c=CHIT[ci++%CHIT.length];Chat.readAll();Chat.gf(c.g);KB.idle(c.r);await w(rand(2400,3200))};
  let wrong=0;
  for(let n=0;n<rounds.length;n++){const R=rounds[n];
    if(n===3||n===7)await chit();
    Chat.readAll();await w(rand(200,500));
    if(R.photo){const C=pick(SCARF);Chat.gfHTML(scarfPhoto(C));await w(800)}
    await Chat.say(R.g);
    const opts=shuffle([R.ok,...R.bad]);if(window.__G)__G.ans=R.ok;
    const r=await KB.ask(opts,R.t==='p'?6500:7500);if(RUN!==tok)return 'fail';
    await w(450);Chat.readAll();
    if(r&&r.text===R.ok){await Chat.say([pick(R.t==='p'?P_GOOD:R.good)])}
    else{wrong++;const rev=!r?'왜 대답이 없어? 🙂':R.rev||(R.t==='p'?'영상 보고 있었네 🙂':pick(['방금 내 말 읽긴 했어? ㅋㅋ',`${r.text}? 🙂`]));
      if(wrong===1)await Chat.say([rev,'오빠 영상 보면서 대충 답했지 ㅋㅋㅋ','한 번만 더 그러면 전화한다 🙂']);
      else if(wrong===2)await Chat.say([rev,'또? 진짜 카리나 보고 있구나 🙂','진짜 마지막']);
      else{await Chat.say([rev,'안 되겠다 ㅋㅋ','전화 받아']);await w(900);return 'fail'}}
    KB.idle(['ㅋㅋㅋ','응응','ㅇㅇ']);await w(rand(900,1600));
  }
  SC.ok1=rounds.length-wrong;SC.n1=rounds.length;
  await w(500);await Chat.say(['흠','집중한 거 인정 ㅋㅋ','영상 꺼도 돼']);await w(800);FL.close();KB.sug([]);KB.show(false);
  await w(900);await Chat.say(['아 맞다 오빠','인스타 DM 봐 봐 ㅋㅋㅋ']);await w(1000);
  return 'ok';
}
phase1.call=['오빠 ㅋㅋㅋㅋㅋ','나한테 집중한다며?','다시 해 봐 ㅋㅋ 이번엔 진짜 나만 봐'];
