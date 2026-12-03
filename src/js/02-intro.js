/* ================= frame loop ================= */
const LOOPS=new Map();
function loopOn(k,fn){LOOPS.set(k,fn)} function loopOff(k){LOOPS.delete(k)}
(function raf(t){LOOPS.forEach(fn=>{try{fn(t)}catch(e){console.error(e)}});requestAnimationFrame(raf)})(0);

/* ================= title scene ================= */
const Title={cv:null,c:null,w:0,h:0,s:3,snow:[],
  init(){this.cv=$('#title-cv');this.c=this.cv.getContext('2d');this.resize();onResize.push(()=>this.resize())},
  resize(){const W=scrW(),H=scrH();this.s=Math.max(3,Math.round(W/104));this.w=Math.ceil(W/this.s);this.h=Math.ceil(H/this.s);this.cv.width=this.w;this.cv.height=this.h;this.snow=mkSnow(70,this.w,this.h)},
  draw(t){const c=this.c,w=this.w,h=this.h;c.imageSmoothingEnabled=false;
    const sky=['#0d0924','#120c30','#18103b','#201447','#2a1852','#351b5c','#401e63'];
    for(let i=0;i<h;i++){c.fillStyle=sky[Math.min(sky.length-1,Math.floor(i/h*sky.length*1.15))];c.fillRect(0,i,w,1)}
    for(let i=0;i<26;i++){const x=(i*41)%w,y=(i*29)%Math.floor(h*.55);if((Math.floor(t/400)+i)%5){c.fillStyle=i%3?'#8c84d8':'#fff';c.fillRect(x,y,1,1)}}
    const mx=Math.round(w*.82),my=Math.round(h*.06)+4;c.fillStyle='#fff3c4';c.fillRect(mx-4,my-6,8,12);c.fillRect(mx-6,my-4,12,8);c.fillStyle='#120c30';c.fillRect(mx-1,my-6,5,9);c.fillRect(mx+1,my-5,5,10);
    /* rooftops */
    const gy=Math.round(h*.74);c.fillStyle='#0b0820';
    const roofs=[[0,10,18],[16,8,24],[36,14,16],[60,6,22],[80,12,20],[w-22,9,24]];
    roofs.forEach(([x,hh,ww])=>{c.fillRect(x,gy-hh,ww,h);c.fillStyle='#fff';c.fillRect(x,gy-hh,ww,1);c.fillStyle='#0b0820'});
    for(let i=0;i<14;i++){const x=(i*13+3)%w,y=gy+3+(i*7)%Math.max(4,h-gy-6);c.fillStyle=(Math.floor(t/900)+i)%4?'#ffd166':'#3a2f6a';c.fillRect(x,y,2,2)}
    c.fillStyle='#fff';c.fillRect(0,h-3,w,3);
    /* phone with dancing santa */
    const pw=40,ph=66,px=Math.round(w/2-pw/2),py=Math.round(h*.42);drawPhone(c,px,py,pw,ph,t,{rec:1});
    /* girlfriend peeking */
    const mood=(Math.floor(t/2200)%2)?'sus':'angry';const g=gfSprite(mood);const gx=px+pw+4,gy2=py+ph-g.height+2;c.drawImage(g,gx,gy2);
    bubble(c,gx+6,gy2-14,(Math.floor(t/700)%2)?'q':'ex');
    drawSnow(c,this.snow,w,h,t);
  }
};

/* ================= notifications ================= */
const Noti={
  push(title,body,onTap){const wrap=$('#noti-wrap');const el=document.createElement('div');el.className='noti';
    el.innerHTML=`${APPIC.talk}<div class="nt-m"><div class="nt-h"><span>${title}</span><em>지금</em></div><div class="nt-b"></div></div>`;el.querySelector('.nt-b').textContent=body;
    el.addEventListener('click',()=>onTap&&onTap());wrap.appendChild(el);
    const list=[...wrap.children].filter(x=>!x.classList.contains('gone'));
    list.forEach((x,i)=>{const d=list.length-1-i;x.classList.toggle('back',d===1);x.classList.toggle('back2',d===2);if(d>2)x.remove()});
    requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('in')));SFX.noti();vib(35);return el},
  clear(){$$('#noti-wrap .noti').forEach(n=>{n.classList.add('gone');n.classList.remove('back','back2','in');setTimeout(()=>n.remove(),550)});$('#noti-hint').classList.remove('on')}
};

