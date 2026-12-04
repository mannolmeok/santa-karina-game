'use strict';
/* ================= utils ================= */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const rand=(a,b)=>a+Math.random()*(b-a), randi=(a,b)=>Math.floor(rand(a,b+1)), pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CANCEL={cancel:true};
let RUN=0;const CANCELERS=new Set();
function cancelAll(){RUN++;[...CANCELERS].forEach(f=>{try{f()}catch(e){}});CANCELERS.clear()}
async function w(ms){const t=RUN;await wait(ms);if(t!==RUN)throw CANCEL}
/* wait for something the player does; rejects with CANCEL when the flow restarts */
function hold(setup){return new Promise((res,rej)=>{let done=false,off=null;
  const c=()=>{if(done)return;done=true;try{off&&off()}catch(e){}rej(CANCEL)};CANCELERS.add(c);
  off=setup(v=>{if(done)return;done=true;CANCELERS.delete(c);setTimeout(()=>{try{off&&off()}catch(e){}});res(v)})})}
function lsGet(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const root=document.documentElement;
const A=n=>(typeof ASSET!=='undefined'&&ASSET[n])||'';

/* ================= icons (hand-written, feather style) ================= */
const IC={
  search:'<circle cx="11" cy="11" r="7.5"/><line x1="21" y1="21" x2="16.4" y2="16.4"/>',
  more:'<circle cx="12" cy="5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="19" r="1.3" fill="currentColor"/>',
  moreh:'<circle cx="5" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
  back:'<polyline points="15 18 9 12 15 6"/>',
  menu:'<line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/>',
  plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  plussq:'<rect x="3" y="3" width="18" height="18" rx="5"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>',
  home:'<path d="M3 10l9-7 9 7v10a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/>',
  shorts:'<rect x="6" y="2" width="12" height="20" rx="4"/><polygon points="10 9 15 12 10 15" fill="currentColor"/>',
  subs:'<rect x="3" y="7" width="18" height="14" rx="2"/><line x1="6" y1="3.5" x2="18" y2="3.5"/><polygon points="10 11 15 14 10 17" fill="currentColor"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  vol:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><path d="M19.1 4.9a10 10 0 0 1 0 14.2M15.5 8.5a5 5 0 0 1 0 7"/>',
  volx:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',
  torch:'<path d="M8 2h8v4l-2 3v12a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V9L8 6z"/><line x1="12" y1="12" x2="12" y2="14"/>',
  camera:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  phonew:'<path fill="currentColor" stroke="none" d="M6.6 3h3l1.5 4.5-2 1.3a12 12 0 0 0 6 6l1.3-2L21 14.4v3A2.6 2.6 0 0 1 18.4 20 15.4 15.4 0 0 1 4 5.6 2.6 2.6 0 0 1 6.6 3z"/>',
  video:'<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
  mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1"/><line x1="12" y1="18" x2="12" y2="22"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
  reels:'<rect x="3" y="3" width="18" height="18" rx="5"/><line x1="3" y1="8.5" x2="21" y2="8.5"/><line x1="8" y1="3" x2="10.5" y2="8.5"/><line x1="14" y1="3" x2="16.5" y2="8.5"/><polygon points="10 12 15 15 10 18" fill="currentColor"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  comment:'<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>',
  send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  bookmark:'<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  remix:'<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff:'<path d="M17.9 17.9A10 10 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.1-5.9M9.9 4.2A9 9 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.2 3.2m-6.7-1.1a3 3 0 1 1-4.2-4.2"/><line x1="1" y1="1" x2="23" y2="23"/>',
  info:'<circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="11"/><line x1="12" y1="8" x2="12" y2="8.1"/>',
  flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
  clock:'<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>',
  list:'<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="15" y2="18"/><polygon points="17 15 22 18 17 21" fill="currentColor"/><line x1="3" y1="6" x2="3.1" y2="6"/><line x1="3" y1="12" x2="3.1" y2="12"/><line x1="3" y1="18" x2="3.1" y2="18"/>',
  share:'<polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>',
  x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  dl:'<path d="M12 4v11"/><polyline points="7 10 12 15 17 10"/><path d="M5 20h14"/>',
  arrowul:'<line x1="17" y1="17" x2="7.5" y2="7.5"/><polyline points="7 15 7 7 15 7"/>',
  bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  chevr:'<polyline points="9 6 15 12 9 18"/>',
  cast:'<path d="M3 8V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5"/><path d="M3 12a8 8 0 0 1 8 8"/><path d="M3 16a4 4 0 0 1 4 4"/><line x1="3" y1="20" x2="3.01" y2="20"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  alarm:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M5 3 2 6M19 3l3 3"/>',
  msg:'<path fill="currentColor" stroke="none" d="M12 4C6.8 4 3 7.4 3 11.5c0 2.2 1.1 4.1 2.9 5.4L5 20.5l3.7-2.1c1 .3 2.1.5 3.3.5 5.2 0 9-3.4 9-7.5S17.2 4 12 4z"/>',
  sendk:'<line x1="12" y1="19" x2="12" y2="6"/><polyline points="6 11 12 5 18 11"/>',
  shareup:'<path d="M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/><polyline points="8 7 12 3 16 7"/><line x1="12" y1="3" x2="12" y2="15"/>',
  arrowl:'<line x1="20" y1="12" x2="4" y2="12"/><polyline points="10 6 4 12 10 18"/>',
  comment2:'<path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-9l-5 4v-4H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="12.5" x2="13" y2="12.5"/>',
  sharear:'<path d="M14 5l7 7-7 7v-4c-5 0-8 1.5-11 5 1-5 4-9.5 11-10.5z"/>',
  repost:'<polyline points="17 2 20 5 17 8"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><polyline points="7 22 4 19 7 16"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',
  reelnav:'<rect x="3" y="3" width="18" height="18" rx="5"/><polygon points="10 8.5 15.5 12 10 15.5" fill="currentColor"/>',
  more2:'<line x1="5" y1="9" x2="19" y2="9"/><line x1="5" y1="15" x2="19" y2="15"/>',
  igsend:'<path d="M21.5 3 3 10.2l7.1 3 3 7.1z"/><line x1="21.5" y1="3" x2="10.1" y2="13.2"/>',
  remixc:'<path d="M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3"/><polyline points="18 3 18 7 14 7"/><polyline points="6 21 6 17 10 17"/><line x1="12" y1="9" x2="12" y2="15"/><line x1="9" y1="12" x2="15" y2="12"/>'
};
function ic(n,cls=''){return `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||''}</svg>`}
function fillIcons(r=document){$$('[data-ic]',r).forEach(el=>{if(!el.dataset.done){el.insertAdjacentHTML('afterbegin',ic(el.dataset.ic));el.dataset.done=1}})}

/* parody app icons (no real logos) */
const APPIC={
  talk:`<svg class="appic" viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="#ffe14d"/><path d="M20 9c-7.2 0-13 4.5-13 10.1 0 3.6 2.4 6.7 6 8.5l-1.3 4.8 5.4-3.5c1 .2 1.9.3 2.9.3 7.2 0 13-4.5 13-10.1S27.2 9 20 9z" fill="#3c1e1e"/><text x="20" y="23.3" font-size="9.5" font-weight="800" fill="#ffe14d" text-anchor="middle" font-family="sans-serif">꺄톡</text></svg>`,
  tube:`<svg class="appic" viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="#fff"/><rect x="6" y="11" width="28" height="19" rx="6" fill="#f2203a"/><polygon points="17 15.5 25 20.5 17 25.5" fill="#fff"/></svg>`,
  insta:`<svg class="appic" viewBox="0 0 40 40"><defs><linearGradient id="igg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ffb347"/><stop offset=".45" stop-color="#ff3d7f"/><stop offset="1" stop-color="#7a4dff"/></linearGradient></defs><rect width="40" height="40" rx="9" fill="url(#igg)"/><path d="M20 30.5l-1.3-1.2C13.5 24.6 10 21.5 10 17.6 10 14.5 12.4 12 15.5 12c1.8 0 3.4.8 4.5 2.1 1.1-1.3 2.7-2.1 4.5-2.1 3.1 0 5.5 2.5 5.5 5.6 0 3.9-3.5 7-8.7 11.7z" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="29.5" cy="10.5" r="2" fill="#fff"/></svg>`,
  shop:`<svg class="appic" viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="#fff"/><path d="M9 25c0-7 5-12 11-12s11 5 11 12v2H9z" fill="#e8a33d"/><path d="M12 25c0-5 3.6-9 8-9s8 4 8 9" fill="none" stroke="#b86b14" stroke-width="1.6"/><text x="20" y="35" font-size="7.5" font-weight="800" fill="#c2410c" text-anchor="middle" font-family="sans-serif">쿠빵</text></svg>`,
  camera:`<svg class="appic" viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="#d9dbe0"/><rect x="7" y="13" width="26" height="17" rx="4" fill="#3a3d44"/><rect x="14" y="10" width="12" height="5" rx="2" fill="#3a3d44"/><circle cx="20" cy="21.5" r="5.5" fill="#9aa3b2" stroke="#d9dbe0" stroke-width="2"/></svg>`,
  photos:`<svg class="appic" viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="#fff"/>${['#ff9f0a','#ffd60a','#34c759','#30b0c7','#007aff','#af52de','#ff2d55','#ff3b30'].map((c,i)=>`<ellipse cx="20" cy="12.5" rx="4" ry="7.5" fill="${c}" opacity=".85" transform="rotate(${i*45} 20 20)"/>`).join('')}</svg>`,
  memo:`<svg class="appic" viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="#fff"/><rect width="40" height="11" rx="0" fill="#ffd34d"/><g stroke="#d8d8d8" stroke-width="1.4"><line x1="6" y1="18" x2="34" y2="18"/><line x1="6" y1="24" x2="34" y2="24"/><line x1="6" y1="30" x2="34" y2="30"/></g></svg>`,
  settings:`<svg class="appic" viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="#8e8e93"/><circle cx="20" cy="20" r="10" fill="none" stroke="#e5e5ea" stroke-width="5" stroke-dasharray="3.2 2.1"/><circle cx="20" cy="20" r="6.5" fill="#e5e5ea"/><circle cx="20" cy="20" r="3" fill="#8e8e93"/></svg>`,
  clock:`<svg class="appic" viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="#111"/><circle cx="20" cy="20" r="13" fill="#fff"/><path d="M20 11v9l6 4" stroke="#111" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`,
  weather:`<svg class="appic" viewBox="0 0 40 40"><defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a8dff"/><stop offset="1" stop-color="#7fc4ff"/></linearGradient></defs><rect width="40" height="40" rx="9" fill="url(#wg)"/><circle cx="16" cy="16" r="6" fill="#ffd34d"/><path d="M13 29a5 5 0 0 1 1-9.9 7 7 0 0 1 13 2.4A4 4 0 0 1 27 29z" fill="#fff"/></svg>`,
  map:`<svg class="appic" viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="#e9f1e3"/><path d="M0 26 40 14" stroke="#fff" stroke-width="5"/><path d="M14 0v40" stroke="#ffd34d" stroke-width="4"/><path d="M27 10a5 5 0 0 0-5 5c0 4 5 9 5 9s5-5 5-9a5 5 0 0 0-5-5z" fill="#ff3b30"/></svg>`,
  music:`<svg class="appic" viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="#fc3c44"/><path d="M17 27V13l11-2.5v13" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="14.5" cy="27" r="3" fill="#fff"/><circle cx="25.5" cy="24" r="3" fill="#fff"/></svg>`,
  phone:`<svg class="appic" viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="#34c759"/><path transform="translate(8 8)" fill="#fff" d="M6.6 3h3l1.5 4.5-2 1.3a12 12 0 0 0 6 6l1.3-2L21 14.4v3A2.6 2.6 0 0 1 18.4 20 15.4 15.4 0 0 1 4 5.6 2.6 2.6 0 0 1 6.6 3z"/></svg>`,
  safari:`<svg class="appic" viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="#fff"/><circle cx="20" cy="20" r="14" fill="#1e90ff"/><polygon points="20 9 23 20 20 31 17 20" fill="#fff" transform="rotate(45 20 20)"/><polygon points="20 9 23 20 17 20" fill="#ff3b30" transform="rotate(45 20 20)"/></svg>`
};
const APPCOL={talk:'#ffe14d',tube:'#fff',insta:'#ff3d7f',shop:'#fff'};

/* ================= layout / fullscreen ================= */
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
const fsAble=()=>!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen);
async function enterFS(){
  if(fsEl()||!fsAble())return false;
  try{const el=document.documentElement;const p=el.requestFullscreen?el.requestFullscreen({navigationUI:'hide'}):el.webkitRequestFullscreen();if(p&&p.then)await p;
    try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('portrait').catch(()=>{})}catch(e){}
    return true}catch(e){return false}
}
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
  root.style.setProperty('--tile',Math.floor((scrW()-4)/3)+'px');
  onResize.forEach(f=>{try{f()}catch(e){}});
}
function scrW(){return $('#screen').clientWidth} function scrH(){return $('#screen').clientHeight}
function cssPx(n){return parseFloat(getComputedStyle(root).getPropertyValue(n))||0}
function sbH(){return parseFloat(getComputedStyle($('#sbar')).height)||0}
function sbClock(){const d=new Date();$('#sb-time').textContent=d.getHours()+':'+String(d.getMinutes()).padStart(2,'0');const lt=$('#lk-time');if(lt)lt.textContent=d.getHours()+':'+String(d.getMinutes()).padStart(2,'0');const ld=$('#lk-date');if(ld)ld.textContent=`${d.getMonth()+1}월 ${d.getDate()}일 ${'일월화수목금토'[d.getDay()]}요일`}
function krTime(){const d=new Date();const h=d.getHours();return (h<12?'오전 ':'오후 ')+((h%12)||12)+':'+String(d.getMinutes()).padStart(2,'0')}
function krDate(){const d=new Date();return `${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일 ${'일월화수목금토'[d.getDay()]}요일`}
/* element rect in screen coordinates (unscaled) */
function rectIn(el){const R=$('#screen').getBoundingClientRect(),k=R.width/scrW()||1,r=el.getBoundingClientRect();return{x:(r.left-R.left)/k,y:(r.top-R.top)/k,w:r.width/k,h:r.height/k}}

