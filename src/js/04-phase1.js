/* ================= Phase 1: "are you focused on me or on the video?" =================
   The link video floats over the chat and keeps playing. She chats and checks whether you really read her:
   mostly memory questions (something she said, deleted or sent earlier; before asking she keeps chatting until it has
   scrolled out of view, and the chat can't be scrolled back), with a few time-attack questions in between where she
   counts down "3, 2, 1" herself. No on-screen timer, nothing covers the player. */
/* no walkers any more; kept as a stub because cleanup code calls it */
const Walk={reset(){},stop(){}};

const hasJong=t=>{const c=t.charCodeAt(t.length-1)-0xAC00;return c>=0&&c<11172&&c%28!==0};
const iEo=t=>t+(hasJong(t)?'이었어':'였어');
const raGo=t=>t+(hasJong(t)?'이라고':'라고');
const yaIya=t=>t+(hasJong(t)?'이야':'야');

/* her new scarf: real photos (assets/scarf_<colour>.jpg); drawn fallback when no photo is bundled */
const SCARF=[{n:'빨간색',img:'scarf_red',c:'#d62839'},{n:'분홍색',img:'scarf_pink',c:'#f19bb8'},{n:'보라색',img:'scarf_purple',c:'#8a5bd6'}];
function scarfPhoto(C){if(A(C.img))return `<div class="k-photo ph"><img src="${A(C.img)}" alt=""></div>`;
  return `<div class="k-photo"><svg viewBox="0 0 200 240" width="100%" height="100%" aria-hidden="true"><rect width="200" height="240" fill="#efe6da"/><g transform="rotate(-8 100 120)"><rect x="58" y="22" width="84" height="170" rx="14" fill="${C.c}"/>${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${62+i*10.5}" y="190" width="5" height="22" rx="2.5" fill="${C.c}"/>`).join('')}</g></svg></div>`}

/* 기억: things she mentions in passing, asked a few messages later. Each run uses 7 of these 10 kinds. */
const DEL=[{t:'나 사실 아까 오빠 집 앞이었어',a:'집 앞이었다고'},{t:'오빠 생일선물 벌써 샀다 ㅎㅎ',a:'선물 샀다고'},
  {t:'나 오늘 머리 엄청 짧게 잘랐어',a:'머리 잘랐다고'},{t:'나 어제 오빠 폰 비번 알아냈어',a:'폰 비번 안다고'},{t:'나 다음 주에 회사 그만둘 수도',a:'회사 그만둔다고'}];
const SAID={
  lunch:{say:x=>`아 맞다 나 오늘 점심 ${x} 먹었어`,q:'아까 나 점심 뭐 먹었다고 했지?',pool:['마라탕','김치찌개','쌀국수','돈까스','짜장면','초밥'],r:['맛있었어?','오 좋다','ㅋㅋ']},
  plan:{say:x=>`나 내일 ${x}랑 약속 있어`,q:'아까 나 내일 누구랑 약속 있다고 했지?',pool:['지민이','수진이','엄마','회사 동기들','대학 친구들'],r:['ㅇㅋ','재밌게 놀아','몇 시에?']},
  off:{say:x=>`나 오늘 ${x} 퇴근이야`,q:'나 오늘 몇 시 퇴근이라고 했지?',pool:['6시','7시','8시','9시'],r:['고생했어','ㅠㅠ','데리러 갈까?']},
  where:{say:x=>`나 지금 ${yaIya(x)} ㅎㅎ`,q:'나 아까 어디 있다고 했지?',pool:['카페','올리브영','회사 앞','편의점','지하철역'],r:['뭐 해?','ㅇㅇ','조심히 다녀']},
  bought:{say:x=>`나 오늘 ${x} 샀다 ㅎㅎ`,q:'아까 나 뭐 샀다고 했지?',pool:['립밤','장갑','귀마개','핫팩','털모자'],r:['오 잘했네','예쁘겠다','얼마야?']},
  xmas:{say:x=>`크리스마스에 ${x} 가자!`,q:'아까 내가 크리스마스에 어디 가자고 했지?',pool:['롯데월드','명동','남산타워','에버랜드','스키장'],r:['좋아','오 가자','사람 많을 텐데 ㅋㅋ']},
  puppy:{say:x=>`나중에 강아지 키우면 이름 ${x}로 하자 ㅋㅋ`,q:'아까 강아지 이름 뭐로 하자고 했지?',pool:['콩이','두부','보리','호두','초코'],r:['귀엽다','좋아 ㅋㅋ','고양이는?']}
};
const STK=['🐻‍❄️','🦊','🐧','🐹','🦭','🐶','🐱','🐼','🐥'];
/* 타임어택: she asks and counts down herself */
const TA=[
  {q:['3초 안에 ㅋ 보내'],a:'ㅋ',d:['ㅎ','?']},
  {q:['3초 안에 사랑해 보내'],a:'사랑해',d:['ㅋㅋ','?']},
  {q:['지금 바로 하트 보내'],a:'❤️',d:['👍','ㅇㅇ']},
  {q:['3초 안에 대답해','나 좋아?'],a:'당연하지',d:['음…','?']},
  {q:['빨리 나 부르는 애칭 보내'],a:'자기야',d:['야','저기요']},
  {q:['3초!','지금 뭐 해?'],a:'너랑 카톡',d:['영상 봐','아무것도'],rev:'영상 본다고? 🙂'}
];
/* everyday chatter she keeps sending until the thing she'll ask about is off the screen */
const FILL=['아 맞다','사무실 근처에 붕어빵 트럭 생겼어','근데 내일 뭐 입지','아 졸려','팀장님 오늘 또 늦게 옴 ㅋㅋ','이번 주말 날씨 좋대','언니가 오빠 안부 묻더라','크리스마스 트리 사고 싶다',
  '신상 과자 진짜 맛있더라','아 오늘 왜 이렇게 길지','ㅋㅋㅋㅋ 아 웃겨','요즘 볼 만한 드라마 없나','오늘 하늘 예쁘더라','아 배불러'];

async function phase1(retry){
  Walk.reset();FL.close();
  if(retry){show('s-chat');Chat.reset();KB.show(false);KB.field('',false);KB.sug([]);await w(600);
    await sendLink(['ㅋㅋㅋ 다시','이번엔 진짜 나한테 집중해 🙂'])}
  else await sendLink(['자 이거','이거 틀어 놓고 나랑 카톡해 ㅋㅋ','영상 보는지 나한테 집중하는지 볼 거야']);
  FL.open();await w(2300);
  Chat.gf('틀었지?');await w(1300);
  await Chat.say(['이제 나랑 카톡해','내가 하는 말 잘 기억해 둬 ㅋㅋ']);
  KB.show(true);KB.idle(['ㅇㅋ','ㅋㅋㅋ','알겠어']);await w(1200);
  const tok=RUN;
  const others=(pool,x,n=2)=>shuffle(pool.filter(y=>y!==x)).slice(0,n);
  const lastGf=()=>$$('#k-list .k-row.gf').pop();
  const onScreen=row=>!!row&&row.isConnected&&row.getBoundingClientRect().bottom>$('#s-chat .k-head').getBoundingClientRect().bottom+2;
  let fi=randi(0,FILL.length-1);
  /* before a memory question she keeps chatting until the answer has scrolled out of view (the chat can't be scrolled back) */
  const pushOff=async rows=>{let i=0;while(rows.some(onScreen)&&RUN===tok&&i<16){Chat.readAll();Chat.gf(FILL[fi++%FILL.length]);if(i%3===1)KB.idle(['ㅋㅋㅋ','ㅇㅇ','그치']);await w(rand(700,1050));i++}};
  /* memory: planted now, asked later */
  const said=k=>async()=>{const S=SAID[k],x=pick(S.pool);Chat.readAll();await Chat.say([S.say(x)]);const row=lastGf();KB.idle(S.r);
    return{rows:[row],q:[S.q],ok:x,opts:[x,...others(S.pool,x)],rev:raGo(x)+' 했잖아'}};
  const MEM={
    async deleted(){const it=pick(DEL);Chat.readAll();const row=Chat.gf(it.t);await w(2300);
      const b=row.querySelector('.bub');b.classList.add('del');b.innerHTML=ic('info')+'삭제된 메시지입니다.';
      await w(800);await Chat.say([pick(['아 잘못 보냈다','아 아니야 ㅋㅋ','아무것도 아님'])]);KB.idle(['뭔데?','뭐 지웠어?','ㅋㅋㅋ']);
      return{rows:[],q:['근데 아까 내가 지운 거 봤어?','뭐라고 했게?'],ok:it.a,opts:[it.a,...others(DEL.map(d=>d.a),it.a)],rev:`"${it.t}" 였는데`}},
    async photo(){const ph=SCARF.filter(c=>A(c.img)),P=ph.length>=3?ph:SCARF,C=pick(P);Chat.readAll();const row=Chat.gfHTML(scarfPhoto(C));await w(800);
      await Chat.say(['오늘 산 목도리 ㅎㅎ 어때?']);KB.idle(['예쁘다','잘 어울리겠다','얼마야?']);
      return{rows:[row],q:['아까 내 목도리 무슨 색이었게?'],ok:C.n,opts:[C.n,...others(P.map(c=>c.n),C.n)],rev:iEo(C.n)}},
    async sticker(){const e=pick(STK);Chat.readAll();const row=Chat.gfHTML(`<div class="k-stk">${e}</div>`);await w(700);await Chat.say(['이거 나 닮았지 ㅎㅎ']);KB.idle(['ㅋㅋㅋ 닮았다','귀여워','뭐야 ㅋㅋ']);
      return{rows:[row],q:['아까 내가 보낸 이모티콘 뭐였게?'],ok:e,opts:[e,...others(STK,e)],rev:`${e} 보냈잖아`}}
  };
  Object.keys(SAID).forEach(k=>MEM[k]=said(k));
  /* ten questions: 7 memory (7 different kinds) + 3 time attacks. P = she mentions something, A = she asks about the oldest one, T = time attack */
  const kinds=shuffle(Object.keys(MEM)).slice(0,7),tas=shuffle(TA.slice()).slice(0,3);
  const ev=['P','P','A','P','A','P','A','P','A','P','A','P','A','A'];
  for(let t=0;t<3;t++){let at;do{at=randi(3,ev.length)}while(ev[at-1]==='T'||ev[at]==='T');ev.splice(at,0,'T')}
  const queue=[];let ki=0,ti=0,wrong=0,asked=0;
  const ask=async(lines,opts,ok,ms,count)=>{if(window.__G)__G.ans=ok;await Chat.say(lines,{fast:!!count});
    let done=false;if(count)(async()=>{try{for(const c of ['3','2','1']){await w(c==='3'?250:1000);if(done)return;Chat.gf(c)}}catch(e){}})();
    try{return await KB.ask(shuffle(opts),ms)}finally{done=true}};
  for(const e of ev){if(RUN!==tok)return 'fail';
    if(e==='P'){if(Math.random()<.35){Chat.readAll();Chat.gf(pick(['아 그리고','근데','아 맞다 맞다']));await w(700)}
      queue.push(await MEM[kinds[ki++]]());await w(rand(1700,2500));continue}
    Chat.readAll();await w(rand(250,600));
    let r,okT,good,rev;
    if(e==='A'){const M=queue.shift();await pushOff(M.rows);Chat.readAll();await w(300);
      r=await ask(M.q,M.opts,M.ok,9000);okT=M.ok;good=[pick(['ㅇㅋ 맞아','오 집중했네','흠 맞네','ㅇㅇ 정답','기억하네 ㅎㅎ'])];rev=M.rev}
    else{const T=tas[ti++];r=await ask(T.q,[T.a,...T.d],T.a,3600,true);okT=T.a;good=[pick(['오 빠르네','ㅋㅋ 합격','반응 속도 뭐야 ㅋㅋ'])];
      rev=!r?'땡 ㅋㅋ 3초 지났어':T.rev||`${T.a} 보내랬잖아 ㅋㅋ`}
    asked++;if(RUN!==tok)return 'fail';
    await w(450);Chat.readAll();
    if(r&&r.text===okT)await Chat.say(good);
    else{wrong++;const rv=!r&&e==='A'?'왜 대답이 없어? 🙂':rev;
      if(wrong===1)await Chat.say([rv,e==='T'?'영상 보느라 늦었지 ㅋㅋㅋ':'오빠 영상 보느라 내 말 대충 읽었지 ㅋㅋㅋ','한 번만 더 틀리면 전화한다 🙂']);
      else if(wrong===2)await Chat.say([rv,'또? 진짜 카리나 보고 있구나 🙂','진짜 마지막']);
      else{await Chat.say([rv,'안 되겠다 ㅋㅋ','전화 받아']);await w(900);return 'fail'}}
    KB.idle(['ㅋㅋㅋ','응응','ㅇㅇ']);await w(rand(900,1500));
  }
  SC.ok1=asked-wrong;SC.n1=asked;
  await w(500);await Chat.say(['흠','집중한 거 인정 ㅋㅋ','영상 꺼도 돼']);await w(800);FL.close();KB.sug([]);KB.show(false);
  await w(900);await Chat.say(['아 맞다 오빠','인스타 DM 봐 봐 ㅋㅋㅋ']);await w(1000);
  return 'ok';
}
phase1.call=['오빠 ㅋㅋㅋㅋㅋ','나한테 집중한다며?','다시 해 봐 ㅋㅋ 이번엔 진짜 나만 봐'];
