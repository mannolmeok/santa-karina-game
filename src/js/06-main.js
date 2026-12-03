/* ================= ENDING ================= */
function tomorrowDay(){const d=new Date(Date.now()+864e5);return '일월화수목금토'[d.getDay()]}
async function ending(){
  HUD.off();bgmStop();lsSet('skg_played',true);
  let tapped;const tap=new Promise(r=>tapped=r);
  Noti.push('자기💕','오빠…',()=>tapped());await w(1400);Noti.push('자기💕','캡처 잘 봤어',()=>tapped());$('#noti-hint').classList.add('on');
  await tap;Noti.clear();SFX.tap();
  show('s-chat');Chat.reset();$('#skip-chat').hidden=true;
  Chat.gf('오빠…',{silent:1});Chat.gf('캡처 잘 봤어',{silent:1});
  await Chat.say(['......','강아지, 자동차, 축구… 알고리즘 왜 이렇게 건전해? ㅋㅋㅋ','노력한 거 다 보인다 😂','그래서 말인데']);
  await Chat.typing(1100);
  Chat.gfHTML(`<div class="k-link"><div class="lk-img">🎅🦌</div><div class="lk-b"><div class="lk-s">쿠빵 · 총알배송</div><div class="lk-t">커플 산타 코스프레 세트 (산타 모자+망토+루돌프 머리띠 2인)</div><div class="lk-p">29,900원</div><div class="lk-d">🚀 내일(${tomorrowDay()}) 도착 보장</div></div></div>`);
  await w(700);
  await Chat.say(['방금 주문했어 🛒','크리스마스에 우리도 이거 맞춰 입자 🎅🎄']);
  const c=await Chat.choose(['❤️ 완전 좋아!!','산타 카리나보다 니가 더 좋아']);
  await Chat.say([c.i?'ㅋㅋㅋㅋ 말은 잘해':'ㅋㅋㅋ 그럴 줄 알았어','메리 크리스마스 오빠 🎄']);
  await w(1100);
  await pixelInto('s-result');result();
}
/* ================= RESULT ================= */
const RES={cv:null,c:null,w:0,h:0,snow:[],hearts:[],
  init(){this.cv=$('#res-cv');this.c=this.cv.getContext('2d');this.resize();onResize.push(()=>this.resize())},
  resize(){const W=scrW(),H=scrH();const s=Math.max(3,Math.round(W/104));this.w=Math.ceil(W/s);this.h=Math.ceil(H/s);this.cv.width=this.w;this.cv.height=this.h;this.snow=mkSnow(70,this.w,this.h)},
  draw(t){const c=this.c,w=this.w,h=this.h;c.imageSmoothingEnabled=false;const sky=['#0d0924','#140d33','#1c1240','#26164d','#30195a','#3b1c63'];
    for(let i=0;i<h;i++){c.fillStyle=sky[Math.min(5,Math.floor(i/h*7))];c.fillRect(0,i,w,1)}
    for(let i=0;i<22;i++){const x=(i*37)%w,y=(i*23)%Math.floor(h*.3);if((Math.floor(t/500)+i)%4){c.fillStyle='#fff';c.fillRect(x,y,1,1)}}
    const base=Math.round(h*.33)+2;c.fillStyle='#fff';c.fillRect(0,base,w,h-base);c.fillStyle='#e8e4ff';for(let x=0;x<w;x+=5)c.fillRect(x,base+3+(x%3),2,1);
    /* tree */
    const tx=Math.round(w*.14),ty=base;c.fillStyle='#1d6b3a';for(let i=0;i<16;i++){c.fillRect(tx-Math.floor(i/2),ty-18+i,Math.floor(i/2)*2+1,1)}c.fillStyle='#6b3e26';c.fillRect(tx-1,ty-2,3,2);c.fillStyle='#ffd166';c.fillRect(tx,ty-20,1,2);
    for(let i=0;i<5;i++){c.fillStyle=(Math.floor(t/300)+i)%2?'#ff4d6d':'#ffd166';c.fillRect(tx-4+i*2,ty-12+(i%3)*3,1,1)}
    /* couple in santa hats */
    const g=gfSprite('happy'),b=sprite('bf',SP.bf),hat=sprite('hat',SP.hat);const cx=Math.round(w/2);const by=base-g.height+1;const bob=Math.floor(t/400)%2;
    c.drawImage(b,cx-19,base-b.height+1-bob);c.drawImage(hat,cx-16,base-b.height-4-bob);
    c.drawImage(g,cx+1,by-(1-bob));c.drawImage(hat,cx+4,by-5-(1-bob));
    const hs=sprite('heart',SP.heart);for(let i=0;i<3;i++){const p=(t/30+i*22)%60;c.globalAlpha=1-p/60;c.drawImage(hs,cx-3+Math.round(Math.sin(t/400+i*2)*6),by-8-p);c.globalAlpha=1}
    drawSnow(c,this.snow,w,h,t)}
};
function titleFor(){if(S.miss===0&&S.puns>=4)return '🎖 완전범죄 산타';if(S.puns>=5)return '🎤 말장난의 신';if(S.miss===0)return '🧼 알고리즘 세탁 장인';if(S.miss>=4)return '😅 들킬 뻔한 남친';return '🎅 무사히 살아남은 남친'}
function result(){loopOn('res',t=>RES.draw(t));const tt=titleFor();$('#res-title').textContent=tt;
  const rows=[['말장난 성공',S.puns+' / 5'],['최종 의심도',S.sus+'%'],['지운 흔적',S.deleted+'개'],['좋아요 누른 건전 영상',S.liked+'개'],['실수',S.miss+'번'],['총점',S.score.toLocaleString()+'점']];
  $('#res-stats').innerHTML=rows.map(([a,b],i)=>`<dt${i===5?' class="tot"':''}>${a}</dt><dd${i===5?' class="tot"':''}>${b}</dd>`).join('');
  bgmStart();SFX.clear();
  $('#btn-share').onclick=async()=>{SFX.tap();const url=location.href.split('#')[0];const text=`산타 카리나 피하기 🎅\n나는 「${tt.replace(/^\S+\s/,'')}」 ${S.score.toLocaleString()}점!\n너도 여친한테 안 걸릴 수 있어?`;
    try{if(navigator.share){await navigator.share({title:'산타 카리나 피하기',text,url});return}}catch(e){if(e&&e.name==='AbortError')return}
    try{await navigator.clipboard.writeText(text+'\n'+url);toast('공유 문구를 복사했어요! 친구한테 붙여넣기 ㄱㄱ')}catch(e){toast('복사가 막혀 있어요. 주소창 링크를 공유해 주세요')}};
  $('#btn-again').onclick=()=>{SFX.tap();toTitle()}}