/* ================= screens ================= */
let CUR='';
const PAN_SCR=['s-shorts','s-reels','s-explore','s-igfollow','s-igsaved'];
function show(id,anim){CUR=id;root.classList.toggle('pan',PAN_SCR.includes(id));$$('.scr').forEach(s=>{const on=s.id===id;s.classList.toggle('on',on);if(on&&anim){s.classList.remove('enter');void s.offsetWidth;s.classList.add('enter')}});
  const el=$('#'+id);root.style.setProperty('--sbc',el&&el.dataset.sb==='dark'?'#111':'#fff')}
function flash(op=.85){$('#flash').animate([{opacity:op},{opacity:0}],{duration:450,easing:'ease-out'})}
async function shutter(){SFX.shutter();$('#shot').animate([{opacity:0},{opacity:.95,offset:.15},{opacity:0}],{duration:520,easing:'ease-out'});$('#screen').animate([{transform:'scale(1)'},{transform:'scale(.97)'},{transform:'scale(1)'}],{duration:420});await w(600)}

/* frame loop + 2-frame pixel animation for the drawn stage art */
const LOOPS=new Map();
function loopOn(k,fn){LOOPS.set(k,fn)} function loopOff(k){LOOPS.delete(k)}
(function raf(t){LOOPS.forEach(fn=>{try{fn(t)}catch(e){console.error(e)}});requestAnimationFrame(raf)})(0);
let PA_F=0;setInterval(()=>{PA_F^=1;$$('img[data-pa]').forEach(im=>{const [a,b]=im.dataset.pa.split(',');const s=A(PA_F?b:a);if(s&&im.getAttribute('src')!==s)im.src=s})},430);
function paImg(a='hd_a',b='hd_b',cls='ph-anim'){return `<img class="${cls}" data-pa="${a},${b}" src="${A(a)}" alt="">`}
const LOADER='<div class="ld" aria-hidden="true"></div>';
/* Santa-Karina Shorts used across the game (official YouTube thumbnails/embeds only; nothing is copied) */
const K_IDS=['nF2bdoREH2g','iaHM7l8_b50','6CCAKRUlY00','lt5DJ4Ws-7w','DKgukrnk3qg','S4kqs1TN3R8','qlKejoC9C-w','ZGgtYCWAa9c','m7wq9l-GkKg','-d19xibi_wA','QebEioDqkB4','qIRdGt_LvVQ'];
const ytThumb=(id,k='oardefault')=>`https://i.ytimg.com/vi/${id}/${k}.jpg`;
function thumbImg(id,attrs=''){return `<img src="${ytThumb(id)}" data-yt="${id}" onerror="ytThumbErr(this)" onload="ytThumbOk(this)" referrerpolicy="no-referrer" alt="" ${attrs}>`}
function ytThumbErr(im){const nx={oardefault:'hq720',hq720:'hqdefault'}[im.dataset.st||'oardefault'];if(nx){im.dataset.st=nx;im.src=ytThumb(im.dataset.yt,nx)}else{im.onerror=im.onload=null;im.src='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'}}
function ytThumbOk(im){if(im.naturalWidth===120&&im.naturalHeight===90)ytThumbErr(im)}
/* real title / channel of a video, looked up at play time (oEmbed) */
const YTMETA={};
function ytMeta(id){if(YTMETA[id])return YTMETA[id];const u='https://www.youtube.com/shorts/'+id;
  return YTMETA[id]=(async()=>{for(const ep of ['https://www.youtube.com/oembed?format=json&url=','https://noembed.com/embed?url=']){
    try{const r=await fetch(ep+encodeURIComponent(u));if(!r.ok)continue;const d=await r.json();if(d&&d.title){const h=(d.author_url||'').match(/@[^/?#]+/);return{title:d.title,ch:h?decodeURIComponent(h[0]):d.author_name}}}catch(e){}}return null})()}

/* ================= audio (WebAudio synth only, no audio files) ================= */
const AU={ctx:null,master:null,bgmIn:null,lp:null,hp:null,crush:null,bgmOut:null,on:false,timer:null,mode:'clean',ring:null};
function ac(){
  if(!AU.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
    const c=AU.ctx=new C();AU.master=c.createGain();AU.master.gain.value=.9;AU.master.connect(c.destination);
    AU.bgmIn=c.createGain();AU.bgmIn.gain.value=0;
    AU.hp=c.createBiquadFilter();AU.hp.type='highpass';AU.hp.frequency.value=20;
    AU.lp=c.createBiquadFilter();AU.lp.type='lowpass';AU.lp.frequency.value=18000;
    AU.crush=c.createWaveShaper();AU.bgmOut=c.createGain();AU.bgmOut.gain.value=.5;
    AU.bgmIn.connect(AU.hp);AU.hp.connect(AU.lp);AU.lp.connect(AU.crush);AU.crush.connect(AU.bgmOut);AU.bgmOut.connect(AU.master)}
  if(AU.ctx.state==='suspended')AU.ctx.resume().catch(()=>{});
  return AU.ctx;
}
function tone(f,d,o={}){const c=ac();if(!c)return;const t=c.currentTime+Math.max(0,o.at||0);const os=c.createOscillator(),g=c.createGain();os.type=o.type||'square';os.frequency.setValueAtTime(f,t);if(o.detune)os.detune.setValueAtTime(o.detune,t);if(o.slide)os.frequency.exponentialRampToValueAtTime(Math.max(30,f+o.slide),t+d);const v=o.vol==null?.07:o.vol;
  if(o.att){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+o.att)}else g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);os.connect(g);g.connect(o.dest||AU.master);os.start(t);os.stop(t+d+.03)}
let NB=null;function noise(d,o={}){const c=ac();if(!c)return;if(!NB){NB=c.createBuffer(1,c.sampleRate*.5,c.sampleRate);const a=NB.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
  const t=c.currentTime+Math.max(0,o.at||0);const s=c.createBufferSource();s.buffer=NB;const f=c.createBiquadFilter();f.type=o.lp?'lowpass':'highpass';f.frequency.value=o.lp||o.hp||800;const g=c.createGain();g.gain.setValueAtTime(o.vol||.1,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(o.dest||AU.master);s.start(t);s.stop(t+d+.02)}
const SFX={
  noti(){tone(1318.5,.13,{type:'sine',vol:.16});tone(1760,.22,{type:'sine',vol:.14,at:.11})},
  kakao(){tone(1568,.09,{type:'sine',vol:.13});tone(2093,.16,{type:'sine',vol:.11,at:.08})},
  dm(){tone(988,.1,{type:'sine',vol:.13});tone(1318.5,.18,{type:'sine',vol:.11,at:.09})},
  key(){tone(1900+Math.random()*300,.018,{type:'triangle',vol:.03});noise(.02,{vol:.03,hp:3000})},
  tap(){tone(720,.04,{vol:.04})},
  send(){tone(560,.07,{type:'sine',vol:.07,slide:500})},
  pop(){tone(880,.05,{type:'sine',vol:.07,slide:300})},
  like(){tone(640,.08,{type:'sine',vol:.13,slide:640});tone(1280,.12,{type:'sine',vol:.08,at:.06})},
  del(){noise(.14,{vol:.1,hp:1800});tone(520,.1,{type:'triangle',vol:.06,slide:-320})},
  bad(){tone(240,.25,{type:'sawtooth',vol:.06,slide:-140})},
  swoosh(){noise(.25,{vol:.05,hp:1200})},
  shutter(){noise(.05,{vol:.25,hp:1500});noise(.09,{vol:.18,hp:900,at:.07});tone(180,.04,{vol:.05,at:.07})},
  unlock(){tone(1200,.04,{type:'sine',vol:.06});tone(1600,.05,{type:'sine',vol:.05,at:.04})},
  lock(){tone(400,.05,{vol:.08});noise(.04,{vol:.08,hp:500})}
};
/* original ringtone (not any real phone's) */
function ringStart(){ringStop();const c=ac();if(!c)return;const seq=[76,83,88,83,79,83,88,91];let n=0;
  const play=()=>{seq.forEach((m,i)=>{const f=440*Math.pow(2,(m-69)/12);tone(f,.22,{type:'sine',vol:.16,at:i*.13});tone(f*2,.1,{type:'triangle',vol:.03,at:i*.13})});vib([400,200,400]);n++};
  play();AU.ring=setInterval(play,2100)}
function ringStop(){clearInterval(AU.ring);AU.ring=null;vib(0)}

/* ================= BGM: an ORIGINAL chiptune (own melody, ~122bpm, A minor) =================
   Mood/tempo only loosely inspired by the clip; no melody from any real song. */
const SONG=(()=>{const N=s=>{const m=s.match(/^([A-G])(#?)(\d)$/);return {C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]?1:0)+12*(+m[3]+1)};
  const lead=[[0,'E5',2],[2,'A5',2],[4,'C6',3],[7,'B5',1],[8,'A5',2],[10,'E5',2],[12,'G5',4],
    [16,'F5',2],[18,'A5',2],[20,'C6',2],[22,'A5',2],[24,'G5',3],[27,'F5',1],[28,'E5',4],
    [32,'E5',2],[34,'G5',2],[36,'C6',3],[39,'D6',1],[40,'E6',4],[44,'D6',2],[46,'C6',2],
    [48,'B5',3],[51,'A5',1],[52,'G5',4],[56,'D5',2],[58,'G5',2],[60,'B5',4],
    [64,'C6',2],[66,'B5',2],[68,'A5',2],[70,'E5',2],[72,'A5',3],[75,'B5',1],[76,'C6',4],
    [80,'A5',2],[82,'C6',2],[84,'F6',4],[88,'E6',2],[90,'C6',2],[92,'A5',4],
    [96,'D6',3],[99,'C6',1],[100,'A5',2],[102,'F5',2],[104,'D5',2],[106,'F5',2],[108,'A5',4],
    [112,'G#5',2],[114,'B5',2],[116,'E6',4],[120,'D6',2],[122,'B5',2],[124,'G#5',4]].map(([p,n,d])=>({p,n:N(n),d,ch:'lead'}));
  const chords=[['A2',[0,3,7]],['F2',[0,4,7]],['C3',[0,4,7]],['G2',[0,4,7]],['A2',[0,3,7]],['F2',[0,4,7]],['D3',[0,3,7]],['E2',[0,4,7]]];
  const ev=[...lead];
  chords.forEach(([r,iv],b)=>{const R=N(r);for(let s=0;s<16;s+=2)ev.push({p:b*16+s,n:R+((s/2)%2?12:0),d:2,ch:'bass'});
    for(let s=0;s<16;s++)ev.push({p:b*16+s,n:R+24+iv[s%3]+(s%6>2?12:0),d:1,ch:'arp'});
    [0,6,8].forEach(s=>ev.push({p:b*16+s,ch:'kick'}));[4,12].forEach(s=>ev.push({p:b*16+s,ch:'snare'}));for(let s=2;s<16;s+=4)ev.push({p:b*16+s,ch:'hat'})});
  ev.sort((a,b)=>a.p-b.p);return{ev,len:128,bpm:122}})();
const BGM_MODES={
  clean:{lp:16000,hp:20,crush:0,speed:1,warble:0,gain:.5},
  phone:{lp:2800,hp:650,crush:0,speed:1.08,warble:0,gain:.85},   /* phase 2: tinny phone speaker, a bit faster */
  tape:{lp:4200,hp:140,crush:1,speed:1,warble:38,gain:.6}        /* phase 3: tape warble + bitcrush glitch */
};
function crushCurve(){const n=1024,a=new Float32Array(n);for(let i=0;i<n;i++){const x=i/(n-1)*2-1;a[i]=Math.round(x*7)/7}return a}
function bgmMode(m){const c=ac();if(!c)return;AU.mode=m;const M=BGM_MODES[m];const t=c.currentTime;
  AU.lp.frequency.setTargetAtTime(M.lp,t,.08);AU.hp.frequency.setTargetAtTime(M.hp,t,.08);AU.crush.curve=M.crush?crushCurve():null;AU.bgmOut.gain.setTargetAtTime(M.gain,t,.1)}
function bgmStart(mode='clean'){const c=ac();if(!c)return;bgmMode(mode);AU.bgmIn.gain.setTargetAtTime(1,c.currentTime,.3);if(AU.on)return;AU.on=true;
  let i=0,base=c.currentTime+.1,stepT=()=>60/SONG.bpm/4/BGM_MODES[AU.mode].speed;let lastBar=-1,stutter=0;
  AU.timer=setInterval(()=>{if(!AU.on)return;const st=stepT();
    for(let guard=0;guard<64;guard++){const e=SONG.ev[i];const t=base+e.p*st;if(t>c.currentTime+.3)break;
      const at=t-c.currentTime;const M=BGM_MODES[AU.mode];
      if(at>-.03){const det=M.warble?Math.sin(t*2*Math.PI*.55)*M.warble+(Math.random()-.5)*8:0;const dest=AU.bgmIn;
        const hz=e.n!=null?440*Math.pow(2,(e.n-69)/12):0;
        if(e.ch==='lead')tone(hz,e.d*st*.9,{type:'square',vol:.05,dest,at,detune:det,att:.005});
        else if(e.ch==='bass')tone(hz,e.d*st*.85,{type:'triangle',vol:.13,dest,at,detune:det});
        else if(e.ch==='arp')tone(hz,st*.7,{type:'square',vol:.016,dest,at,detune:det});
        else if(e.ch==='kick')tone(150,.12,{type:'sine',vol:.22,slide:-110,dest,at});
        else if(e.ch==='snare')noise(.11,{vol:.09,hp:1500,dest,at});
        else if(e.ch==='hat')noise(.03,{vol:.035,hp:7000,dest,at});
        /* tape glitch: once in a while repeat a 16th like a skipping tape */
        if(M.crush&&e.ch==='lead'&&Math.random()<.12){for(let k=1;k<=2;k++)tone(hz,st*.4,{type:'square',vol:.04,dest,at:at+k*st*.5,detune:det-40*k})}}
      i++;if(i>=SONG.ev.length){i=0;base+=SONG.len*st}}},40)}
function bgmStop(){if(!AU.ctx)return;AU.bgmIn.gain.setTargetAtTime(0,AU.ctx.currentTime,.15);setTimeout(()=>{if(AU.bgmIn.gain.value<.05){AU.on=false;clearInterval(AU.timer)}},700)}

/* ================= girlfriend avatar (tiny pixel sprite, generic) ================= */
const PAL={W:'#ffffff',K:'#2b2238',S:'#ffd7ba',E:'#1d1427',P:'#ff8fab',M:'#c9184a',H:'#6b3e26',G:'#f4a6c0',N:'#264653',A:'#ff4d6d'};
const GF_ROWS=[".....HHHHHHH......","...HHHHHHHHHHH....","..HHHHHHHHHHHHH...","..HHHHHHHHHHHHH...","..HHHSSSSSSSHHH...","..HHSSSSSSSSSHH...","..HHSSESSSESSHH...","..HHSSSSSSSSSHH...","..HHSPSSSSSPSHH...","..HHSSSSMSSSSHH...","..HHHSSSSSSSHHH...","..HHH..SSS..HHH...","..HH.GGGGGGG.HH...","..H.GGGGGGGGG.H...","...GGGSSSSSGGG....","...GGGGGGGGGGG...."];
const GF_FACE={neutral:{},angry:{5:"..HHSESSSSSESHH...",8:"..HHAASSSSSAAHH...",9:"..HHSSSMMMSSSHH..."},happy:{6:"..HHSSPSSSPSSHH...",9:"..HHSSMSSSMSSHH...",10:"..HHHSSMMMSSHHH..."}};
const AVC={};
/* her profile picture: a soft pastel picture with the phone's own bunny emoji (no pixel art) */
function gfAvatar(){if(AVC.p)return AVC.p;const cv=document.createElement('canvas');cv.width=cv.height=160;const c=cv.getContext('2d');
  const g=c.createLinearGradient(0,0,160,160);g.addColorStop(0,'#ffe3ec');g.addColorStop(1,'#f7b6c8');c.fillStyle=g;c.fillRect(0,0,160,160);
  c.fillStyle='rgba(255,255,255,.55)';[[30,40,18],[128,30,12],[120,128,20],[24,130,10]].forEach(([x,y,r])=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()});
  c.font='92px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('🐰',80,88);
  return AVC.p=cv.toDataURL()}

/* ================= notification banners (diegetic) ================= */
const APPNAME={talk:'꺄톡',insta:'인싸그램',tube:'너튜브',shop:'쿠빵'};
const Noti={
  push(app,title,body,onTap,o={}){const wrap=$('#noti-wrap');const el=document.createElement('button');el.className='noti';
    el.innerHTML=`${APPIC[app]||''}<div class="m"><div class="h"><span></span><em>지금</em></div><div class="b"></div></div>`;
    el.querySelector('.h span').textContent=title;el.querySelector('.b').textContent=body;
    el.addEventListener('click',e=>{e.stopPropagation();SFX.tap();Noti.clear();onTap&&onTap()});
    wrap.appendChild(el);const list=[...wrap.children].filter(x=>!x.classList.contains('gone'));
    list.forEach((x,i)=>{const d=list.length-1-i;x.classList.toggle('back',d===1);if(d>1)x.remove()});
    requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('in')));
    (app==='insta'?SFX.dm:app==='talk'?SFX.kakao:SFX.noti)();vib(30);
    if(!o.stay)setTimeout(()=>{if(el.isConnected&&!el.classList.contains('gone')&&wrap.lastElementChild===el)Noti.dismiss(el)},o.ms||4200);
    return el},
  dismiss(el){el.classList.add('gone');el.classList.remove('in','back');setTimeout(()=>el.remove(),500)},
  clear(){$$('#noti-wrap .noti').forEach(n=>Noti.dismiss(n))}
};
/* app-native toast */
function igToast(t,el='#ntoast',ms=1900){const x=$(el);x.textContent=t;x.classList.add('on');clearTimeout(x._t);x._t=setTimeout(()=>x.classList.remove('on'),ms)}

/* ================= official YouTube embed (postMessage widget API) =================
   Never overlapped, never hidden while playing, never filtered. Falls back to drawn pixel art. */
const YTP_ALL=new Set();let YTUID=1;
addEventListener('message',e=>{if(!/youtube/.test(e.origin||''))return;let d;try{d=typeof e.data==='string'?JSON.parse(e.data):e.data}catch(x){return}
  if(!d||!d.event)return;for(const p of YTP_ALL){if(p.ifr&&e.source===p.ifr.contentWindow){p._msg(d);break}}});
const SOUND={want:false};
class YTP{
  constructor(box,o){this.box=box;this.o=o;this.ok=false;this.dead=false;this.state=-1;this.t=null;this.uid=YTUID++;
    const f=document.createElement('iframe');const org=(location.origin&&location.origin!=='null')?'&origin='+encodeURIComponent(location.origin):'';
    f.src=`https://www.youtube-nocookie.com/embed/${o.id}?autoplay=1&mute=1&playsinline=1&controls=${o.controls?1:0}&rel=0&enablejsapi=1&iv_load_policy=3&fs=0&disablekb=1${o.start?'&start='+o.start:''}${org}&widgetid=${this.uid}`;
    f.allow='autoplay; encrypted-media; picture-in-picture';f.title=o.title||'YouTube 동영상';f.setAttribute('referrerpolicy','strict-origin-when-cross-origin');f.style.opacity=0;
    box.appendChild(f);this.ifr=f;YTP_ALL.add(this);
    const ping=()=>{try{f.contentWindow.postMessage(JSON.stringify({event:'listening',id:this.uid,channel:'widget'}),'*')}catch(e){}};
    f.addEventListener('load',()=>{[0,400,1000,2000,3500,5500].forEach(d=>setTimeout(()=>{if(!this.ok&&!this.dead)ping()},d))});
    this.to=setTimeout(()=>{if(!this.ok)this.fail()},o.timeout||9000)}
  _msg(d){if(this.dead)return;if(d.event==='onError'){this.fail();return}
    const info=d.info||{};
    if(!this.ok&&(d.event==='onReady'||d.event==='initialDelivery'||d.event==='infoDelivery')){this.ok=true;clearTimeout(this.to);this.ifr.style.opacity=1;this.cmd('playVideo');
      if(this.o.sound&&SOUND.want)this.trySound();this.o.onReady&&this.o.onReady(this)}
    if(typeof info.playerState==='number')this.state=info.playerState;
    if(d.event==='onStateChange'&&typeof d.info==='number')this.state=d.info;
    if(typeof info.duration==='number'&&info.duration>0)this.dur=info.duration;
    if(typeof info.currentTime==='number'){this.t=info.currentTime;const o=this.o;
      if(o.end&&this.t>=o.end-.2){this.cmd('seekTo',[o.start||0,true])}}
    if(this.state===0){this.cmd('seekTo',[this.o.start||0,true]);this.cmd('playVideo')}
    if(typeof info.muted==='boolean')this.muted=info.muted}
  trySound(){this.cmd('unMute');this.cmd('setVolume',[100]);this.cmd('playVideo');
    /* iOS refuses sound without a tap inside the player: if it paused itself, go back to muted playback */
    setTimeout(()=>{if(!this.dead&&this.state===2){this.cmd('mute');this.cmd('playVideo');this.o.onNoSound&&this.o.onNoSound()}},900)}
  mute(){this.cmd('mute')}
  cmd(func,args=[]){try{this.ifr&&this.ifr.contentWindow.postMessage(JSON.stringify({event:'command',func,args,id:this.uid,channel:'widget'}),'*')}catch(e){}}
  fail(){if(this.dead)return;this.ok=false;this.destroy();this.failed=true;this.o.onFail&&this.o.onFail()}
  destroy(){this.dead=true;clearTimeout(this.to);try{this.cmd('pauseVideo')}catch(e){}if(this.ifr){this.ifr.remove();this.ifr=null}YTP_ALL.delete(this)}
}

/* vertical snap feed on native scrolling: the swipe follows the finger like the real apps, and a swipe that
   starts on the embedded player still works (the iframe passes the scroll on to the page; nothing covers it) */
function snapFeed(el,onPage){let t=null,cur=0;const ph=()=>el.clientHeight||scrH();
  const settle=()=>{const h=ph(),k=Math.round(el.scrollTop/h);if(Math.abs(el.scrollTop-k*h)>2)return;if(k!==cur){const d=k-cur;cur=k;onPage(k,d)}};
  el.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(settle,160)},{passive:true});
  if('onscrollend' in window)el.addEventListener('scrollend',()=>{clearTimeout(t);settle()});
  return{get k(){return cur},to(k,smooth=true){el.scrollTo({top:k*ph(),behavior:smooth?'smooth':'auto'})},set(k){cur=k;el.scrollTop=k*ph()},sync(){el.scrollTop=cur*ph()}}}

/* small round profile pictures for made-up accounts/channels: a gradient + one of the phone's own emoji */
function emoAv(e,c1='#e9e4f5',c2='#c9bfe6'){const k='av'+e+c1+c2;if(AVC[k])return AVC[k];const cv=document.createElement('canvas');cv.width=cv.height=96;const c=cv.getContext('2d');
  const g=c.createLinearGradient(0,0,96,96);g.addColorStop(0,c1);g.addColorStop(1,c2);c.fillStyle=g;c.fillRect(0,0,96,96);
  c.font='54px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(e,48,53);return AVC[k]=cv.toDataURL()}

/* end-of-game numbers (never shown during play): filled by each phase's last, successful run */
const SC={reset(){Object.assign(this,{calls:0,ok1:0,n1:10,c2:0,c3:0,t2:0,t3:0,likes:0,gfUnf:0,inno:0})}};SC.reset();
