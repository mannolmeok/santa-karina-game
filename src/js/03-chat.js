/* ================= 꺄톡 chat engine ================= */
const Chat={lastWho:null,lastMeta:null,nm:'자기♥',
  reset(){const L=$('#k-list');L.innerHTML='';L.classList.toggle('pf2',false);this.rename('자기♥');this.lastWho=null;this.lastMeta=null;const d=document.createElement('div');d.className='k-date';d.textContent=krDate();L.appendChild(d)},
  push(el,dur=300){const L=$('#k-list');L.appendChild(el);if(dur){const h=el.offsetHeight+5;L.getAnimations().forEach(a=>a.finish());
    L.animate([{transform:`translateY(${h}px)`},{transform:'translateY(0)'}],{duration:dur,easing:'cubic-bezier(.2,.8,.3,1)'})}
    while(L.children.length>60)L.firstElementChild.remove()},
  row(who,inner,when){const r=document.createElement('div');r.className='k-row '+who;const same=this.lastWho===who;const tm=when||krTime();
    if(who==='gf'){r.innerHTML=`<div class="k-av ${same?'blank':''}" style="background-image:url(${gfAvatar()})"></div><div class="k-col">${same?'':`<div class="k-name">${esc(this.nm)}</div>`}<div class="k-line">${inner}<div class="k-meta"><span class="tm">${tm}</span></div></div></div>`}
    else{r.innerHTML=`<div class="k-col"><div class="k-line">${inner}<div class="k-meta"><b class="rd">1</b><span class="tm">${tm}</span></div></div></div>`}
    if(same&&this.lastMeta&&this.lastMeta.dataset.tm===tm){const t=this.lastMeta.querySelector('.tm');if(t)t.remove()}
    this.lastMeta=r.querySelector('.k-meta');this.lastMeta.dataset.tm=tm;this.lastWho=who;return r},
  rename(n){this.nm=n;$$('#k-list .k-name').forEach(x=>x.textContent=n);const h=$('#s-chat .k-head .nm b');if(h)h.textContent=n},
  bub(text){const b=document.createElement('div');b.className='bub';b.textContent=text;return b.outerHTML},
  gf(text,o={}){const r=this.row('gf',this.bub(text),o.when);this.push(r,o.dur==null?300:o.dur);if(!o.silent)SFX.pop();return r},
  gfHTML(html,o={}){const r=this.row('gf',html,o.when);this.push(r,o.dur==null?340:o.dur);if(!o.silent)SFX.pop();return r},
  meHTML(html,o={}){const r=this.row('me',html,o.when);this.push(r,o.dur==null?320:o.dur);if(!o.silent)SFX.send();return r},
  me(text,o={}){const r=this.row('me',this.bub(text),o.when);if(o.read)r.querySelector('.rd').remove();this.push(r,o.dur==null?280:o.dur);if(!o.silent)SFX.send();return r},
  divider(t){const d=document.createElement('div');d.className='k-div';d.textContent=t;this.push(d,0);this.lastWho=null},
  readAll(){$$('#k-list .rd').forEach(x=>x.remove())},
  /* her messages arrive one by one, pace depends on length (no typing indicator: 꺄톡 has none) */
  async say(lines,o={}){for(const l of lines){await w(o.fast?rand(120,260):clamp(420+l.length*45,550,1500));this.readAll();this.gf(l)}}
};

