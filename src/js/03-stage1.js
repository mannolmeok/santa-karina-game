/* ================= shared overlay cards ================= */
function card({tag,title,msg,how,btn='시작!',art}){return new Promise(res=>{const cd=$('#card');
  cd.innerHTML=`${tag?`<span class="card-tag">${tag}</span>`:''}${art?'<canvas class="over-cv pxcv" id="card-cv" width="30" height="30"></canvas>':''}<h3>${title}</h3>
  ${msg?`<div class="card-msg"><div class="k-av" style="background-image:url(${gfAvatar()})"></div><p></p></div>`:''}
  ${how?`<ul class="card-how">${how.map(([i,t])=>`<li><i>${i}</i><span>${t}</span></li>`).join('')}</ul>`:''}
  <button class="pxbtn" id="card-go">${btn}</button>`;
  if(msg)cd.querySelector('.card-msg p').textContent=msg;
  if(art)art($('#card-cv'));
  $('#ov').classList.add('on');setTimeout(()=>$('#card-go').focus({preventScroll:true}),350);
  $('#card-go').onclick=()=>{SFX.tap();ac();$('#ov').classList.remove('on');res()}})}
function drawOverArt(cv){cv.width=30;cv.height=30;const c=cv.getContext('2d');c.imageSmoothingEnabled=false;c.fillStyle='#2a2357';c.fillRect(0,0,30,30);c.drawImage(gfSprite('angry'),6,6);bubble(c,17,0,'ex')}
let SNAP=null;
function snapStats(){SNAP={...S}}
function die(stage,msg){RUN++;const tok=RUN;SFX.over();bgmStop();vib([60,40,90]);flash(true);
  $$('.reel .rl-prog i').forEach(x=>x.style.width='0');
  setTimeout(()=>{if(tok!==RUN)return;const cd=$('#card');
    cd.innerHTML=`<span class="card-tag">GAME OVER</span><canvas class="over-cv pxcv" id="card-cv"></canvas><h3>들켰다…💥</h3><div class="card-msg"><div class="k-av" style="background-image:url(${gfAvatar()})"></div><p></p></div>
    <div class="row2"><button class="pxbtn alt" id="ov-home">처음으로</button><button class="pxbtn" id="ov-retry">다시 도전</button></div>`;
    cd.querySelector('.card-msg p').textContent=msg;drawOverArt($('#card-cv'));$('#ov').classList.add('on');
    $('#ov-retry').onclick=()=>{SFX.tap();if(SNAP)Object.assign(S,SNAP);flow(stage)};
    $('#ov-home').onclick=()=>{SFX.tap();toTitle()}},650)}
function lifeLost(msg,stage){S.lives--;S.miss++;HUD.lives();flash(true);vib(80);shake($('#hud'));
  if(S.lives<=0){die(stage,pick(['오빠 지금 뭐 지우고 있었어? 다 봤어 🙂','캡처에 다 찍혀 있던데? 🙂','산타 좋아하는구나? 🙂']));return true}
  toast(msg);return false}

