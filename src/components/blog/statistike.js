// Skripta stranice "SEO and digital PR statistics" (Statistike.astro): birači, karta, kalkulator, kopiranje i preuzimanje slika.
// Radi samo unutar #stats. Podaci dolaze iz <script id="stats-data">, a adresa za kopiranje iz <link rel="canonical">.
const root=document.getElementById('stats');
const D=JSON.parse(document.getElementById('stats-data').textContent);
const $=(s,r)=>(r||root).querySelector(s),$$=(s,r)=>[...(r||root).querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PAGE=document.querySelector('link[rel=canonical]').href;
const url=h=>PAGE+'#'+h;
const nf=n=>n.toLocaleString('en-US');
const ord=n=>n+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th');
const st={c:'DE',a:'DE',m:'info_search',s:'DE'};

/* ---------- copy ---------- */
function flash(b,t){if(!b.dataset.o)b.dataset.o=b.textContent;b.textContent=t;b.classList.add('ok');$('#live').textContent=t;clearTimeout(b._t);b._t=setTimeout(()=>{b.textContent=b.dataset.o;b.classList.remove('ok');$('#live').textContent=''},2000)}
async function put(b,t){let ok=false;
  try{await navigator.clipboard.writeText(t);ok=true}catch(e){
    const a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(a);a.select();
    try{ok=document.execCommand('copy')}catch(e2){}a.remove();b.focus({preventScroll:true})}
  flash(b,ok?'Copied':'Could not copy')}
const cite=o=>o.t+'\nMeasured by: '+o.w+(o.u?'\nOriginal: '+o.u:'')+'\n'+(o.u?'Found on: ':'Source: ')+'SEO and digital PR statistics, Serprise, '+url(o.h);
const num=n=>n.toFixed(1);
const M=()=>D.m.find(x=>x.id===st.m);
const FIG={
  sources:()=>D.fig.sources,
  campaign:()=>D.fig.campaign,
  country(){const c=D.c[st.a];return{t:aiText(c).join(' ')+' Most cited sites: '+c.ai.top.map(x=>x[0]+' ('+x[1]+' answers)').join(', ')+'.',w:'Serprise, '+c.ai.n+' AI answers with a source in '+c.p+', 28 December 2026',h:'ai-country'}},
  map(){const m=M();return{t:m.title+'. '+m.what,w:m.who,u:m.url,h:'your-country'}},
  card(){const c=D.c[st.c];return{t:c.n+' compared with the EU average, 2026: '+D.m.filter(m=>m.card).map(m=>{const v=c.v[m.id];return m.label+': '+(v?v[0].toFixed(1)+'% (EU '+m.eu.toFixed(1)+'%, '+rank(v,m)+')':'no 2026 figure')}).join('; ')+'. '+D.cond,w:'Eurostat, 2026 (datasets '+D.m.filter(m=>m.card).map(m=>m.url.split('/view/')[1].split('/')[0]).join(', ')+')',u:'https://ec.europa.eu/eurostat/databrowser/',h:'country-'+st.c.toLowerCase()}},
  searches(){const s=D.s[st.s];return{t:'Of 100 Google searches in '+s.n+', '+s.v[0].toFixed(1)+' lead to a click to another website, '+s.v[1].toFixed(1)+' to a click to another Google service, '+s.v[2].toFixed(1)+' end without a click and '+s.v[3].toFixed(1)+' lead to a new search.',w:D.fig.searches.w,u:D.fig.searches.u,h:'searches'}},
  calc(){const r=calc();return{t:r.copy,w:D.fig.calc.w,u:D.fig.calc.u,h:'calculator'}}
};
root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const k=b.dataset.copy;
  if(k)put(b,cite(D.tl[k]||FIG[k]()));
  else if(b.classList.contains('c')){const li=b.closest('li'),a=$('a.o',li);put(b,cite({t:$('.t1',li).textContent,w:li.dataset.w||$('.w',li).textContent,u:a&&a.href,h:li.id}))}
  else if(b.dataset.link)put(b,url('country-'+st.c.toLowerCase()));
  else if(b.dataset.png)png(b,b.dataset.png);
});

