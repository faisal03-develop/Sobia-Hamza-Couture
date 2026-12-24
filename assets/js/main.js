// Page behaviour. Content comes from data.js, which loads first.
{
const $=i=>document.getElementById(i);
const photo=(...path)=>`assets/images/coats/${path.join('/')}.webp`;
const by=k=>COATS.find(c=>c.k===k);
const st={i:0,v:0,saved:[]};
// touch = phones, tablets and narrow windows. Everything gated on it leaves the desktop page alone
const touch=matchMedia('(max-width:1020px),(hover:none) and (pointer:coarse)'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n)),buzz=()=>{try{navigator.vibrate?.(8)}catch{}},frames=[];
try{st.saved=JSON.parse(localStorage.getItem('shc-coats')||'[]').filter(by)}catch{}

// ---- the rail
$('rail').innerHTML=COATS.map((c,i)=>`<div class="c" style="--x:${c.x}" data-v="0"><img class="f" src="${photo(c.k,'front')}" alt="${c.n}, front"><img class="v v1" data-s="${photo(c.k,'close-up')}" alt="${c.n}, close up"><img class="v v2" data-s="${photo(c.k,'back')}" alt="${c.n}, back"><button type="button" data-i="${i}" aria-label="Show ${c.n}"></button></div>`).join('');
const strips=[...$('rail').children],vb=[...$('turn').children];
const load=i=>strips[i].querySelectorAll('[data-s]').forEach(m=>{m.src=m.dataset.s;m.removeAttribute('data-s')});
function view(v){st.v=(v+3)%3;strips[st.i].dataset.v=st.v;vb.forEach((b,j)=>b.setAttribute('aria-pressed',j===st.v))}
function pull(i){strips.forEach((s,j)=>{s.classList.toggle('on',j===i);s.dataset.v=0});st.i=i;load(i);view(0);const c=COATS[i];$('cn').textContent=c.n;$('cd').textContent=c.d;$('cw').textContent=c.w;$('n').textContent=`${i+1} of ${COATS.length}`;mark();write()}
$('rail').onclick=e=>{const b=e.target.closest('[data-i]');if(b){pull(+b.dataset.i);vb[0].focus({preventScroll:true})}};
$('turn').onclick=e=>{const b=e.target.closest('button');if(b)view(+b.dataset.v)};
{let x0=null,done;$('rail').addEventListener('pointerdown',e=>{const s=e.target.closest('.c.on');if(s){x0=e.clientX;done=false;s.setPointerCapture(e.pointerId)}});
$('rail').addEventListener('pointermove',e=>{if(x0===null||touch.matches)return;const d=e.clientX-x0;if(Math.abs(d)>56){view(st.v+(d<0?1:-1));x0=e.clientX;done=true}});
const up=()=>{x0=null};$('rail').addEventListener('pointerup',up);$('rail').addEventListener('pointercancel',up)}
addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||!e.target.closest?.('#rail,#info')||!/^Arrow(Left|Right)$/.test(e.key))return;e.preventDefault();pull((st.i+(e.key==='ArrowRight'?1:COATS.length-1))%COATS.length)});

// ---- magnifying glass
const Z=2,lens=$('lens'),gl=$('glass'),gi=$('gi');let g={x:.5,y:.5};
function aim(x,y){g={x:Math.min(1,Math.max(0,x)),y:Math.min(1,Math.max(0,y))};const W=gl.clientWidth,H=gl.clientHeight,r=lens.offsetWidth/2,nw=gi.naturalWidth||1,nh=gi.naturalHeight||1,k=Math.max(W/nw,H/nh),iw=nw*k,ih=nh*k,ox=(W-iw)/2,oy=(H-ih)/2,X=g.x*W,Y=g.y*H;
 lens.style.transform=`translate(${X-r}px,${Y-r}px)`;lens.style.backgroundSize=`${iw*Z}px ${ih*Z}px`;const b=3;lens.style.backgroundPosition=`${r-b-(X-ox)*Z}px ${r-b-(Y-oy)*Z}px`}