/* ================= main flow ================= */
function cleanup(){['st1','st1t','igs','rl','nt','res','ph','shprog'].forEach(loopOff);$('#ov').classList.remove('on');HUD.off();bgmStop();Noti.clear();FX.size();FX.clear();$('#toast').classList.remove('on');$$('.ig-banner').forEach(b=>b.remove())}
async function flow(from){RUN++;cleanup();loopOff('title');
  try{
    if(from==='intro'){resetStats();const r=await intro();if(r==='skip'){show('s-st1')}from='st1'}
    if(from==='st1'){await stage1();from='st2'}
    if(from==='st2'){await stage2();from='st3'}
    if(from==='st3'){await stage3()}
    await ending();
  }catch(e){if(e!==CANCEL)console.error(e)}}
function toTitle(){RUN++;cleanup();show('s-title');loopOn('title',t=>Title.draw(t))}
function boot(){
  fillIcons();layout();FX.init();Title.init();PH.init();ST1.init();RES.init();setMuted(S.muted);sbClock();setInterval(sbClock,15000);
  addEventListener('resize',layout);document.addEventListener('fullscreenchange',layout);document.addEventListener('webkitfullscreenchange',layout);
  if(!fsAble()){const ios=/iP(hone|od|ad)/.test(navigator.userAgent);$('#t-tips').textContent=ios?'iPhone은 공유 → "홈 화면에 추가"로 열면 전체화면이에요 · 소리 켜고 플레이 추천':'소리 켜고 플레이 추천 🔊';$('#btn-fs').hidden=true}
  loopOn('title',t=>Title.draw(t));
  $('#btn-start').onclick=async()=>{ac();SFX.tap();if(root.classList.contains('mobile'))await enterFS();setTimeout(layout,250);flow('intro')};
  $('#btn-fs').onclick=()=>{toggleFS();setTimeout(layout,250)};
  $('#t-sound').onclick=()=>{ac();setMuted(!S.muted);if(!S.muted)SFX.tap()};
  $('#hud-snd').onclick=()=>{ac();setMuted(!S.muted)};
  $('#sh-unmute').onclick=()=>{ac();if(YT.ok){YT.cmd('unMute');YT.cmd('setVolume',[90]);YT.cmd('playVideo')}else{bgmStart()}$('#sh-unmute').hidden=true};
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&AU.ctx)AU.ctx.suspend().catch(()=>{});else if(AU.ctx)AU.ctx.resume().catch(()=>{})});
  window.__G={flow,toTitle,S,jump:(st)=>flow(st)};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
