(()=>{'use strict';
const D={"f":{"korzina":{"n":"Корзина с розами","live":{"30":15000,"50":22500,"70":31250},"deco":{"30":12500,"50":17500,"70":22500},"mix":null},"rozy":{"n":"Венок с розами, 60 см","live":18750,"deco":16250,"mix":11250},"kally":{"n":"Венок с каллами, 60 см","live":9400,"deco":15000,"mix":6900},"krest":{"n":"Крест из роз и хвои","live":19400,"deco":12500,"mix":10000}},"vk":"https://vk.me/crystaltribute"},$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rub=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+'\u00a0₽';
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* окна */
const root=document.documentElement,mouse=matchMedia('(hover:hover) and (pointer:fine)').matches;
/* место полосы прокрутки держим полем, чтобы страница не прыгала вбок */
const open=d=>{if(d.open)return;const bar=innerWidth-root.clientWidth;d.showModal();root.style.overflowY='hidden';if(bar)document.body.style.paddingRight=bar+'px'};
$$('dialog').forEach(d=>{let out=false;
  /* закрываем только нажатием на затемнение: пустое место самого окна и выделение текста не считаются */
  const off=e=>{const r=d.getBoundingClientRect();return e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)};
  d.addEventListener('pointerdown',e=>{out=off(e)});
  d.addEventListener('close',()=>{if($('dialog[open]'))return;root.style.overflowY='';document.body.style.paddingRight=''});
  d.addEventListener('click',e=>{if(out&&off(e)||e.target.closest('[data-close]')||e.target.closest('a[href^="#"]'))d.close()});
});
const menu=$('#menu'),ask=$('#ask'),askf=$('#askf'),msg=$('#msg'),askn=$('#askn'),note0=askn.textContent;
/* iPhone до iOS 15.4 не знает dialog: окно не открыть, поэтому текст копируем и сразу ведём в чат */
const modal=!!menu.showModal;if(!modal)$('.burger').style.display='none';
let topic='';
const text=()=>{const w=askf.who.value.trim(),m=askf.more.value.trim();return ['Здравствуйте!'+(w?' Меня зовут '+w+'.':''),topic?'Интересует: '+topic+'.':'Хочу узнать про ваши работы.',m].filter(Boolean).join('\n')};
const order=t=>{topic=t;if(!modal)return void copy(text()).then(()=>{location.href=D.vk});msg.textContent=text();askn.textContent=note0;askn.classList.remove('ok');if(menu.open)menu.close();open(ask);if(mouse)askf.who.focus()};
askf.addEventListener('input',()=>{msg.textContent=text()});
const copy=async t=>{try{await navigator.clipboard.writeText(t);return true}catch{}
  const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';ask.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();return ok};
askf.addEventListener('submit',async e=>{e.preventDefault();const w=window.open('about:blank','_blank');const ok=await copy(text());
  if(w){w.opener=null;w.location.href=D.vk}else location.href=D.vk;
  askn.classList.add('ok');askn.textContent=ok?'Текст скопирован. Вставьте его в открывшемся чате.':'Скопировать не вышло. Выделите текст выше и отправьте его в чате vk.me/crystaltribute.'});
/* с JS эти ссылки открывают окно на странице, программа чтения с экрана должна об этом знать */
if(modal)$$('[data-order],[data-flower]').forEach(a=>a.setAttribute('aria-haspopup','dialog'));
document.addEventListener('click',e=>{const o=e.target.closest('[data-order]');if(o){e.preventDefault();return order(o.dataset.order)}if(e.target.closest('[data-open="menu"]'))open(menu)});

/* крупный системный шрифт: длинное слово заголовка не рвём, а вписываем */
const heads=$$('h1,h2,h3,.tel,.steps b,.pr,.cost strong');
const probe=document.createElement('i');probe.style.cssText='position:absolute;left:0;top:0;visibility:hidden;font-size:100px';probe.textContent='.';probe.setAttribute('aria-hidden','true');document.body.append(probe);const zoomed=()=>parseFloat(getComputedStyle(probe).fontSize)/100||1;
/* поля вычитаем: у обложки ширину родителя задаёт сам заголовок с полем -4px, без этого он сжимался по кругу до нуля */
/* сначала все записи, потом все замеры, потом размеры: браузер пересчитывает страницу один раз, а не на каждый заголовок */
const fit=l=>{const z0=zoomed();l.forEach(e=>{e.style.overflowWrap='normal'});
  const n=l.map(e=>{const g=getComputedStyle(e),z=parseFloat(g.fontSize);if(!e.dataset.fit)e.dataset.base=z;const a=e.scrollWidth,w=e.parentElement.clientWidth-parseFloat(g.marginLeft)-parseFloat(g.marginRight),b=e.clientWidth||w,m=w>0?Math.min(b,w):b;return m>0&&a>m+1?Math.max(z*m/a*.985,e.dataset.base*.3)/z0:0});
  l.forEach((e,i)=>{if(n[i]){e.style.fontSize=n[i]+'px';e.dataset.fit=1}e.style.overflowWrap=''})};
const refit=()=>{heads.forEach(e=>{if(e.dataset.fit){e.style.fontSize='';delete e.dataset.fit}});fit(heads)};
document.fonts?.ready.then(refit);let vw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==vw){vw=innerWidth;refit()}});
if('ResizeObserver'in window){const o=new ResizeObserver(l=>fit(l.map(x=>x.target)));heads.forEach(e=>o.observe(e))}

