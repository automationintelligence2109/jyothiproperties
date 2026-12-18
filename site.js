{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

// menu
const m=$('#menu'),n=$('#nav');
if(m&&n){m.addEventListener('click',()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');m.setAttribute('aria-expanded',false);document.body.style.overflow='';m.focus()}})}

// hero entrance
{const h=document.querySelector('.hero');if(h){setTimeout(()=>{h.classList.add('loaded');const f=h.querySelector('.hs.on')||h.querySelector('.hs');if(f)f.classList.add('ready')},60)}}
// hero slider
const hs=$$('.hs'),hb=$$('.hnav button');
if(hs.length>1){let c=0,t=0;
 const go=i=>{c=(i+hs.length)%hs.length;hs.forEach((x,k)=>{x.classList.toggle('on',k===c);if(k!==c)x.classList.remove('ready')});hb.forEach((b,k)=>b.setAttribute('aria-current',k===c));setTimeout(()=>hs[c].classList.add('ready'),60)};
 const stop=()=>{clearInterval(t);t=0};
 hb.forEach(b=>b.addEventListener('click',()=>{stop();go(+b.dataset.i)}));
 const h=$('.hero');let x0=null;
 h.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
 h.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50){stop();go(c+(dx<0?1:-1))}x0=null});
 if(!calm)t=setInterval(()=>go(c+1),7000);}

// "why" switcher
const w=$$('.why'),wp=$$('.split .pic img'),wc=$('#wc');
if(w.length){let c=0;const go=i=>{c=(i+w.length)%w.length;w.forEach((x,k)=>x.classList.toggle('on',k===c));wp.forEach((x,k)=>x.classList.toggle('on',k===c));if(wc)wc.textContent=String(c+1).padStart(2,'0')+' / '+String(w.length).padStart(2,'0')};
 $$('[data-w]').forEach(b=>b.addEventListener('click',()=>go(c+ +b.dataset.w)));}

// master plan switcher
const mp=$$('.mpx');
if(mp.length>1){let c=0;$$('[data-mp]').forEach(b=>b.addEventListener('click',()=>{c=(c+ +b.dataset.mp+mp.length)%mp.length;mp.forEach((x,k)=>x.classList.toggle('on',k===c))}));}

// review filter
const tb=$$('.tabs button');
tb.forEach(b=>b.addEventListener('click',()=>{tb.forEach(x=>x.setAttribute('aria-pressed',x===b));const f=b.dataset.f;$$('.rev').forEach(r=>r.hidden=!(f==='all'||r.dataset.p===f))}));

