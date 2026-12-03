/* ================= Phase 1: "did you see the gorilla?" =================
   The link video floats over the chat and keeps playing. Things sneak past behind and beside it
   (never over it). She asks out of nowhere what went by. Answers via the keyboard suggestion bar. */
const KINDS={
  dog:{n:'강아지',u:'마리',img:'ob_dog',w:160,h:120,s:.78,wt:3},
  cat:{n:'고양이',u:'마리',img:'ob_cat',w:152,h:120,s:.74,wt:1.4},
  reindeer:{n:'루돌프',u:'마리',img:'ob_reindeer',w:172,h:160,s:.74,wt:1.5},
  penguin:{n:'펭귄',u:'마리',img:'ob_penguin',w:112,h:152,s:.72,wt:1.2},
  snowman:{n:'눈사람',u:'개',img:'ob_snowman',w:120,h:172,s:.7,wt:1.2},
  car:{n:'자동차',u:'대',img:'ob_car',w:200,h:112,s:.78,wt:1.6},
  gorilla:{n:'고릴라',u:'마리',img:'ob_gorilla',w:172,h:172,s:.95,wt:0}
};
const WORDS=['치킨','바나나','떡볶이','붕어빵','호떡','고구마','군고구마','김밥'];
const hasJong=s=>{const c=s.charCodeAt(s.length-1)-0xAC00;return c>=0&&c<11172&&c%28!==0};
const iEo=s=>s+(hasJong(s)?'이었어':'였어'), eunNeun=s=>s+(hasJong(s)?'은':'는');
const nameOf=k=>k.startsWith('w:')?k.slice(2):KINDS[k].n;

const Walk={live:new Set(),log:[],
  reset(){this.stop();this.log=[]},
  stop(){this.live.forEach(o=>{try{o.anim.cancel()}catch(e){}o.el.remove()});this.live.clear()},
  count(k){return this.log.filter(e=>e.k===k).length},
  last(){return this.log[this.log.length-1]},
  spawn(kind,o={}){const L=$('#fl-layer');const W=scrW(),LH=L.clientHeight||300;
    const el=document.createElement('div');el.className='walker';const inn=document.createElement('div');inn.className='in';el.appendChild(inn);
    const dir=o.dir||(Math.random()<.5?1:-1);let wd,ht;
    if(kind.startsWith('w:')){el.classList.add('word');inn.textContent=kind.slice(2);L.appendChild(el);wd=el.offsetWidth;ht=el.offsetHeight}
    else{const K=KINDS[kind];const sc=K.s*clamp(W/390,.82,1.1);wd=K.w*sc;ht=K.h*sc;const im=new Image();im.src=A(K.img);im.alt='';im.className='px';
      Object.assign(im.style,{width:wd+'px',height:ht+'px',transform:dir<0?'scaleX(-1)':'none'});inn.appendChild(im);L.appendChild(el)}
    /* lane: sometimes the strip under the video, otherwise anywhere (so it slides behind the player) */
    const lt=rectIn(L).y;let y;const pr=FL.on?FL.rect():null;const below=pr?pr.y+pr.h-lt+6:0;
    if(pr&&LH-below>ht+8&&Math.random()<.55)y=rand(below,LH-ht-4);else y=rand(4,Math.max(6,LH-ht-4));
    const x0=dir>0?-wd-12:W+12,x1=dir>0?W+12:-wd-12;const dur=o.dur||rand(3400,5200)*(W+wd)/(390+160);
    const anim=el.animate([{transform:`translate(${x0}px,${y}px)`},{transform:`translate(${x1}px,${y}px)`}],{duration:dur,easing:'linear',fill:'forwards'});
    const rec={el,anim,k:kind};this.live.add(rec);
    return new Promise(res=>{const end=ok=>{if(!this.live.has(rec))return res();this.live.delete(rec);el.remove();if(ok)this.log.push({k:kind,t:performance.now()});res()};
      anim.onfinish=()=>end(true);anim.oncancel=()=>end(false)})}
};