/* ================= YouTube embed (official iframe; falls back to illustration) ================= */
const YT_ID='nF2bdoREH2g';
/* 재생 구간(초). end를 null로 두면 끝까지 재생. 공식 임베드 안에서 이 구간만 반복 재생한다. */
const CLIP={start:0,end:null};
const YT={ifr:null,ok:false,
  mount(){if(this.ifr)return;const box=$('#yt-box');const f=document.createElement('iframe');
    const org=(location.origin&&location.origin!=='null')?'&origin='+encodeURIComponent(location.origin):'';
    f.src=`https://www.youtube-nocookie.com/embed/${YT_ID}?autoplay=1&mute=1&playsinline=1&controls=0&loop=1&playlist=${YT_ID}&rel=0&enablejsapi=1&start=${CLIP.start}${CLIP.end?'&end='+CLIP.end:''}${org}`;
    f.allow='autoplay; encrypted-media; picture-in-picture';f.title='산타 카리나 영상 (YouTube)';f.style.opacity=0;f.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
    box.appendChild(f);this.ifr=f;
    const ping=()=>{try{f.contentWindow.postMessage(JSON.stringify({event:'listening',id:1,channel:'widget'}),'*')}catch(e){}};
    f.addEventListener('load',()=>{[0,500,1200,2500,4000].forEach(d=>setTimeout(()=>{if(!this.ok)ping()},d))});
    addEventListener('message',e=>{if(!/youtube/.test(e.origin||''))return;let d;try{d=typeof e.data==='string'?JSON.parse(e.data):e.data}catch(x){return}
      if(!d||!d.event)return;if(d.event==='onError'){this.fail();return}
      const info=d.info||{};if(d.event==='infoDelivery'&&typeof info.currentTime==='number'){const ct=info.currentTime;this.t=ct;
        if((CLIP.end&&ct>=CLIP.end-.15)||ct<CLIP.start-1)this.cmd('seekTo',[CLIP.start,true]);}
      if((d.event==='infoDelivery'&&info.playerState===0)||(d.event==='onStateChange'&&d.info===0)){this.cmd('seekTo',[CLIP.start,true]);this.cmd('playVideo')}
      if(!this.ok&&(d.event==='onReady'||d.event==='initialDelivery'||d.event==='infoDelivery')){this.ok=true;f.style.opacity=1;$('#yt-ph').classList.add('hide');this.cmd('playVideo')}});
    setTimeout(()=>{if(!this.ok)this.fail()},8000)},
  fail(){this.ok=false;if(this.ifr){this.ifr.remove();this.ifr=null}$('#yt-ph').classList.remove('hide');this.failed=true},
  cmd(func,args=[]){try{this.ifr&&this.ifr.contentWindow.postMessage(JSON.stringify({event:'command',func,args}),'*')}catch(e){}}
};
/* illustrated stand-in for the clip (used when the embed can't load) */
const PH={cv:null,c:null,w:0,h:0,parts:[],img:null,
  init(){this.cv=$('#yt-ph');this.c=this.cv.getContext('2d');const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(santaFigure());this.img=im;this.resize();onResize.push(()=>this.resize())},
  resize(){this.w=this.cv.width=Math.round(scrW()/2);this.h=this.cv.height=Math.round(scrH()/2);this.parts=Array.from({length:60},()=>({x:Math.random()*this.w,y:Math.random()*this.h,v:rand(.3,1.1),r:rand(.6,2),c:pick(['#fff','#ffd166','#ff8fab','#fff'])}))},
  draw(t){const c=this.c,w=this.w,h=this.h;const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#14051f');g.addColorStop(.6,'#3b0d4a');g.addColorStop(1,'#7a1238');c.fillStyle=g;c.fillRect(0,0,w,h);
    for(let i=0;i<3;i++){const a=Math.sin(t/900+i*2)*.5;c.save();c.translate(w*(.2+i*.3),-10);c.rotate(a*.5);const lg=c.createLinearGradient(0,0,0,h);lg.addColorStop(0,'rgba(255,240,200,.38)');lg.addColorStop(1,'rgba(255,240,200,0)');c.fillStyle=lg;c.beginPath();c.moveTo(-6,0);c.lineTo(6,0);c.lineTo(w*.22,h);c.lineTo(-w*.22,h);c.fill();c.restore()}
    c.fillStyle='rgba(255,77,141,.5)';c.fillRect(0,h*.86,w,2);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(0,h*.86+2,w,h);
    if(this.img&&this.img.complete){const fw=w*.62,fh=fw*1.25;const bob=Math.abs(Math.sin(t/330))*-8;const rot=Math.sin(t/660)*.07;c.save();c.translate(w/2,h*.87+bob);c.rotate(rot);c.drawImage(this.img,-fw/2,-fh,fw,fh);c.restore()}
    this.parts.forEach(p=>{p.y+=p.v;if(p.y>h){p.y=-4;p.x=Math.random()*w}c.fillStyle=p.c;c.globalAlpha=.8;c.fillRect(p.x,p.y,p.r,p.r)});c.globalAlpha=1;
    const vg=c.createRadialGradient(w/2,h/2,h*.2,w/2,h/2,h*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=vg;c.fillRect(0,0,w,h);
  }
};
function santaFigure(){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 125"><g stroke-linecap="round">
<path d="M37 34 Q36 16 50 16 Q64 16 63 34 L66 62 L34 62 Z" fill="#1a0f1f"/><circle cx="50" cy="33" r="11" fill="#2a1a2e"/>
<path d="M38 27 L62 27 L71 8 Z" fill="#e63946"/><rect x="36" y="24" width="28" height="7" rx="3.5" fill="#fff"/><circle cx="72" cy="7.5" r="4.5" fill="#fff"/>
<path d="M42 54 L28 38" stroke="#2a1a2e" stroke-width="6"/><path d="M58 54 L73 66" stroke="#2a1a2e" stroke-width="6"/>
<path d="M41 50 L59 50 L70 92 L30 92 Z" fill="#e63946"/><rect x="40" y="47" width="20" height="6" rx="3" fill="#fff"/><rect x="28" y="89" width="44" height="7" rx="3.5" fill="#fff"/>
<path d="M44 96 L43 120 M56 96 L57 120" stroke="#2a1a2e" stroke-width="6"/></g></svg>`}

/* ================= messenger (꺄톡) ================= */
const Chat={lastWho:null,lastMeta:null,
  reset(){$('#k-list').innerHTML='';$('#k-replies').innerHTML='';this.lastWho=null;this.lastMeta=null;$('#k-list').classList.remove('blur');
    const d=document.createElement('div');d.className='k-date';d.textContent=krDate();$('#k-list').appendChild(d)},
  push(el,dur=320){const L=$('#k-list');L.appendChild(el);const h=el.offsetHeight+6;L.getAnimations().forEach(a=>a.cancel());
    L.animate([{transform:`translateY(${h}px)`},{transform:'translateY(0)'}],{duration:dur,easing:'cubic-bezier(.2,.8,.3,1)'});
    while(L.children.length>46)L.firstElementChild.remove()},
  row(who,inner){const r=document.createElement('div');r.className='k-row '+who;const same=this.lastWho===who;
    if(who==='gf'){r.innerHTML=`<div class="k-av ${same?'blank':''}" style="background-image:url(${gfAvatar()})"></div><div class="k-col">${same?'':'<div class="k-name">자기💕</div>'}<div class="k-line">${inner}<div class="k-meta"><span class="tm">${krTime()}</span></div></div></div>`}
    else{r.innerHTML=`<div class="k-col"><div class="k-line">${inner}<div class="k-meta"><b class="rd">1</b><span class="tm">${krTime()}</span></div></div></div>`}
    if(same&&this.lastMeta){const tm=this.lastMeta.querySelector('.tm');if(tm)tm.remove()}
    this.lastMeta=r.querySelector('.k-meta');this.lastWho=who;return r},
  gf(text,o={}){const b=document.createElement('div');b.className='bub';b.textContent=text;const r=this.row('gf',b.outerHTML);this.push(r,o.dur||320);if(!o.silent)SFX.pop();return r},
  gfHTML(html,o={}){const r=this.row('gf',html);this.push(r,o.dur||360);SFX.pop();return r},
  me(text){const b=document.createElement('div');b.className='bub';b.textContent=text;const r=this.row('me',b.outerHTML);this.push(r);SFX.send();return r},
  readAll(){$$('#k-list .rd').forEach(x=>x.remove())},
  async typing(ms){const r=document.createElement('div');r.className='k-row gf';const same=this.lastWho==='gf';
    r.innerHTML=`<div class="k-av ${same?'blank':''}" style="background-image:url(${gfAvatar()})"></div><div class="k-col">${same?'':'<div class="k-name">자기💕</div>'}<div class="k-line"><div class="bub typing"><i></i><i></i><i></i></div></div></div>`;
    this.push(r,240);try{await w(ms)}finally{r.remove()}},
  async say(lines){for(const l of lines){this.readAll();await w(260);await this.typing(clamp(380+l.length*38,520,1300));this.gf(l);await w(380)}},
  choose(opts){return new Promise(res=>{const box=$('#k-replies');box.innerHTML='<div class="chip-h">답장 고르기</div>';
    opts.forEach((o,i)=>{const b=document.createElement('button');b.className='chip';b.textContent=o;b.style.animationDelay=i*70+'ms';
      b.onclick=()=>{box.innerHTML='';this.me(o);res({i,text:o})};box.appendChild(b)})})}
};

/* ================= pixel transition fx ================= */
const FX={cv:null,c:null,W:0,H:0,
  init(){this.cv=$('#fx');this.c=this.cv.getContext('2d')},
  size(){this.W=this.cv.width=scrW();this.H=this.cv.height=scrH();this.c.imageSmoothingEnabled=false},
  clear(){this.c.clearRect(0,0,this.W,this.H)},
  async pixelate(src,blocks){const tmp=document.createElement('canvas'),tc=tmp.getContext('2d');
    for(const b of blocks){tmp.width=Math.ceil(this.W/b);tmp.height=Math.ceil(this.H/b);tc.imageSmoothingEnabled=true;tc.drawImage(src,0,0,tmp.width,tmp.height);
      this.c.imageSmoothingEnabled=false;this.c.clearRect(0,0,this.W,this.H);this.c.drawImage(tmp,0,0,tmp.width*b,tmp.height*b);SFX.glitch();await w(70)}},
  blocks(b,ms,fn){const cols=Math.ceil(this.W/b),rows=Math.ceil(this.H/b);const order=shuffle([...Array(cols*rows).keys()]);let k=0;const t0=performance.now();const tok=RUN;
    return new Promise(res=>{const step=()=>{if(tok!==RUN){this.clear();return res()}const target=Math.floor(order.length*Math.min(1,(performance.now()-t0)/ms));
      while(k<target){const id=order[k++];fn(this.c,(id%cols)*b,Math.floor(id/cols)*b,b)}if(k<order.length)requestAnimationFrame(step);else res()};step()})},
  dissolve(b=20,ms=650){return this.blocks(b,ms,(c,x,y,s)=>c.clearRect(x,y,s,s))},
  cover(b=20,ms=500,pal=['#16112e','#2a2357','#e63946','#ffd166','#3ddc97','#ff8fab','#fff']){return this.blocks(b,ms,(c,x,y,s)=>{c.fillStyle=pick(pal);c.fillRect(x,y,s,s)})}
};
function rrect(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function snapChat(){const W=scrW(),H=scrH();const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
  const R=$('#screen').getBoundingClientRect(),k=R.width/W;const rr=el=>{const r=el.getBoundingClientRect();return{x:(r.left-R.left)/k,y:(r.top-R.top)/k,w:r.width/k,h:r.height/k}};
  c.fillStyle='#b2c7da';c.fillRect(0,0,W,H);
  let r=rr($('#s-chat .k-input'));c.fillStyle='#fff';c.fillRect(r.x,r.y,r.w,r.h+40);
  $$('#k-list .bub,#k-list .k-av:not(.blank),#k-list .k-date').forEach(el=>{r=rr(el);if(r.y+r.h<0||r.y>H)return;
    c.fillStyle=el.classList.contains('k-av')?'#ffd6e0':getComputedStyle(el).backgroundColor;rrect(c,r.x,r.y,r.w,r.h,Math.min(10,r.h/2));c.fill();
    if(el.classList.contains('bub')){c.fillStyle='#111';c.font='15px sans-serif';c.fillText(el.textContent.slice(0,16),r.x+10,r.y+r.h/2+5)}});
  r=rr($('#s-chat .k-head'));c.fillStyle='#b2c7da';c.fillRect(r.x,r.y,r.w,r.h);c.fillStyle='#111';c.font='600 17px sans-serif';c.fillText('자기💕',r.x+40,r.y+r.h-20);
  return cv}
async function pixelInto(target,fromSnap){FX.size();SFX.whoosh();
  if(fromSnap){FX.c.drawImage(fromSnap,0,0);await FX.pixelate(fromSnap,[2,3,4,6,8,11,15,20])}
  else await FX.cover(20,420);
  flash();show(target);await w(140);await FX.dissolve(20,650);FX.clear()}

/* ================= intro flow ================= */
async function intro(){
  show('s-shorts');YT.mount();if(YT.ok){YT.cmd('seekTo',[CLIP.start,true]);YT.cmd('playVideo')}$('#sh-unmute').hidden=false;loopOn('ph',t=>{if(!YT.ok)PH.draw(t)});
  const prog=$('#sh-prog');const t0=performance.now();loopOn('shprog',()=>{const len=CLIP.end?CLIP.end-CLIP.start:0;const p=(YT.ok&&len&&YT.t!=null)?(YT.t-CLIP.start)/len:(((performance.now()-t0)/14000)%1);prog.style.width=clamp(p,0,1)*100+'%'});
  $('#skip-intro').hidden=!S.played;
  let tapped=null;const tap=new Promise(r=>tapped=r);
  $('#skip-intro').onclick=()=>tapped('skip');
  const nags=['오빠?','읽은 거 다 알아 🙂','빨리 답장해','오빠아','🙂🙂'];let nagI=0;
  const tok=RUN;let gone=false;tap.then(()=>{gone=true});
  (async()=>{try{await w(4200);if(gone)return;Noti.push('자기💕','오빠 뭐해?',()=>tapped('noti'));await w(2600);if(gone)return;
    Noti.push('자기💕','혹시 산타 카리나 영상 봤어?',()=>tapped('noti'));$('#noti-hint').classList.add('on');
    while(nagI<nags.length){await w(4200);if(tok!==RUN||gone)return;Noti.push('자기💕',nags[nagI++],()=>tapped('noti'))}}catch(e){}})();
  const how=await tap;if(tok!==RUN)throw CANCEL;
  loopOff('shprog');Noti.clear();bgmStop();YT.cmd('pauseVideo');YT.cmd('mute');
  if(how==='skip'){loopOff('ph');return 'skip'}
  SFX.tap();show('s-chat');Chat.reset();loopOff('ph');
  $('#skip-chat').hidden=!S.played;let skipped=false;
  const skipP=new Promise(r=>{$('#skip-chat').onclick=()=>{skipped=true;r('skip')}});
  const run=(async()=>{
    Chat.gf('오빠 뭐해?',{silent:1});await w(120);Chat.gf('혹시 산타 카리나 영상 봤어?',{silent:1});
    if(nagI)nags.slice(0,nagI).forEach(n=>Chat.gf(n,{silent:1}));
    await w(700);
    let c=await Chat.choose(['아니? 그게 뭔데?','어… 무슨 영상?','나 지금 공부 중이었는데']);
    await Chat.say([['진짜 몰라? 지금 난리났는데','왜 말을 더듬어? 🙂','쇼츠로 무슨 공부를 해?'][c.i],'근데 방금 1 사라지는 속도가 너무 빨랐어','영상 보다가 급하게 나온 사람처럼 🙂']);
    c=await Chat.choose(['폰 원래 들고 있었어 ㅎㅎ','너 생각하고 있었지 ❤️','......']);
    await Chat.say([['들고 뭐 했는데?','갑자기? 더 수상해','왜 말이 없어'][c.i],'그럼 지금 오빠 폰 보여줘','인스타 탐색 탭이랑 유튜브 시청 기록 캡처해서 보내 📸']);
    c=await Chat.choose(['지금…? 잠깐만','와이파이가 갑자기 안 되네']);
    await Chat.say([['응 지금 당장','LTE 쓰면 되잖아'][c.i]]);
    await flood();
  })();
  run.catch(()=>{});
  const r=await Promise.race([run,skipP]);
  $('#skip-chat').hidden=true;
  if(r==='skip'){RUN++;return 'skip'}
  await pixelInto('s-st1',snapChat());
  return 'ok';
}
async function flood(){
  const msgs=['오빠','오빠?','왜 답장이 없어','캡처 보내라고','10','9','8','7','🙂','🙂🙂','🙂🙂🙂','솔직하게 말하면 화 안 낼게','진짜로','산타 카리나 봤지?','봤지?','봤잖아','오빠아아','…','지금 뭐 지우고 있는 거 아니지?','설마','👀','👀👀','캡처 언제 와?'];
  const body=$('#k-body'),hint=$('#swipe-hint');let interval=650,swipes=0,y0=null,lastWheel=0;
  const onSwipe=()=>{swipes++;interval=Math.max(80,interval*.55);SFX.whoosh();vib(15);if(swipes>=1)hint.classList.remove('on')};
  const pd=e=>{y0=e.clientY},pm=e=>{if(y0==null)return;if(y0-e.clientY>40){onSwipe();y0=e.clientY}},pu=()=>{y0=null};
  const wh=e=>{e.preventDefault();const n=performance.now();if(e.deltaY>8&&n-lastWheel>220){lastWheel=n;onSwipe()}};
  body.addEventListener('pointerdown',pd);addEventListener('pointermove',pm);addEventListener('pointerup',pu);body.addEventListener('wheel',wh,{passive:false});
  try{
    let i=0;const t0=performance.now();
    while(true){Chat.gf(msgs[i%msgs.length],{dur:Math.min(320,interval*.9)});i++;if(i===3)hint.classList.add('on');
      await w(interval);if(swipes>=4||performance.now()-t0>11000)break}
    hint.classList.remove('on');$('#k-list').classList.add('blur');
    for(let k=0;k<28;k++){Chat.gf(pick(msgs),{dur:50,silent:1});if(k%2)SFX.tick();await w(Math.max(16,50-k*1.5))}
  }finally{body.removeEventListener('pointerdown',pd);removeEventListener('pointermove',pm);removeEventListener('pointerup',pu);body.removeEventListener('wheel',wh);hint.classList.remove('on')}
}