/* цены на цветы */
const mat=$('#mat'),kind={live:'живые цветы',deco:'декоративные цветы',mix:'микс'},about={live:'Живые цветы, только свежие.',deco:'Декоративные цветы, держат вид месяцами.',mix:'Микс - живая хвоя и декоративные цветы.'};
const price=id=>{const f=D.f[id],m=$('input:checked',mat).value,k=f[m]?m:'deco',cnt=$('[name=cnt]:checked')?.value||'30',v=f[k];return typeof v==='object'?{k,cnt,p:v[cnt]}:{k,p:v}};
const paint=()=>{$('#matn').textContent=about[$('input:checked',mat).value];$$('.fl').forEach(a=>{const x=price(a.dataset.f);$('.pr',a).textContent=rub(x.p);$('small',a).textContent=kind[x.k]})};
document.addEventListener('change',e=>{if(e.target.name==='m'||e.target.name==='cnt')paint()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-flower]');if(!b)return;e.preventDefault();const f=D.f[b.dataset.flower],x=price(b.dataset.flower);order(f.n+', '+kind[x.k]+(x.cnt?', '+x.cnt+' шт':'')+', '+rub(x.p))});
paint();

/* примерка: снимок настоящего памятника + гравировка поверх */
const cv=$('#cv'),ctl=$('#ctl'),stage=$('.stage'),W=1024,H=1486,G={x:205,y:226,w:780,h:984};
if(!cv||!cv.getContext)return;
const c=cv.getContext('2d'),im={},tone={l:['rgb(220,234,237)',.88],d:['rgb(208,218,228)',.84]};
const load=s=>new Promise((r,j)=>{const i=new Image();i.decoding='async';i.onload=()=>r(i);i.onerror=j;i.src=s});
const mk=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k};
let map=null,own=null,pos={x:0,y:0,z:1},scan=1,ready=false,raf=0,drag=null;
/* отдаём поток браузеру между шагами: на слабом телефоне страница не замирает, пока готовится фото */
const rest=()=>window.scheduler?.yield?scheduler.yield():new Promise(r=>setTimeout(r));
/* карта гравировки: белый цвет, прозрачность = яркость линии */
const toMap=async(img,w,h,user)=>{const k=mk(w,h),x=k.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,w,h);const d=x.getImageData(0,0,w,h),p=d.data,n=w*h,L=new Float32Array(n);
  for(let i=0;i<n;i++)L[i]=(p[i*4]*.299+p[i*4+1]*.587+p[i*4+2]*.114)/255;
  await rest();
  if(user){const s=Float32Array.from(L).sort(),lo=s[n*.03|0],hi=s[n*.97|0],r=Math.max(hi-lo,.12);await rest();
    const B=L.slice(),R=2;for(let y=R;y<h-R;y++)for(let q=R;q<w-R;q++){const i=y*w+q;B[i]=(L[i-R]+L[i+R]+L[i-R*w]+L[i+R*w]+L[i-R*w-R]+L[i+R*w+R]+L[i-R*w+R]+L[i+R*w-R])/8}
    await rest();for(let i=0;i<n;i++){let v=(L[i]-lo)/r+(L[i]-B[i])*2.4;v=v<0?0:v>1?1:v;v=Math.pow(v,1.35);const g=Math.random();L[i]=v*.62+(v>g?.38:0)*Math.min(1,v*1.6)}}
  if(user){await rest();const m=ground(img);await rest();if(m){const f=mk(w,h),y=f.getContext('2d',{willReadFrequently:true});y.imageSmoothingQuality='high';y.drawImage(m,0,0,w,h);const q=y.getImageData(0,0,w,h).data;for(let i=0;i<n;i++)L[i]*=1-.9*q[i*4+3]/255}}
  await rest();for(let i=0;i<n;i++){p[i*4]=p[i*4+1]=p[i*4+2]=255;p[i*4+3]=L[i]*255}x.putImageData(d,0,0);return k};
