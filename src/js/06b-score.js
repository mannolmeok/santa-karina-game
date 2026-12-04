/* ================= the end: her "신뢰도 성적표" (score card), shown only after the game ================= */
/* 1000 points: focus tests 300, Instagram clean-up 250, YouTube clean-up 250, speed 200 (finishing before the hidden timer),
   minus Karina likes, unfollowing her, deleting innocent videos and each call she had to make. */
const Score={url:'',total:0,tier:null,
  calc(){const p=300*SC.ok1/(SC.n1||10)+250*SC.c2+250*SC.c3+100*SC.t2+100*SC.t3-20*SC.likes-30*SC.gfUnf-10*SC.inno-60*SC.calls;return clamp(Math.round(p),0,1000)},
  tierOf(t){return t>=800?{n:'모범 남친',e:'😇',c:'#1f8f4e',line:'카리나보다 내가 좋다는 거 인정 ❤️'}
    :t>=550?{n:'의심 중',e:'🤨',c:'#d9822b',line:'지운 거 다 아는데 봐 준다 ㅋㅋ'}
    :{n:'이미 들킴',e:'🙂',c:'#c1121f',line:'다음엔 좀 더 빨리 지워 봐 🙂'}},
  speed(){const t=(SC.t2+SC.t3)/2;return t>.35?'번개 ⚡':t>.15?'빠름':t>0?'보통':'느림 🐢'},
  make(){const t=this.calc(),T=this.tierOf(t);this.total=t;this.tier=T;this.url=this.draw(t,T);return{url:this.url,total:t,tier:T}},
  draw(total,T){const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
    const FAM='-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Pretendard","Noto Sans KR","Malgun Gothic","Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    const F=(wt,px)=>`${wt} ${px}px ${FAM}`;
    const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    c.fillStyle='#fbf7f1';c.fillRect(0,0,W,H);
    /* red header with a little snow */
    const g=c.createLinearGradient(0,0,W,250);g.addColorStop(0,'#b5121b');g.addColorStop(1,'#e63946');c.fillStyle=g;c.fillRect(0,0,W,250);
    let sd=1204;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
    c.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<46;i++){c.beginPath();c.arc(rnd()*W,rnd()*240,2+rnd()*5,0,7);c.fill()}
    c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='#fff';c.font=F(800,72);c.fillText('오빠 신뢰도 성적표 📋',W/2,138);
    const d=new Date();c.font=F(500,36);c.fillStyle='rgba(255,255,255,.88)';c.fillText(`${d.getMonth()+1}월 ${d.getDate()}일 · 자기♥ 채점`,W/2,204);
    /* the number */
    const s=String(total);c.font=F(900,250);const w1=c.measureText(s).width;c.font=F(700,64);const w2=c.measureText(' / 1000').width;const x0=(W-w1-w2)/2;
    c.textAlign='left';c.fillStyle='#161616';c.font=F(900,250);c.fillText(s,x0,555);c.fillStyle='#9a948c';c.font=F(700,64);c.fillText(' / 1000',x0+w1,555);
    /* title pill */
    c.font=F(800,60);const tt=`${T.n} ${T.e}`;const tw=c.measureText(tt).width+96;rr((W-tw)/2,600,tw,104,52);c.fillStyle=T.c;c.fill();
    c.textAlign='center';c.fillStyle='#fff';c.fillText(tt,W/2,673);
    /* breakdown */
    const rows=[['나한테 집중하기',`${SC.ok1}/${SC.n1||10}`],['인스타 정리',`${Math.round(SC.c2*100)}%`],['유튜브 정리',`${Math.round(SC.c3*100)}%`],['정리 속도',this.speed()],['전화 받은 횟수',`${SC.calls}번`]];
    rows.forEach(([a,b],i)=>{const y=810+i*80;c.textAlign='left';c.fillStyle='#55504a';c.font=F(500,44);c.fillText(a,110,y);c.textAlign='right';c.fillStyle='#161616';c.font=F(800,46);c.fillText(b,970,y);
      if(i<rows.length-1){c.strokeStyle='#e4ddd3';c.lineWidth=2;c.setLineDash([10,10]);c.beginPath();c.moveTo(110,y+30);c.lineTo(970,y+30);c.stroke();c.setLineDash([])}});
    /* her comment + footer */
    c.textAlign='center';c.fillStyle='#b5121b';c.font=F(700,48);c.fillText(`“${T.line}”`,W/2,1238);
    c.fillStyle='#a39d94';c.font=F(600,32);c.fillText(`🎅 산타 카리나 피하기 · ${location.host||'mannolmeok.github.io'}`,W/2,1312);
    return cv.toDataURL('image/png')}
};
function scoreBubble(url){return `<button class="k-photo sc" id="k-score" onclick="PV.open(Score.url)"><img src="${url}" alt="오빠 신뢰도 성적표"></button><span class="k-share" onclick="shareCard()">${ic('shareup')}</span>`}
/* share the card as an image (falls back to the link) */
async function shareCard(){const T=Score.tier||Score.tierOf(Score.total);const text=`여친한테 받은 내 신뢰도 ${Score.total}점, ${T.n} ${T.e} 너는 몇 점? 🎅 「산타 카리나 피하기」`;
  const link=location.href.split('#')[0].split('?')[0];
  try{if(Score.url&&navigator.canShare){const blob=await (await fetch(Score.url)).blob();const file=new File([blob],'santa-karina-score.png',{type:'image/png'});
      if(navigator.canShare({files:[file]})){await navigator.share({files:[file],text:text+'\n'+link});return}}}catch(e){if(e&&e.name==='AbortError')return}
  shareGame(text)}

/* 꺄톡 photo viewer: tap a photo she sent → full screen, save / share at the bottom */
const PV={
  init(){$('#pv-x').onclick=()=>{SFX.tap();this.close()};
    $('#pv-dl').onclick=()=>{SFX.tap();const a=document.createElement('a');a.href=$('#pv-img').src;a.download='오빠-신뢰도-성적표.png';document.body.appendChild(a);a.click();a.remove();igToast('사진을 저장했습니다')};
    $('#pv-sh').onclick=()=>{SFX.tap();shareCard()}},
  open(url){if(!url)return;SFX.tap();$('#pv-img').src=url;$('#pv-tm').textContent=krTime();const p=$('#pv');p.classList.add('on');p.animate([{opacity:0},{opacity:1}],{duration:180})},
  close(){const p=$('#pv');if(p)p.classList.remove('on')}
};