// site visit form -> WhatsApp
const f=$('#visit');
if(f)f.addEventListener('submit',e=>{
 e.preventDefault();
 const v=id=>f.elements[id].value.trim();let ok=true;
 [['name',v('name').length>1],['phone',/^[6-9]\d{9}$/.test(v('phone').replace(/\D/g,'').slice(-10))]].forEach(([k,g])=>{$('#e-'+k).style.display=g?'none':'block';if(!g)ok=false});
 if(!ok)return;
 const msg=`Hello Praveena garu, I'd like to book a site visit.\nName: ${v('name')}\nPhone: ${v('phone')}\nProject: ${v('project')}\nPreferred day: ${v('day')||'Any'}\n${v('msg')?'Note: '+v('msg'):''}`;
 const url='https://wa.me/917032861919?text='+encodeURIComponent(msg);
 const out=$('#sent');out.innerHTML='';
 const p=document.createElement('p');p.textContent='Your message is ready. Tap below to send it on WhatsApp, or call +91 70328 61919.';
 const a=document.createElement('a');a.href=url;a.className='btn fill';a.textContent='Open WhatsApp';a.target='_blank';a.rel='noopener';
 out.append(p,a);try{window.open(url,'_blank','noopener')}catch(_){}
});
}
{
// approvals ticker: smooth auto-scroll + drag with momentum + arrows
const tk=document.querySelector('.ticker'),tr=tk&&tk.querySelector('.track');
if(tk&&tr){
 const set=tr.querySelector('.set'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const SPEED=0.045; // px per ms
 let x=0,v=calm?0:SPEED,target=null,hover=false,drag=null,hold=0,last=performance.now(),W=set.offsetWidth;
 addEventListener('resize',()=>{W=set.offsetWidth});
 const norm=()=>{if(W>0){x=((x%W)+W)%W}};
 const frame=t=>{const dt=Math.max(0,Math.min(50,t-last));last=Math.max(last,t);
  if(!drag){
   if(target!==null){const d=target-x;x+=d*Math.min(1,dt*0.012);if(Math.abs(d)<0.5){x=target;target=null}v=0}
   else{const want=(calm||hover||t<hold)?0:SPEED;v+=(want-v)*Math.min(1,dt*0.004);x+=v*dt}
   if(target===null)norm();
  }
  tr.style.transform=`translate3d(${-x}px,0,0)`;
  requestAnimationFrame(frame)};
 requestAnimationFrame(frame);
 tk.addEventListener('mouseenter',()=>hover=true);
 tk.addEventListener('mouseleave',()=>hover=false);
 tk.addEventListener('pointerdown',e=>{drag={x0:e.clientX,y0:e.clientY,s:x,lx:e.clientX,lt:e.timeStamp,vel:0,locked:e.pointerType==='mouse'};target=null;if(drag.locked){tk.classList.add('drag');tk.setPointerCapture(e.pointerId)}});
 tk.addEventListener('pointermove',e=>{if(!drag)return;
  if(!drag.locked){if(Math.abs(e.clientX-drag.x0)>8&&Math.abs(e.clientX-drag.x0)>Math.abs(e.clientY-drag.y0)){drag.locked=true;tk.setPointerCapture(e.pointerId)}else return}
  const dt=Math.max(1,e.timeStamp-drag.lt);drag.vel=0.8*((drag.lx-e.clientX)/dt)+0.2*drag.vel;drag.lx=e.clientX;drag.lt=e.timeStamp;
  x=drag.s-(e.clientX-drag.x0);norm();drag.s=x+(e.clientX-drag.x0)});
 const end=()=>{if(!drag)return;if(drag.locked){v=Math.max(-2.5,Math.min(2.5,drag.vel));hold=performance.now()+2500}drag=null;tk.classList.remove('drag')};
 tk.addEventListener('pointerup',end);tk.addEventListener('pointercancel',end);tk.addEventListener('lostpointercapture',end);
 document.querySelectorAll('[data-tk]').forEach(b=>b.addEventListener('click',()=>{hold=performance.now()+3000;target=(target??x)+(+b.dataset.tk)*230}));
}
}
{
// scroll reveal
const sel='.aboutp>*,.head2>*,.stats>div,.pbox,.card,.loc>div,.revs .rev,.tabs,details,.contact>*,.split .txt h2,.phead .wrap>*,.grid2>*,.ticks li,.near li,.mp,footer.site .cols>div,.legal,.sec h2,.sec h3,.projs>*,.appr';
const els=[...document.querySelectorAll(sel)].filter((e,i,a)=>!e.closest('.hero')&&!e.closest('.nav')&&!a.some(p=>p!==e&&p.contains(e)&&p.matches(sel)));
const groups=new Map();
els.forEach(e=>{const p=e.parentElement;const n=groups.get(p)||0;groups.set(p,n+1);e.style.setProperty('--d',Math.min(n*0.08,0.48)+'s');e.classList.add('rv')});
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:0.08});
 els.forEach(e=>io.observe(e));
 document.querySelectorAll('.vl').forEach(v=>{if(v.closest('.hero'))return;v.classList.add('rvf');io.observe(v)});
}else{els.forEach(e=>e.classList.add('in'));document.querySelectorAll('.vl').forEach(v=>v.classList.add('in'))}
// header shadow
const top=document.querySelector('.top');
if(top){const f=()=>top.classList.toggle('scrolled',scrollY>10);addEventListener('scroll',f,{passive:true});f()}
}