const CHIT=[
  {g:'아 배고파',r:['나도','뭐 먹을래?','ㅋㅋㅋ']},
  {g:'크리스마스 때 뭐 할까',r:['너 하고 싶은 거','케이크 먹자','글쎄']},
  {g:'오늘 팀장님이 또 야근하래',r:['헐','고생했어','ㅠㅠ']},
  {g:'나 오늘 앞머리 잘랐는데 티 나?',r:['당연하지','예뻐','사진 보내봐']},
  {g:'아 맞다 엄마가 김장 김치 가져가래',r:['오 좋아','감사하다고 전해줘','ㅇㅇ']},
  {g:'주말에 영화 볼래?',r:['좋아','뭐 볼까','ㅇㅇ']},
  {g:'붕어빵 먹고 싶다',r:['사갈까?','팥? 슈크림?','ㅋㅋㅋ']},
  {g:'근데 오늘 진짜 춥다',r:['따뜻하게 입어','ㅇㅇ 춥네','ㅠㅠ']}
];
const RIGHT=['ㅇㅋ 맞아','오 집중했네','통과','흠 맞네','ㅇㅇ 맞음'];
function wpick(ex){const ks=Object.keys(KINDS).filter(k=>KINDS[k].wt>0&&!ex.includes(k));let s=ks.reduce((a,k)=>a+KINDS[k].wt,0),r=Math.random()*s;for(const k of ks){r-=KINDS[k].wt;if(r<=0)return k}return ks[0]}

