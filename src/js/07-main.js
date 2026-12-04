/* ================= game over = her incoming call ================= */
async function gfCall(lines){SC.calls++;
  FL.close();Walk.stop();Reels.unembed();Reels.sheet(false);Shorts.stop();KB.show(false);Noti.clear();bgmStop();
  const sc=$('#s-call');sc.classList.remove('talking');$('#cl-sub').textContent='휴대전화';$('#cl-live').textContent='';
  $('#cl-av').style.backgroundImage=`url(${gfAvatar('angry')})`;$('#cl-av').classList.add('ring');
  show('s-call');ringStart();
  const r=await hold(res=>{$('#cl-no').onclick=()=>res('no');$('#cl-ok').onclick=()=>res('ok');return()=>{$('#cl-no').onclick=$('#cl-ok').onclick=null}});
  ringStop();SFX.tap();$('#cl-av').classList.remove('ring');
  $('#cl-no span').textContent='거절';if(r==='ok'){sc.classList.add('talking');$('#cl-no span').textContent='종료';let s=0;const tick=setInterval(()=>{s++;$('#cl-sub').textContent='00:'+String(s).padStart(2,'0')},1000);$('#cl-sub').textContent='00:00';
    try{for(const l of (lines||['오빠 ㅋㅋㅋㅋ','다시 해 봐 🙂'])){$('#cl-live').textContent=l;await w(1500)}}finally{clearInterval(tick)}
    $('#cl-live').textContent='통화 종료';tone(480,.18,{type:'sine',vol:.12});tone(480,.18,{type:'sine',vol:.12,at:.3});await w(1100)}
  else{$('#cl-sub').textContent='통화 거절';await w(700);Noti.push('talk','자기♥','왜 끊어 ㅋㅋㅋ 찔려?',null);await w(1400);Noti.push('talk','자기♥','다시 해 봐 🙂',null);await w(1500)}
  Noti.clear();
}