/* ---------- AI sources by country ---------- */
function aiText(c){const a=c.ai;return['In '+c.p+', '+a.home+'% of the citations went to sites run by '+c.a+' organisations, on average across the three tools.','With 20 other questions like these, it could be anywhere from '+a.lo+'% to '+a.hi+'%.','Companies that sell were the most cited type of site, with '+a.co+'% of citations on average.']}
function setA(k){const c=D.c[k];if(!c||!c.ai)return;st.a=k;$('#asel').value=k;
  $('#aout').innerHTML='<p>'+esc(aiText(c).join(' '))+'</p><h5 class="h4" style="font-size:16px">Most cited single sites in '+esc(c.p)+', out of '+c.ai.n+' answers with a source</h5><ol class="srcs">'+c.ai.top.map(x=>'<li><b>'+esc(x[0])+'</b><span>'+esc(D.ty[x[2]])+'</span><em>'+x[1]+' answers</em></li>').join('')+'</ol>'}
$('#asel').addEventListener('change',e=>{setC(e.target.value);$('#live').textContent='Results for '+D.c[st.a].n});

/* ---------- map and country card ---------- */
const svg=$('#eumap'),ks=$$('.k',svg),kel=k=>ks.find(x=>x.dataset.c===k);
const val=(k,m)=>{const v=D.c[k].v[m.id];return v?v[0]:null};
const show=(k,m)=>{const v=val(k,m);return v==null?m.none:v.toFixed(m.dp)+'%'};
const cls=(v,m)=>v==null?'fx':'f'+m.steps[m.bins.filter(b=>v>=b).length];
const rank=(v,m)=>(v[2]?'joint ':'')+ord(v[1])+' of '+(m.nc<27?'the '+m.nc+' countries with a figure':'27');
const FILL={f0:'#a2bace',f1:'#7b9bb7',f2:'#547898',f3:'#325675',f4:'#102b43'};
function legend(m){const b=m.bins,f=m.steps,t=['under '+b[0]+'%'];for(let i=0;i<b.length;i++)t.push(i<b.length-1?b[i]+' to '+b[i+1]+'%':b[i]+'% or more');
  const r=t.map((x,i)=>['f'+f[i],x]);if(m.nc<27)r.push(['fx',m.none]);return r}
function setM(id){st.m=id;const m=M();$('#msel').value=id;$('#mt').textContent=m.title;$('#mw').textContent=m.what;
  $('#ms').innerHTML=esc(m.who)+'. '+(m.url?'<a href="'+esc(m.url)+'" rel="noopener">Source</a>. ':'')+'Map: Serprise, borders from Natural Earth. Overseas regions and small islands are not drawn.'+(m.note?' '+esc(m.note):'');
  ks.forEach(p=>{const k=p.dataset.c;p.setAttribute('class','k '+cls(val(k,m),m));p.setAttribute('aria-label',D.c[k].n+', '+show(k,m))});
  now();$('#mlg').innerHTML=legend(m).map(x=>'<li><svg viewBox="0 0 16 16" aria-hidden="true"><rect width="16" height="16" rx="3" class="'+x[0]+'"/></svg>'+x[1]+'</li>').join('')}