/* ровный фон за человеком гасим: заливка от верхнего и боковых краёв по близкому цвету */
/* размытие без ctx.filter: Safari его на холсте не умеет */
const soft=(p,w,h,c,n)=>{const t=new Float32Array(w*h);for(;n--;){for(let y=0;y<h;y++)for(let q=0;q<w;q++){const i=y*w+q;t[i]=(p[(q?i-1:i)*4+c]+p[i*4+c]*2+p[(q<w-1?i+1:i)*4+c])/4}for(let y=0;y<h;y++)for(let q=0;q<w;q++){const i=y*w+q;p[i*4+c]=(t[y?i-w:i]+t[i]*2+t[y<h-1?i+w:i])/4}}};
const ground=img=>{const w=200,h=Math.max(40,Math.round(200*img.height/img.width)),k=mk(w,h),x=k.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(img,0,0,w,h);const d=x.getImageData(0,0,w,h),p=d.data;for(let c=0;c<3;c++)soft(p,w,h,c,1);const on=new Uint8Array(w*h),st=[];
  const diff=(a,b)=>Math.abs(p[a*4]-p[b*4])+Math.abs(p[a*4+1]-p[b*4+1])+Math.abs(p[a*4+2]-p[b*4+2]);
  const seed=i=>{if(!on[i]){on[i]=1;st.push([i,i])}};for(let q=0;q<w;q+=2)seed(q);for(let y=0;y<h*.55;y+=2){seed(y*w);seed(y*w+w-1)}
  while(st.length){const[i,s]=st.pop(),q=i%w,y=i/w|0;for(const[j,ok]of[[i-1,q>0],[i+1,q<w-1],[i-w,y>0],[i+w,y<h-1]])if(ok&&!on[j]&&diff(i,j)<15&&diff(s,j)<96){on[j]=1;st.push([j,s])}}
  const id=new Int32Array(w*h),A=[0];for(let i=0;i<w*h;i++)if(!on[i]&&!id[i]){const n=A.push(0)-1;id[i]=n;st.push(i);while(st.length){const e=st.pop(),q=e%w,y=e/w|0;A[n]++;for(const[j,ok]of[[e-1,q>0],[e+1,q<w-1],[e-w,y>0],[e+w,y<h-1]])if(ok&&!on[j]&&!id[j]){id[j]=n;st.push(j)}}}
  const big=Math.max(...A);for(let i=0;i<w*h;i++)if(!on[i]&&A[id[i]]<big*.2)on[i]=1;
  let c=0;for(const v of on)c+=v;const part=c/(w*h);if(part<.06||part>.78)return null;
  for(let i=0;i<w*h;i++){p[i*4]=p[i*4+1]=p[i*4+2]=0;p[i*4+3]=on[i]*255}soft(p,w,h,3,5);x.putImageData(d,0,0);return k};
