/* ================= lock screen ================= */
const WALL='radial-gradient(120% 60% at 20% 10%,#5b3a9e 0%,rgba(91,58,158,0) 60%),radial-gradient(90% 50% at 90% 80%,#c2185b 0%,rgba(194,24,91,0) 60%),linear-gradient(170deg,#1b1240,#2d1150 55%,#120a26)';
const Lock={
  init(){[$('#lk-wall'),$('#hm-wall'),$('#cl-wall')].forEach(el=>{el.style.background=WALL;el.style.filter='none';el.style.inset='0'})},
  notis(list){const box=$('#lk-notis');box.innerHTML='';list.forEach(n=>{const b=document.createElement('button');b.className='lk-n';
    b.innerHTML=`${APPIC[n.app]}<div class="m"><div class="h"><span></span><em>${n.when||'지금'}</em></div><div class="b"></div></div>`;
    b.querySelector('.h span').textContent=n.title;b.querySelector('.b').textContent=n.body;if(n.onTap)b.onclick=e=>{e.stopPropagation();n.onTap()};box.appendChild(b)})},
  /* resolves when the player swipes up (or wheel / ↑ / space on desktop) */
  waitOpen(){const sc=$('#s-lock'),mv=$('#lk-move');
    return hold(res=>{let y0=null,dy=0,id=null;
      const go=()=>{SFX.unlock();ac();SOUND.want=true;enterFS().then(()=>setTimeout(layout,250));
        mv.animate([{transform:`translateY(${dy}px)`,opacity:1},{transform:`translateY(${-scrH()}px)`,opacity:0}],{duration:280,easing:'ease-in',fill:'forwards'});
        setTimeout(()=>{mv.getAnimations().forEach(a=>a.cancel());mv.style.transform='';res()},270)};
      const pd=e=>{if(e.target.closest('.lk-n'))return;y0=e.clientY;dy=0;id=e.pointerId;try{sc.setPointerCapture(id)}catch(x){}};
      const pm=e=>{if(y0==null)return;const k=$('#screen').getBoundingClientRect().width/scrW()||1;dy=Math.min(0,(e.clientY-y0)/k);mv.style.transform=`translateY(${dy}px)`;mv.style.opacity=1+dy/scrH()*1.4};
      const pu=()=>{if(y0==null)return;y0=null;if(dy<-70){go()}else{mv.animate([{transform:`translateY(${dy}px)`},{transform:'translateY(0)'}],{duration:220,easing:'ease-out'});mv.style.transform='';mv.style.opacity=1;
        if(dy>-8)$('#lk-hint').animate([{transform:'none'},{transform:'translateY(-10px)'},{transform:'none'},{transform:'translateY(-5px)'},{transform:'none'}],{duration:600})}};
      Lock.tapOpen=()=>{Lock.tapOpen=null;dy=0;go()};
      const wh=e=>{if(Math.abs(e.deltaY)>20){dy=0;go()}};
      const kd=e=>{if(['ArrowUp','Enter',' '].includes(e.key)){e.preventDefault();dy=0;go()}};
      sc.addEventListener('pointerdown',pd);sc.addEventListener('pointermove',pm);sc.addEventListener('pointerup',pu);sc.addEventListener('pointercancel',pu);sc.addEventListener('wheel',wh,{passive:true});addEventListener('keydown',kd);
      return()=>{Lock.tapOpen=null;sc.removeEventListener('pointerdown',pd);sc.removeEventListener('pointermove',pm);sc.removeEventListener('pointerup',pu);sc.removeEventListener('pointercancel',pu);sc.removeEventListener('wheel',wh);removeEventListener('keydown',kd)}})}
};

/* ================= Shorts feed (real official embeds, swipe outside the player) ================= */
/* 쇼츠 피드에 나오는 영상. 공식 임베드로만 재생하고, 재생이 막힌 영상은 자동으로 건너뛴다.
   제목·채널은 재생할 때 유튜브에서 실제 값을 받아 오고, 못 받으면 아래 값을 쓴다. */
const SHORTS=[
  {id:'nF2bdoREH2g',tt:'산타 카리나 완전 무보정영상❤️❤️',ch:'@connectfancam'},
  {id:'iaHM7l8_b50',tt:'산타걸로 변신한 카리나 레전드'},
  {id:'6CCAKRUlY00',tt:'오늘자 레전드 찍은 산타걸 카리나'},
  {id:'lt5DJ4Ws-7w',tt:'카리나 산타 코스프레 레전드'},
  {id:'DKgukrnk3qg',tt:'산타걸 카리나 2일차'},
  {id:'S4kqs1TN3R8',tt:'온 나라가 뒤집어진 산타걸 카리나 모음zip'}
];
const SH_NUM=[['3천','48'],['1.2만','215'],['8.4천','97'],['5.1천','63'],['2.3만','402'],['9.7천','131']];
const SH_REP=8;
/* Full-width player. Nothing covers it: the header sits above it, channel/title/buttons below it (YouTube embed rules).
   Pages scroll natively with snap, so the next Short slides up under your finger like the real app. */
