'use strict';
/* ================= core utils ================= */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const rand=(a,b)=>a+Math.random()*(b-a), pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const CANCEL={cancel:true};
let RUN=0;
async function w(ms){const t=RUN;await wait(ms);if(t!==RUN)throw CANCEL}
function lsGet(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const root=document.documentElement;
const S={score:0,sus:40,puns:0,deleted:0,liked:0,miss:0,lives:3,muted:lsGet('skg_muted',false),played:lsGet('skg_played',false)};
function resetStats(){Object.assign(S,{score:0,sus:40,puns:0,deleted:0,liked:0,miss:0,lives:3})}

/* ================= icons (feather-style, hand-written) ================= */
const IC={
  search:'<circle cx="11" cy="11" r="7.5"/><line x1="21" y1="21" x2="16.4" y2="16.4"/>',
  more:'<circle cx="12" cy="5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="19" r="1.3" fill="currentColor"/>',
  moreh:'<circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/>',
  up:'<path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.3a2 2 0 0 0 2-1.7l1.4-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>',
  down:'<path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.7a2 2 0 0 0-2 1.7l-1.4 9a2 2 0 0 0 2 2.3zm7-13h2.7A2.3 2.3 0 0 1 22 4v7a2.3 2.3 0 0 1-2.3 2H17"/>',
  msg:'<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>',
  share:'<polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>',
  remix:'<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
  home:'<path d="M3 10l9-7 9 7v10a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/>',
  shorts:'<rect x="6" y="2" width="12" height="20" rx="4"/><polygon points="10 9 15 12 10 15" fill="currentColor"/>',
  plus:'<line x1="12" y1="6" x2="12" y2="18"/><line x1="6" y1="12" x2="18" y2="12"/>',
  plussq:'<rect x="3" y="3" width="18" height="18" rx="5"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>',
  subs:'<rect x="3" y="7" width="18" height="14" rx="2"/><line x1="6" y1="3.5" x2="18" y2="3.5"/><polygon points="10 11 15 14 10 17" fill="currentColor"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  back:'<polyline points="15 18 9 12 15 6"/>',
  menu:'<line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/>',
  smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9.5" x2="9" y2="9.6"/><line x1="15" y1="9.5" x2="15" y2="9.6"/>',
  x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  bookmark:'<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  reels:'<rect x="3" y="3" width="18" height="18" rx="5"/><line x1="3" y1="8.5" x2="21" y2="8.5"/><line x1="8" y1="3" x2="10.5" y2="8.5"/><line x1="14" y1="3" x2="16.5" y2="8.5"/><polygon points="10 12 15 15 10 18" fill="currentColor"/>',
  eyeoff:'<path d="M17.9 17.9A10 10 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.1-5.9M9.9 4.2A9 9 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.2 3.2m-6.7-1.1a3 3 0 1 1-4.2-4.2"/><line x1="1" y1="1" x2="23" y2="23"/>',
  trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>',
  hash:'<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',
  vol:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><path d="M19.1 4.9a10 10 0 0 1 0 14.2M15.5 8.5a5 5 0 0 1 0 7"/>',
  volx:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',
  max:'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
  music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  camera:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>'
};
function ic(n,cls=''){return `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||''}</svg>`}
function fillIcons(r=document){$$('[data-ic]',r).forEach(el=>{if(!el.dataset.done){el.insertAdjacentHTML('afterbegin',ic(el.dataset.ic));el.dataset.done=1}})}

/* app icon art (parody, not real logos) */
const APPIC={
  talk:`<svg class="appic" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#ffe14d"/><path d="M20 9c-7.2 0-13 4.5-13 10.1 0 3.6 2.4 6.7 6 8.5l-1.3 4.8 5.4-3.5c1 .2 1.9.3 2.9.3 7.2 0 13-4.5 13-10.1S27.2 9 20 9z" fill="#3c1e1e"/><text x="20" y="23.5" font-size="10" font-weight="800" fill="#ffe14d" text-anchor="middle" font-family="sans-serif">꺄</text></svg>`
};

/* ================= layout / fullscreen ================= */
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
const fsAble=()=>!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen);
async function enterFS(){
  if(fsEl()||!fsAble())return false;
  try{const el=document.documentElement;const p=el.requestFullscreen?el.requestFullscreen({navigationUI:'hide'}):el.webkitRequestFullscreen();if(p&&p.then)await p;
    try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('portrait').catch(()=>{})}catch(e){}
    return true}catch(e){return false}
}
function toggleFS(){if(fsEl()){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}else enterFS()}
const onResize=[];
function layout(){
  const st=$('#stage');const vw=st.clientWidth||innerWidth, vh=st.clientHeight||innerHeight;
  const coarse=matchMedia('(pointer:coarse)').matches;
  const mobile=vw<=600||(coarse&&Math.min(vw,vh)<=820);
  root.classList.toggle('mobile',mobile);root.classList.toggle('framed',!mobile);
  root.classList.toggle('fs',!!fsEl());
  root.classList.toggle('landscape',mobile&&coarse&&vw>vh*1.15&&vh<560);
  if(mobile){root.style.setProperty('--W',vw+'px');root.style.setProperty('--H',vh+'px');root.style.setProperty('--k',1)}
  else{const W=414,H=868;const k=Math.min(1,(vh-28)/H,(vw-28)/W);root.style.setProperty('--W',W+'px');root.style.setProperty('--H',H+'px');root.style.setProperty('--k',k)}
  const sc=$('#screen');root.style.setProperty('--tile',Math.floor((sc.clientWidth-4)/3)+'px');
  onResize.forEach(f=>{try{f()}catch(e){}});
}
function scrW(){return $('#screen').clientWidth} function scrH(){return $('#screen').clientHeight}
function sbClock(){const d=new Date();let h=d.getHours()%12;if(h===0)h=12;$('#sb-time').textContent=h+':'+String(d.getMinutes()).padStart(2,'0')}
function krTime(){const d=new Date();const h=d.getHours();return (h<12?'오전 ':'오후 ')+((h%12)||12)+':'+String(d.getMinutes()).padStart(2,'0')}
function krDate(){const d=new Date();return `${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일 ${'일월화수목금토'[d.getDay()]}요일`}

