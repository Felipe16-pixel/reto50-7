/* RETO50/7 · app.js
   El contenido editable (contacto, redes, patrocinadores, fotos oficiales, transmisión) vive en data/site.json.
   Aquí solo está la lógica de la página. */
let CONFIG={fecha:'2026-12-27T00:00:00-05:00',instagram:'',instagrams:[],whatsapp:'',correo:'',envivo:'',seguimientoUrl:'',subirFotosUrl:'',gpx:'',patrocinadores:[],galeria:[]};
const PTS=[[7.660556, -72.613472, "Punto de control 1"], [7.589222, -72.634083, "Punto de control 2"], [7.506139, -72.635278, "Punto de control 3"], [7.429139, -72.623222, "Punto de control 4"], [7.372083, -72.650917, "Llegada"]];
const DMS=["7°39'38.0\"N 72°36'48.5\"W", "7°35'21.2\"N 72°38'02.7\"W", "7°30'22.1\"N 72°38'07.0\"W", "7°25'44.9\"N 72°37'23.6\"W", "7°22'19.5\"N 72°39'03.3\"W"];
const REF_GAL=[{"cat": "Entrenamientos", "src": "https://images.unsplash.com/photo-1711466093648-1adfe1664678?auto=format&fit=crop&w=1400&q=70", "alt": "Corredor en un sendero entre árboles"}, {"cat": "Recorrido", "src": "https://images.unsplash.com/photo-1504025468847-0e438279542c?auto=format&fit=crop&w=1400&q=70", "alt": "Corredor en una cresta de montaña"}, {"cat": "Participantes", "src": "https://images.unsplash.com/photo-1760315972424-1637530daead?auto=format&fit=crop&w=1400&q=70", "alt": "Grupo de corredores en una carrera"}, {"cat": "Preparación", "src": "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1400&q=70", "alt": "Siluetas de corredores al amanecer"}, {"cat": "Recorrido", "src": "https://images.unsplash.com/photo-1712955685153-1b9c8edd071f?auto=format&fit=crop&w=1400&q=70", "alt": "Corredor sobre una colina al atardecer"}, {"cat": "Participantes", "src": "https://images.unsplash.com/photo-1590333748338-d629e4564ad9?auto=format&fit=crop&w=1400&q=70", "alt": "Corredores en una carretera"}];
const CATS_GAL=['Entrenamientos','Preparación','Participantes','Recorrido','Día del reto'];
const TIERS=[['oficial','Patrocinadores',4,'main']];