async function phase1(retry){
  Walk.reset();FL.close();
  if(retry){show('s-chat');Chat.reset();KB.show(false);KB.field('',false);KB.sug([]);await w(600);
    await sendLink(['다시 해','이번엔 진짜 나한테 집중해 🙂'])}
  else await sendLink(['자 이거','이거 틀어 놓고 나랑 카톡해','영상 보는지 나한테 집중하는지 볼 거야']);
  FL.open();await w(2300);
  Chat.gf('틀었지?');await w(1300);
  await Chat.say(['이제 나랑 카톡해','영상 말고 나한테 집중 ㅋㅋ']);
  KB.show(true);KB.idle(['ㅇㅋ','ㅋㅋㅋ','알겠어']);await w(900);

  const trickK=pick(['penguin','snowman','cat']);const ex=[trickK];
  const words=shuffle(WORDS);let chitI=randi(0,CHIT.length-1),chitPending=false;
  const chit=()=>{const c=CHIT[chitI++%CHIT.length];Chat.gf(c.g);chitPending=true;KB.idle(c.r,()=>{chitPending=false;if(Math.random()<.5)setTimeout(()=>{if(RUN===tok)Chat.gf(pick(['ㅋㅋ','ㅇㅋ','그치?','ㅎㅎ']))},900)});
    const me=chitI;setTimeout(()=>{if(RUN===tok&&chitPending&&chitI===me&&!asking){Chat.gf(pick(['읽씹?','왜 답 안 해','오빠?']))}},7500)};
  const tok=RUN;let asking=false;
  const seg=async(force,o={})=>{const ps=[];for(let k=0;k<force.length;k++){const kind=force[k]||wpick(ex);
      if(o.chitAt===k)chit();
      const p=Walk.spawn(kind);ps.push(p);
      if(k<force.length-1){if(Math.random()<.35)await w(rand(800,1500));else{await p;await w(rand(350,1100))}}}
    await Promise.all(ps);await w(o.after||rand(500,1100))};

  const plan=[
    {t:'last',force:['dog',0,0]},
    {t:'count',k:'dog',force:[0,'car','dog',0],chitAt:1},
    ...shuffle([{t:'trick',force:[0,0,0],chitAt:0},{t:'word',force:[0,'car','w:'+words[0]],chitAt:1}]),
    {t:'gorilla',force:[0,0,'gorilla'],chitAt:2,after:700},
    {t:'count',k:'car',force:['dog',0,'car',0],chitAt:2}
  ];
  if(Math.random()<.5)[plan[3],plan[4]]=[plan[4],plan[3]];
  let wrong=0;
  for(const P of plan){
    if(P.t!=='trick'&&P.t!=='word'&&Math.random()<.2)P.force.splice(1,0,'w:'+words[randi(1,words.length-1)]);
    await seg(P.force,P);
    /* build the question from what actually went by */
    let text,opts,ans,reveal;const lastK=Walk.last()?Walk.last().k:'dog';
    if(P.t==='last'){const isW=lastK.startsWith('w:');const pool=isW?WORDS.map(x=>'w:'+x):Object.keys(KINDS).filter(k=>k!=='gorilla');
      const d=shuffle(pool.filter(k=>k!==lastK)).slice(0,2);text='방금 마지막으로 지나간 거 뭐였어?';ans=nameOf(lastK);opts=shuffle([lastK,...d].map(nameOf));reveal=iEo(ans)}
    else if(P.t==='count'){const n=Walk.count(P.k),K=KINDS[P.k];const base=Math.max(1,n-1);const nums=[base,base+1,base+2];
      text=P.k==='dog'?`지금까지 ${K.n} 총 몇 ${K.u} 지나갔어?`:`${K.n}${hasJong(K.n)?'은':'는'} 지금까지 몇 ${K.u} 지나갔어?`;ans=n+K.u;opts=nums.map(x=>x+K.u);reveal=iEo(ans)}
    else if(P.t==='trick'){const K=KINDS[trickK];text=`방금 ${K.n} 지나간 거 봤지?`;opts=['응 봤어','아니 없었는데'];ans='아니 없었는데';reveal=eunNeun(K.n)+' 없었어';ex.length=0}
    else if(P.t==='gorilla'){text=pick(['방금 고릴라 지나간 거 봤어?','방금 산타 모자 쓴 고릴라 봤어?']);opts=['응 봤어','아니 없었는데'];ans='응 봤어';reveal='산타 모자 쓴 고릴라 지나갔는데?'}
    else{const wd=lastK.startsWith('w:')?lastK.slice(2):words[0];text='방금 지나간 글자 뭐였어?';ans=wd;opts=shuffle([wd,...shuffle(WORDS.filter(x=>x!==wd)).slice(0,2)]);reveal=iEo(wd)}
    asking=true;chitPending=false;Chat.readAll();await w(rand(250,700));Chat.gf(text);
    const r=await KB.ask(opts,10000);asking=false;
    if(r&&r.text===ans){await w(400);Chat.readAll();await Chat.say([pick(RIGHT)]);if(Math.random()<.3)await Chat.say([pick(['근데 왜 이렇게 잘 알아? 🙂','흠…','계속 집중해'])]);}
    else{wrong++;await w(400);Chat.readAll();const head=r?'땡':'왜 대답을 못 해?';
      if(wrong===1)await Chat.say([head,reveal,'오빠 영상 보고 있었구나 🙂','한 번만 더 틀려 봐']);
      else if(wrong===2)await Chat.say([r?'또 틀렸어':head,reveal,'나랑 카톡하면서 카리나 보고 있었네','마지막 기회야']);
      else{await Chat.say([r?'와':head,reveal,'됐어','전화 받아']);await w(900);Walk.stop();return 'fail'}}
    KB.idle(['ㅋㅋㅋ','응응','ㅇㅇ']);await w(rand(600,1400));
  }
  await w(500);await Chat.say(['흠','집중한 거 인정 ㅋㅋ','영상 꺼도 돼']);await w(800);FL.close();Walk.stop();KB.sug([]);KB.show(false);
  await w(900);await Chat.say(['근데 오빠','인스타 DM 확인해']);await w(1000);
  return 'ok';
}