$('work').innerHTML=WORK.map((w,i)=>`<button type="button" data-w="${i}"><b>${w.n}</b><span><i>${w.d}</i></span></button>`).join('');
let cur=0;function work(i){const w=WORK[i];cur=i;[...$('work').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));gi.onload=()=>aim(...w.a);gi.src=photo(w.s);gi.alt=w.n;lens.style.backgroundImage=`url(${photo(w.s)})`;if(gi.complete)aim(...w.a)}
$('work').onclick=e=>{const b=e.target.closest('button');if(b){held=false;p0=passed();work(+b.dataset.w)}};
const at=(e,up=0)=>{const r=gl.getBoundingClientRect(),y=e.clientY-r.top;aim((e.clientX-r.left)/r.width,(y-Math.min(up,Math.max(0,(r.height-y)*.6)))/r.height)};gl.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')at(e)});gl.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')at(e)});
// under a finger the glass rises clear of the fingertip; until it is touched, scrolling moves it
let held=false,p0=.5;
{let s=null;gl.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')s={x:e.clientX,y:e.clientY,on:false,up:0}});
gl.addEventListener('pointermove',e=>{if(!s||e.pointerType==='mouse')return;const dx=Math.abs(e.clientX-s.x),dy=Math.abs(e.clientY-s.y);if(!s.on&&(dx<6||dx<dy))return;s.on=held=true;s.up=Math.min(1,s.up+.1);at(e,s.up*lens.offsetHeight*.75)});
const end=()=>{s=null};gl.addEventListener('pointerup',end);gl.addEventListener('pointercancel',end);gl.addEventListener('click',e=>{if(e.pointerType!=='mouse'&&!held)at(e);held=true})}
const passed=()=>{const r=gl.getBoundingClientRect();return clamp((innerHeight-r.top)/(innerHeight+r.height))};
frames.push(()=>{const p=passed();if(held||p<=0||p>=1)return;const a=WORK[cur].a,d=p-p0;aim(a[0]+Math.sin(d*9)*.07,a[1]+d*.35)});
gl.onkeydown=e=>{const d={ArrowLeft:[-.04,0],ArrowRight:[.04,0],ArrowUp:[0,-.04],ArrowDown:[0,.04]}[e.key];if(d){e.preventDefault();aim(g.x+d[0],g.y+d[1])}};
const ro=new ResizeObserver(()=>aim(g.x,g.y));ro.observe(gl);

// ---- wedding days
$('dg').innerHTML=DAYS.map(([e,k,t,a,f])=>`<article><button class="im" type="button" data-go="${k}" data-ev="${e}" aria-label="See ${by(k).n}"><img loading="lazy" src="${photo(k,'day')}" alt=""></button><h3>${e}</h3><p><b>${t}.</b> ${a}</p><p><b>Brothers and father.</b> ${f}</p><button type="button" data-go="${k}" data-ev="${e}" style="text-align:left;margin-top:auto"><u>See ${by(k).n}</u></button></article>`).join('');
$('dg').onclick=e=>{const b=e.target.closest('[data-go]');if(b){$('f-event').value=b.dataset.ev;pull(COATS.findIndex(c=>c.k===b.dataset.go));$('coats').scrollIntoView()}};

// ---- shortlist
function mark(){const k=COATS[st.i].k,on=st.saved.includes(k);$('save').setAttribute('aria-pressed',on);$('save').textContent=on?'Saved':'Save';$('count').textContent=st.saved.length;try{localStorage.setItem('shc-coats',JSON.stringify(st.saved))}catch{}}
$('save').onclick=()=>{const k=COATS[st.i].k,i=st.saved.indexOf(k);i<0?st.saved.push(k):st.saved.splice(i,1);mark();write()};
function list(){$('ul').innerHTML=st.saved.length?st.saved.map(k=>`<li><img src="${photo(k,'front')}" alt=""><span>${by(k).n}</span><button type="button" data-rm="${k}" aria-label="Remove ${by(k).n}">Remove</button></li>`).join(''):'<li style="display:block">Nothing saved yet. Pull out a coat and press Save.</li>'}
$('short').onclick=()=>{list();$('sl').showModal()};$('ul').onclick=e=>{const b=e.target.closest('[data-rm]');if(b){st.saved=st.saved.filter(k=>k!==b.dataset.rm);mark();list();write()}};
$('slbook').onclick=()=>{$('sl').close();if(st.saved.length&&!st.saved.includes(COATS[st.i].k))pull(COATS.findIndex(c=>c.k===st.saved[0]));write();$('book').showModal()};