/* imágenes rotas: fondo oscuro en vez de icono roto */
addEventListener('error',e=>{const t=e.target;if(t&&t.tagName==='IMG'&&!t.closest('.lb')){t.style.display='none';t.parentElement&&t.parentElement.classList.add('noimg')}},true);
/* ===================================================================================== */
function init(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const f2=n=>String(n).padStart(2,'0'),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ev=new Date(CONFIG.fecha),now=new Date(),demo=/[?&]demo=1/.test(location.search);
const safeUrl=u=>/^https?:\/\//i.test(u)?u:'';


/* marquesina */
$('#mq').innerHTML=Array(8).fill('<span>50 KM</span><span>·</span><span>7 HORAS</span><span>·</span><span>UNA SOLA META</span><span>·</span>').join('');

/* nav */
const nav=$('#nav'),burger=$('.burger'),menu=$('#menu'),prog=$('#prog'),kmv=$('#kmv'),topb=$('#top'),heroimg=$('#heroimg'),hero=$('#inicio');
const setMenu=o=>{menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
burger.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
$$('#menu a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
let tick=false;
function onScroll(){const h=document.documentElement,y=h.scrollTop,p=y/((h.scrollHeight-h.clientHeight)||1);
 prog.style.transform=`scaleX(${p})`;kmv.textContent=Math.round(p*50);topb.classList.toggle('v',y>700);nav.classList.toggle('sc',y>40);
 if(!reduce&&heroimg&&y<innerHeight*1.2)heroimg.style.transform=`translate3d(0,${y*.22}px,0)`;tick=false}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
topb.onclick=()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'});
const links=$$('#menu a'),sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id]').forEach(s=>sio.observe(s));

/* aparición al hacer scroll */
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
const watch=r=>$$('.rv',r).forEach(el=>rio.observe(el));watch();

/* números animados */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);
 const el=e.target,to=+el.dataset.to,pad=+el.dataset.pad||0,t0=performance.now();
 if(reduce){el.textContent=String(to).padStart(pad,'0');return}
 (function f(t){const p=Math.min((t-t0)/1300,1),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=String(v).padStart(pad,'0');if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
$$('[data-to]').forEach(el=>cio.observe(el));

/* cuenta regresiva */
const cu=$('#cuenta');
function cd(){const d=ev-new Date();if(d<=0){cu.innerHTML='<b style="font:400 2.4rem var(--h);color:var(--acc)">Hoy es el día</b>';return}
 const u=(v,l)=>`<span><b>${f2(v)}</b><small>${l}</small></span>`;
 cu.innerHTML='<div class="l">Faltan</div>'+u(Math.floor(d/864e5),'días')+u(Math.floor(d/36e5)%24,'horas')+u(Math.floor(d/6e4)%60,'min')+u(Math.floor(d/1e3)%60,'seg')}
cd();setInterval(cd,1000);

/* en vivo */
const fin=new Date(+ev+24*36e5),isDay=demo||(now>=ev&&now<fin),after=now>=fin&&!demo;
function embed(u){if(!u)return'';const m=u.match(/(?:youtu\.be\/|v=|\/live\/|\/embed\/)([\w-]{11})/)||(/^[\w-]{11}$/.test(u)?[0,u]:null);
 if(m)return`https://www.youtube.com/embed/${m[1]}?rel=0`;
 if(/facebook\.com/.test(u))return`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(u)}&show_text=false`;return''}
const RUN=(CONFIG.corredores||[]).filter(r=>r&&r.nombre),LIVE=RUN.filter(r=>safeUrl(r.livetrack)),src=embed(CONFIG.envivo),vid=$('#vid'),lvb=$('#lvb'),lvt=$('#lvt'),active=!!(src||safeUrl(CONFIG.seguimientoUrl)||LIVE.length);
if(src)vid.innerHTML=`<iframe src="${esc(src)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Transmisión en vivo RETO50/7"></iframe>`;
else vid.innerHTML=`<p><b>${isDay?'Día del reto':'27 de diciembre'}</b>La transmisión de RETO50/7 aparecerá aquí el día del evento. Activa las notificaciones en nuestras redes.</p>`;
if(safeUrl(CONFIG.seguimientoUrl)){$('#lvmap').innerHTML=`<iframe src="${esc(CONFIG.seguimientoUrl)}" title="Mapa de seguimiento" loading="lazy"></iframe>`;$('#lvst').textContent='Activo'}
if(RUN.length){$('#runners').innerHTML=`<h3 class="rl">Sigue a cada corredor</h3><ul>${RUN.map(r=>{const u=safeUrl(r.livetrack);return`<li><span>${esc(r.nombre)}</span>${u?`<a class="btn" href="${esc(u)}" target="_blank" rel="noopener noreferrer">Ver en vivo ↗</a>`:'<em>Enlace pendiente</em>'}</li>`}).join('')}</ul>`}
if(LIVE.length){$('.lvside strong').textContent=LIVE.length;$('#lvst').textContent='Activo';if(!safeUrl(CONFIG.seguimientoUrl)){const c=$('#lvmap .chip');c.className='chip';c.innerHTML='<i></i>Enlaces disponibles';$('#lvmap b').textContent='Seguimiento por corredor';$('#lvmap p').textContent='Elige un corredor en la lista de abajo para abrir su seguimiento en vivo. Se abre en otra pestaña.'}}
if(isDay&&active){lvb.className='chip on rv in';lvt.textContent='En vivo ahora';$('#nlv').classList.add('on')}
else if(isDay){lvb.className='chip wait rv in';lvt.textContent='Día del reto · seguimiento pendiente de activación'}
else if(after){lvb.className='chip rv in';lvt.textContent='Evento finalizado'}
else{lvt.textContent=active?'Próximamente · 27 dic':'Pendiente de activación'}


/* recorrido: tarjetas + mapa */
const ol=$('#pts');
ol.innerHTML=PTS.map((p,i)=>`<li tabindex="0" data-i="${i}"><em>${i+1}</em><h3>${esc(p[2])}</h3><code>${esc(DMS[i])}</code><small><span>Distancia: pendiente</span><a href="https://www.google.com/maps?q=${p[0]},${p[1]}" target="_blank" rel="noopener">Abrir en Google Maps ↗</a></small></li>`).join('');
let go=i=>{ $$('#pts li').forEach((l,k)=>l.classList.toggle('on',k===i)) };
const mp=$('#mapa');
function initMap(){
 if(!window.L){mp.innerHTML='<p style="padding:2rem;color:var(--mut)">No se pudo cargar el mapa. Revisa tu conexión.</p>';return}
 const map=L.map(mp,{scrollWheelZoom:false}),mks=[];
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; OpenStreetMap'}).addTo(map);
 PTS.forEach((p,i)=>mks.push(L.marker([p[0],p[1]],{icon:L.divIcon({className:'',html:`<div class="mk${i==PTS.length-1?' fin':''}">${i+1}</div>`,iconSize:[32,32],iconAnchor:[16,16]}),title:p[2],keyboard:false}).bindPopup(p[2]).addTo(map)));
 const b=L.featureGroup(mks).getBounds().pad(.2);map.fitBounds(b);
 go=i=>{$$('#pts li').forEach((l,k)=>l.classList.toggle('on',k===i));$$('.mk').forEach((m,k)=>m.classList.toggle('on',k===i));map.flyTo(PTS[i],14,{duration:reduce?0:1.1});mks[i].openPopup()};
 mp.addEventListener('click',()=>map.scrollWheelZoom.enable(),{once:true});
 CONFIG.gpx&&fetch(CONFIG.gpx).then(r=>r.ok?r.text():Promise.reject()).then(x=>{const d=new DOMParser().parseFromString(x,'application/xml'),ll=$$('trkpt',d).map(n=>[+n.getAttribute('lat'),+n.getAttribute('lon')]);
  if(ll.length>1){const l=L.polyline(ll,{color:'#FF4B1F',weight:4}).addTo(map);map.fitBounds(l.getBounds().pad(.1))}}).catch(()=>{});
 setTimeout(()=>map.invalidateSize(),400)}
ol.addEventListener('click',e=>{const li=e.target.closest('li');if(li&&!e.target.closest('a'))go(+li.dataset.i)});
ol.addEventListener('keydown',e=>{if(e.key==='Enter'){const li=e.target.closest('li');if(li)go(+li.dataset.i)}});
if(document.readyState==='complete')initMap();else addEventListener('load',initMap);

/* patrocinadores */
const sp=$('#spons'),conf=CONFIG.patrocinadores||[];
sp.innerHTML=TIERS.map(([k,t,n,c])=>{const L=conf.filter(s=>s.categoria===k&&s.logo);
 const cards=L.map(s=>{const img=`<img loading="lazy" src="${esc(s.logo)}" alt="${esc(s.nombre)}">`,u=safeUrl(s.url||''),
  rs=[s.instagram?`<a href="https://instagram.com/${esc(s.instagram)}" target="_blank" rel="noopener">@${esc(s.instagram)}</a>`:'',u?`<a href="${esc(u)}" target="_blank" rel="noopener">Sitio web</a>`:''].join('');
  return`<div class="lg">${img}${rs?`<div class="rs">${rs}</div>`:''}</div>`}).join('');
 const free=Array(Math.max(3-L.length,(3-L.length%3)%3)).fill('<div class="lg vacio">Espacio disponible</div>').join('');
 return`<div class="tier ${c} rv"><h3>${t}</h3><div class="logos">${cards}${free}</div></div>`}).join('');
watch(sp);

/* galería */
const items=(CONFIG.galeria&&CONFIG.galeria.length?CONFIG.galeria:REF_GAL).map(g=>({...g,ref:!(CONFIG.galeria&&CONFIG.galeria.length)}));
const fil=$('#fil'),gal=$('#gal');let cur='Todas',shown=[];
fil.innerHTML=['Todas',...CATS_GAL].map(c=>`<button type="button" class="${c==='Todas'?'on':''}" data-c="${c}">${c}</button>`).join('');
function drawGal(){shown=items.filter(i=>cur==='Todas'||i.cat===cur);
 gal.innerHTML=shown.length?shown.map((g,i)=>`<button class="gi" data-i="${i}" aria-label="Ampliar: ${esc(g.alt)}"><img loading="lazy" src="${esc(g.src)}" alt="${esc(g.alt)}">${(g.texto||g.nombre)?`<span class="cap">${g.texto?esc(g.texto):''}${g.nombre?`<span class="who">${esc(g.nombre)}${g.ig?' · @'+esc(g.ig):''}</span>`:''}</span>`:''}<span class="tag">${esc(g.cat)}</span>${g.ref?'<span class="tag">Foto de referencia</span>':''}</button>`).join(''):`<div class="gi ph">Fotos oficiales de «${esc(cur)}» próximamente</div>`}
fil.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cur=b.dataset.c;$$('button',fil).forEach(x=>x.classList.toggle('on',x===b));drawGal()});drawGal();
const lb=$('#lb'),lbi=$('img',lb),lbp=$('p',lb);let li=0,last=null;
function show(i){li=(i+shown.length)%shown.length;lbi.src=shown[li].src;lbi.alt=shown[li].alt;lbp.innerHTML=(shown[li].texto?esc(shown[li].texto)+' — ':'')+(shown[li].nombre?`<b>${esc(shown[li].nombre)}</b>`+(shown[li].ig?` · <a href="https://www.instagram.com/${encodeURIComponent(shown[li].ig)}" target="_blank" rel="noopener" style="color:var(--acc)">@${esc(shown[li].ig)}</a>`:'')+' — ':'')+`${esc(shown[li].cat)} · ${li+1}/${shown.length}`}
gal.addEventListener('click',e=>{const b=e.target.closest('.gi[data-i]');if(!b)return;last=b;show(+b.dataset.i);lb.classList.add('open');document.body.style.overflow='hidden';$('.x',lb).focus()});
const closeLb=()=>{lb.classList.remove('open');document.body.style.overflow='';last&&last.focus()};
$('.x',lb).onclick=closeLb;$('.pv',lb).onclick=()=>show(li-1);$('.nx',lb).onclick=()=>show(li+1);lb.addEventListener('click',e=>{if(e.target===lb)closeLb()});
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')show(li-1);if(e.key==='ArrowRight')show(li+1)});

/* QR de subida de fotos */
const su=safeUrl(CONFIG.subirFotosUrl);
if(su){const b=$('#qrbtn');b.href=su;b.target='_blank';b.rel='noopener';b.textContent='Subir fotografías';b.removeAttribute('aria-disabled');
 const s=document.createElement('script');s.src='assets/vendor/qrcode/qrcode.js';
 s.onload=()=>{try{const q=qrcode(0,'M');q.addData(su);q.make();const qb=$('#qrb');qb.className='qrb';qb.innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(_){}};document.head.appendChild(s)}
else $('#qrbtn').addEventListener('click',e=>e.preventDefault());

/* contacto / redes / footer */
const A=(h,t,x='')=>`<a href="${esc(h)}" target="_blank" rel="noopener"${x}>${t}</a>`;
const wa=CONFIG.whatsapp?'https://wa.me/'+CONFIG.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent('Hola, quiero información sobre RETO50/7'):'';
let info='',fs='';const IGS=[...(CONFIG.instagram?[CONFIG.instagram]:[]),...(CONFIG.instagrams||[])].filter((u,i,a)=>u&&a.indexOf(u)===i);
IGS.forEach(u=>{const h='https://instagram.com/'+encodeURIComponent(u);info+=A(h,`<span>Instagram @${esc(u)}</span><span>↗</span>`);fs+=A(h,'Instagram @'+esc(u))});
if(wa){info+=A(wa,'<span>WhatsApp</span><span>↗</span>');fs+=A(wa,'WhatsApp')}
if(CONFIG.correo){info+=`<a href="mailto:${esc(CONFIG.correo)}"><span>${esc(CONFIG.correo)}</span><span>↗</span></a>`;fs+=`<a href="mailto:${esc(CONFIG.correo)}">${esc(CONFIG.correo)}</a>`}
$('#info').innerHTML=info||'<p class="pend">[Pendiente: Instagram, WhatsApp y correo oficiales en CONFIG]</p>';
$('#fsoc').innerHTML=fs||'<p>Próximamente</p>';
const confN=conf.filter(s=>s.logo);$('#fsp').innerHTML=confN.length?confN.map(s=>`<p>${esc(s.nombre)}</p>`).join(''):'<p>Espacios disponibles</p>';
$('#soc').innerHTML=(IGS[0]?A('https://instagram.com/'+encodeURIComponent(IGS[0]),'Instagram','class="btn"'):'')+(wa?A(wa,'Escríbenos','class="btn ghost"'):'')+(CONFIG.envivo&&!src?A(CONFIG.envivo,'Ver transmisión','class="btn"'):'');

/* formulario */
const fc=$('#fc'),fm=$('#fm'),ta=$('textarea',fc);
function setTab(t){fc.tipo.value=t;fc.classList.toggle('pat',t==='patrocinador');$$('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===t))}
$$('[data-tab]').forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.tab)));
ta.addEventListener('input',()=>$('#cc').textContent=ta.value.length+' / 600');
fc.addEventListener('submit',e=>{e.preventDefault();fm.className='msg';
 if(!fc.nombre.value.trim()||!fc.correo.validity.valid||!fc.correo.value||fc.mensaje.value.trim().length<10||(fc.tipo.value==='patrocinador'&&!fc.empresa.value.trim())){fm.textContent='Revisa los campos: nombre, correo válido y mensaje de al menos 10 caracteres'+(fc.tipo.value==='patrocinador'?' (y la empresa).':'.');fm.classList.add('err');return}
 if(fc.web.value)return;
 const t=fc.tipo.value==='patrocinador'?'Patrocinio':'Contacto general',body=`Nombre: ${fc.nombre.value}\n${fc.empresa.value?'Empresa: '+fc.empresa.value+'\n':''}Correo: ${fc.correo.value}\nTeléfono: ${fc.telefono.value}\n\n${fc.mensaje.value}`;
 if(CONFIG.correo){location.href=`mailto:${CONFIG.correo}?subject=${encodeURIComponent('RETO50/7 · '+t)}&body=${encodeURIComponent(body)}`;fm.textContent='Se abrió tu app de correo para enviar el mensaje.';fm.classList.add('ok')}
 else if(CONFIG.whatsapp){window.open('https://wa.me/'+CONFIG.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(body),'_blank');fm.textContent='Se abrió WhatsApp para enviar el mensaje.';fm.classList.add('ok')}
 else{fm.textContent='El envío aún no está configurado: completa CONFIG.correo o CONFIG.whatsapp en el código.';fm.classList.add('err')}});
}

fetch('data/site.json',{cache:'no-cache'}).then(r=>r.ok?r.json():Promise.reject(r.status))
 .then(d=>{CONFIG={...CONFIG,...d}}).catch(e=>console.warn('No se pudo cargar data/site.json; se usa la configuración vacía.',e))
 .finally(init);