/* ================= keyboard + suggestion bar (the only answer UI) ================= */
const KB={on:false,full:true,
  build(){const rows=[['ㅂ','ㅈ','ㄷ','ㄱ','ㅅ','ㅛ','ㅕ','ㅑ','ㅐ','ㅔ'],['ㅁ','ㄴ','ㅇ','ㄹ','ㅎ','ㅗ','ㅓ','ㅏ','ㅣ'],['⇧','ㅋ','ㅌ','ㅊ','ㅍ','ㅠ','ㅜ','ㅡ','⌫'],['123','🙂','스페이스','줄바꿈']];
    $('#kb-keys').innerHTML=rows.map((r,i)=>`<div class="kr r${i}">${r.map(k=>`<span class="${k.length>1&&k!=='123'?'wide':k==='123'||k==='⇧'||k==='⌫'||k==='🙂'?'fn':''}">${k}</span>`).join('')}</div>`).join('');
    $('#kb-keys').addEventListener('pointerdown',e=>{const k=e.target.closest('span');if(k){SFX.key();k.animate([{background:'#b9b7bf'},{background:''}],{duration:160})}})},
  height(){const H=scrH(),sb=sbH();const keys=212+cssPx('--sbot');const roomWithKeys=H-sb-52-56-46-keys;this.full=roomWithKeys>=372;return 46+(this.full?keys:cssPx('--sbot'))},
  show(on){if(!on&&this.on)this.field('',false);this.on=on;const h=on?this.height():0;root.style.setProperty('--kbh',h+'px');root.style.setProperty('--kb',(h+56)+'px');$('#kb-keys').style.display=this.full?'':'none';FL.place()},
  field(t,typed){const f=$('#k-field');if(t){f.innerHTML=esc(t)+'<span class="cur"></span>';f.classList.add('typed');$('#k-send').classList.add('on')}else{f.innerHTML=typed===false?'메시지 입력':'<span class="cur"></span>';f.classList.remove('typed');$('#k-send').classList.remove('on')}},
  async autoType(text,o={}){if(!this.on){this.show(true);await w(320)}let s='';for(const ch of text){s+=ch;this.field(s);SFX.key();await w(o.speed||rand(70,130))}await w(260);this.field('');Chat.me(text);return text},
  sug(words){const box=$('#k-sug');box.innerHTML='';(words||[]).forEach(t=>{const b=document.createElement('button');b.textContent=t;if(/^[^\p{L}\p{N}]+$/u.test(t))b.className='emo';box.appendChild(b)});return[...box.children]},
  /* show options; resolve with the chosen one (sent as my message) or null on timeout */
  ask(opts,ms){return hold(res=>{const btns=this.sug(opts);let tm=null;
    btns.forEach((b,i)=>b.onclick=()=>{SFX.key();this.sug([]);this.field(opts[i]);setTimeout(()=>{this.field('');Chat.me(opts[i])},120);res({i,text:opts[i]})});
    if(ms)tm=setTimeout(()=>{this.sug([]);res(null)},ms);
    return()=>{clearTimeout(tm)}})},
  /* idle suggestions: harmless replies while she chats */
  idle(opts,onPick){const btns=this.sug(opts);btns.forEach((b,i)=>b.onclick=()=>{SFX.key();this.sug([]);this.field('');Chat.me(opts[i]);onPick&&onPick(opts[i])})}
};

/* ================= floating official player over the chat ================= */
/* 여친이 보내는 링크 영상. 공식 플레이어로 재생하고 start~end(초) 구간을 반복한다.
   다른 영상으로 바꾸려면 id/start/end/aspect(세로 영상 9/16, 가로 영상 16/9)만 고치면 된다. 예: {id:'0qGNqMTzayc',start:1,end:33,aspect:16/9} */
