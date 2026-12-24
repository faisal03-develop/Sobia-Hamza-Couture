// Page behaviour. Content comes from data.js, which loads first.
{
const $=i=>document.getElementById(i);
const photo=(...path)=>`assets/images/coats/${path.join('/')}.webp`;
const by=k=>COATS.find(c=>c.k===k);
const st={i:0,v:0,saved:[]};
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
$('rail').addEventListener('pointermove',e=>{if(x0===null)return;const d=e.clientX-x0;if(Math.abs(d)>56){view(st.v+(d<0?1:-1));x0=e.clientX;done=true}});
const up=()=>{x0=null};$('rail').addEventListener('pointerup',up);$('rail').addEventListener('pointercancel',up)}
addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||!e.target.closest?.('#rail,#info')||!/^Arrow(Left|Right)$/.test(e.key))return;e.preventDefault();pull((st.i+(e.key==='ArrowRight'?1:COATS.length-1))%COATS.length)});

// ---- magnifying glass
const Z=2,lens=$('lens'),gl=$('glass'),gi=$('gi');let g={x:.5,y:.5};
function aim(x,y){g={x:Math.min(1,Math.max(0,x)),y:Math.min(1,Math.max(0,y))};const W=gl.clientWidth,H=gl.clientHeight,r=lens.offsetWidth/2,nw=gi.naturalWidth||1,nh=gi.naturalHeight||1,k=Math.max(W/nw,H/nh),iw=nw*k,ih=nh*k,ox=(W-iw)/2,oy=(H-ih)/2,X=g.x*W,Y=g.y*H;
 lens.style.transform=`translate(${X-r}px,${Y-r}px)`;lens.style.backgroundSize=`${iw*Z}px ${ih*Z}px`;const b=3;lens.style.backgroundPosition=`${r-b-(X-ox)*Z}px ${r-b-(Y-oy)*Z}px`}
$('work').innerHTML=WORK.map((w,i)=>`<button type="button" data-w="${i}"><b>${w.n}</b><span><i>${w.d}</i></span></button>`).join('');
function work(i){const w=WORK[i];[...$('work').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));gi.onload=()=>aim(...w.a);gi.src=photo(w.s);gi.alt=w.n;lens.style.backgroundImage=`url(${photo(w.s)})`;if(gi.complete)aim(...w.a)}
$('work').onclick=e=>{const b=e.target.closest('button');if(b)work(+b.dataset.w)};
const at=e=>{const r=gl.getBoundingClientRect();aim((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)};gl.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.buttons)at(e)});gl.addEventListener('pointerdown',at);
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
{const H=$('hero'),sc=$('scene'),lp=$('lamp'),fine=matchMedia('(hover:hover) and (pointer:fine)').matches,still=matchMedia('(prefers-reduced-motion:reduce)').matches;let n=0,run=!still,seen=true,t=0;
const ic={1:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h3.500v12H3zM9.500 2H13v12H9.500z"/></svg>',0:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg>'};
const pic=k=>{let m=sc.querySelector(`[data-k=${k}]`);if(!m){m=new Image;m.dataset.k=k;m.alt='';m.src=photo(k,'stage');sc.insertBefore(m,lp)}return m};
const glow=k=>{if(!fine)return;lp.innerHTML='';const m=new Image;m.alt='';m.className='on';m.src=photo(k,'stage-lit');lp.append(m)};
async function stage(i){n=i;const k=HERO[i],m=pic(k);[...$('sw').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('onn').textContent=by(k).n;try{await m.decode()}catch{}if(n!==i)return;sc.querySelectorAll(':scope>img').forEach(x=>x.classList.toggle('on',x===m));glow(k);setTimeout(()=>pic(HERO[(i+1)%HERO.length]),900)}
const tick=()=>{clearInterval(t);if(run)t=setInterval(()=>{if(seen&&!document.hidden&&!document.querySelector('dialog[open]'))stage((n+1)%HERO.length)},6500);$('play').innerHTML=ic[+run];$('play').setAttribute('aria-label',run?'Pause the change of coats':'Play the change of coats')};
$('sw').innerHTML=HERO.map((k,i)=>`<button type="button" data-h="${i}" aria-label="${by(k).n}" title="${by(k).n}" style="background-image:url(${photo(k,'swatch')})"></button>`).join('');
$('sw').onclick=e=>{const b=e.target.closest('button');if(b){run=false;tick();stage(+b.dataset.h)}};$('play').onclick=()=>{run=!run;tick()};
$('onb').onclick=()=>{pull(COATS.findIndex(c=>c.k===HERO[n]));$('coats').scrollIntoView()};
if(fine){H.addEventListener('pointermove',e=>{const r=H.getBoundingClientRect();lp.style.setProperty('--mx',e.clientX-r.left+'px');lp.style.setProperty('--my',e.clientY-r.top+'px');H.classList.add('lit')});H.addEventListener('pointerleave',()=>H.classList.remove('lit'))}
const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting});io.observe(H);stage(0);tick()}

pull(0);work(0);
}