// ---- booking message
function write(){const n=$('f-name').value.trim(),d=$('f-date').value,c=COATS[st.i],also=st.saved.filter(k=>k!==c.k).map(k=>by(k).n),day=d?new Date(d+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}):'';
 const m=`Assalam o alaikum${n?', this is '+n:''}. I would like to book a fitting.\n\nCoat: ${c.n}\nEvent: ${$('f-event').value}${day?', '+day:''}\nFirst visit: ${$('f-visit').value.toLowerCase()}${also.length?'\nAlso shortlisted: '+also.join(', '):''}`;
 $('msg').textContent=m;$('wa').href=`https://wa.me/${PHONE}?text=${encodeURIComponent(m)}`}
$('book').oninput=write;document.querySelector('#book form').onsubmit=e=>e.preventDefault();
document.querySelectorAll('[data-book]').forEach(b=>b.onclick=()=>{write();$('book').showModal()});
document.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
$('copy').onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText($('msg').textContent)}catch{ok=false;const r=document.createRange();r.selectNodeContents($('msg'));const s=getSelection();s.removeAllRanges();s.addRange(r)}$('copy').textContent=ok?'Copied':'Selected, press copy';setTimeout(()=>$('copy').textContent='Copy message',2200)};
// ---- the opening stage: five coats take turns, and the pointer carries a lamp
{const H=$('hero'),sc=$('scene'),lp=$('lamp'),fine=matchMedia('(hover:hover) and (pointer:fine)').matches;let n=0,run=!still,seen=true,t=0;
const ic={1:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h3.500v12H3zM9.500 2H13v12H9.500z"/></svg>',0:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg>'};
const pic=k=>{let m=sc.querySelector(`[data-k=${k}]`);if(!m){m=new Image;m.dataset.k=k;m.alt='';m.src=photo(k,'stage');sc.insertBefore(m,lp)}return m};
const glow=k=>{if(!fine&&!touch.matches)return;lp.innerHTML='';const m=new Image;m.alt='';m.className='on';m.src=photo(k,'stage-lit');lp.append(m)};
async function stage(i){n=i;const k=HERO[i],m=pic(k);[...$('sw').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('onn').textContent=by(k).n;try{await m.decode()}catch{}if(n!==i)return;sc.querySelectorAll(':scope>img').forEach(x=>x.classList.toggle('on',x===m));glow(k);sweep();setTimeout(()=>pic(HERO[(i+1)%HERO.length]),900)}
const tick=()=>{clearInterval(t);if(run)t=setInterval(()=>{if(seen&&!document.hidden&&!document.querySelector('dialog[open]'))stage((n+1)%HERO.length)},6500);$('play').innerHTML=ic[+run];$('play').setAttribute('aria-label',run?'Pause the change of coats':'Play the change of coats')};
$('sw').innerHTML=HERO.map((k,i)=>`<button type="button" data-h="${i}" aria-label="${by(k).n}" title="${by(k).n}" style="background-image:url(${photo(k,'swatch')})"></button>`).join('');
$('sw').onclick=e=>{const b=e.target.closest('button');if(b){run=false;tick();stage(+b.dataset.h)}};$('play').onclick=()=>{run=!run;tick()};
$('onb').onclick=()=>{pull(COATS.findIndex(c=>c.k===HERO[n]));$('coats').scrollIntoView()};
if(fine){H.addEventListener('pointermove',e=>{if(touch.matches)return;const r=H.getBoundingClientRect();lp.style.setProperty('--mx',e.clientX-r.left+'px');lp.style.setProperty('--my',e.clientY-r.top+'px');H.classList.add('lit')});H.addEventListener('pointerleave',()=>H.classList.remove('lit'))}
// on touch the lamp follows the finger, the scroll and the tilt of the phone, and passes over each new coat
let L={x:0,y:0,tx:0,ty:0,dx:0,tdx:0,k:.2},raf=0,off=0,drag=null;
const cx=()=>innerWidth>1020?.66:.56;
function step(){L.x+=(L.tx-L.x)*L.k;L.y+=(L.ty-L.y)*L.k;L.dx+=(L.tdx-L.dx)*.2;lp.style.setProperty('--mx',L.x+'px');lp.style.setProperty('--my',L.y+'px');sc.style.setProperty('--dx',L.dx.toFixed(2)+'px');raf=Math.abs(L.tx-L.x)+Math.abs(L.ty-L.y)+Math.abs(L.tdx-L.dx)>.5?requestAnimationFrame(step):0}
const go=()=>{if(!raf)raf=requestAnimationFrame(step)};
function light(x,y,k=.2,hold=1100){L.tx=x;L.ty=y;L.k=k;if(!H.classList.contains('lit')){L.x=x;L.y=y}H.classList.add('lit');clearTimeout(off);off=setTimeout(()=>{if(!drag)H.classList.remove('lit')},hold);go()}
function sweep(){if(!touch.matches||still||drag||!seen)return;const w=sc.clientWidth,h=sc.clientHeight;H.classList.add('lit');L.x=w*(cx()-.12);L.y=0;light(w*(cx()+.04),h*.85,.035,2300)}
const turnTo=d=>{run=false;tick();stage((n+d+HERO.length)%HERO.length);buzz()};
H.addEventListener('pointerdown',e=>{if(!touch.matches||e.target.closest('button,a'))return;const r=H.getBoundingClientRect();drag={x:e.clientX,y:e.clientY,t:e.timeStamp};light(e.clientX-r.left,e.clientY-r.top-30);H.classList.add('used')});
H.addEventListener('pointermove',e=>{if(!touch.matches||!drag&&e.pointerType!=='mouse')return;const r=H.getBoundingClientRect();if(drag)L.tdx=clamp((e.clientX-drag.x)*.16,-26,26);light(e.clientX-r.left,e.clientY-r.top-(e.pointerType==='mouse'?0:30),.3)});
const drop=e=>{if(!drag)return;const d=e.clientX-drag.x,y=drag.y,quick=Math.abs(d)/Math.max(1,e.timeStamp-drag.t)>.3;drag=null;L.tdx=0;light(L.tx,L.ty);if(e.type==='pointerup'&&Math.abs(d)>40&&Math.abs(d)>Math.abs(e.clientY-y)&&quick)turnTo(d<0?1:-1)};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
frames.push(()=>{const r=sc.getBoundingClientRect(),p=clamp(-r.top/r.height);if(r.bottom<=0)return;sc.style.setProperty('--p',p.toFixed(3));if(p>0&&!drag)light(r.width*(cx()+Math.sin(p*6)*.1),r.height*(.12+p*.8),.14)});
let b0=null;addEventListener('deviceorientation',e=>{if(!touch.matches||still||e.gamma===null)return;b0??={g:e.gamma,b:e.beta};const g=clamp((e.gamma-b0.g)/22,-1,1),b=clamp((e.beta-b0.b)/22,-1,1);b0.g+=(e.gamma-b0.g)*.01;b0.b+=(e.beta-b0.b)*.01;
 if(Math.abs(g)+Math.abs(b)<.12)return;if(seen&&!drag)light(sc.clientWidth*(cx()+g*.35),sc.clientHeight*(.45+b*.45),.1);sheen(50+g*50)});
const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting});io.observe(H);stage(0);tick()}

