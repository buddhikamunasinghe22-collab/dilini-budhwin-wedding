(function(){
const C=window.CONFIG,$=id=>document.getElementById(id),q=new URLSearchParams(location.search);
const guest={to:(q.get('to')||'').trim().slice(0,80),group:(q.get('group')||'').toLowerCase(),count:parseInt(q.get('count'),10)||0};
if(!['individual','couple','family','group'].includes(guest.group))guest.group=guest.to?'individual':'none';
let lang=(q.get('lang')||C.defaultLang)==='si'?'si':'en';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ss=k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},sv=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}};
const set=(id,t)=>{const e=$(id);if(e)e.textContent=t};
function name(){let n=guest.to;if(guest.group==='family')n=n.replace(/^the\s+/i,'');return n}
function render(){
  const T=C.text[lang];document.documentElement.lang=lang;document.body.classList.toggle('si',lang==='si');
  set('g-title',T.title);set('g-o1',T.open1);set('g-o2',T.open2);set('g-ask',T.ask);set('g-music',T.withMusic);set('g-silent',T.silent);$('gt').textContent=T.title;
  set('h-title',T.title);set('h-tag',T.tag);set('h-intro',T.intro);
  const st=$('story');st.innerHTML='';
  T.chapters.forEach((c,i)=>{const s=document.createElement('section');s.className='reveal chap'+(i%2?' rev':'');
    let ph='';const p=C.photos;
    if(c.img){ph='<div class="ph">'+[c.img,c.img2].filter(Boolean).map(k=>`<figure class="frame"><img src="${p[k]}" loading="lazy" alt="${c.alt}"></figure>`).join('')+'</div>'}
    else ph='<div class="ph"><div class="orn" aria-hidden="true">✦</div></div>';
    s.innerHTML=ph+`<div><p class="eyebrow"></p><h2></h2><p></p></div>`;
    s.querySelector('.eyebrow').textContent=c.k;s.querySelector('h2').textContent=c.h;s.querySelector('div:last-child p:last-child').textContent=c.t;st.appendChild(s)});
  set('p-k',T.pk);set('p-h',T.ph);set('p-t',T.pt);
  [['p-img','proposal'],['p-d1','day1'],['p-d2','day2']].forEach(([i,k])=>{const e=$(i);if(!e.getAttribute('src'))e.src=C.photos[k];e.alt=T.palt});
  set('f-k',T.fk);set('f-h',T.fh);set('f-t',T.ft);set('f-now',T.now);set('i-next',T.next);
  const n=name();set('i-dear',n?T.dear.replace('{n}',n):T.noGuest);set('i-text',T.inv[guest.group]);
  const c=guest.count;set('i-seats',c>0?(c===1?T.seats[1]:T.seats.n.replace('{c}',c)):'');
  set('d-h',T.dh);set('d-cer',T.cer);set('d-cerT',T.cerT);set('d-rec',T.rec);set('d-recT',T.recT);
  const rows=[[T.date,C.weddingDate||T.tba],[T.time,[C.ceremonyTime,C.receptionTime].filter(Boolean).join(' · ')||T.tba],[T.dress,C.dressCode||T.tba],[T.deadline,C.rsvpDeadline||T.tba]];if(C.contact)rows.push([T.contact,C.contact]);
  const dl=$('d-list');dl.innerHTML='';rows.forEach(r=>{const a=document.createElement('dt'),b=document.createElement('dd');a.textContent=r[0];b.textContent=r[1];dl.append(a,b)});
  set('v-h',T.loc);set('v-place',C.venue+' · '+C.place);const m=$('v-map');m.textContent=C.mapsUrl?T.map:T.mapSoon;C.mapsUrl?(m.href=C.mapsUrl,m.classList.remove('off')):(m.removeAttribute('href'),m.classList.add('off'));
  set('r-h',T.rsvp);set('r-t',T.rsvpT);
  const f=$('r-form'),w=$('r-wa'),who=n||(lang==='si'?'ආරාධිතයා':'a guest');
  f.textContent=T.form;w.textContent=T.wa;
  if(C.googleFormUrl){let u=C.googleFormUrl;if(C.googleFormEntryId&&n)u+=(u.includes('?')?'&':'?')+'usp=pp_url&'+encodeURIComponent(C.googleFormEntryId)+'='+encodeURIComponent(n);f.href=u;f.classList.remove('off')}else{f.removeAttribute('href');f.classList.add('off');f.textContent=T.form+' · '+T.soon}
  if(C.whatsappNumber){w.href='https://wa.me/'+C.whatsappNumber.replace(/\D/g,'')+'?text='+encodeURIComponent(T.waMsg.replace('{n}',who));w.classList.remove('off')}else{w.removeAttribute('href');w.classList.add('off');w.textContent=T.wa+' · '+T.soon}
  set('t1',T.thanks);set('t2',T.thanks2);set('t3',T.thanks3);set('t-love',T.love);set('cd-msg',T.cd);buildCd();
  document.querySelectorAll('.lg').forEach(b=>b.classList.toggle('on',b.dataset.l===lang));
  updMusicLabel();observe();
}
// countdown (Sri Lanka time, UTC+05:30)
let cdT;function buildCd(){clearInterval(cdT);const box=$('cd'),T=C.text[lang];
  if(!C.weddingDate){box.innerHTML='';set('cd-msg',T.cd);return}
  const target=new Date(C.weddingDate+'T'+(/^\d\d:\d\d$/.test(C.weddingTime||'')?C.weddingTime:'00:00')+':00+05:30').getTime();
  if(isNaN(target)){box.innerHTML='';return}box.innerHTML=T.units.map(u=>`<div><b>0</b><small>${u}</small></div>`).join('');
  const tick=()=>{let d=Math.max(0,target-Date.now())/1000,v=[Math.floor(d/86400),Math.floor(d%86400/3600),Math.floor(d%3600/60),Math.floor(d%60)];box.querySelectorAll('b').forEach((b,i)=>b.textContent=String(v[i]).padStart(2,'0'))};tick();cdT=setInterval(tick,1000)}