const lay=mk(W,H),l=lay.getContext('2d');
const val=n=>ctl.elements[n].value.trim();
const draw=()=>{raf=0;if(!ready)return;const g=ctl.elements.g.value,[col,op]=tone[g];
  l.globalCompositeOperation='source-over';l.clearRect(0,0,W,H);l.save();l.beginPath();l.rect(G.x+4,G.y+4,G.w-8,G.h-8);l.clip();
  if(own){const bw=600,bh=740,cx=G.x+G.w/2,cy=G.y+20+bh/2,s=Math.max(bw/own.width,bh/own.height)*pos.z,w=own.width*s,h=own.height*s;l.drawImage(own,cx-w/2+pos.x,cy-h/2+pos.y,w,h);
    l.globalCompositeOperation='destination-in';l.save();l.translate(cx,cy);l.scale(bw/2/370,1);const r=l.createRadialGradient(0,0,250,0,0,372);r.addColorStop(0,'#000');r.addColorStop(.5,'rgba(0,0,0,.82)');r.addColorStop(1,'rgba(0,0,0,0)');l.fillStyle=r;l.fillRect(-900,-1200,1800,2400);l.restore()}
  else l.drawImage(map,G.x+(G.w-640)/2,G.y+10,640,640*map.height/map.width);
  l.restore();l.globalCompositeOperation='source-over';l.fillStyle='#fff';l.textAlign='center';l.textBaseline='middle';
  const dt=val('d')||ctl.elements.d.placeholder;let f=50;do l.font='400 '+f--+'px Go,sans-serif';while(l.measureText(dt).width>650&&f>20);l.globalAlpha=.86;l.fillText(dt,G.x+G.w/2,G.y+G.h-74);
  /* имя снизу вверх на заднем стекле, капителью, как на образце */
  const nm=(val('n')||ctl.elements.n.placeholder).replace(/\s+/g,' '),cross=ctl.elements.k.checked,top=cross?330:150,room=1120-top;
  const run=[...nm].map(ch=>[ch.toUpperCase(),ch!==ch.toUpperCase()?.78:1]);let z=64,w;const wd=()=>run.reduce((a,[ch,k])=>{l.font='400 '+z*k+'px NdN,Georgia,serif';return a+l.measureText(ch).width+z*.045},0);while((w=wd())>room&&z>22)z-=1;
  l.save();l.translate(122,1120-(room-w)/2*(cross?0:1));l.rotate(-Math.PI/2);l.textAlign='left';l.textBaseline='alphabetic';let x=0;for(const[ch,k]of run){l.font='400 '+z*k+'px NdN,Georgia,serif';l.fillText(ch,x,z*.34);x+=l.measureText(ch).width+z*.045}l.restore();
  if(cross){l.save();l.translate(122,212);l.strokeStyle='#fff';l.lineWidth=2.6;l.lineJoin='miter';const a=6;l.beginPath();const P=[[-a,-72],[a,-72],[a,-58],[15,-58],[15,-46],[a,-46],[a,-32],[40,-32],[40,-20],[a,-20],[a,30],[21,38],[21,50],[a,43],[a,76],[-a,76],[-a,38],[-21,30],[-21,18],[-a,25],[-a,-20],[-40,-20],[-40,-32],[-a,-32],[-a,-46],[-15,-46],[-15,-58],[-a,-58]];P.forEach((q,i)=>i?l.lineTo(...q):l.moveTo(...q));l.closePath();l.stroke();l.restore()}
  l.globalAlpha=1;l.globalCompositeOperation='source-in';l.fillStyle=col;l.fillRect(0,0,W,H);l.globalCompositeOperation='source-over';
  c.globalAlpha=1;c.drawImage(im[g]||im.l,0,0);c.globalAlpha=op;const y=scan<1?Math.round(G.y-80+(G.h+90)*scan):H;if(y>0)c.drawImage(lay,0,0,W,y,0,0,W,y);c.globalAlpha=1;
  if(scan>0&&scan<1){const q=c.createLinearGradient(0,y-46,0,y+3);q.addColorStop(0,'rgba(190,240,232,0)');q.addColorStop(1,'rgba(220,255,250,.38)');c.fillStyle=q;c.fillRect(G.x,y-46,G.w,49);c.fillStyle='rgba(240,255,252,.95)';c.fillRect(G.x,y,G.w,2.5)}};