/* ================= ending: her chat, the 쿠빵 order, the phone locks ================= */
async function shareGame(t){const url=location.href.split('#')[0].split('?')[0];const text=t||'여친한테 안 걸리고 산타 카리나 볼 수 있어? 🎅 「산타 카리나 피하기」';
  try{if(navigator.share){await navigator.share({title:'산타 카리나 피하기',text,url});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(text+'\n'+url);igToast('링크를 복사했어요')}catch(e){igToast('주소창의 링크를 복사해서 보내 주세요')}}
async function ending(){
  bgmMode('clean');
  if(CUR!=='s-chat'){show('s-chat');Chat.reset()}
  KB.show(false);KB.sug([]);await w(500);
  await Chat.say(['......','ㅋㅋㅋㅋㅋ 축구, 강아지, 라면, 마인크래프트','알고리즘 왜 이렇게 건전해? ㅋㅋㅋ']);
  if(SC.spot3)await Chat.say([SC.spot3]);
  await Chat.say(['방금 지운 거 다 알아 😂']);
  await w(500);await KB.autoType('원래 이렇다니까? 😤');await w(400);KB.show(false);Chat.readAll();
  await Chat.say(['ㅋㅋㅋㅋ 네네','노력이 가상해서 봐 준다','그래서 말인데']);
  await w(900);Chat.gfHTML(shopCard());await Chat.say(['방금 주문했어 🛒','크리스마스에 우리도 이거 맞춰 입자 🎅']);
  KB.show(true);const r=await KB.ask(['❤️ 완전 좋아','카리나보다 니가 더 좋아','루돌프는 내가 할게']);await w(300);KB.show(false);Chat.readAll();
  await Chat.say([['ㅋㅋㅋ 그럴 줄 알았어','ㅋㅋㅋㅋ 말은 잘해','ㅋㅋㅋ 코 빨갛게 칠해 줄게'][r.i]]);
  /* her report card on him: the score, only now */
  await w(900);await Chat.say(['아 그리고','오늘 오빠 신뢰도 성적표 ㅋㅋㅋ']);
  const S=Score.make();await w(700);Chat.gfHTML(scoreBubble(S.url));await w(1400);
  await Chat.say([S.tier.line,'메리 크리스마스 오빠 🎄']);
  await w(2200);
  /* side button: the phone locks */
  SFX.lock();const B=$('#blackout');B.style.display='block';await B.animate([{opacity:0},{opacity:1}],{duration:160,fill:'forwards'}).finished.catch(()=>{});
  lsSet('skg2_done',true);PV.close();
  show('s-lock');const tm=new Date(Date.now()+864e5);
  Lock.notis([{app:'shop',title:'쿠빵',body:`주문하신 커플 산타 코스튬 세트, 내일(${'일월화수목금토'[tm.getDay()]}) 도착 예정이에요 🎁`},
    {app:'talk',title:'자기♥',body:'성적표 친구들한테도 보내 봐 ㅋㅋ 누가 더 잘 지우나 보자',onTap:()=>{SFX.tap();shareCard()}}]);
  await w(900);B.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'}).finished.then(()=>{B.style.display='none';B.getAnimations().forEach(a=>a.cancel())}).catch(()=>{});
  await Lock.waitOpen();
  flow('again');
}

/* ================= flow ================= */
function cleanup(){Walk.stop();FL.close();Shorts.stop();Reels.unembed();Reels.sheet(false);KB.show(false);KB.sug([]);Noti.clear();ringStop();bgmStop();
  $('#launch').classList.remove('on');$('#nt-menu').classList.remove('on','open');PV.close();$('#blackout').style.display='none';$$('.scr').forEach(s=>{s.style.zIndex='';s.getAnimations().forEach(a=>a.cancel())})}
async function runPhase(fn,retry){for(;;){const r=await fn(retry);if(r==='ok')return;await gfCall(fn.call);retry=true}}
async function flow(from='lock'){cancelAll();cleanup();SC.reset();
  try{
    if(from==='lock'||from==='again'){let nags;if(from==='again'){Shorts.swipes=0;Shorts.open();nags=await (async()=>{await w(2500);return await hold(res=>{Noti.push('talk','자기♥','오빠 뭐해?',()=>res(['오빠 뭐해?']),{stay:1});return()=>{}})})();Shorts.stop()}
      else nags=await introShorts();
      await introChat(nags);await runPhase(phase1,false);from='p2'}
    else if(from==='p1'){await runPhase(phase1,true);from='p2'}
    if(from==='p2'){if(CUR!=='s-chat')show('s-chat');await runPhase(phase2,false);from='p3'}
    if(from==='p3'){if(CUR!=='s-explore'&&CUR!=='s-reels')show('s-explore');await runPhase(phase3,false)}
    await ending();
  }catch(e){if(e!==CANCEL)console.error(e)}}

/* Android in-app browsers (꺄톡, 인스타 등 링크로 열었을 때) don't allow fullscreen: hand the page to the real browser */
function escapeInApp(){const ua=navigator.userAgent,u=location.href;if(window.top!==window.self||!/Android/i.test(ua)||!/^https?:/.test(u)||/[?&]ext=1/.test(u))return false;
  const back=u+(u.includes('?')?'&':'?')+'ext=1';
  if(/KAKAOTALK/i.test(ua)){location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(back);return true}
  if(/Instagram|FBAN|FBAV|FB_IAB|NAVER\(inapp|Line\/|DaumApps|everytimeApp/i.test(ua)){location.href='intent://'+back.replace(/^https?:\/\//,'')+'#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent(back)+';end';return true}
  return false}
function boot(){
  let esc=false;try{esc=escapeInApp()}catch(e){}
  /* if the hand-off did nothing (old app etc.), just start here */
  if(esc){setTimeout(()=>{if(document.visibilityState==='visible')start()},1800);return}
  start()}
function start(){if(start.done)return;start.done=1;
  fillIcons();KB.build();Home.build();Lock.init();Shorts.init();Reels.init();IgMore.init();Tube.init();PV.init();
  layout();sbClock();setInterval(sbClock,15000);
  addEventListener('resize',layout);document.addEventListener('fullscreenchange',()=>setTimeout(layout,60));document.addEventListener('webkitfullscreenchange',()=>setTimeout(layout,60));
  document.addEventListener('visibilitychange',()=>{if(!AU.ctx)return;if(document.hidden)AU.ctx.suspend().catch(()=>{});else AU.ctx.resume().catch(()=>{})});
  /* phones: if fullscreen was left (back gesture etc.), the next touch brings it back */
  document.addEventListener('pointerup',()=>{if(root.classList.contains('mobile')&&!fsEl()&&fsAble()&&CUR)enterFS().then(ok=>{if(ok)setTimeout(layout,250)})},true);
  /* debugging/testing only (not visible in the game): __G.jump('p1'|'p2'|'p3') */
  window.__G={flow,jump:p=>flow(p),Walk,KB,FL,Reels,Tube,IgMore,SC,Score,end:()=>{cancelAll();cleanup();(async()=>{try{show('s-chat');Chat.reset();await ending()}catch(e){if(e!==CANCEL)console.error(e)}})()}};
  flow('lock');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