function now(){const m=M(),c=D.c[st.c],v=c.v[m.id];$('#now').innerHTML=esc(c.n)+': <b>'+esc(show(st.c,m))+'</b>'+(m.card?', EU average '+num(m.eu)+'%':v?', likely range '+c.ai.lo+'% to '+c.ai.hi+'%':'')+'. <span class="s">'+esc(m.label)+'.</span>'}
const ring=k=>{const p=kel(k);if(p.tagName==='path')return p.getAttribute('d');const x=+p.getAttribute('cx'),y=+p.getAttribute('cy'),r=+p.getAttribute('r');return'M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+-2*r+' 0z'};
function setC(k,user){const c=D.c[k];if(!c)return;st.c=k;$('#csel').value=k;
  ks.forEach(p=>{const on=p.dataset.c===k;p.setAttribute('aria-checked',on);p.setAttribute('tabindex',on?0:-1)});
  $('#sel').setAttribute('d',ring(k));now();
  $('#card').innerHTML='<h4>'+esc(c.n)+'</h4><p class="s">Blue bar: '+esc(c.n)+'. Red line: EU average.</p><p class="s cond">'+esc(D.cond)+'</p><dl>'+D.m.filter(m=>m.card).map(m=>{const v=c.v[m.id];
    return'<div class="r"><dt>'+esc(m.label)+'</dt><dd>'+(v?'<div class="v"><b>'+v[0].toFixed(1)+'%</b><div class="tr" aria-hidden="true"><i style="width:'+v[0]+'%"></i><u style="left:'+m.eu+'%"></u></div></div><small>'+rank(v,m)[0].toUpperCase()+rank(v,m).slice(1)+'. EU average: '+m.eu.toFixed(1)+'%. <a href="'+esc(m.url)+'" rel="noopener" aria-label="Source: Eurostat, '+esc(m.label)+'">Source</a></small>':'<small>Eurostat has no 2026 figure for '+esc(c.p)+'. EU average: '+m.eu.toFixed(1)+'%, from the 18 countries with data.</small>')+'</dd></div>'}).join('')+'</dl>'+(c.ai?'<p class="s" style="margin-top:8px"><a href="#ai-country">What AI answers cite in '+esc(c.p)+'</a></p>':'');
  if(c.ai)setA(k);
  if(user)$('#live').textContent=c.n+', '+show(k,M());if(user)try{history.replaceState(null,'','#country-'+k.toLowerCase())}catch(e){}}
$('#csel').addEventListener('change',e=>setC(e.target.value,true));
$('#msel').addEventListener('change',e=>setM(e.target.value));
svg.setAttribute('role','radiogroup');svg.setAttribute('aria-label','Choose a country on the map');svg.removeAttribute('aria-labelledby');
ks.forEach(p=>{p.setAttribute('role','radio');const t=$('title',p);if(t)t.remove()});
let touch=false;svg.addEventListener('pointerdown',e=>{touch=e.pointerType!=='mouse'});
function bubble(k,e){const r=svg.getBoundingClientRect();tip.innerHTML='<b>'+esc(D.c[k].n)+'</b> '+esc(show(k,M()));tip.hidden=false;const h=tip.offsetWidth/2;tip.style.left=Math.max(h,Math.min(r.width-h,e.clientX-r.left))+'px';tip.style.top=(e.clientY-r.top)+'px'}
/* a finger next to one of the small states drawn as circles counts as a tap on it */
function closest(e){const p=e.target.closest('.k');if(p)return p.dataset.c;if(!touch)return null;let b=null,bd=28;ks.forEach(q=>{if(q.tagName!=='circle')return;const r=q.getBoundingClientRect(),d=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);if(d<bd){bd=d;b=q.dataset.c}});return b}
svg.addEventListener('click',e=>{const k=closest(e);if(!k)return;setC(k,true);if(touch)bubble(k,e)});
function near(k,x,y){const a=D.c[k];let best,bs=1e9;for(const q in D.c){if(q===k)continue;const b=D.c[q],dx=b.x-a.x,dy=b.y-a.y,f=dx*x+dy*y,s=Math.abs(dx*y)+Math.abs(dy*x);if(f<=0||s>f*1.6)continue;const w=f+1.4*s;if(w<bs){bs=w;best=q}}return best}
svg.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],l=Object.keys(D.c);let k;
  if(d)k=near(st.c,d[0],d[1]);else if(e.key==='Home')k=l[0];else if(e.key==='End')k=l[l.length-1];else if(e.key===' '||e.key==='Enter')k=st.c;else return;
  e.preventDefault();if(k){setC(k,true);kel(k).focus({preventScroll:true})}});