const ask4=()=>{raf||=requestAnimationFrame(draw)};
/* луч лазера проходит один раз */
let pass=0;const engrave=()=>{const id=++pass;if(calm){scan=1;return ask4()}const t0=performance.now(),T=2600;const st=t=>{if(id!==pass)return;scan=Math.max(0,Math.min(1,(t-t0)/T));draw();if(scan<1)requestAnimationFrame(st)};scan=0;requestAnimationFrame(st)};
const boot=async()=>{try{
    const ff=[new FontFace('NdN','url(font/nd-n-c.woff2)',{unicodeRange:'U+0401,U+0410-044F,U+0451'}),new FontFace('NdN','url(font/nd-n-l.woff2)',{unicodeRange:'U+0020-007E'})];
    const [a,b]=await Promise.all([load('img/plate-l-1024.webp'),load('img/couple-660.webp'),...ff.map(f=>f.load().then(x=>document.fonts.add(x)).catch(()=>{}))]);
    im.l=a;map=await toMap(b,b.width,b.height,false);ready=true;if(seen)engrave();else{scan=calm?1:0;draw()}load('img/plate-d-1024.webp').then(i=>{im.d=i;ask4()}).catch(()=>{});
  }catch{/* снимок не загрузился: показываем образец и убираем поля, которым не на чем работать */
    const i=new Image(660,409);i.alt='Портрет на матовом стекле';i.src='img/t-portret-660.webp';stage.replaceChildren(i);ctl.hidden=true;$('.fit-h .lead').hidden=true}};
/* памятник рисуем заранее, луч пускаем, когда он на экране */
let seen=false;const near=(m,f)=>{const o=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){o.disconnect();f()}},{rootMargin:m});o.observe(cv)};
if('IntersectionObserver'in window){near('900px 0px',boot);near('0px 0px -25% 0px',()=>{seen=true;if(ready&&!own)engrave()})}else{seen=true;boot()}
ctl.addEventListener('submit',e=>e.preventDefault());
ctl.addEventListener('input',e=>{if(e.target.id==='zoom')pos.z=e.target.value/100;if(e.target.id==='up')pos.y=-e.target.value;if(e.target.id==='side')pos.x=+e.target.value;if(e.target.id!=='file')ask4()});
const zoomw=$('#zoomw'),back=$('#back'),file=$('#file'),lab=$('.up span');
const mine=on=>{zoomw.hidden=back.hidden=!on;stage.classList.toggle('drag',on);lab.lastChild.textContent=on?'Заменить фото':'Добавить фото близкого'};
file.addEventListener('change',async()=>{const f=file.files[0];if(!f)return;const u=URL.createObjectURL(f),up=$('.up');up.classList.add('busy');try{const i=await load(u);await new Promise(r=>setTimeout(r,60));const k=Math.min(1,900/Math.max(i.width,i.height));own=await toMap(i,Math.max(1,Math.round(i.width*k)),Math.max(1,Math.round(i.height*k)),true);pos={x:0,y:0,z:1};$('#zoom').value=100;$('#up').value=$('#side').value=0;mine(true);engrave();if(matchMedia('(max-width:1000px)').matches)stage.scrollIntoView({behavior:calm?'auto':'smooth',block:'center'})}catch{lab.lastChild.textContent='Это фото не открылось, попробуйте другое'}up.classList.remove('busy');URL.revokeObjectURL(u);file.value=''});
/* кнопка исчезает вместе со своим фото, фокус отдаём полю рядом, иначе с клавиатуры он падает в начало страницы */
back.addEventListener('click',()=>{own=null;mine(false);file.focus({preventScroll:true});engrave()});
cv.addEventListener('pointerdown',e=>{if(!own||e.pointerType!=='mouse')return;drag={x:e.clientX,y:e.clientY,a:pos.x,b:pos.y};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(!drag)return;const k=W/cv.clientWidth;pos.x=Math.max(-420,Math.min(420,drag.a+(e.clientX-drag.x)*k));pos.y=Math.max(-520,Math.min(520,drag.b+(e.clientY-drag.y)*k));$('#side').value=pos.x;$('#up').value=-pos.y;ask4()});
['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>drag=null));
$('#save').addEventListener('click',()=>{if(!ready)return;pass++;scan=1;draw();cv.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='pamyatnik-crystal-tribute.jpg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},'image/jpeg',.92)});
$('#fitgo').addEventListener('click',()=>{const g=ctl.elements.g.value==='l'?'матовое светлое':'тёмное',n=val('n'),d=val('d');order('стеклянный памятник, переднее стекло '+g+(n?', имя '+n:'')+(d?', даты '+d:'')+(ctl.elements.k.checked?', с крестом':'')+(own?'. Фото пришлю в чате':''))});
})();