/* ================= screens / fx helpers ================= */
let CUR='s-title';
function show(id){CUR=id;$$('.scr').forEach(s=>s.classList.toggle('on',s.id===id));const el=$('#'+id);root.style.setProperty('--sbc',el&&el.dataset.sb==='dark'?'#111':'#fff')}
function floatText(txt,x,y,cls=''){const f=document.createElement('div');f.className='float '+cls;f.textContent=txt;f.style.left=x+'px';f.style.top=y+'px';$('#floats').appendChild(f);setTimeout(()=>f.remove(),1050)}
function floatAt(el,txt,cls){const R=$('#screen').getBoundingClientRect(),r=el.getBoundingClientRect(),k=R.width/scrW();floatText(txt,(r.left+r.width/2-R.left)/k,(r.top+r.height/2-R.top)/k,cls)}
let toastT;function toast(t,ms=1600){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),ms)}
function flash(red){const f=$('#flash');f.classList.toggle('red',!!red);f.animate([{opacity:red?.35:.8},{opacity:0}],{duration:red?380:500,easing:'ease-out'})}
function shake(el){el=el||$('#screen');el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');setTimeout(()=>el.classList.remove('shake'),400)}

/* HUD */
const HUD={
  on(title){$('#hud').classList.add('on');root.style.setProperty('--hud','42px');this.title(title);this.lives();this.score();this.bar(0)},
  off(){$('#hud').classList.remove('on');root.style.setProperty('--hud','0px')},
  title(t){$('#hud-t').textContent=t},
  lives(){$('#hud-lives').innerHTML=[0,1,2].map(i=>`<span class="${i<S.lives?'':'lost'}">♥</span>`).join('')},
  score(){$('#hud-score').textContent=S.score.toLocaleString()},
  bar(p,timer){$('#hud-barw').classList.toggle('timer',!!timer);$('#hud-bar').style.width=clamp(p,0,1)*100+'%'}
};
function addScore(n){S.score=Math.max(0,S.score+n);HUD.score()}

/* ================= audio (WebAudio synth, no files) ================= */
const AU={ctx:null,master:null,bgm:null,on:false,timer:null};
function ac(){
  if(!AU.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
    AU.ctx=new C();AU.master=AU.ctx.createGain();AU.master.gain.value=S.muted?0:.9;AU.master.connect(AU.ctx.destination);
    AU.bgm=AU.ctx.createGain();AU.bgm.gain.value=.55;AU.bgm.connect(AU.master)}
  if(AU.ctx.state==='suspended')AU.ctx.resume().catch(()=>{});
  return AU.ctx;
}
function tone(f,d,o={}){const c=ac();if(!c)return;const t=c.currentTime+(o.at||0);const os=c.createOscillator(),g=c.createGain();os.type=o.type||'square';os.frequency.setValueAtTime(f,t);if(o.slide)os.frequency.exponentialRampToValueAtTime(Math.max(30,f+o.slide),t+d);const v=o.vol==null?.07:o.vol;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);os.connect(g);g.connect(o.dest||AU.master);os.start(t);os.stop(t+d+.03)}
let NB=null;function noise(d,o={}){const c=ac();if(!c)return;if(!NB){NB=c.createBuffer(1,c.sampleRate*.5,c.sampleRate);const a=NB.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
  const t=c.currentTime+(o.at||0);const s=c.createBufferSource();s.buffer=NB;const f=c.createBiquadFilter();f.type='highpass';f.frequency.value=o.hp||800;const g=c.createGain();g.gain.setValueAtTime(o.vol||.1,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(AU.master);s.start(t);s.stop(t+d+.02)}
const SFX={
  noti(){tone(1318.5,.13,{type:'sine',vol:.16});tone(1760,.22,{type:'sine',vol:.14,at:.11})},
  tap(){tone(720,.04,{vol:.045})},
  type(){tone(860+Math.random()*160,.022,{vol:.025})},
  good(){[523,659,784,1047].forEach((f,i)=>tone(f,.1,{vol:.07,at:i*.06}))},
  meh(){tone(392,.12,{vol:.06});tone(370,.16,{vol:.06,at:.12})},
  bad(){tone(240,.28,{type:'sawtooth',vol:.08,slide:-140});tone(120,.3,{vol:.05,at:.05})},
  del(){noise(.16,{vol:.12,hp:1800});tone(520,.12,{type:'triangle',vol:.07,slide:-320})},
  like(){tone(640,.08,{type:'sine',vol:.13,slide:640});tone(1280,.12,{type:'sine',vol:.08,at:.06})},
  send(){tone(480,.08,{type:'sine',vol:.08,slide:520})},
  pop(){tone(900,.05,{type:'sine',vol:.08,slide:400})},
  glitch(){noise(.07,{vol:.09,hp:300});tone(120+Math.random()*900,.05,{vol:.04})},
  clear(){[523,659,784,659,784,1047].forEach((f,i)=>tone(f,.13,{vol:.08,at:i*.1}))},
  tick(){tone(1250,.03,{vol:.035})},
  over(){[392,330,262,196].forEach((f,i)=>tone(f,.24,{vol:.08,at:i*.18,type:'triangle'}))},
  whoosh(){noise(.35,{vol:.08,hp:500})}
};
/* Jingle Bells (public domain) chiptune loop */
const BGM=(()=>{const E=76,F=77,G=79,C=72,D=74;const A=[[E,2],[E,2],[E,4],[E,2],[E,2],[E,4],[E,2],[G,2],[C,3],[D,1],[E,8],[F,2],[F,2],[F,3],[F,1],[F,2],[E,2],[E,2],[E,1],[E,1]];
  const m=[...A,[E,2],[D,2],[D,2],[E,2],[D,4],[G,4],...A,[G,2],[G,2],[F,2],[D,2],[C,8]];
  const roots=[48,48,48,48,53,48,50,55,48,48,48,48,53,48,55,48];const ev=[];let p=0;m.forEach(([n,d])=>{ev.push({p,n,d,ch:0});p+=d});
  roots.forEach((r,b)=>{[0,2,4,6].forEach((o,i)=>ev.push({p:b*8+o,n:i%2?r+7:r,d:2,ch:1}))});ev.sort((a,b)=>a.p-b.p);return{ev,len:128}})();
function bgmStart(){const c=ac();if(!c||AU.on)return;AU.on=true;const step=.165;let i=0,base=c.currentTime+.08;
  AU.timer=setInterval(()=>{if(!AU.on)return;while(true){const e=BGM.ev[i];const t=base+e.p*step;if(t>c.currentTime+.35)break;
    if(t>=c.currentTime-.02){tone(e.ch?440*Math.pow(2,(e.n-69)/12):440*Math.pow(2,(e.n-69)/12),e.d*step*(e.ch?.8:.92),{type:e.ch?'triangle':'square',vol:e.ch?.09:.035,dest:AU.bgm,at:t-c.currentTime})}
    i++;if(i>=BGM.ev.length){i=0;base+=BGM.len*step}}},90)}
function bgmStop(){AU.on=false;clearInterval(AU.timer)}
function setMuted(m){S.muted=m;lsSet('skg_muted',m);if(AU.master)AU.master.gain.value=m?0:.9;$$('.snd-ic').forEach(el=>el.innerHTML=ic(m?'volx':'vol'));$('#t-sound').innerHTML=ic(m?'volx':'vol');$('#hud-snd').innerHTML=ic(m?'volx':'vol')}

/* ================= pixel art ================= */
const PAL={R:'#e63946',r:'#9d0208',W:'#ffffff',w:'#d9d9e8',K:'#2b2238',S:'#ffd7ba',E:'#1d1427',P:'#ff8fab',M:'#c9184a',H:'#6b3e26',h:'#8a5434',G:'#2a9d8f',g:'#21867a',N:'#264653',B:'#3a86ff',A:'#ff4d6d',Y:'#ffd166',O:'#f4a261'};
const SP={
  santaA:["..........WW......",".........WWWW.....","........RRWW......","......RRRRR.......",".....RRRRRRR......","....RRRRRRRRR.....","...WWWWWWWWWWW....","...KKKKKKKKKKK....","..KKKKKKKKKKKKK...","..KKSSSSSSSSSKK...","..KKSSESSSESSKK...","..KKSSESSSESSKK...","..KKSPSSSSSPSKK...","..KKSSSSMSSSSKK...","..KKKSSSSSSSKKK...","..KK..WWWWW..KK...","..KK.RRRRRRR.KK...","..K.SRRRRRRRS.K...","...S.RRRRRRR.S....",".....RRRRRRR......","....RRRRRRRRR.....","...RRRRRRRRRRR....","...WWWWWWWWWWW....",".....SS...SS......",".....SS...SS......","....KKK...KKK....."],
  santaB:["..........WW......",".........WWWW.....","........RRWW......","......RRRRR.......",".....RRRRRRR......","....RRRRRRRRR.....","...WWWWWWWWWWW....","...KKKKKKKKKKK....","..KKKKKKKKKKKKK...","..KKSSSSSSSSSKK...","..KKSSESSSESSKK...","..KKSSESSSESSKK...","..KKSPSSSSSPSKK...","..KKSSSMMMSSSKK...","..KKKSSSSSSSKKK...","S.KK..WWWWW..KK.S.",".SKK.RRRRRRR.KKS..","..SKRRRRRRRRRKS...","....RRRRRRRRR.....",".....RRRRRRR......","....RRRRRRRRR.....","...RRRRRRRRRRR....","...WWWWWWWWWWW....",".....SS...SS......","....SS.....SS.....","...KKK.....KKK...."],
  gf:[".....HHHHHHH......","...HHHHHHHHHHH....","..HHHHHHHHHHHHH...","..HHHHHHHHHHHHH...","..HHHSSSSSSSHHH...","..HHSSSSSSSSSHH...","..HHSSESSSESSHH...","..HHSSSSSSSSSHH...","..HHSPSSSSSPSHH...","..HHSSSSMSSSSHH...","..HHHSSSSSSSHHH...","..HHH..SSS..HHH...","..HH.GGGGGGG.HH...","..H.GGGGGGGGG.H...","...GGGSSSSSGGG....","...GGSSSSSSSGG....","...GGGGGGGGGGG....","...GGGGGGGGGGG....","....NNNNNNNNN.....","....NNNNNNNNN.....","....NNNN.NNNN.....",".....SS...SS......",".....SS...SS......","....KKK...KKK....."],
  bf:["..................","....KKKKKKKKK.....","...KKKKKKKKKKK....","..KKKKKKKKKKKKK...","..KKSSSSSSSSSKK...","...SSSSSSSSSSS....","...SSSESSSESSS....","...SSSSSSSSSSS....","...SPSSSSSSSPS....","...SSSMSSSMSSS....","....SSSMMMSSS.....",".......SSS........","....BBBBBBBBB.....","...BBBBBBBBBBB....","..BBBBBBBBBBBBB...","..BB.BBBBBBB.BB...","..SS.BBBBBBB.SS...",".....BBBBBBB......",".....NNNNNNN......",".....NNN.NNN......",".....NNN.NNN......","....KKKK.KKKK....."],
  hat:["........WW..",".......WWWW.",".....RRRWW..","...RRRRRR...","..RRRRRRRR..",".WWWWWWWWWWW"],
  heart:[".PP.PP.","PPPPPPP","PPPPPPP",".PPPPP.","..PPP..","...P..."],
  q:[".EEE.","E...E","...E.","..E..",".....","..E.."],
  ex:["..A..","..A..","..A..","..A..",".....","..A.."],
  dots:[".....",".....",".....",".....",".....","E.E.E"]
};
const GF_FACE={
  neutral:{5:"..HHSSSSSSSSSHH...",6:"..HHSSESSSESSHH...",9:"..HHSSSSMSSSSHH..."},
  sus:{5:"..HHSEESSSEESHH...",6:"..HHSSESSSESSHH...",9:"..HHSSSMMMSSSHH..."},
  angry:{5:"..HHSESSSSSESHH...",6:"..HHSSESSSESSHH...",8:"..HHAASSSSSAAHH...",9:"..HHSSSMMMSSSHH..."},
  confused:{5:"..HHSSSSSSSEEHH...",6:"..HHSSESSSESSHH...",9:"..HHSSSSSMMSSHH..."},
  happy:{5:"..HHSPPSSSPPSHH...",6:"..HHSSPSSSPSSHH...",9:"..HHSSMSSSMSSHH...",10:"..HHHSSMMMSSHHH..."}
};
const SPC=new Map();
function sprite(key,rows,scale=1,flip=false){
  const k=key+'|'+scale+'|'+flip;if(SPC.has(k))return SPC.get(k);
  const h=rows.length,wd=Math.max(...rows.map(r=>r.length));const cv=document.createElement('canvas');cv.width=wd*scale;cv.height=h*scale;const c=cv.getContext('2d');
  rows.forEach((r,y)=>{for(let x=0;x<r.length;x++){const ch=r[x];if(ch==='.'||!PAL[ch])continue;c.fillStyle=PAL[ch];c.fillRect((flip?wd-1-x:x)*scale,y*scale,scale,scale)}});
  SPC.set(k,cv);return cv;
}
function gfRows(mood){const rows=SP.gf.slice();const f=GF_FACE[mood]||GF_FACE.neutral;for(const i in f)rows[i]=f[i];return rows}
function gfSprite(mood,scale=1){return sprite('gf-'+mood,gfRows(mood),scale)}
let GF_AV='';function gfAvatar(){if(GF_AV)return GF_AV;const cv=document.createElement('canvas');cv.width=cv.height=40;const c=cv.getContext('2d');c.fillStyle='#ffd6e0';c.fillRect(0,0,40,40);c.imageSmoothingEnabled=false;c.drawImage(gfSprite('neutral',2),2,4);GF_AV=cv.toDataURL();return GF_AV}

/* snow particles for any low-res canvas */
function mkSnow(n,w,h){return Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,s:rand(.15,.5),d:rand(0,6.28)}))}
function drawSnow(c,arr,w,h,t,col='#fff'){c.fillStyle=col;arr.forEach(p=>{p.y+=p.s;p.x+=Math.sin(t/900+p.d)*.15;if(p.y>h){p.y=-1;p.x=Math.random()*w}c.fillRect(Math.round(p.x),Math.round(p.y),1,1)})}
/* pixel phone playing the "pixelated video" */
function drawPhone(c,x,y,w,h,t,opt={}){
  c.fillStyle='#0d0b16';c.fillRect(x+1,y,w-2,h);c.fillRect(x,y+1,w,h-2);
  c.fillStyle='#3d3a52';c.fillRect(x+1,y+1,w-2,1);
  const sx=x+2,sy=y+4,sw=w-4,sh=h-8;
  const bands=['#1b0b2e','#2a0f45','#3a1457','#4b1a68','#5c1f6e','#6d2370'];
  for(let i=0;i<sh;i++){c.fillStyle=bands[Math.min(bands.length-1,Math.floor(i/sh*bands.length))];c.fillRect(sx,sy+i,sw,1)}
  /* spotlights */
  c.globalAlpha=.18;c.fillStyle='#fff7c2';const sw2=Math.sin(t/700)*sw*.35;
  c.beginPath();c.moveTo(sx+sw*.5+sw2*.2,sy);c.lineTo(sx+sw*.15+sw2,sy+sh);c.lineTo(sx+sw*.85+sw2,sy+sh);c.closePath();c.fill();c.globalAlpha=1;
  /* stage floor */
  c.fillStyle='#ff4d8d';c.fillRect(sx,sy+sh-6,sw,1);c.fillStyle='#2a0a33';c.fillRect(sx,sy+sh-5,sw,5);
  /* dancer */
  const f=Math.floor(t/320)%4;const spr=sprite(f%2?'santaB':'santaA',f%2?SP.santaB:SP.santaA,opt.scale||1,f===2);
  const bob=(f%2)?-1:0;c.drawImage(spr,Math.round(sx+sw/2-spr.width/2),Math.round(sy+sh-5-spr.height+bob));
  /* sparkles */
  for(let i=0;i<5;i++){const px=sx+((i*37+Math.floor(t/90))%sw),py=sy+((i*53+Math.floor(t/140))%(sh-8));c.fillStyle=i%2?'#ffd166':'#fff';if((Math.floor(t/200)+i)%3===0)c.fillRect(px,py,1,1)}
  /* ui: progress + play time */
  c.fillStyle='#ffffff55';c.fillRect(sx+2,sy+sh-2,sw-4,1);c.fillStyle='#ff2d3d';c.fillRect(sx+2,sy+sh-2,Math.floor((sw-4)*((t/12000)%1)),1);
  if(opt.rec){c.fillStyle='#ff2d3d';c.fillRect(sx+2,sy+2,2,2)}
}
function bubble(c,x,y,kind){c.fillStyle='#fff';c.fillRect(x+1,y,9,10);c.fillRect(x,y+1,11,8);c.fillRect(x+2,y+10,2,1);c.fillRect(x+1,y+11,1,1);const s=SP[kind];if(s)c.drawImage(sprite(kind,s),x+3,y+2)}