const tip=$('#tip');
svg.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const p=e.target.closest('.k');if(!p){tip.hidden=true;return}bubble(p.dataset.c,e)});
svg.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')tip.hidden=true});
['#csel','#msel'].forEach(s=>$(s).addEventListener('change',()=>tip.hidden=true));

/* ---------- 100 searches ---------- */
function setS(k){st.s=k;const s=D.s[k];let i=0;const cs=$$('#dots circle');s.d.forEach((n,g)=>{for(let j=0;j<n;j++)cs[i++].setAttribute('class','p'+g)});
  $('#dots').setAttribute('aria-label',FIG.searches().t);$('#sh').textContent='100 Google searches in '+s.n;$$('#slg b').forEach((b,g)=>b.textContent=s.v[g].toFixed(1));
  $('#sg').textContent=s.y.toFixed(1)+' of 100 searches get a click. '+s.no.toFixed(1)+' do not.'}
$$('input[name=sc]').forEach(r=>r.addEventListener('change',()=>setS(r.value)));

/* ---------- calculator ---------- */
const rd=x=>{if(x<10)return Math.round(x);const p=Math.pow(10,Math.floor(Math.log10(x))-1);return Math.round(x/p)*p};
const per=n=>nf(n)+(n===1?' click':' clicks')+' a month';
/* whole numbers only: 12500, 12.500, 12,500 and 12 500 all mean twelve and a half thousand */
function clicks(){const s=$('#cl').value.trim().replace(/[\u00a0\u2009\u202f]/g,' ');return/^\d+$/.test(s)||/^\d{1,3}([.,' \u2019]\d{3})+$/.test(s)?+s.replace(/\D/g,''):NaN}
function calc(){const n=clicks(),i=+$('#ct').value,c=D.k[i],p=c[1];
  if(!(n>0)||n>1e10)return{big:'Enter your clicks per month',sub:'Use a whole number above 0, for example 12,500.',copy:''};
  const lo=rd(n*p/100),hi=rd(n*p/(100-p)),r=hi<1?'Less than 1 click a month':(lo===hi?'About '+nf(hi):'About '+nf(lo)+' to '+nf(hi))+(hi===1?' click':' clicks')+' a month';
  const who=c[2]?'an average website':'an average website of the type “'+c[0]+'”';
  return{big:r,sub:'Lost by '+who+' in Germany with '+per(n)+'. The share is '+p+'%.',copy:'With '+per(n)+' from Google, '+who+' in Germany loses '+r[0].toLowerCase()+r.slice(1)+' to Google\'s AI Overviews. This is an estimate based on a share of '+p+'%.'}}
function drawCalc(){const r=calc();$('#co').innerHTML='<span class="big">'+esc(r.big)+'</span><small>'+esc(r.sub)+'</small>';$('[data-copy=calc]').disabled=!r.copy}
$('#cl').addEventListener('input',drawCalc);$('#cl').addEventListener('change',()=>{const n=clicks();if(n>0)$('#cl').value=nf(n)});$('#ct').addEventListener('change',drawCalc);

/* ---------- PNG: shapes as an SVG image, text drawn on the canvas with the fonts the page already uses ---------- */
const SG='"Space Grotesk",Inter,Arial,sans-serif',IN='Inter,Arial,sans-serif',mc=document.createElement('canvas').getContext('2d');
const T=(x,y,t,o)=>{o=o||{};return'<text x="'+x+'" y="'+y+'" font-family=\''+(o.g?SG:IN)+'\' font-size="'+(o.s||22)+'" font-weight="'+(o.w||400)+'" fill="'+(o.c||'#102b43')+'"'+(o.a?' text-anchor="'+o.a+'"':'')+(o.g?' letter-spacing="-.4"':'')+'>'+esc(t)+'</text>'};
function wrap(t,w,s,g,b){mc.font=(b||400)+' '+s+'px '+(g?SG:IN);const o=[];let l='';for(const x of t.split(' ')){const n=l?l+' '+x:x;if(mc.measureText(n).width>w&&l){o.push(l);l=x}else l=n}o.push(l);return o}
const para=(x,y,t,w,o)=>{const L=wrap(t,w,o.s,o.g,o.w);return[L.map((l,i)=>T(x,y+i*o.lh,l,o)).join(''),y+L.length*o.lh]};
function frame(title,sub,body,foot){let y=92,s='',r;[r,y]=para(60,y,title,1080,{s:42,lh:50,g:1,w:700});s+=r;[r,y]=para(60,y+2,sub,1080,{s:22,lh:32,c:'#34506a'});s+=r;[r,y]=body(y+4);s+=r;y+=26;s+='<path d="M60 '+y+'H1140" stroke="#d6deea" stroke-width="2"/>';y+=36;
  for(const f of foot){[r,y]=para(60,y,f,1080,{s:18.5,lh:27,c:'#52657a'});s+=r}
  s+=T(60,y+12,'serprise.agency',{s:22,w:700,g:1,c:'#ba2525'});y+=46;
  return{w:1200,h:Math.ceil(y),s}}
const dot=(x,y,r,g,k)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+['#ba2525','#fff','#102b43','#fff'][g]+'" stroke="'+['#ba2525','#ba2525','#102b43','#102b43'][g]+'" stroke-width="'+(k||4)+'"/>';
const PNG={
  sources(){const f=D.fig.sources,X=[470,706,942];return frame(f.title,f.sub,y=>{let s='';y+=44;f.cols.forEach((c,i)=>{s+=T(X[i],y,c[0],{s:23,w:600})+T(X[i],y+27,c[1],{s:18,c:'#52657a'})});y+=50;
    f.rows.forEach((r,j)=>{s+='<path d="M60 '+y+'H1140" stroke="#e1e6ef" stroke-width="2"/>'+T(60,y+37,r[0],{s:21,w:j?400:600});r[2].forEach((v,i)=>{const w=Math.max(3,v*2.2);s+='<path d="M'+X[i]+' '+(y+18)+'h'+(w-3)+'q3 0 3 3v18q0 3 -3 3h-'+(w-3)+'z" fill="'+(j?'#6f879d':'#ba2525')+'"/>'+T(X[i]+w+10,y+38,r[3][i],{s:21,w:600})});y+=60});return[s,y]},f.foot)},
  map(){const m=M(),c=D.c[st.c],v=c.v[m.id];return frame(m.title,m.what,y=>{const k=.66;let s='<defs><pattern id="hx" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#fff"/><rect width="5" height="14" fill="#a2bace"/></pattern><clipPath id="cp"><rect width="1000" height="1010"/></clipPath></defs><g transform="translate(60 '+(y+6)+') scale('+k+')" clip-path="url(#cp)"><path d="'+$('.ctx',svg).getAttribute('d')+'" fill="#eceff3" stroke="#fff" stroke-width="1.5"/>';
    ks.forEach(p=>{const f=cls(val(p.dataset.c,m),m);s+='<path d="'+ring(p.dataset.c)+'" fill="'+(FILL[f]||'url(#hx)')+'" stroke="#fff" stroke-width="2"/>'});
    s+='<path d="'+ring(st.c)+'" fill="none" stroke="#ba2525" stroke-width="5" stroke-linejoin="round"/></g>';
    let z=y+76;const X=770;s+=T(X,z,c.n,{s:32,w:700,g:1});z+=74;s+=T(X,z,show(st.c,m),{s:v?72:32,w:700,g:1,c:'#ba2525'});z+=44;
    const L=[];if(v&&m.card){L.push(rank(v,m));L.push('EU average: '+m.eu.toFixed(1)+'%')}else if(m.card)L.push('EU average: '+m.eu.toFixed(1)+'%');else if(v)L.push('likely range '+c.ai.lo+'% to '+c.ai.hi+'%');
    for(const l of L){const r=para(X,z,l[0].toUpperCase()+l.slice(1),370,{s:21,lh:30,c:'#34506a'});s+=r[0];z=r[1]}z+=50;
    legend(m).forEach(x=>{s+='<rect x="'+X+'" y="'+(z-19)+'" width="24" height="24" rx="4" fill="'+(FILL[x[0]]||'url(#hx)')+'"/>'+T(X+36,z,x[1],{s:20});z+=36});return[s,y+676]},['Source: '+m.who+'. Map: Serprise. Borders: Natural Earth.'].concat(m.note?[m.note]:[]))},
  searches(){const s0=D.s[st.s],f=D.fig.searches;return frame(f.title,'100 Google searches in '+s0.n+', January to April 2026',y=>{let s='',i=0;s0.d.forEach((n,g)=>{for(let j=0;j<n;j++,i++)s+=dot(82+i%10*46,y+44+Math.floor(i/10)*46,15,g)});let z=y+62;s+=T(590,z,s0.y.toFixed(1)+' get a click. '+s0.no.toFixed(1)+' do not.',{s:25,w:600});z+=66;
    f.labels.forEach((l,g)=>{s+=dot(606,z-9,12,g)+T(636,z,s0.v[g].toFixed(1),{s:33,w:700,g:1});const r=para(730,z-2,l,410,{s:21,lh:29});s+=r[0];z=Math.max(z+76,r[1]+44)});return[s,Math.max(y+480,z-40)]},f.foot.concat(st.s==='FR'?[f.fr]:[]))},
  campaign(){const f=D.fig.campaign;return frame(f.title,f.sub,y=>{let s='';const B=[[60,'246','first emails,','#102b43','plus about 120 follow-ups'],[430,'12','news sites ran the study','#ba2525'],[830,'7','of them linked to it','#ba2525']];y+=84;B.forEach((b,i)=>{s+=T(b[0],y,b[1],{s:78,w:700,g:1,c:b[3]})+T(b[0],y+36,b[2],{s:22})+(b[4]?T(b[0],y+64,b[4],{s:22}):'');if(i<2){const a=B[i+1][0]-46,x=b[0]+(i?120:180);s+='<path d="M'+x+' '+(y-26)+'H'+a+'" stroke="#9fb2c5" stroke-width="3"/><path d="M'+a+' '+(y-34)+'l13 8l-13 8z" fill="#9fb2c5"/>'}});
    y+=206;const X=d=>92+(d-11)*63.5,ev={11:1,15:1,22:1};f.days.forEach(d=>{ev[d[0]]=1;d[1].forEach((l,j)=>s+=dot(X(d[0]),y-24-j*38,13,l?0:1,5))});s+='<path d="M60 '+y+'H1140" stroke="#102b43" stroke-width="3"/>';for(let d=11;d<28;d++)s+=T(X(d),y+30,d,{s:20,a:'middle',w:ev[d]?600:400,c:ev[d]?'#102b43':'#5f7083'});
    s+='<rect x="'+(X(15)-30)+'" y="'+(y+46)+'" width="'+(X(22)-X(15)+60)+'" height="42" rx="9" fill="#e6ecf3"/>'+T((X(15)+X(22))/2,y+74,'246 first emails sent',{s:20,a:'middle'})+T(62,y+74,'Study published',{s:20});
    y+=132;s+=dot(74,y-7,11,0,5)+T(98,y,'links to the study',{s:20})+dot(324,y-7,11,1,5)+T(348,y,'names us without a link',{s:20});return[s,y+6]},f.foot)}
};
const fonts=()=>Promise.all(['400 20px Inter','600 20px Inter','700 20px "Space Grotesk"'].map(f=>document.fonts.load(f)));
async function png(b,k){b.disabled=true;try{
  await fonts();const f=PNG[k](),z=2;
  const doc=new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg" width="'+f.w*z+'" height="'+f.h*z+'" viewBox="0 0 '+f.w+' '+f.h+'"><rect width="100%" height="100%" fill="#fff"/>'+f.s+'</svg>','image/svg+xml');
  const texts=[...doc.querySelectorAll('text')];texts.forEach(t=>t.remove());
  const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(doc));await im.decode();
  const c=document.createElement('canvas'),x=c.getContext('2d');c.width=f.w*z;c.height=f.h*z;x.drawImage(im,0,0);x.scale(z,z);
  texts.forEach(t=>{const g=n=>t.getAttribute(n);x.font=g('font-weight')+' '+g('font-size')+'px '+g('font-family');x.fillStyle=g('fill');x.textAlign=g('text-anchor')==='middle'?'center':'left';if('letterSpacing' in x)x.letterSpacing=(g('letter-spacing')||0)+'px';x.fillText(t.textContent,+g('x'),+g('y'))});
  const bl=await new Promise((r,j)=>c.toBlob(v=>v?r(v):j(new Error('png')),'image/png')),a=document.createElement('a');
  a.href=URL.createObjectURL(bl);a.download='serprise-'+({sources:'ai-sources',map:'eu-map-'+st.m.replace('_','-')+'-'+st.c.toLowerCase(),searches:'100-google-searches-'+st.s.toLowerCase(),campaign:'campaign-246-12-7'}[k])+'.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);flash(b,'Downloaded')
 }catch(e){flash(b,'Could not make the image')}b.disabled=false}

/* ---------- open a closed block when a link points into it ---------- */
function reveal(h){const x=h&&h.length>1&&document.getElementById(h.slice(1));let d=x&&x.closest('details'),ch=false;while(d){if(!d.open){d.open=true;ch=true}d=d.parentElement.closest('details')}return ch&&x}
root.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a)reveal(a.getAttribute('href'))});
const revealHash=()=>{const x=reveal(location.hash);if(x)x.scrollIntoView({behavior:'instant'})};
addEventListener('hashchange',revealHash);