const Shorts={k:0,yt:null,swipes:0,bad:new Set(),pg:null,feed:null,
  get i(){return this.k%SHORTS.length},
  build(){let h='';for(let k=0;k<SHORTS.length*SH_REP;k++){const n=k%SHORTS.length,v=SHORTS[n],[lk,cm]=SH_NUM[n%SH_NUM.length];
      h+=`<div class="sh-pg" data-k="${k}"><div class="sh-box">${LOADER}${thumbImg(v.id,'class="th" loading="lazy"')}</div><div class="sh-prog"><i></i></div>
        <div class="sh-cap"><div class="row"><span class="av"></span><span class="ch">${esc(v.ch||'')}</span><button class="sub">구독</button><span class="sp"></span>
        <button class="act lk" aria-label="좋아요">${ic('heart')}<b>${lk}</b></button><button class="act" aria-label="댓글">${ic('comment2')}<b>${cm}</b></button><button class="act" aria-label="공유">${ic('sharear')}</button></div>
        <div class="tt">${esc(v.tt)}</div></div></div>`}
    $('#sh-feed').innerHTML=h},
  init(){const F=$('#sh-feed');this.feed=snapFeed(F,(k,d)=>{this.k=k;if(!this.auto){this.swipes++;SFX.swoosh()}this.auto=false;this.load()});
    onResize.push(()=>{if(CUR==='s-shorts')this.feed.sync()});
    addEventListener('keydown',e=>{if(CUR!=='s-shorts')return;if(e.key==='ArrowDown'){e.preventDefault();this.feed.to(this.k+1)}if(e.key==='ArrowUp'){e.preventDefault();this.feed.to(Math.max(0,this.k-1))}});
    F.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;SFX.tap();
      if(b.classList.contains('sub')){const on=b.classList.toggle('on');b.textContent=on?'구독중':'구독'}else if(b.classList.contains('lk'))b.classList.toggle('liked')});
    $('#sh-snd').onclick=()=>{ac();SOUND.want=!this.soundOn;this.setSnd(SOUND.want);if(this.yt){if(SOUND.want)this.yt.trySound();else this.yt.mute()}};
    loopOn('shprog',()=>{if(CUR!=='s-shorts'||!this.pg)return;const y=this.yt;const p=y&&y.dur&&y.t!=null?clamp(y.t/y.dur,0,1):0;this.pg.querySelector('.sh-prog i').style.width=(p*100)+'%'})},
  setSnd(on){this.soundOn=on;const b=$('#sh-snd');b.innerHTML=ic(on?'vol':'volx');b.setAttribute('aria-label',on?'소리 끄기':'소리 켜기')},
  cap(id,m){$$('#sh-feed .sh-pg').forEach(pg=>{if(SHORTS[pg.dataset.k%SHORTS.length].id!==id)return;if(m.title)pg.querySelector('.tt').textContent=m.title;if(m.ch)pg.querySelector('.ch').textContent=m.ch})},
  load(){if(this.yt){this.yt.destroy();this.yt=null}
    const v=SHORTS[this.i];this.pg=$(`#sh-feed .sh-pg[data-k="${this.k}"]`);if(!this.pg)return;this.pg.querySelector('.sh-prog i').style.width='0';
    [v,SHORTS[(this.i+1)%SHORTS.length]].forEach(x=>ytMeta(x.id).then(m=>{if(m)this.cap(x.id,m)}));
    const me=this.k,skip=()=>{if(me===this.k&&CUR==='s-shorts'&&this.bad.size<SHORTS.length){this.auto=true;this.feed.to(this.k+1)}};
    if(this.bad.has(v.id)){setTimeout(skip,400);return}
    this.yt=new YTP(this.pg.querySelector('.sh-box'),{id:v.id,sound:true,title:'YouTube Shorts: '+v.tt,onNoSound:()=>this.setSnd(false),onReady:()=>this.setSnd(SOUND.want),
      onFail:()=>{this.bad.add(v.id);skip()}})},
  open(){show('s-shorts');this.build();this.feed.set(0);this.k=0;this.setSnd(SOUND.want);this.load()},
  stop(){if(this.yt){this.yt.destroy();this.yt=null}}
};

/* lock screen → shorts → girlfriend pings until you open her chat. Returns the nags she sent. */
async function introShorts(){
  show('s-lock');Lock.notis([{app:'tube',title:'너튜브',body:'추천 Shorts · 산타걸로 변신한 카리나 레전드',when:'3분 전',onTap:()=>Lock.tapOpen&&Lock.tapOpen()}]);
  await Lock.waitOpen();
  Shorts.swipes=0;Shorts.open();
  const sent=[];let tapped=false;
  const opened=hold(res=>{
    const tap=()=>{tapped=true;res()};
    (async()=>{try{
      const t0=performance.now();while(performance.now()-t0<7000&&Shorts.swipes<2)await w(250);
      sent.push('오빠 뭐해?');Noti.push('talk','자기♥','오빠 뭐해?',tap,{stay:1});await w(2300);if(tapped)return;
      sent.push('혹시 산타 카리나 영상 봤어?');Noti.push('talk','자기♥','혹시 산타 카리나 영상 봤어?',tap,{stay:1});
      const nags=['오빠?','폰 보고 있는 거 다 알아 🙂','빨리 답장해','오빠아','🙂🙂','전화한다?'];
      for(let k=0;;k++){await w(k<3?3800:3000);if(tapped)return;const m=nags[Math.min(k,nags.length-1)];sent.push(m);Noti.push('talk','자기♥',m,tap,{stay:1})}
    }catch(e){}})();
    return()=>{}});
  await opened;Shorts.stop();
  return sent;
}