const FL_VIDEO={id:'nF2bdoREH2g',start:1,end:33,aspect:9/16,title:'산타 카리나 완전 무보정영상❤️❤️',desc:'20261128 에스파 카리나 무보정 영상 원본2026 aespa ...'};
const FL={yt:null,on:false,
  open(){const b=$('#fl-box');b.innerHTML=LOADER;b.classList.add('on');this.on=true;this.place(true);
    this.yt=new YTP(b,{id:FL_VIDEO.id,start:FL_VIDEO.start,end:FL_VIDEO.end,sound:true,title:'YouTube: '+FL_VIDEO.title})},
  rect(){const W=scrW(),H=scrH(),sb=sbH();const top=sb+52,bottom=H-cssPx('--kb');const aH=bottom-top;const a=FL_VIDEO.aspect;
    if(a>1){const wd=W-24,h=wd/a;return{x:12,y:top+10,w:wd,h,wide:1}}
    if(!KB.on){let wd=Math.min(250,W-110),h=wd/a;if(h>aH-24){h=aH-24;wd=h*a}return{x:(W-wd)/2,y:top+12,w:wd,h}}
    let h=Math.min(aH-20,356),wd=h*a;if(wd<200){wd=200;h=wd/a}return{x:W-wd-10,y:top+10,w:wd,h}},
  place(now){if(!this.on){$('#k-list').style.paddingRight='';return}const r=this.rect();const b=$('#fl-box');if(now)b.style.transition='none';
    Object.assign(b.style,{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px'});if(now){void b.offsetWidth;b.style.transition=''}
    $('#k-list').style.paddingRight=''},
  close(){if(this.yt){this.yt.destroy();this.yt=null}this.on=false;const b=$('#fl-box');b.classList.remove('on');b.innerHTML='';$('#k-list').style.paddingRight=''}
};

/* 꺄톡 link preview, like a real shared YouTube link: YouTube's own thumbnail + the video's title */
function linkCard(){return `<button class="k-link" id="k-link">${thumbImg(FL_VIDEO.id,'class="im"')}<span class="tx"><b>${esc(FL_VIDEO.title)}</b><span class="ds">${esc(FL_VIDEO.desc||'')}</span><u>youtube.com</u></span></button><span class="k-share">${ic('shareup')}</span>`}
function shopCard(){const d=new Date(Date.now()+864e5);return `<button class="k-link shop"><span class="im shopim">${couponArt()}</span><span class="tx"><b>커플 산타 코스튬 세트 (2인, 모자+망토+루돌프 머리띠)</b><span>쿠빵 · 총알배송 내일(${'일월화수목금토'[d.getDay()]}) 도착</span><span class="price">29,900원</span></span></button>`}
function couponArt(){return `<svg viewBox="0 0 120 64" width="100%" height="100%" aria-hidden="true"><rect width="120" height="64" fill="#fff3f0"/>
<g transform="translate(22 8)"><path d="M4 30 L22 4 L36 30 Z" fill="#e63946"/><rect x="0" y="28" width="40" height="8" rx="4" fill="#fff" stroke="#eee"/><circle cx="23" cy="4" r="4.5" fill="#fff" stroke="#eee"/><path d="M2 40h36l4 18H-2z" fill="#c81d3a"/></g>
<g transform="translate(66 8)"><path d="M4 30 L22 4 L36 30 Z" fill="#e63946"/><rect x="0" y="28" width="40" height="8" rx="4" fill="#fff" stroke="#eee"/><circle cx="23" cy="4" r="4.5" fill="#fff" stroke="#eee"/><path d="M2 40h36l4 18H-2z" fill="#c81d3a"/></g>
</svg>`}

/* opening the chat from her notification: old read messages, the unread pile, auto replies, the burst, then her link */
async function introChat(nags){
  show('s-chat');Chat.reset();KB.show(false);KB.field('',false);KB.sug([]);
  Chat.gf('오빠 오늘 저녁에 통화 가능?',{dur:0,silent:1,when:'오후 6:12'});Chat.me('ㅇㅇ 9시쯤',{dur:0,silent:1,read:1,when:'오후 6:30'});Chat.gf('ㅇㅋ',{dur:0,silent:1,when:'오후 6:31'});
  Chat.divider('여기까지 읽었습니다.');
  (nags.length?nags:['오빠 뭐해?','혹시 산타 카리나 영상 봤어?']).forEach(t=>Chat.gf(t,{dur:0,silent:1}));
  await w(1300);
  await KB.autoType('아니? 그게 뭔데');await w(500);Chat.readAll();
  await Chat.say(['진짜 몰라?','지금 난리 났는데']);
  await w(500);await KB.autoType('몰라 나 방금 일어났어');await w(350);Chat.readAll();
  KB.show(false);
  await Chat.say(['방금 일어났는데','1이 왜 그렇게 빨리 없어져?','쇼츠 보다가 급하게 나온 사람처럼','오빠','솔직히 말해','봤지?','봤잖아','🙂','🙂🙂','🙂🙂🙂','됐고','테스트 하나 하자'],{fast:1});
  await w(900);
}
/* her link + "play it and keep chatting with me"; resolves when the player opens it */
async function sendLink(lines){
  await Chat.say(lines.slice(0,1));await w(700);
  Chat.gfHTML(linkCard());await Chat.say(lines.slice(1));
  const card=$$('#k-list .k-link').pop();
  const tapped=hold(res=>{card.onclick=()=>{SFX.tap();res()};return()=>{card.onclick=null}});
  let done=false;(async()=>{try{await w(5000);if(done)return;Chat.gf('눌러');await w(6000);if(done)return;Chat.gf('빨리 🙂')}catch(e){}})();
  try{await tapped}finally{done=true}
}