/* ---------- start ---------- */
$$('tr[id^=country-]').forEach(r=>r.removeAttribute('id'));
function fromHash(){const m=/^#country-([a-z]{2})$/i.exec(location.hash);if(!m)return false;let k=m[1].toUpperCase();if(k==='EL')k='GR';if(!D.c[k])return false;setC(k);$('#your-country').scrollIntoView({behavior:'instant'});return true}
let first='DE';for(const l of navigator.languages||[]){const r=(l.split('-')[1]||'').toUpperCase();if(D.c[r]){first=r;break}}
/* the AI part first gets Germany, because only ten of the 27 countries have AI results */
setA('DE');setC(first);setM('info_search');setS('DE');drawCalc();fromHash();revealHash();
/* the web fonts and images can still move the page after the first jump: go to the target once more, unless the visitor has already moved the page */
if(location.hash.length>1&&performance.getEntriesByType('navigation')[0]?.type==='navigate'){let moved=false;
  const mv=()=>{moved=true},ev=['wheel','touchmove','pointerdown','keydown'];ev.forEach(n=>addEventListener(n,mv,{passive:true}));
  const again=()=>{if(moved||fromHash())return;let x=null;try{x=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch(e){}if(x)x.scrollIntoView({behavior:'instant'})};
  const after=()=>document.fonts.ready.then(()=>requestAnimationFrame(()=>{again();ev.forEach(n=>removeEventListener(n,mv))}));
  if(document.readyState==='complete')after();else addEventListener('load',after,{once:true})}
addEventListener('hashchange',fromHash);