/* ================= STAGE 1 : 둘러대기 (pixel excuse battle) ================= */
const ST1={cv:null,c:null,W:120,H:88,mood:'sus',bub:'q',snow:[],fx:[],
  init(){this.cv=$('#st1-cv');this.c=this.cv.getContext('2d');this.cv.width=this.W;this.cv.height=this.H;this.snow=mkSnow(18,48,28);this.resize();onResize.push(()=>this.resize())},
  resize(){const W=scrW(),H=scrH();let s=Math.max(2,Math.floor((W-24)/this.W));while(s>2&&this.H*s>H*.36)s--;this.cv.style.width=this.W*s+'px';this.cv.style.height=this.H*s+'px';$('#sus-bar').style.setProperty('--bw',($('#sus-bar').clientWidth||300)+'px')},
  draw(t){const c=this.c,W=this.W,H=this.H;c.imageSmoothingEnabled=false;
    c.fillStyle='#2d2350';c.fillRect(0,0,W,H);c.fillStyle='#352a5e';for(let y=2;y<H-10;y+=6)for(let x=(y/6%2)*3;x<W;x+=6)c.fillRect(x,y,1,1);
    /* window */
    const wx=64,wy=4,ww=50,wh=30;c.fillStyle='#8b6b4a';c.fillRect(wx-2,wy-2,ww+4,wh+4);c.fillStyle='#0e0a26';c.fillRect(wx,wy,ww,wh);
    c.save();c.beginPath();c.rect(wx,wy,ww,wh);c.clip();c.translate(wx,wy);drawSnow(c,this.snow,ww,wh,t);c.restore();
    c.fillStyle='#fff3c4';c.fillRect(wx+38,wy+5,5,5);c.fillStyle='#0e0a26';c.fillRect(wx+40,wy+4,4,5);
    c.fillStyle='#8b6b4a';c.fillRect(wx+ww/2-1,wy,2,wh);c.fillRect(wx,wy+wh/2-1,ww,2);
    c.fillStyle='#c9184a';c.fillRect(wx-4,wy-3,6,wh+8);c.fillRect(wx+ww-2,wy-3,6,wh+8);
    /* floor */
    c.fillStyle='#3b2a4a';c.fillRect(0,H-10,W,10);c.fillStyle='#4a3660';for(let x=0;x<W;x+=12)c.fillRect(x,H-10,1,10);
    /* phone with the pixelated clip */
    drawPhone(c,5,3,50,82,t,{scale:2,rec:1});
    /* girlfriend */
    const g=gfSprite(this.mood,2);const gx=70,gy=H-g.height-4+(this.mood==='angry'?(Math.floor(t/80)%2):0);c.drawImage(g,gx,gy);
    if(this.mood==='angry'){c.fillStyle='#ffffffaa';for(let i=0;i<3;i++){const p=(t/12+i*20)%30;c.fillRect(gx+4+i*12,gy-2-p/3,2,2)}}
    if(this.mood==='happy'){const hs=sprite('heart',SP.heart);for(let i=0;i<2;i++){const p=(t/20+i*25)%40;c.drawImage(hs,gx+(i?28:2),gy+4-p/2)}}
    if(this.bub)bubble(c,gx+30,gy-6,this.bub);
  }
};
const ST1Q={
  first:{q:'오빠 혹시 산타 카리나 봤어?',a:[
    {t:'칼이나 망치? 베란다 공구함에 있어 🔨',k:'good',r:'…? 아니 공구 말고 ㅋㅋㅋ 아 됐어'},
    {t:'카리나? 그게 누군데?',k:'meh',r:'모르는 척하는 게 더 수상해 🙂'},
    {t:'응! 근데 진짜 귀엽더라',k:'bad',r:'귀여워?????'}]},
  pool:[
    {q:'산타 옷 입은 영상 말이야. 알고리즘에 떴지?',a:[
      {t:'산타? 아 산타페 신형? 시승 영상은 봤지 🚗',k:'good',r:'아 차 영상… 오빠 요즘 차 좋아하더라'},
      {t:'나 알고리즘 같은 거 안 믿어',k:'meh',r:'그게 무슨 소리야 🙂'},
      {t:'떴는데… 3번밖에 안 봤어',k:'bad',r:'3번…?'}]},
    {q:'그럼 크리스마스 무대 영상은?',a:[
      {t:'산 타러 가자고? 좋지, 주말에 등산 콜 ⛰️',k:'good',r:'등산…? 오빠가…? 어 그래 가'},
      {t:'무대? 조명 각도 공부 중이었어',k:'meh',r:'조명…?'},
      {t:'그 무대는 4K로 봐야 제맛이지',k:'bad',r:'4K까지 찾아봤어?'}]},
    {q:'근데 아까 내 톡 1이 왜 늦게 없어졌어?',a:[
      {t:'카레나 먹을까 고민하느라 🍛',k:'good',r:'카레…? 아 나도 배고프다'},
      {t:'폰이 갑자기 느려졌어 (진짜임)',k:'meh',r:'어제 업데이트했다며'},
      {t:'영상 끝까지 보느라… 아 아니',k:'bad',r:'끝.까.지?'}]},
    {q:'단톡방에서 다들 산타랠리 얘기하던데?',a:[
      {t:'아 나스닥 산타랠리? 연말 주식 얘기지 📈',k:'good',r:'…주식 얘기였어? 그런가'},
      {t:'나 단톡방 알림 꺼놨어',k:'meh',r:'근데 바로 읽었잖아'},
      {t:'카리나발 산타랠리? 그거 진짜 웃기던데 ㅋㅋ',k:'bad',r:'봤네. 봤어.'}]},
    {q:'에스파 팬미팅 영상 돌던데 못 봤어?',a:[
      {t:'에스프레소? 지금 한 잔 하러 갈래? ☕',k:'good',r:'에스프레소… 아 커피 좋지'},
      {t:'팬미팅? 나 팬 아니야',k:'meh',r:'팬 아닌데 왜 말이 빨라져?'},
      {t:'직캠 각도별로 다 봤지',k:'bad',r:'각도…별로…?'}]},
    {q:'오빠 지금 폰으로 뭐 보고 있었는데?',a:[
      {t:'산타 카니발? 아빠 차 바꾼대서 보고 있었지 🚐',k:'good',r:'아 카니발 ㅋㅋ 아버님 차?'},
      {t:'그냥… 뉴스?',k:'meh',r:'무슨 뉴스?'},
      {t:'산타… 아니 산 사진',k:'bad',r:'방금 산타라고 했지?'}]}
  ],
  boss:{q:'마지막으로 묻는다. 카리나가 예뻐, 내가 예뻐?',boss:1,a:[
    {t:'당연히 너지. 산타는 1년에 한 번, 넌 365일 내 선물 🎁',k:'good',r:'…뭐야 ㅋㅋㅋ 오글거려'},
    {t:'음… 잠깐만 생각 좀 해볼게',k:'meh',r:'생각을 해야 돼?'},
    {t:'둘 다 예쁘지 ㅎㅎ',k:'bad',r:'둘 다?????'}]}
};
function susUI(){const p=clamp(S.sus,0,100);$('#sus-fill').style.width=p+'%';$('#sus-num').textContent=p+'%'}
async function typeText(s){const el=$('#dlg-text');el.textContent='';const span=document.createElement('span');el.appendChild(span);const cur=document.createElement('span');cur.className='cur';el.appendChild(cur);
  for(let i=0;i<s.length;i++){span.textContent+=s[i];if(i%2===0)SFX.type();await w(s[i]===' '?14:30)}cur.remove()}