// ---- touch: turn the coat with a finger, run along the rail, double tap to save
const rail=$('rail');let dull=0;
function sheen(x){rail.style.setProperty('--gx',x.toFixed(1)+'%');rail.classList.add('glint');clearTimeout(dull);dull=setTimeout(()=>rail.classList.remove('glint'),350)}
function beads(x,y){if(still)return;for(let i=0;i<18;i++){const b=document.createElement('i'),a=i/18*6.283+Math.random()*.3,d=50+Math.random()*80,s=4+Math.random()*7;b.className='bead';b.style.cssText=`left:${x}px;top:${y}px;width:${s}px;height:${s}px`;document.body.append(b);
 b.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) scale(1)`,opacity:1,offset:.55},{transform:`translate(${Math.cos(a)*d*1.15}px,${Math.sin(a)*d+70}px) scale(.5)`,opacity:0}],{duration:850+Math.random()*350,easing:'cubic-bezier(.15,.7,.4,1)'}).onfinish=()=>b.remove()}}
{let d=null,scrub=null,tap=0,used=false,spot=null;
const clear=s=>{s.classList.remove('drag');s.style.removeProperty('--ry');s.querySelectorAll('.v').forEach(m=>m.style.opacity='')};
const mix=(s,from,to,p)=>{const o=[1,0,0];o[from]=1;if(to>from)o[to]=p;else{o[to]=1;o[from]=1-p}[1,2].forEach(j=>s.querySelector('.v'+j).style.opacity=o[j])};
const hot=c=>{strips.forEach(s=>s.classList.toggle('hot',s===c));if(c&&c!==scrub.c){scrub.c=c;buzz()}};
rail.addEventListener('pointerdown',e=>{if(!touch.matches)return;const c=e.target.closest('.c');if(!c)return;used=true;if(c.classList.contains('on')){c.getAnimations().forEach(a=>a.cancel());d={s:c,x:e.clientX,x1:e.clientX,y1:e.clientY,t:e.timeStamp,w:c.clientWidth,p:0,to:st.v}}else{scrub={from:c,c,x:e.clientX,moved:false};hot(c)}});
rail.addEventListener('pointermove',e=>{
 if(scrub){if(Math.abs(e.clientX-scrub.x)>10)scrub.moved=true;const c=document.elementFromPoint(e.clientX,e.clientY)?.closest('.c:not(.on)');if(c)hot(c);return}
 if(!d)return;const m=e.clientX-d.x,dir=m<0?1:-1;d.p=clamp(Math.abs(m)/(d.w*.6));d.to=(st.v+dir+3)%3;d.s.classList.add('drag');
 if(d.p>=1){view(d.to);d.x=e.clientX;d.p=0;d.s.style.setProperty('--ry','0deg');d.s.querySelectorAll('.v').forEach(i=>i.style.opacity='');buzz();return}
 mix(d.s,st.v,d.to,d.p);d.s.style.setProperty('--ry',(-dir*Math.sin(d.p*Math.PI)*18).toFixed(2)+'deg');sheen(clamp((e.clientX-d.s.getBoundingClientRect().left)/d.w)*100)});
const end=e=>{const ok=e.type==='pointerup';
 if(scrub){const q=scrub;hot(null);scrub=null;if(ok&&q.moved&&(q.c!==q.from||e.pointerType!=='mouse'))pull(strips.indexOf(q.c));return}
 if(!d)return;const q=d;d=null;const far=Math.hypot(e.clientX-q.x1,e.clientY-q.y1),quick=Math.abs(e.clientX-q.x)>24&&e.timeStamp-q.t<260;clear(q.s);
 if(ok&&(q.p>.3||quick)&&q.p>0){view(q.to);buzz()}
 if(ok&&far<9){if(e.timeStamp-tap<330){tap=0;spot=[e.clientX,e.clientY];if(!st.saved.includes(COATS[st.i].k))$('save').click();else beads(...spot);spot=null}else tap=e.timeStamp}};
rail.addEventListener('pointerup',end);rail.addEventListener('pointercancel',end);
$('save').addEventListener('click',()=>{if(!touch.matches||!st.saved.includes(COATS[st.i].k))return;const r=$('save').getBoundingClientRect();beads(...(spot||[r.left+r.width/2,r.top+r.height/2]));buzz()});
// light runs across the coat as it scrolls past, and the first coat turns a little to show that it can
frames.push(()=>{const r=strips[st.i].getBoundingClientRect();if(!d&&r.bottom>0&&r.top<innerHeight)sheen(clamp((innerHeight-r.top)/(innerHeight+r.height))*130-15)});
const peek=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;peek.disconnect();if(!touch.matches||still||used)return;const s=strips[st.i],o={duration:1500,delay:350,easing:'ease-in-out'},r=n=>`perspective(900px) rotateY(${n}deg)`;s.animate({transform:[r(0),r(-15),r(7),r(0)]},o);s.querySelector('.v1').animate({opacity:[0,.55,0,0]},o)},{threshold:.35});peek.observe(rail)}

// ---- touch: wedding days are a row of cards to swipe, and the room changes colour with the day
{const dg=$('dg'),cards=[...dg.children],dots=document.createElement('div');dots.id='dots';dots.setAttribute('role','group');dots.setAttribute('aria-label','Wedding day');dots.innerHTML=DAYS.map(([e])=>`<button type="button">${e}</button>`).join('');dg.before(dots);let now=-1,q=0;
const lay=()=>{q=0;const mid=dg.scrollLeft+dg.clientWidth/2;let best=0,min=1e9;cards.forEach((c,i)=>{const o=(c.offsetLeft+c.offsetWidth/2-mid)/c.offsetWidth;c.style.setProperty('--o',clamp(o,-1,1).toFixed(3));if(Math.abs(o)<min){min=Math.abs(o);best=i}});if(best!==now){now=best;$('days').dataset.day=best;[...dots.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===best))}};
dg.addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(lay)},{passive:true});new ResizeObserver(lay).observe(dg);
dots.onclick=e=>{const i=[...dots.children].indexOf(e.target.closest('button'));if(i>=0)dg.scrollTo({left:cards[i].offsetLeft-(dg.clientWidth-cards[i].offsetWidth)/2,behavior:still?'auto':'smooth'})}}

// ---- touch: a gold thread stitches the order steps together, sections rise in, numbers count up
{const ol=document.querySelector('#order ol'),li=[...ol.children];
frames.push(()=>{const r=ol.getBoundingClientRect();if(r.top>innerHeight||r.bottom<0)return;const y=innerHeight*.68-r.top;ol.style.setProperty('--p',clamp(y/r.height).toFixed(4));li.forEach(l=>l.classList.toggle('sewn',y>l.offsetTop+30))});
const count=dd=>{const m=dd.textContent.match(/^([\d.]+)(\D*)$/);if(!m)return;const full=dd.textContent,to=+m[1],from=to>1000?to-24:0,dp=(m[1].split('.')[1]||'').length,t0=performance.now();const f=t=>{const p=clamp((t-t0)/1300),v=from+(to-from)*(1-(1-p)**3);dd.textContent=p<1?v.toFixed(dp)+m[2]:full;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
if(touch.matches&&!still){const io=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{const t=e.target;io.unobserve(t);t.style.transitionDelay=i*80+'ms';t.classList.add('in');const dd=t.closest('.facts')&&t.querySelector('dd');if(dd)count(dd)}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.facts dl>div,.top>*,#order h2,#order li,.also>*,#ask h2,#ask details,#studio h2,#studio dl>div,#studio figure').forEach(x=>{if(x.getBoundingClientRect().top>innerHeight){x.classList.add('rv');io.observe(x)}})}}
{let q=0;const run=()=>{q=0;if(touch.matches&&!still)frames.forEach(f=>f())};addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(run)},{passive:true})}

pull(0);work(0);
}