/* santa silhouette illustration (generic, not a likeness) */
let SVGID=0;
function santaArt(v=0,badge='',tall=false){const T=tall?-55:0,HH=tall?210:100;
  const bgs=[['#3b0a45','#c9184a'],['#1d1145','#7b2cbf'],['#2b0b0b','#d00000'],['#14213d','#e85d75'],['#240046','#ff006e'],['#0b2545','#8d0801']];
  const [a,b]=bgs[v%bgs.length];const id='sa'+(SVGID++);
  const la=v%2?'M43 47 L33 33':'M43 47 L31 58';const ra=v%3?'M57 47 L69 34':'M57 47 L70 59';
  const tails=v%4===1?'<path d="M39 33 q-6 8 -3 18" stroke="#1a0f1f" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M61 33 q6 8 3 18" stroke="#1a0f1f" stroke-width="4" fill="none" stroke-linecap="round"/>':'<path d="M40 30 Q40 20 50 20 Q60 20 60 30 L62 50 L38 50 Z" fill="#1a0f1f"/>';
  return `<svg class="art" viewBox="0 ${T} 100 ${HH}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><radialGradient id="${id}l" cx=".5" cy=".2" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
  <rect y="${T}" width="100" height="${HH}" fill="url(#${id})"/><polygon points="50,${T-5} 18,${T+HH} 82,${T+HH}" fill="url(#${id}l)"/>
  <g fill="#fff" opacity=".8"><circle cx="14" cy="18" r="1.2"/><circle cx="84" cy="26" r="1.5"/><circle cx="24" cy="62" r="1"/><circle cx="80" cy="70" r="1.2"/><circle cx="70" cy="12" r="1"/></g>
  ${tails}<circle cx="50" cy="31" r="8.5" fill="#1a0f1f"/>
  <path d="M41 27 L59 27 L66 13 Z" fill="#e63946"/><rect x="39.5" y="25" width="21" height="5" rx="2.5" fill="#fff"/><circle cx="66.5" cy="12.5" r="3.4" fill="#fff"/>
  <path d="${la}" stroke="#1a0f1f" stroke-width="4.5" stroke-linecap="round"/><path d="${ra}" stroke="#1a0f1f" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M43 42 L57 42 L65 74 L35 74 Z" fill="#e63946"/><rect x="42" y="40" width="16" height="4" rx="2" fill="#fff"/><rect x="34" y="72" width="32" height="5" rx="2.5" fill="#fff"/>
  <path d="M45 77 L44 92 M55 77 L56 92" stroke="#1a0f1f" stroke-width="4.5" stroke-linecap="round"/>
  <rect x="0" y="92" width="100" height="${HH}" fill="#000" opacity=".35"/>
  ${badge?`<g transform="translate(0 ${tall?-38:0})"><rect x="6" y="6" width="${badge.length*6+8}" height="12" rx="2" fill="#000" opacity=".55"/><text x="10" y="15" font-size="8" font-weight="700" fill="#fff" font-family="sans-serif">${badge}</text></g>`:''}</svg>`;
}
function emojiArt(em,c1,c2,size){return `<div class="emoji-art" style="background:linear-gradient(160deg,${c1},${c2});${size?'--es:'+size:''}"><span>${em}</span></div>`}