async function stage1(){
  snapStats();show('s-st1');HUD.off();S.sus=40;S.puns=0;susUI();ST1.mood='sus';ST1.bub='q';$('#dlg-text').textContent='';$('#st1-choices').innerHTML='';$('#st1-score').textContent=S.score+'점';
  loopOn('st1',t=>ST1.draw(t));lsSet('skg_played',true);S.played=true;
  await card({tag:'STAGE 1',title:'둘러대기',msg:'오빠 혹시 산타 카리나 봤어?',how:[['💬','여친의 추궁을 <b>재치 있는 말장난</b>으로 넘겨!'],['⏱','시간 안에 골라야 해. 대답 없으면 <span class="no">읽씹</span>'],['📈','의심도가 <span class="no">100%</span>가 되면 들킨다']],btn:'둘러대기 시작!'});
  bgmStart();
  const qs=[ST1Q.first,...shuffle(ST1Q.pool).slice(0,3),ST1Q.boss];
  for(let i=0;i<qs.length;i++){await st1Round(qs[i],i,qs.length);if(S.sus>=100){die('st1','말장난도 안 통하네? 산타 카리나 봤구나 🙂');throw CANCEL}}
  ST1.mood='happy';ST1.bub=null;SFX.clear();await typeText('흠… 일단 믿어줄게. 대신 캡처는 보내 🙂');
  floatAt($('#st1-cv'),'STAGE CLEAR!','gold');await w(1500);loopOff('st1');
}
async function st1Round(q,i,n){
  $('#st1-round').textContent=`${i+1}/${n}`;ST1.mood=S.sus>=70?'angry':'sus';ST1.bub='q';const box=$('#st1-choices');box.innerHTML='';
  await typeText(q.q);
  const opts=shuffle(q.a);const T=q.boss?8000:7000;const btns=[];let chosen;const got=new Promise(r=>chosen=r);
  opts.forEach((o,k)=>{const b=document.createElement('button');b.className='chc';b.style.animationDelay=k*60+'ms';b.innerHTML=`<i>${'ABC'[k]}</i><span></span>`;b.querySelector('span').textContent=o.t;b.onclick=()=>{SFX.tap();chosen({o,b})};box.appendChild(b);btns.push(b)});
  const tm=$('#st1-timer'),ti=$('#st1-timer-i');tm.classList.add('on');const t0=performance.now();const tok=RUN;let lastTick=0;
  loopOn('st1t',()=>{if(tok!==RUN){loopOff('st1t');return}const p=(performance.now()-t0)/T;ti.style.width=Math.max(0,1-p)*100+'%';ti.style.background=p>.7?'#ff4d6d':'';
    const sec=Math.ceil((1-p)*T/1000);if(p>.55&&sec!==lastTick){lastTick=sec;SFX.tick()}if(p>=1)chosen(null)});
  const res=await got;loopOff('st1t');tm.classList.remove('on');if(tok!==RUN)throw CANCEL;
  btns.forEach(b=>{b.disabled=true;b.onclick=null;if(!res||b!==res.b)b.classList.add('dim')});
  const left=Math.max(0,1-(performance.now()-t0)/T);let d,reply;
  if(!res){d=20;reply='왜 대답이 없어? 🙂';ST1.mood='angry';ST1.bub='dots';SFX.bad();shake($('.dlg'));floatAt($('#sus-bar'),'읽씹 +20%','bad')}
  else{const o=res.o;res.b.classList.add('pick-'+o.k);reply=o.r;
    if(o.k==='good'){d=q.boss?-30:-22;S.puns++;const pts=300+Math.round(200*left);addScore(pts);SFX.good();ST1.mood='confused';ST1.bub='q';floatAt(res.b,'말장난 성공! +'+pts,'good');floatAt($('#sus-bar'),d+'%','good')}
    else if(o.k==='meh'){d=q.boss?22:14;addScore(50);SFX.meh();ST1.mood='sus';ST1.bub='dots';floatAt($('#sus-bar'),'+'+d+'%','gold')}
    else{d=q.boss?40:35;SFX.bad();vib(70);flash(true);shake($('#s-st1'));ST1.mood='angry';ST1.bub='ex';floatAt($('#sus-bar'),'+'+d+'%','bad')}}
  S.sus=clamp(S.sus+d,0,100);susUI();$('#st1-score').textContent=S.score.toLocaleString()+'점';
  await typeText(reply);await w(1150);
}