// reveal
let io;function observe(){if(io)io.disconnect();const els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)||reduce){els.forEach(e=>e.classList.add('in'));return}
  io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});els.forEach(e=>io.observe(e))}
// music
const aud=$('aud');let musicOK=true;
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),3000)}
function updMusicLabel(){const T=C.text[lang],p=!aud.paused;$('mbtn').classList.toggle('play',p);$('mbtn').setAttribute('aria-pressed',p);set('mlabel',musicOK?(p?T.musicOn:T.musicOff):T.noMusic);$('top').setAttribute('aria-label',T.top)}
function playMusic(){if(!aud.src)aud.src=C.musicFile;return aud.play().then(()=>{sv('music','on');updMusicLabel()}).catch(()=>{musicOK=false;sv('music','off');updMusicLabel();toast(C.text[lang].noMusic)})}
aud.addEventListener('error',()=>{musicOK=false;updMusicLabel()});
$('mbtn').onclick=()=>{if(aud.paused){playMusic()}else{aud.pause();sv('music','off');updMusicLabel()}};
function enter(withMusic){$('gate').hidden=true;$('main').hidden=false;$('dock').hidden=false;sv('entered','1');render();scrollTo(0,0);if(withMusic)playMusic();fxStart()}
$('g-music').onclick=()=>enter(true);$('g-silent').onclick=()=>enter(false);
document.querySelectorAll('.lg').forEach(b=>b.onclick=()=>{lang=b.dataset.l;const u=new URL(location);u.searchParams.set('lang',lang);history.replaceState(null,'',u);render()});
$('top').onclick=()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'});
// particles: hearts, sparkles, petals (light, canvas)
let fxOn=false;function fxStart(){if(reduce||fxOn)return;fxOn=true;const cv=$('fx'),x=cv.getContext('2d');let W,H;const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};rs();addEventListener('resize',rs);
  const N=innerWidth<600?14:24,ps=[];const mk=(init)=>{const r=Math.random(),t=r<.3?'h':r<.7?'s':'p';return{t,x:Math.random()*W,y:init?Math.random()*H:H+20,s:t==='h'?6+Math.random()*8:2+Math.random()*4,v:.2+Math.random()*.5,a:.15+Math.random()*.35,ph:Math.random()*6,c:t==='p'?'#F3E9D2':t==='h'?(Math.random()<.2?'#E8C9C0':'#D9BE8C'):'#E6CB93'}};
  for(let i=0;i<N;i++)ps.push(mk(true));
  function heart(s){x.beginPath();x.moveTo(0,s*.3);x.bezierCurveTo(-s,-s*.5,-s*.4,-s,0,-s*.35);x.bezierCurveTo(s*.4,-s,s,-s*.5,0,s*.3);x.fill()}
  (function f(){if(document.hidden){requestAnimationFrame(f);return}x.clearRect(0,0,W,H);ps.forEach((p,i)=>{p.y-=p.v;p.ph+=.02;p.x+=Math.sin(p.ph)*.3;if(p.y<-20)ps[i]=mk(false);
    x.save();x.translate(p.x,p.y);x.globalAlpha=p.a*(p.t==='s'?.6+.4*Math.sin(p.ph*3):1);x.fillStyle=p.c;
    if(p.t==='h')heart(p.s);else if(p.t==='p'){x.rotate(p.ph);x.beginPath();x.ellipse(0,0,p.s*1.6,p.s*.8,0,0,6.3);x.fill()}else{x.beginPath();for(let k=0;k<4;k++){x.rotate(Math.PI/2);x.lineTo(0,-p.s*1.4);x.lineTo(p.s*.25,-p.s*.25)}x.fill()}
    x.restore()});requestAnimationFrame(f)})()}
// init
render();
if(ss('entered')){enter(ss('music')==='on')}
})();
