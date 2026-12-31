{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,COL={L:'#86dcff',D:'#ff5144',N:'#f1c78e'},KC={in:'var(--in)',out:'var(--out)',twin:'var(--twin)'},KT={in:'Science came first',out:'The film inspired it',twin:'A resemblance or nickname'};
const store={get:k=>{try{return JSON.parse(localStorage.getItem('filmtl:'+k))}catch{return null}},set:(k,v)=>{try{localStorage.setItem('filmtl:'+k,JSON.stringify(v));return true}catch{return false}}};
const BUILT=[BSG,STARWARS,BTTF,TERM,MCU,BLADERUNNER,APES,ALIEN,AVATAR,JURASSIC,TRON,MATRIX,TREK,DUNE,DIEHARD,HALO];
let LIB=[...BUILT,...(store.get('packs')||[]).filter(p=>!BUILT.some(b=>b.id==p.id))],view='all',S,E,IT,on=new Set,open=new Set,clock='story',lens='all',sciOn=false,who=null,sel=null,selSci=null,P=innerWidth<600?19:26,hint=true,draft={},playing=null;
const scroll=$('#scroll'),track=$('#track'),web=$('#web'),ruler=$('#ruler'),stage=$('#stage'),pan=$('#pan'),fx=$('#fx'),NS='http://www.w3.org/2000/svg';
const wide=()=>innerWidth>=900,main=c=>!c.hue,uName=u=>/^\d/.test(u)?'Earth-'+u:u;

function load(s){S=s;E={};IT={};on=new Set;open=new Set;who=sel=selSci=null;
 const custom=store.get('add:'+S.id)||[];S.all=[...S.items.filter(i=>!i.custom),...custom];
 S.all.forEach((c,i)=>{IT[c.id]=c;c.seed=LIB.indexOf(S)*100+i+1;c.ev.forEach((e,j)=>{e.col=c;e.ix=j;E[e.id]=e})});
 index();$('#ttl').textContent=S.title}
function index(){ // allegiances in story order, and links in both directions
 const st={};Object.keys(S.chars).forEach(k=>st[k]=S.chars[k][1]);
 Object.values(E).forEach(e=>e.fx=new Set);
 Object.values(E).sort((a,b)=>a.col.y0-b.col.y0||a.ix-b.ix).forEach(e=>{e.state={};e.who.forEach(w=>{if(e.turn?.[w])st[w]=e.turn[w];e.state[w]=st[w]})});
 Object.values(E).forEach(e=>{e.src=new Set((e.from||[]).filter(i=>E[i]))});
 Object.values(E).forEach(e=>{(e.to||[]).forEach(i=>E[i]?.src.add(e.id))});
 Object.values(E).forEach(e=>e.src.forEach(i=>E[i].fx.add(e.id)))}
const ey=(s,y)=>{const r=Math.round(y),e=s.era||{};return!e.neg?String(r):r==0&&e.z?e.z:r<=0?-r+' '+e.neg:r+' '+e.pos};
const yr=y=>clock=='ours'?String(Math.round(y)):ey(S,y),sy=c=>c.y1!=null&&Math.round(c.y1)!=Math.round(c.y0)?ey(S,c.y0)+' to '+ey(S,c.y1):ey(S,c.y0);
const name=c=>c.num&&S.ep?S.ep+c.num:c.title,full=c=>c.num&&S.ep?S.ep+c.num+', '+c.title:c.title;

/* ---------- layout: a true linear scale, stretched only where a film is open ---------- */
const CM=Array.from({length:16},()=>({u:1.1}));
let cols=[],cur={},Lx={},H=500,geo={};
const anchor=c=>clock=='ours'?c.rel:(c.y0+(c.y1??c.y0))/2;
function layout(){
 H=stage.clientHeight;cols=S.all.filter(c=>main(c)||on.has(c.id)).sort((a,b)=>anchor(a)-anchor(b)||a.y0-b.y0);
 const FO=S.fold||[150,14],wc=S.P?56:Math.min(108,Math.max(52,P*.95)),pad=70,ys=cols.map(anchor);let a=Math.min(...ys),b=Math.max(...ys);
 if(clock=='ours'&&sciOn&&S.sci?.length){a=Math.min(a,...S.sci.map(s=>s.y));b=Math.max(b,...S.sci.map(s=>s.y))}
 const ks=[...new Set([a,b,...cols.flatMap(c=>clock=='ours'?[c.rel]:[c.y0,c.y1??c.y0,anchor(c)])])].sort((p,q)=>p-q);let cut=0;Lx.brk=[];ks.forEach((v,i)=>{if(i&&v-ks[i-1]>FO[0]){const o=v-ks[i-1]-FO[1];Lx.brk.push([ks[i-1],v,o]);}});
 const fold=y=>U(y,Lx.brk);let prev=-1e9,ex=0;
 cols.forEach(c=>{c.W=Math.max(150+c.ev.length*126+24,430);c.bl=Math.max((fold(anchor(c))-a)*P+pad-wc/2,prev+5);prev=c.bl+wc});
 cols.forEach(c=>{c.tx=c.bl+ex;c.tw=open.has(c.id)?c.W:wc;ex+=c.tw-wc});
 Lx={a,b,P,pad,wc,brk:Lx.brk};const last=cols.at(-1);Lx.total=Math.max(X(b)+pad,last.tx+last.tw+pad);
 const sp=cols.filter(c=>clock=='ours'?c.rel1>c.rel:Math.round(c.y1??c.y0)>Math.round(c.y0)),rows=[];
 sp.forEach(c=>{const x0=X(clock=='ours'?c.rel:c.y0),x1=X(clock=='ours'?c.rel1:c.y1);let r=rows.findIndex(v=>v<x0-4);if(r<0)r=rows.length;rows[r]=x1;c.bar=[x0,x1,r]});
 geo.bars=sp;const barH=rows.length*9,sr=[];
 if(sciOn&&clock=='ours')(S.sci||[]).forEach(s=>{s.tx=X(s.y);let r=sr.findIndex(v=>v<s.tx-132);if(r<0)r=sr.length;sr[r]=s.tx;s.row=r});
 const sciH=sciOn?(clock=='ours'?sr.length*48+14:52):0;
 geo.base=H-30-barH;geo.barY=H-30-barH;geo.sciY=geo.base-sciH+10;geo.bot=geo.base-sciH-4;geo.top=Math.min(112,geo.bot*.27);geo.low=geo.bot-88;
 cols.forEach(c=>{ // cast lanes, ordered by how hopeful each character's scenes are
  const m={};c.ev.forEach(e=>e.who.forEach(w=>(m[w]=m[w]||[]).push(e.tone)));c.cast=Object.keys(m).sort((p,q)=>m[q].reduce((x,y)=>x+y)/m[q].length-m[p].reduce((x,y)=>x+y)/m[p].length);
  const n=c.cast.length,g=Math.min(44,(geo.low+36-geo.top)/Math.max(1,n-1)),mid=(geo.top+geo.low+36)/2;c.lane={};c.cast.forEach((w,i)=>c.lane[w]=mid+(i-(n-1)/2)*g);
  c.ev.forEach((e,i)=>{e.fx0=(150+i*126+48)/c.W;e.yy=geo.top+(1-e.tone)/2*(geo.low-geo.top);e.ord=[...e.who].sort((p,q)=>c.lane[p]-c.lane[q])})});
}
function U(y,k){let o=0;for(const[p,q,d]of k)if(y>p)o+=d*Math.min(1,(y-p)/(q-p));return y-o}
function X(y){const b=(U(y,Lx.brk)-Lx.a)*Lx.P+Lx.pad;let r=b;for(const c of cols)r+=Math.max(0,Math.min(1,(b-c.bl)/Lx.wc))*(c.tw-Lx.wc);return r}

function build(){ // DOM for columns, gaps, science
 const box=$('#cols');
 cols.forEach(c=>{let d=box.querySelector(`[data-c="${CSS.escape(c.id)}"]`);if(!d){d=document.createElement('section');d.className='col';d.dataset.c=c.id;d.innerHTML=`<div class="art">${sceneSVG(c.scene,c.seed)}</div>`;const l=document.createElement('div');l.className='lab';l.dataset.c=c.id;l.innerHTML=`<button class="shut" aria-label="Open ${esc(full(c))}"><i>${esc(c.num||'')}</i><b>${esc(c.title)}</b></button><div class="in"></div>`;$('#labs').append(l);c.lb=l;if(c.hue)d.style.boxShadow='inset 0 0 0 3px '+(/^#[0-9a-f]{6}$/i.test(c.hue)?c.hue:'#888');box.append(d);c.lays=[...d.querySelectorAll('[data-p]')]}
  c.el=d;c.lb.style.height=d.style.height=geo.bot-8+'px';d.querySelector('.art').style.cssText=`width:${c.W+140}px;margin-left:${-(c.W+140)/2}px`;[d,c.lb].forEach(x=>{x.classList.toggle('open',open.has(c.id));if(!open.has(c.id))x.classList.remove('done')});
  c.lb.querySelector('.in').innerHTML=`<div class="head"><button data-info="${esc(c.id)}"><h2>${esc(c.title)}</h2><span>${c.u?esc(uName(c.u))+' · ':''}${esc(c.num&&S.ep?name(c)+' · ':'')}${esc(sy(c))} · <u>${c.kind=='film'?'About this film':'About this series'}</u></span></button></div><button class="x" data-close="${esc(c.id)}" aria-label="Close ${esc(c.title)}">×</button>`+c.cast.map(w=>`<button class="nm" data-who="${esc(w)}" style="top:${c.lane[w]-27}px">${esc(S.chars[w]?.[0]||w)}</button>`).join('')+c.ev.map(e=>`<button class="ev ${e.m?'':'min'} ${e.tw?'tw':''} ${e.id==sel?'sel':''} ${show(e)?'':'off'}" data-e="${esc(e.id)}" style="left:${e.fx0*100}%;top:${e.yy-30}px"><em></em><s>${esc(e.t)}</s></button>`).join('')});
 [...box.children,...$('#labs').children].forEach(d=>cols.some(c=>c.id==d.dataset.c)||d.remove());
 let h='';const f=cols.filter(main);
 if(clock=='story')for(let i=1;i<f.length;i++){const a=f[i-1],b=f[i],x0=a.tx+a.tw,x1=b.tx,off=S.all.filter(c=>c.hue&&!on.has(c.id)&&anchor(c)>=anchor(a)-.01&&anchor(c)<=anchor(b)+.01),n=Math.round(b.y0-a.y0);
  if(x1-x0>118&&!cols.some(c=>c.hue&&c.tx>x0-9&&c.tx<x1))h+=`<div class="gap" style="left:${(x0+x1)/2}px;top:${geo.top-58}px">${n} years pass${i==1&&hint?'<br><b style="color:var(--lime);white-space:normal;display:inline-block;width:100px;margin-top:10px">Tap a film to open it</b>':''}${off.length?`<button data-gap="${esc(a.id)}|${esc(b.id)}">+ ${off.length} ${off.length>1?'stories':'story'} here</button>`:''}</div>`}
 cols.forEach((c,i)=>{const nx=cols[i+1];if(!nx||open.has(c.id)||nx.tx-c.tx-c.tw<112)return;c.cast.forEach(w=>{if(c.ev.some(e=>e.end?.includes(w))||!cols.slice(i+1).some(d=>d.cast.includes(w)))return;const e=c.ev.filter(e=>e.who.includes(w)).at(-1);h+=`<button class="ln" data-who="${esc(w)}" style="left:${c.tx+c.tw+5}px;top:${c.lane[w]-14}px;color:${COL[e.state[w]]}">${esc(S.chars[w][0])}</button>`})});key();
 if(sciOn&&S.sci){if(clock=='ours')h+=S.sci.map(s=>`<button class="sci ${s.id==selSci?'sel':''}" data-s="${esc(s.id)}" style="--c:${KC[s.k]};left:${s.tx}px;top:${geo.sciY+s.row*48}px"><span>${esc(s.t)}, ${s.y}</span></button>`).join('');
  else h+=cols.map(c=>{const n=S.sci.filter(s=>s.film==c.id).length;return n?`<button class="sbadge" data-sf="${esc(c.id)}" style="left:${c.tx+c.tw/2}px;top:${geo.sciY}px" aria-label="${n} real science links for ${esc(c.title)}">${n}${open.has(c.id)?' science links':''}</button>`:''}).join('')}
 $('#tops').innerHTML=h;drawRuler();jump();
}
function key(){const s=S.sides||['L','D','neither'];$('#lines').innerHTML=who?`<span>Following <b>${esc(S.chars[who][0])}</b>. Every other line is dimmed.</span><button data-who="">Show everyone</button>`:`<span><b>Each line is a character.</b> They meet in shared scenes, rise with hope and fall with danger.</span><span class="k" style="--c:${COL.L}">${esc(s[0])}</span><span class="k" style="--c:${COL.D}">${esc(s[1])}</span><span class="k" style="--c:${COL.N}">${esc(s[2])}</span><span class="k dash">off screen</span>`}
const show=e=>(lens=='all'||(lens=='major'?e.m:e.tw))&&(!who||e.who.includes(who));
function drawRuler(){
 const st=[1,2,5,10,20,50,100].find(s=>s*Lx.P>=74),y=geo.base;let s=`<rect x="0" y="${y}" width="${Lx.total}" height="${H-y}" fill="#100a16"/>`;
 cols.forEach(c=>{if(open.has(c.id))s+=`<rect x="${c.tx}" y="${H-30}" width="${c.tw}" height="30" fill="#30223d"/>`;else{const x=X(anchor(c)),m=c.tx+c.tw/2;s+=`<path d="M${m} ${geo.bot}L${x} ${H-30}" stroke="${main(c)?'#f6efe4':'#a894b8'}" stroke-width="2" opacity=".7"/><circle cx="${x}" cy="${H-30}" r="4" fill="#f6efe4"/>`}});
 geo.bars.forEach(c=>s+=`<rect x="${c.bar[0]}" y="${geo.barY+2+c.bar[2]*9}" width="${Math.max(6,c.bar[1]-c.bar[0])}" height="6" rx="3" fill="${/^#[0-9a-f]{6}$/i.test(c.hue)?c.hue:'#f6efe4'}"/>`);
 let lastX=-99;Lx.brk.forEach(([p,q])=>{const x0=X(p),x1=X(q),m=(x0+x1)/2;s+=`<text x="${m}" y="${H-9}" text-anchor="middle" style="fill:#d9ff4f">${Math.round(q-p).toLocaleString('en-GB')} years, folded</text><path d="M${m-22} ${H-30}l7 -7l7 14l7 -14l7 14l7 -14l7 7" fill="none" stroke="#d9ff4f" stroke-width="2"/>`});
 const vs=[];for(let v=Math.ceil(Lx.a/st)*st;v<=Lx.b+st&&vs.length<900;v+=st){const k=Lx.brk.find(([p,q])=>v>p&&v<q);if(k){v=Math.floor(k[1]/st)*st;continue}vs.push(v)}
 for(const v of vs){const x=X(v);if(x>Lx.total-20||x-lastX<(yr(v).length>12?130:70)||Lx.brk.some(([p,q])=>Math.abs(x-(X(p)+X(q))/2)<(yr(v).length>12?125:95))||cols.some(c=>open.has(c.id)&&x>c.tx-34&&x<c.tx+c.tw+34))continue;lastX=x;s+=`<path d="M${x} ${H-30}v6" stroke="#bdafc4"/><text x="${x}" y="${H-9}" text-anchor="middle">${esc(yr(v))}</text>`}
 cols.forEach(c=>{if(open.has(c.id))for(let x=c.tx+c.tw/2,i=0;i<1;i++)s+=`<text x="${x}" y="${H-9}" text-anchor="middle" style="fill:#f6efe4">Zoomed in: ${esc(clock=='ours'?'released '+c.rel:sy(c))}</text>`});
 ruler.setAttribute('width',Lx.total);ruler.setAttribute('height',H);ruler.innerHTML=s;
 const sciP=sciOn&&clock=='ours'?(S.sci||[]).map(s=>{const c=cols.find(c=>c.id==s.film);if(!c)return'';const x=s.tx,y0=geo.sciY+s.row*48,x1=c.tx+c.tw/2,y1=geo.bot;s.p=[x,y0,x1,y1];return`<path d="M${x} ${y0}C${x} ${y1-60} ${x1} ${y1-90} ${x1} ${y1-34}" fill="none" stroke="${KC[s.k]}" stroke-width="${s.id==selSci?5:2}" opacity="${selSci&&s.id!=selSci?.2:.9}"/>`}).join(''):'';
 geo.sciP=sciP;
}
function jump(){$('#jump').innerHTML=cols.map(c=>`<button data-j="${esc(c.id)}" class="${main(c)?'':'sp'}" aria-label="Go to ${esc(c.title)}">${esc(c.num||c.title)}</button>`).join('');near()}

/* ---------- threads ---------- */
const threads={};let segs=[];
function draw(){
 track.style.width=Math.max(Lx.total,geo.hold||0)+'px';
 cols.forEach(c=>{const q=cur[c.id];[c.el,c.lb].forEach(d=>{d.style.transform=`translateX(${q.x}px)`;d.style.width=q.w+'px'})});
 const pts={};
 cols.forEach((c,ci)=>{const q=cur[c.id],o=Math.max(0,Math.min(1,(q.w-Lx.wc)/(c.W-Lx.wc))),se={};
  c.cast.forEach(w=>{const y=c.lane[w],first=c.ev.find(e=>e.who.includes(w)),s0=first.turn?.[w]?prevState(w,first):first.state[w];(pts[w]=pts[w]||[]).push([q.x,y,s0,ci],[q.x+q.w*(118/c.W),y,s0,ci])});
  c.ev.forEach(e=>e.ord.forEach((w,i)=>{const y=e.yy+(i-(e.ord.length-1)/2)*5;pts[w].push([q.x+q.w*e.fx0,c.lane[w]+(y-c.lane[w])*o,e.state[w],ci,e.end?.includes(w),o]);se[w]=e.state[w]}));
  c.cast.forEach(w=>pts[w].push([q.x+q.w-2,c.lane[w]*(1-o)+pts[w].at(-1)[1]*o,se[w],ci]))});
 segs=[];CM.forEach(c=>c.s=null);const live=new Set;
 for(const w in pts){const p=pts[w];live.add(w);let t=threads[w];if(!t){t=threads[w]={g:document.createElementNS(NS,'g')};t.g.innerHTML=`<linearGradient id="t-${w}" gradientUnits="userSpaceOnUse"></linearGradient><path fill="none" stroke="url(#t-${w})" stroke-dasharray="3 9" stroke-width="2" opacity=".55"/><path fill="none" stroke="url(#t-${w})" stroke-linecap="round"/><g></g>`;[t.lg,t.a,t.b,t.m]=t.g.children}
  if(t.g.parentNode!=web)web.append(t.g);
  let a='',b='',m='',dead=false;const x0=p[0][0],x1=Math.max(p.at(-1)[0],x0+1);
  for(let i=1;i<p.length;i++){const s=p[i-1],e=p[i],h=(e[0]-s[0])/2,d=`M${s[0].toFixed(1)} ${s[1].toFixed(1)}C${(s[0]+h).toFixed(1)} ${s[1].toFixed(1)} ${(s[0]+h).toFixed(1)} ${e[1].toFixed(1)} ${e[0].toFixed(1)} ${e[1].toFixed(1)}`;
   if(s[4]){dead=true;if(s[5]>.9)m+=`<circle cx="${s[0]}" cy="${s[1]}" r="8" fill="none" stroke="${COL[s[2]]}" stroke-width="2.5"/>`}
   const fin=s[4]&&!p.slice(i).some(v=>v[3]!=s[3]);if(fin)break;
   if(e[3]!=s[3]){const far=dead||e[3]-s[3]>1;dead=false;far?a+=d:b+=d;segs.push([w,s,e,far])}else if(!dead){b+=d;segs.push([w,s,e,0])}else a+=d}
  t.lg.setAttribute('x1',x0);t.lg.setAttribute('x2',x1);t.lg.setAttribute('y1',0);t.lg.setAttribute('y2',0);
  t.lg.innerHTML=p.map(v=>`<stop offset="${((v[0]-x0)/(x1-x0)).toFixed(4)}" stop-color="${COL[v[2]]}"/>`).join('');
  t.a.setAttribute('d',a);t.b.setAttribute('d',b);t.b.setAttribute('stroke-width',who==w?6:3);t.m.innerHTML=m;t.g.style.opacity=who&&who!=w?.1:1}
 for(const w in threads)if(!live.has(w)&&threads[w].g.parentNode)threads[w].g.remove();
 let ar=web.querySelector('#arcs');if(!ar){ar=document.createElementNS(NS,'g');ar.id='arcs';web.prepend(ar)}
 let s=geo.sciP||'';const pos=e=>{const c=e.col,q=cur[c.id];if(!q||!cols.includes(c))return;const o=(q.w-Lx.wc)/(c.W-Lx.wc);return[q.x+q.w*(o>.5?e.fx0:.5),o>.5?e.yy:geo.bot/2]};
 if(sel&&E[sel]){const p=pos(E[sel]);if(p)[[E[sel].src,0],[E[sel].fx,1]].forEach(([l,k])=>l.forEach(i=>{const q=pos(E[i]);if(q)s+=`<path d="M${q[0]} ${q[1]}C${q[0]+(p[0]-q[0])*.25} ${geo.top-70} ${p[0]-(p[0]-q[0])*.25} ${geo.top-70} ${p[0]} ${p[1]}" fill="none" stroke="#d9ff4f" stroke-width="3" stroke-dasharray="${k?'2 9':'none'}" stroke-linecap="round"/>`}))}
 ar.innerHTML=s;web.setAttribute('width',Math.max(Lx.total,1));web.setAttribute('height',H);para()}
function prevState(w,e){let s=S.chars[w]?.[1]||'N';for(const v of Object.values(E).sort((a,b)=>a.col.y0-b.col.y0||a.ix-b.ix)){if(v==e)break;if(v.state[w])s=v.state[w]}return s}
function para(){const sl=scroll.scrollLeft,vw=stage.clientWidth;cols.forEach(c=>{const q=cur[c.id];if(!q||q.x+q.w<sl-50||q.x>sl+vw+50)return;const d=Math.max(-520,Math.min(520,q.x+q.w/2-sl-vw/2));c.lays.forEach(g=>g.setAttribute('transform',`translate(${(-d*g.dataset.p).toFixed(1)} 0)`))})}

/* ---------- motion ---------- */
let anim=0;const ease=u=>u<.5?4*u*u*u:1-(2-2*u)**3/2,vis=()=>wide()&&!pan.classList.contains('shutp')?stage.clientWidth-420:stage.clientWidth;
function go(target,ms=800){ // relayout, then move columns and camera together. target: {x} function giving a track x to centre
 const from={};for(const k in cur)from[k]={...cur[k]};const s0=scroll.scrollLeft,oldMid=s0+vis()/2,ref=cols.find(c=>cur[c.id]&&cur[c.id].x+cur[c.id].w>oldMid)||cols.at(-1);
 layout();build();cur={};cols.forEach(c=>cur[c.id]=from[c.id]||{x:c.tx+c.tw/2,w:0});const st={};cols.forEach(c=>st[c.id]={...cur[c.id]});
 geo.hold=Math.max(track.offsetWidth,Lx.total);
 let tx=target?target():ref&&cols.includes(ref)&&from[ref.id]?ref.tx+Math.min(1,Math.max(0,(oldMid-from[ref.id].x)/Math.max(1,from[ref.id].w)))*ref.tw+Math.min(0,oldMid-from[ref.id].x):0;
 const s1=Math.max(0,Math.min(Lx.total-stage.clientWidth+(wide()?0:0),tx-vis()/2));const id=++anim,t0=performance.now();
 const fin=()=>{cols.forEach(c=>cur[c.id]={x:c.tx,w:c.tw});geo.hold=0;draw();scroll.scrollLeft=s1;cols.forEach(c=>c.lb.classList.toggle('done',open.has(c.id)));near()};
 if(still||ms==0)return fin();
 const step=n=>{if(id!=anim)return;const u=Math.min(1,(n-t0)/ms),k=ease(u);if(u>=1)return fin();cols.forEach(c=>{const a=st[c.id];cur[c.id]={x:a.x+(c.tx-a.x)*k,w:a.w+(c.tw-a.w)*k}});draw();scroll.scrollLeft=s0+(s1-s0)*k;requestAnimationFrame(step)};requestAnimationFrame(step)}
const mid=c=>()=>c.tw>vis()?c.tx+vis()/2-10:c.tx+c.tw/2;
function openCol(id,keep){hint=false;if(!keep)open.clear();open.add(id);go(mid(IT[id]))}
function goEv(id){stopIfUser();sel=id;selSci=null;const e=E[id],c=e.col;if(c.hue)on.add(c.id);if(!open.has(c.id)){if(open.size<4)open.clear();open.add(c.id)}evPanel(e);lift(e.yy);go(()=>c.tx+c.tw*e.fx0);spin()}
function lift(y){const r=pan.getBoundingClientRect();if(wide()||y==null)return $('#lift').style.transform='';const free=innerHeight*(pan.classList.contains('tall')?.14:.42)-stage.getBoundingClientRect().top;$('#lift').style.transform=`translateY(${-Math.max(0,y-free/2+10)}px)`}
let nearId;function near(){const m=scroll.scrollLeft<10?0:scroll.scrollLeft+vis()/2;let b,bd=1e9;cols.forEach(c=>{const q=cur[c.id];if(!q)return;const d=m<q.x?q.x-m:m>q.x+q.w?m-q.x-q.w:0;if(d<bd){bd=d;b=c}});if(!b)return;nearId=b.id;$$('#jump button').forEach(x=>{const n=x.dataset.j==b.id;if(n&&!x.classList.contains('now')){const j=$('#jump');j.scrollLeft=x.offsetLeft-j.clientWidth/2+x.offsetWidth/2}x.classList.toggle('now',n)})}
scroll.addEventListener('scroll',()=>{para();near()},{passive:true});

/* ---------- panel ---------- */
let uOn=null,home='con';let mo=null;
function panel(t,h,o={}){mo=null;$('#pt').textContent=t;$('#pb').innerHTML=h+(window.doors?.(window.here)||'');window.here=null;$('#pb').scrollTop=0;$('#pv').hidden=$('#nx').hidden=!o.nav;pan.classList.toggle('tall',!!o.tall);pan.classList.remove('shutp');if(!o.nav)lift(null)}
function closeP(){stop();pan.classList.add('shutp');lift(null);mo=null;if(uOn!=null){uOn=null;lit()}if(sel||selSci){sel=selSci=null;build();draw();cols.forEach(c=>c.lb.classList.toggle('done',open.has(c.id)))}}
const list=()=>cols.flatMap(c=>c.ev).filter(show);
const evBtn=i=>{const e=E[i],c=e.col;return`<button data-go="${esc(i)}"><span>${esc(e.t)}<small>${esc(full(c))}${c.hue&&!on.has(c.id)?' (adds this spin-off)':''}</small></span><b>→</b></button>`};
const chips=l=>`<div class="chips">${l.map(w=>`<button class="pill" data-who="${esc(w)}" aria-pressed="${who==w}"><span class="dot" style="--c:${COL[S.chars[w]?.[1]]||COL.N}"></span>${esc(S.chars[w]?.[0]||w)}</button>`).join('')}</div>`;
const sciBtn=s=>`<button data-sgo="${esc(s.id)}"><span class="dot" style="--c:${KC[s.k]};flex:none"></span><span>${esc(s.item)}<small>${esc(s.t)}, ${s.y}. ${KT[s.k]}.</small></span></button>`;
function evPanel(e){const c=e.col,sc=(S.sci||[]).filter(s=>s.ev==e.id),src=[...e.src],fxs=[...e.fx];
 panel(`${name(c)} · ${sy(c)} ${e.beat?'· '+e.beat:''}`,`<h2>${esc(e.t)}</h2><canvas id="mo" aria-hidden="true"></canvas><p class="cap">${esc(MOTIF[e.mo]||MOTIF.find)}</p><p>${esc(e.what)}</p>${e.tw?`<div class="tw2"><div><b>What it looked like</b>${esc(e.tw[0])}</div><div><b>What was true</b>${esc(e.tw[1])}</div></div>`:''}${e.why?`<h3>Why it matters</h3><p>${esc(e.why)}</p>`:''}${src.length?`<h3>Set up by</h3><div class="links">${src.map(evBtn).join('')}</div>`:''}${fxs.length?`<h3>Leads to</h3><div class="links">${fxs.map(evBtn).join('')}</div>`:''}${sc.length?`<h3>The real science</h3><div class="links">${sc.map(sciBtn).join('')}</div>`:''}<h3>Follow a character</h3>${chips(e.who)}`,{nav:1});
 mo={k:MOTIF[e.mo]?e.mo:'find',n:e.cap||[e.t],t0:performance.now()};motif(performance.now())}
function motif(n){const c=$('#mo');if(!c||!mo)return;const d=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(!w)return;if(c.width!=Math.round(w*d)){c.width=w*d;c.height=h*d}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);drawMotif(x,w,h,mo.k,still?.8:((n-mo.t0)/6500)%1,mo.n)}
function itemPanel(c){const sc=(S.sci||[]).filter(s=>s.film==c.id);panel(`${name(c)} · ${sy(c)} · released ${c.rel}${c.rel1>c.rel?' to '+c.rel1:''}`,`<h2>${esc(c.title)}</h2><p>${esc(c.sum)}</p>${c.adds?`<h3>What it adds to the main story</h3><p>${esc(c.adds)}</p>`:''}<h3>The plot in ${c.ev.length} ${c.ev.length>1?'moves':'move'}</h3><div class="links">${c.ev.map(e=>`<button data-go="${esc(e.id)}"><span>${esc(e.t)}<small>${esc(e.beat||'')}${e.tw?' · twist':''}</small></span><b>→</b></button>`).join('')}</div>${sc.length?`<h3>The real science</h3><div class="links">${sc.map(sciBtn).join('')}</div>`:''}${c.custom?`<h3>Your spin-off</h3><div class="chips"><button class="pill" data-more="${esc(c.id)}">Add another event</button><button class="pill" data-del="${esc(c.id)}">Remove it</button></div>`:''}`)}
function sciPanel(s){const c=IT[s.film],n=c.rel-s.y;panel(`Real science · ${s.y}`,`<h2>${esc(s.t)}</h2><p><b style="color:${KC[s.k]}">${KT[s.k]}.</b> In the film: ${esc(s.item)}, ${esc(name(c))} (${c.rel}). ${n>0?`The science is ${n} ${n>1?'years':'year'} older than the film.`:n<0?`The film came ${-n} ${n<-1?'years':'year'} earlier.`:'Both arrived in the same year.'}</p><p>${esc(s.what)}</p>${s.src&&/^https:/.test(s.src)?`<p><a href="${esc(s.src)}" target="_blank" rel="noopener">Source: ${esc(s.srcn||'link')}</a></p>`:''}${s.ev&&E[s.ev]?`<h3>Where it appears</h3><div class="links">${evBtn(s.ev)}</div>`:''}<h3>More science</h3><div class="links">${S.sci.filter(o=>o!=s).map(sciBtn).join('')}</div>`)}
function goSci(id){stop();selSci=id;sel=null;sciOn=true;setClock('ours');const s=S.sci.find(s=>s.id==id);open.clear();sciPanel(s);go(()=>s.tx);if(!wide())lift(H-40)}
function spinPanel(a,b){const l=S.all.filter(c=>c.hue&&(!a||(anchor(c)>=anchor(IT[a])-.01&&anchor(c)<=anchor(IT[b])+.01))).sort((p,q)=>p.y0-q.y0);
 panel(a?`Between ${name(IT[a])} and ${name(IT[b])}`:'Spin-off films and series',`<h2>${a?'Stories in this gap':'Overlay a spin-off'}</h2><p>Each one lands at its true place in time, and its events link to the films they explain.</p><div class="links">${l.map(c=>`<button class="row" data-on="${esc(c.id)}" aria-pressed="${on.has(c.id)}"><span class="dot" style="--c:${/^#[0-9a-f]{6}$/i.test(c.hue)?c.hue:'#888'}"></span><span>${esc(c.title)}<small>${esc(sy(c))} · ${c.kind=='film'?'film':'series'}, ${c.rel}. ${esc(c.adds||c.sum||'')}</small></span><span class="sw"></span></button>`).join('')||'<p>None yet.</p>'}</div><div class="chips" style="margin-top:14px"><button class="pill" data-every="1">Show all</button><button class="pill" data-every="0">Hide all</button><button class="pill go" data-new="1">Add your own</button></div>`,{tall:1})}
function castPanel(){panel('Characters and events','<h2>Find a character or event</h2><label>Search<input id="q" type="search" autocomplete="off"></label><div id="qr"></div>',{tall:1});const f=()=>{const q=$('#q').value.trim().toLowerCase(),used=new Set(cols.flatMap(c=>c.cast)),ch=Object.keys(S.chars).filter(w=>used.has(w)&&S.chars[w][0].toLowerCase().includes(q)),ev=q?Object.values(E).filter(e=>(e.t+' '+e.what+' '+e.col.title).toLowerCase().includes(q)).slice(0,14):[];$('#qr').innerHTML=`<h3>Characters on screen</h3><p class="cap">${S.sides?`Blue ${esc(S.sides[0])}, red ${esc(S.sides[1])}, sand ${esc(S.sides[2])}. `:''}Colour changes when loyalty does.</p>${ch.length?chips(ch):'<p>No match.</p>'}${who?'<p style="margin-top:12px"><button class="pill" data-who="">Show everyone</button></p>':''}${q?`<h3>Events</h3><div class="links">${ev.map(e=>evBtn(e.id)).join('')||'<p>No match.</p>'}</div>`:''}`};$('#q').oninput=f;f()}
function addForm(id){const c=IT[id];panel(c?c.title:'Your own overlay',`<h2>${c?'Add an event':'Add your own spin-off'}</h2><form id="af">${c?'':`<label>Title<input id="aT" required maxlength="60" placeholder="Series or film name"></label><div class="two"><label>Starts, story year<input id="aA" type="number" step="any" required></label><label>Ends, story year<input id="aB" type="number" step="any"></label></div><p class="cap">${esc(S.era.neg?`Use a minus for ${S.era.neg}: -5 means 5 ${S.era.neg}.`:'')}</p><div class="two"><label>Released<input id="aR" type="number" required value="${new Date().getFullYear()}"></label><label>Scenery<select id="aS">${Object.keys(SCENES).map(k=>`<option value="${k}">${({meadow:'Meadow city',sea:'Storm sea',lava:'Lava',dunes:'Desert',ice:'Ice',forest:'Forest',snowwood:'Snowy woods',salt:'Salt flat',ocean:'High seas',city:'City',space:'Space',neon:'Neon city',amber:'Amber desert',nightdunes:'Night desert'})[k]}</option>`).join('')}</select></label></div>`}<label>Key event<input id="aE" required maxlength="60"></label><label>What happens<textarea id="aW" rows="3" required></textarea></label><label>Who wins the moment: dark to hope<input id="aH" type="range" min="-1" max="1" step=".05" value="0"></label><label>Main character<select id="aC">${Object.keys(S.chars).map(w=>`<option value="${esc(w)}">${esc(S.chars[w][0])}</option>`).join('')}</select></label><label>Explain it as<select id="aM">${Object.keys(MOTIF).map(k=>`<option value="${k}">${({puppet:'Hidden hand',find:'Discovery',exile:'Exile',sacrifice:'Sacrifice',army:'Ready-made army',fall:'Fall',battle:'Battle',bond:'Bond',mask:'Secret identity',takeover:'Takeover',twins:'Secret split in two',versions:'Conflicting versions',return:'Return',usurp:'Student replaces master',sunrise:'New dawn'})[k]}</option>`).join('')}</select></label><label>Which event it explains<select id="aL"><option value="">None</option>${S.all.filter(main).map(c=>`<optgroup label="${esc(name(c))}">${c.ev.map(e=>`<option value="${esc(e.id)}">${esc(e.t)}</option>`).join('')}</optgroup>`).join('')}</select></label><button class="pill go">Add to timeline</button><p class="msg" id="am" role="status"></p></form>`,{tall:1});
 const ids=$$('#af [id]').filter(e=>/INPUT|SELECT|TEXTAREA/.test(e.tagName));ids.forEach(e=>{if(draft[e.id]!=null)e.value=draft[e.id];e.oninput=()=>draft[e.id]=e.value});
 $('#af').onsubmit=v=>{v.preventDefault();const g=i=>$('#'+i)?.value.trim(),u='c'+Date.now().toString(36);let k=c;if(!k){let a=+g('aA'),b=g('aB')===''?a:+g('aB');if(b<a)[a,b]=[b,a];k={id:u,custom:1,kind:'series',title:g('aT'),y0:a,y1:b,rel:+g('aR'),rel1:+g('aR'),scene:g('aS'),hue:'#d98ec0',sum:'A spin-off you added.',ev:[]}}
  const e={id:u+'e',m:1,t:g('aE'),beat:'',tone:+g('aH'),who:[g('aC')],mo:g('aM'),what:g('aW'),why:'',cap:[g('aE'),''],to:g('aL')?[g('aL')]:[]};
  if(!IT[k.id]){k.seed=LIB.indexOf(S)*100+S.all.length+1;S.all.push(k);IT[k.id]=k}k.ev.push(e);e.col=k;e.ix=k.ev.length-1;E[e.id]=e;index();const ok=saveCustom();draft={};on.add(k.id);k.el?.remove();k.lb?.remove();goEv(e.id);if(!ok)$('#pb').insertAdjacentHTML('afterbegin','<p class="msg">Added for now. This browser would not save it, so it will be gone when you reload.</p>')}}
const strip=o=>JSON.parse(JSON.stringify(o,(k,v)=>['col','el','lb','dom','lays','ix','yy','fx0','ord','state','src','fx','cast','lane','seed','W','bl','tx','tw','bar','all','row','p'].includes(k)?undefined:v));
const saveCustom=()=>store.set('add:'+S.id,strip(S.all.filter(c=>c.custom)));
function seriesPanel(){panel('Film series','<h2>Choose a film series</h2><div class="links">'+LIB.map((s,i)=>`<button class="row" data-lib="${i}" aria-pressed="${s==S}"><span class="dot" style="--c:${s==S?'var(--lime)':'var(--dim)'}"></span><span>${esc(s.title)}<small>${s.items.filter(main).length} films, ${s.items.filter(c=>!main(c)).length} spin-offs</small></span></button>`).join('')+`</div><h3>Add another series</h3><p>Every series uses the same data layout: films, events, characters, spin-offs and science links. Copy this one as a pattern, or paste a finished one here.</p><div class="chips"><button class="pill" id="cp">Copy this series as a pattern</button></div><form id="imp" style="margin-top:14px"><label>Series data (JSON)<textarea id="ij" rows="6" spellcheck="false"></textarea></label><button class="pill go">Load series</button><p class="msg" id="im" role="status"></p></form>`,{tall:1});
 if(draft.ij)$('#ij').value=draft.ij;$('#ij').oninput=e=>draft.ij=e.target.value;
 $('#cp').onclick=async()=>{const t=JSON.stringify(strip({...S,items:S.items}),null,1);try{await navigator.clipboard.writeText(t);$('#im').textContent='Copied.'}catch{$('#ij').value=t;$('#ij').select();$('#im').textContent='Could not reach the clipboard. The text is in the box above, selected.'}};
 $('#imp').onsubmit=e=>{e.preventDefault();try{const s=JSON.parse($('#ij').value),bad=check(s);if(bad)throw Error(bad);LIB=LIB.filter(l=>BUILT.includes(l)||l.id!=s.id);LIB.push(s);const ok=store.set('packs',strip(LIB.filter(l=>!BUILT.includes(l))));draft.ij='';buildAll();start(s);seriesPanel();$('#im').textContent=ok?'Loaded.':'Loaded for now, but this browser would not save it.'}catch(x){$('#im').textContent='That did not load: '+x.message}}}
function check(s){if(!s.id||!s.title)return'it needs an id and a title.';if(BUILT.some(b=>b.id==s.id))return'change the id, because it is already used.';if(s.zero!=null&&!isFinite(s.zero))return'zero must be the AD year of story year 0, or null.';if(!s.chars||!Array.isArray(s.items)||!s.items.length)return'it needs chars and a list of items.';s.era=s.era||{};s.sci=s.sci||[];
 for(const w in s.chars){if(!/^\w+$/.test(w))return`character key "${w}" must be letters and digits only.`;if(!Array.isArray(s.chars[w])||!COL[s.chars[w][1]])return`character "${w}" needs ["Name","L"], with L, D or N.`}
 for(const c of s.items){if(!c.id||!c.title||!isFinite(c.y0)||!isFinite(c.rel)||!Array.isArray(c.ev)||!c.ev.length)return`"${c.title||'an item'}" needs id, title, y0, rel and ev.`;for(const e of c.ev){if(!e.id||!e.t||!Array.isArray(e.who)||!e.who.length||!isFinite(e.tone))return`an event in "${c.title}" needs id, t, tone and who.`;const w=e.who.find(w=>!s.chars[w]);if(w)return`"${e.t}" uses unknown character "${w}".`;for(const k in e.turn||{})if(!COL[e.turn[k]])return`"${e.t}" has a turn that is not L, D or N.`}}
 if(!s.items.some(main))return'at least one film must have no hue, so it counts as a main film.';if(s.sci.some(x=>!s.items.some(c=>c.id==x.film)||!KT[x.k]||!isFinite(x.y)))return'each science link needs y, k (in, out or twin) and a film id.'}

/* ---------- playback ---------- */
function stop(){if(playing){clearTimeout(playing);playing=null}$('#bPlay').textContent='Play story'}
let auto=false;const stopIfUser=()=>{if(!auto)stop()};
function next(d=1){const l=list();if(!l.length)return;let i=l.findIndex(e=>e.id==sel);i=i<0?Math.max(0,l.findIndex(e=>e.col.id==nearId)):i+d;if(i>=l.length||i<0){stop();return false}goEv(l[i].id);return true}
function tick(){auto=true;const ok=next();auto=false;if(ok)playing=setTimeout(tick,9000)}
$('#bPlay').onclick=()=>{if(playing)return stop();$('#bPlay').textContent='Pause';playing=1;tick()};

/* ---------- controls ---------- */
function setClock(v){clock=v;$$('#clock button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v));$('#bSci').setAttribute('aria-pressed',sciOn)}
function spin(){$('#bSpin').textContent=on.size?`Spin-offs (${on.size})`:'Add spin-offs';$('#bAll').textContent=S.all.filter(main).every(c=>open.has(c.id))?'Close every film':'Open every film';$('#bCast').textContent=who?S.chars[who][0]:'Characters';$('#bCast').setAttribute('aria-pressed',!!who)}
$('#clock').onclick=e=>{const v=e.target.dataset.v;if(!v||v==clock)return;const k=IT[nearId];setClock(v);go(mid(k))};
$('#lens').onclick=e=>{const v=e.target.dataset.v;if(!v)return;lens=v;$$('#lens button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v));go(null,0)};
$('#bSci').onclick=()=>{sciOn=!sciOn;closeP();if(sciOn&&S.sci?.length){setClock('ours');open.clear();spin();go(mid(cols.find(c=>S.sci.filter(s=>s.film==c.id).length>2)||cols[0]))}else{setClock(clock);go()}};
$('#bSpin').onclick=()=>{stop();spinPanel()};$('#bCast').onclick=()=>{stop();castPanel()};$('#bSeries').onclick=()=>{stop();seriesPanel()};
$('#bAll').onclick=()=>{const k=IT[nearId],all=S.all.filter(main).every(c=>open.has(c.id));open.clear();if(!all)cols.forEach(c=>open.add(c.id));spin();go(mid(k))};
const zoom=f=>{const k=IT[nearId];P=Math.max(14,Math.min(300,P*f));go(mid(k),450)};$('#zi').onclick=()=>zoom(1.5);$('#zo').onclick=()=>zoom(1/1.5);
$('#cl').onclick=closeP;$('#nx').onclick=()=>{stop();next(1)};$('#pv').onclick=()=>{stop();next(-1)};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.classList.contains('shut')){openCol(b.parentNode.dataset.c);spin()}
 else if(d.close){open.delete(d.close);closeP();spin();go(mid(IT[d.close]))}
 else if(d.info){stop();itemPanel(IT[d.info])}
 else if(d.e||d.go)goEv(d.e||d.go);
 else if(d.j){stop();if(!pan.classList.contains('shutp'))closeP();go(mid(IT[d.j]))}
 else if(d.gap)spinPanel(...d.gap.split('|'));
 else if(d.on){on.has(d.on)?on.delete(d.on):on.add(d.on);open.delete(d.on);b.setAttribute('aria-pressed',on.has(d.on));spin();go(on.has(d.on)?mid(IT[d.on]):null)}
 else if(d.every){S.all.forEach(c=>c.hue&&(d.every=='1'?on.add(c.id):on.delete(c.id)));$$('[data-on]').forEach(x=>x.setAttribute('aria-pressed',d.every=='1'));spin();go()}
 else if(d.new)addForm();else if(d.more)addForm(d.more);
 else if(d.del){const c=IT[d.del];S.all=S.all.filter(x=>x!=c);c.ev.forEach(e=>delete E[e.id]);delete IT[c.id];on.delete(c.id);open.delete(c.id);sel=null;index();saveCustom();spin();closeP();go()}
 else if(d.who!=null){who=who==d.who||!d.who?null:d.who;closeP();spin();go(who?()=>{const c=cols.find(c=>c.id==nearId&&c.cast.includes(who))||cols.find(c=>c.cast.includes(who));return mid(c)()}:null,500)}
 else if(d.s||d.sgo)goSci(d.s||d.sgo);
 else if(d.sf)itemPanel(IT[d.sf]);
 else if(d.lib){start(LIB[+d.lib]);closeP()}});
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key=='Escape')closeP();else if(view!='one')return;else if(e.key=='ArrowRight'||e.key=='ArrowLeft'){e.preventDefault();const f=e.key=='ArrowRight'?1:-1;if(sel){stop();next(f)}else{const c=cols[cols.findIndex(c=>c.id==nearId)+f];if(c)go(mid(c),500)}}});

/* ---------- shared view: every series on one zoomable axis, measured from today ---------- */
const NOW=new Date().getFullYear(),O={set:'set',scale:'log',ago:store.get('ago')||10000,a:0,b:1};
const T=(s,y)=>s.zero==null?y-O.ago:s.zero+y-NOW;
const num=n=>n>=1e9?+(n/1e9).toFixed(1)+' billion':n>=1e6?+(n/1e6).toFixed(1)+' million':n.toLocaleString('en-GB');
const far=t=>{let n=Math.abs(t);n=n>=1000?Math.round(n/50)*50:Math.round(n);return n<1?'today':num(n)+(n==1?' year':' years')+(t<0?' ago':' from now')};
const cal=t=>{const y=Math.round(t+NOW);return y<=0?num(1-y)+' BC':y<3000?String(y):num(y)+' AD'};
const fU=t=>O.set=='rel'||O.scale!='log'?t:Math.sign(t)*Math.log10(1+Math.abs(t)/10),fT=u=>O.set=='rel'||O.scale!='log'?u:Math.sign(u)*10*(10**Math.abs(u)-1);
const W=()=>Math.max(280,$('#orows').clientWidth-32),px=t=>(fU(t)-O.a)/(O.b-O.a)*W();
const tOf=(s,c)=>O.set=='rel'?c.rel-NOW:T(s,anchor0(c)),anchor0=c=>c.y0;
const SC=()=>LIB.flatMap((s,i)=>(s.sci||[]).map(x=>({...x,s:i})));
function span0(){const v=seen().flatMap(s=>s.items.map(c=>tOf(s,c))),lo=Math.min(-80,...v),hi=Math.max(O.set=='rel'?3:80,...v),a=fU(lo),b=fU(hi),p=(b-a)*.035;return[a-p,b+p]}
const hid=new Set(store.get('hid')||[]),seen=()=>{const l=LIB.filter(s=>!hid.has(s.id));return l.length?l:LIB};let late=0;
function dom(a,b,live){const[fa,fb]=span0(),mid=(fT(a)+fT(b))/2,min=Math.abs(fU(mid+1.5)-fU(mid-1.5));if(b-a<min){const m=(a+b)/2;a=m-min/2;b=m+min/2}if(b-a>fb-fa){a=fa;b=fb}else{if(a<fa){b+=fa-a;a=fa}if(b>fb){a-=b-fb;b=fb}}O.a=a;O.b=b;$('#orows').classList.toggle('live',!!live);clearTimeout(late);if(live)late=setTimeout(()=>{$('#orows').classList.remove('live');placeAll()},220);placeAll(live)}
const zoomTo=(t0,t1,pad=.12)=>{if(t1-t0<2){t0-=2;t1+=2}const a=fU(t0),b=fU(t1),p=(b-a)*pad;dom(a-p,b+p)};
const zoomBy=(f,at=.5,live)=>{const u=O.a+(O.b-O.a)*at,w=(O.b-O.a)*f;dom(u-w*at,u+w*(1-at),live)};
const artC={};function artURL(kind,seed){const k=kind+seed%3;return artC[k]||(artC[k]=`url("${URL.createObjectURL(new Blob([sceneSVG(kind,seed%3+1).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" ')],{type:'image/svg+xml'}))}")`)}
const hexy=(c,d)=>/^#[0-9a-f]{6}$/i.test(c)?c:d;

function buildAll(){
 $('#orows').innerHTML=LIB.map((s,i)=>{const m=s.items.filter(main),n=s.items.length-m.length;return`<section class="or" data-r="${i}" style="--c:${hexy(s.color,'#cfc6ff')}"><div class="ot"><button data-lib="${i}"><h2>${esc(s.title)}</h2></button><p class="ow"></p>${s.zero==null?`<label class="og">About<select id="ago${i}" class="ago">${[[200,'200 years ago'],[1000,'1,000 years ago'],[10000,'10,000 years ago'],[1e6,'1 million years ago'],[4.7e9,'4.7 billion years ago']].map(([v,t])=>`<option value="${v}" ${v==O.ago?'selected':''}>${t}</option>`).join('')}</select>(your guess)</label>`:''}</div><svg class="oj" aria-hidden="true"></svg><div class="ol"></div><div class="oe"></div><svg class="ofan" aria-hidden="true"></svg><div class="os"></div><div class="on"><span>Zoom to</span><button data-z="${i}|all">whole saga</button><button data-z="${i}|main">${m[0].kind=='film'?'films':'seasons'} only</button><button data-lib="${i}">Open story${n?` (+${n})`:''}</button>${s.when?`<details><summary>How it is dated</summary>${esc(s.when)}</details>`:''}</div></section>`}).join('')
 +`<section class="or" data-r="sci" style="--c:#7fe0c0"><div class="ot"><h2>Real science</h2><p class="ow"></p></div><div class="ol"></div><svg class="ofan" aria-hidden="true"></svg><div class="oc"></div><div class="on"><button data-z="sci">Zoom to the discoveries</button><p>Green came before the film, pink was inspired by it, lilac is a resemblance.</p></div></section>`;
 LIB.forEach(s=>s.dom={});rowBtn();buildConn();[O.a,O.b]=span0();placeAll();buildUni()}
// spread targets so nothing overlaps, moving each as little as possible
function spread(x,w,g,max){const bl=[];x.forEach((v,k)=>{let b={s:v-k*(w+g),n:1};while(bl.length&&bl.at(-1).s/bl.at(-1).n>b.s/b.n){const q=bl.pop();b={s:b.s+q.s,n:b.n+q.n}}bl.push(b)});const o=[];bl.forEach(b=>{for(let k=0;k<b.n;k++)o.push(b.s/b.n+o.length*(w+g))});let hi=max-w;for(let k=o.length-1;k>=0;k--){o[k]=Math.min(o[k],hi);hi=o[k]-w-g}let lo=0;for(let k=0;k<o.length;k++){o[k]=Math.max(o[k],lo);lo=o[k]+w+g}return o}
const fan=(el,pairs,h)=>{el.setAttribute('height',h);el.innerHTML=pairs.map(([a,b])=>`<path d="M${a.toFixed(1)} 0C${a.toFixed(1)} ${h*.6} ${b.toFixed(1)} ${h*.4} ${b.toFixed(1)} ${h}"/>`).join('')};
const nice=d=>{const p=10**Math.floor(Math.log10(d)),q=d/p;return(q<=1?1:q<=2?2:q<=5?5:10)*p};
function placeAll(live){
 if(view!='all'||!$('#orows').children.length)return;const w=W(),rel=O.set=='rel',big=w>700,[fa,fb]=span0(),t0=fT(O.a),t1=fT(O.b),near=t1-t0<6000;
 // axis labels: rounded to whatever this part of the axis can show
 const g=near?78:96;const T0=px(0),ti=T0>=-2&&T0<=w+2;let h='',used=[ti?T0:T0<0?40:w-40];for(let x=20;x<w-10;x+=g/3){const t=fT(O.a+(O.b-O.a)*x/w),st=Math.max(1,nice(Math.abs(fT(O.a+(O.b-O.a)*(x+g)/w)-t)*(near?.8:.5))),v=near?Math.round((t+NOW)/st)*st-NOW:Math.round(t/st)*st,X=px(v);if(X<24||X>w-24||used.some(u=>Math.abs(u-X)<g*(ti||u!=used[0]?1:1.15))||(!near&&Math.abs(v)<1))continue;used.push(X);h+=`<span style="left:${X}px">${near?cal(v):num(Math.abs(Math.round(v)))+(v<0?' ago':' ahead')}</span>`}
 const tx=px(0),tin=tx>=-2&&tx<=w+2;h+=tin?`<b style="left:${Math.max(28,Math.min(w-28,tx))}px">Today</b>`:`<button data-today="1" style="left:${tx<0?44:w-44}px">${tx<0?'‹ Today':'Today ›'}</button>`;$('#oax').innerHTML=h;
 const ot=$('#otd');ot.hidden=!tin;ot.style.left=16+tx+'px';$('#ofit').disabled=O.b-O.a>(fb-fa)*.995;$('#ospan').textContent=near?`${cal(t0)} to ${cal(t1)}`:`${far(t0)} to ${far(t1)}`;
 const vh=innerHeight;LIB.forEach((s,i)=>{const el=$(`[data-r="${i}"]`);if(el.hidden=!seen().includes(s))return;if(live){const b=el.getBoundingClientRect();if(b.bottom<0||b.top>vh)return}const all=s.items.map(c=>({c,t:tOf(s,c)})).sort((p,q)=>p.t-q.t||(p.c.ord||0)-(q.c.ord||0)),m=all.filter(o=>main(o.c)),lo=m[0].t,hi=m.at(-1).t;
  el.style.order=rel?Math.round(lo+3000):Math.sign(lo)*Math.round(Math.log10(1+Math.abs(lo))*100)+2000;
  const ow=el.querySelector('.ow');ow.textContent=rel?`${lo+NOW} to ${Math.max(...all.map(o=>o.c.rel1||o.c.rel))}`:Math.abs(lo)<400?`${far(lo)} to ${far(hi)}`:`About ${far(lo)}${s.sure?', '+s.sure:''}`;if(s.zero==null){el.querySelector('.og').hidden=rel;ow.hidden=!rel}
  const inV=o=>{const x=px(o.t);return x>=-3&&x<=w+3},va=all.filter(inV),vm=m.filter(inV);
  el.querySelector('.ol').innerHTML=va.map(o=>`<i class="${main(o.c)?'':'sp'}" style="left:${px(o.t)}px"></i>`).join('');
  // time travel: arcs that land on the year they arrive in
  const js=rel?[]:(s.jumps||[]).map(j=>[px(T(s,j[0])),px(T(s,j[1])),j]).filter(([p,q])=>Math.abs(p-q)>16&&(p>0&&p<w||q>0&&q<w)),jh=js.length?big?64:52:0,oj=el.querySelector('.oj');oj.setAttribute('height',jh);let used2=[];oj.innerHTML=js.sort((p,q)=>Math.abs(q[0]-q[1])-Math.abs(p[0]-p[1])).map(([p,q,j],k)=>{const top=Math.max(4,jh-14-Math.min(jh-18,Math.abs(p-q)*.4)),m=Math.max(0,Math.min(w,(p+q)/2)),tx=j[0]+' to '+j[1]+(big&&Math.abs(p-q)>250?': '+j[2]:''),hw=tx.length*3.6,ok=Math.abs(p-q)>hw*2+14&&m>hw&&m<w-hw&&!used2.some(u=>Math.abs(u-m)<hw*2+8);if(ok)used2.push(m);const cy=2*top-jh;return`<path d="M${p} ${jh}Q${(p+q)/2} ${cy} ${q} ${jh-3}"/><path class="hd" d="M${q-6} ${jh-11}L${q} ${jh}L${q+6} ${jh-11}Z"/>${ok?`<text x="${m}" y="${Math.min(jh-4,top+16)}" text-anchor="middle">${esc(tx)}</text>`:''}`}).join('');
  // eras show how long the story really runs
  const rows=[],er=rel?[]:(s.eras||[]).map(e=>{const a=Math.max(0,px(T(s,e[0]))),b=Math.min(w,px(T(s,e[1])));return[a,b,e[2],T(s,e[0]),T(s,e[1])]}).filter(e=>e[1]>0&&e[0]<w&&e[1]-e[0]>7).sort((p,q)=>p[0]-q[0]);
  const oe=el.querySelector('.oe');oe.innerHTML=er.map(([a,b,n,ta,tb])=>{let r=rows.findIndex(v=>v<=a+1);if(r<0)r=rows.length;rows[r]=b;return`<button data-era="${ta}|${tb}" style="left:${a}px;width:${b-a-2}px;top:${r*30}px" aria-label="Zoom to ${esc(n)}">${b-a>54?`<span>${esc(n)}</span>`:''}</button>`}).join('');oe.style.height=rows.length*30+'px';
  // films: all if they fit, else the main ones, else groups that open when you zoom
  const mw=big?64:35,cap=Math.floor((w+3)/(mw+3)),list=va.length<=cap?va:vm,os=el.querySelector('.os');let gr;
  if(list.length<=cap)gr=list.map(o=>[o]);else{gr=list.map(o=>[o]);const gc=Math.floor((w+4)/(big?100:62));while(gr.length>gc){let b=1,bc=1e99;for(let k=1;k<gr.length;k++){const c=(px(gr[k][0].t)-px(gr[k-1].at(-1).t))+(gr[k].length+gr[k-1].length)*(big?14:9);if(c<bc){bc=c;b=k}}gr.splice(b-1,2,[...gr[b-1],...gr[b]])}}
  const tw=gr.length?Math.min(118,Math.max(gr.some(g=>g.length>1)?(big?96:58):mw,w/gr.length*(gr.length>5?.86:.6)-3)):0,cx=gr.map(g=>g.reduce((a,o)=>a+px(o.t),0)/g.length),ps=spread(cx.map(x=>x-tw/2),tw,3,w),keep=new Set;
  gr.forEach((g,k)=>{const id=g.length>1?'g:'+g[0].c.id+g.length:g[0].c.id;keep.add(id);let b=s.dom[id];const c=g[0].c;if(!b){b=s.dom[id]=document.createElement('button');if(g.length>1){b.className='grp';b.dataset.grp=`${i}|${g[0].c.id}|${g.at(-1).c.id}`;b.innerHTML=`<b>${g.length}</b><em>${g.length>1&&c.kind=='film'?'films':'stories'}</em><small></small>`}else{b.dataset.open=`${i}|${c.id}`;b.className=main(c)?'':'spin';b.setAttribute('aria-label','Open '+c.title);b.innerHTML=`<i>${esc(c.num||'')}</i><b>${esc(c.title)}</b>`+(c.u?`<u class="${/^\d/.test(c.u)?'':'ut'}">${esc(c.u)}</u>`:'');if(c.hue)b.style.setProperty('--h',hexy(c.hue,'#888'))}b.style.backgroundImage=artURL(c.scene,i*3+s.items.indexOf(c));b.style.left=ps[k]+'px'}
   if(g.length>1)b.querySelector('small').textContent=near||rel?(cal(g[0].t)==cal(g.at(-1).t)?cal(g[0].t):cal(g[0].t)+' to '+cal(g.at(-1).t)):'tap to zoom';
   b.classList.toggle('lone',tw>=80);b.style.width=tw+'px';if(b.parentNode!=os)os.append(b);b.style.left=ps[k]+'px'});
  for(const id in s.dom)if(!keep.has(id)&&s.dom[id].parentNode)s.dom[id].remove();
  let ly=-99;os.querySelectorAll('span,.away').forEach(x=>x.remove());
  if(gr.length)os.insertAdjacentHTML('beforeend',gr.map((g,k)=>{if(g.length>1)return'';const c=g[0].c,tx=rel?String(c.rel):ey(s,c.y0),hw=tx.length*3.7+4,x=Math.max(hw,Math.min(w-hw,ps[k]+tw/2));if(x-hw<ly+5)return'';ly=x+hw;return`<span style="left:${Math.max(hw,Math.min(w-hw,x))}px">${esc(tx)}</span>`}).join(''));
  else{const d=px(lo)<0?-1:1,mt=(lo+hi)/2;os.innerHTML='';os.insertAdjacentHTML('beforeend',`<button class="away ${d<0?'l':'r'}" data-z="${i}|main">${d<0?'‹ ':''}${esc(s.title)} is ${Math.abs(mt)<400?'close to today':far(mt)}${d>0?' ›':''}</button>`)}
  os.classList.toggle('none',!gr.length);fan(el.querySelector('.ofan'),gr.map((g,k)=>[cx[k],ps[k]+tw/2]),gr.length?26:4)});
 const el=$('[data-r=sci]'),all=SC().sort((p,q)=>p.y-q.y),vs=all.filter(x=>{const X=px(x.y-NOW);return X>=-3&&X<=w+3}),oc=el.querySelector('.oc');el.style.order=1e4;el.querySelector('.ow').textContent=`${all.length} discoveries, ${all[0].y} to ${all.at(-1).y}`;
 el.querySelector('.ol').innerHTML=vs.map(x=>`<i style="left:${px(x.y-NOW)}px"></i>`).join('');
 const cw=big?146:104,per=Math.max(1,Math.floor((w+4)/(cw+4))),R=Math.min(big?5:8,Math.ceil(vs.length/per)||1),rw=Array.from({length:R},()=>[]);vs.forEach((x,k)=>rw[k%R].push(x));const pr=[];
 oc.innerHTML=vs.length?rw.map((l,r)=>{const p=spread(l.map(x=>px(x.y-NOW)-cw/2),cw,4,w);return l.map((x,k)=>{if(!r)pr.push([px(x.y-NOW),p[k]+cw/2]);return`<button data-os="${x.s}|${esc(x.id)}" style="left:${p[k]}px;top:${r*47}px;width:${cw}px;--k:${KC[x.k]}">${esc(x.t)}, ${x.y}</button>`}).join('')}).join(''):`<button class="away ${px(-40)<0?'l':'r'}" data-z="sci">${px(-40)<0?'‹ ':''}Real science is close to today${px(-40)<0?'':' ›'}</button>`;oc.style.height=(vs.length?R:1)*47+'px';fan(el.querySelector('.ofan'),pr,vs.length?26:4)}

/* ---------- universes and how they overlap ---------- */
function buildUni(){const wd=$('#over').clientWidth>640,K=wd?'w':'p',VW=wd?1180:360,VH=wd?620:985,e=Object.entries(UNI),st=$('#ust');st.style.aspectRatio=VW+'/'+VH;st.dataset.k=K;const P=k=>UNI[k][K];
 const near=(a,b)=>{const p=P(a),q=P(b),d=Math.hypot(p[0]-q[0],p[1]-q[1]);return{p,q,d,o:d<p[2]+q[2]}},mid=l=>{const{p,q,d,o}=near(l.a,l.b),ux=(q[0]-p[0])/d,uy=(q[1]-p[1])/d,a=p[2],b=d-q[2];let m=(a+b)/2,X=p[0]+ux*m,Y=p[1]+uy*m;const cx=l.a=='u828'?(p[0]+q[0])/2:l.curve?l.curve<0?Math.min(p[0],q[0])-(wd?60:52):Math.max(p[0],q[0])+(wd?70:48):(p[0]+q[0])/2,cy=l.a=='u828'?Math.min(p[1],q[1])-(wd?80:62):(p[1]+q[1])/2;const c2=l.c?.[K],CX=c2?c2[0]:cx,CY=c2?c2[1]:cy,v=l.tt?.[K]??.5;if(!o){X=(1-v)**2*p[0]+2*v*(1-v)*CX+v*v*q[0];Y=(1-v)**2*p[1]+2*v*(1-v)*CY+v*v*q[1]}return{X,Y,o,p,q,cx:CX,cy:CY}};
 let svg='<defs>'+e.map(([k])=>`<clipPath id="uc-${k}"><circle cx="${P(k)[0]}" cy="${P(k)[1]}" r="${P(k)[2]}"/></clipPath>`).join('')+'</defs>',b='';
 LINKS.forEach((l,i)=>{if(l.hide)return;const m=mid(l),c=LK[l.k][1];svg+=m.o?`<g class="lk" data-i="${i}"><circle class="ov" cx="${m.p[0]}" cy="${m.p[1]}" r="${m.p[2]}" clip-path="url(#uc-${l.b})" fill="${c}"/></g>`:`<g class="lk" data-i="${i}"><path d="M${m.p[0]} ${m.p[1]}Q${m.cx} ${m.cy} ${m.q[0]} ${m.q[1]}" fill="none" stroke="${c}" stroke-width="${wd?4:3}" stroke-dasharray="${l.k=='film'?'2 9':l.k=='time'?'14 7':l.k=='world'?'1 0':'none'}" stroke-linecap="round"/></g>`;b+=`<button class="ub" data-ul="${i}" style="left:${m.X/VW*100}%;top:${m.Y/VH*100}%;--c:${c}" aria-label="${esc(l.t)}"></button>`});
 st.innerHTML=`<svg viewBox="0 0 ${VW} ${VH}" class="ln1" aria-hidden="true">${svg.replace(/<g class="lk"[^>]*><circle.*?<\/g>/g,'')}</svg>`+e.map(([k,u],i)=>{const p=P(k);return`<button class="un" data-u="${k}" style="left:${(p[0]-p[2])/VW*100}%;top:${(p[1]-p[2])/VH*100}%;width:${p[2]*2/VW*100}%;--c:${u.c};background-image:${artURL(u.a,i).replace(/"/g,'&quot;')}" aria-label="${esc(u.t)}"></button>`}).join('')+`<svg viewBox="0 0 ${VW} ${VH}" class="ln2" aria-hidden="true">${svg.replace(/<g class="lk"[^>]*><path.*?<\/g>/g,'')}</svg>`+e.map(([k,u])=>{const p=P(k);let vx=0,vy=0;if(k!='u616')LINKS.forEach(l=>{if(l.a!=k&&l.b!=k)return;const q=P(l.a==k?l.b:l.a),d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<p[2]+q[2]){vx+=(p[0]-q[0])/d;vy+=(p[1]-q[1])/d}});const n=Math.max(1,Math.hypot(vx,vy));return`<span class="ul" data-u="${k}" style="left:${(p[0]+vx/n*p[2]*.24)/VW*100}%;top:${(p[1]+vy/n*p[2]*.3)/VH*100}%;width:${p[2]*1.75/VW*100}%">${esc(u.t)}</span>`}).join('')+b;
 $('#ulist').innerHTML=Object.entries(LK).map(([k,[n,c]])=>`<h3><span class="dot" style="--c:${c}"></span>${n}</h3><div class="links">${LINKS.map((l,i)=>l.k==k?`<button data-ul="${i}"><span>${esc(l.t)}<small>${esc(UNI[l.a].t)} and ${esc(UNI[l.b].t)}</small></span><b>→</b></button>`:'').join('')}</div>`).join('');lit()}
function lit(){const k=uOn,s=$('#ust');const inl=i=>k==null||(typeof k=='number'?i==k:LINKS[i].a==k||LINKS[i].b==k);s.querySelectorAll('.lk').forEach(g=>g.style.opacity=inl(+g.dataset.i)?1:.12);s.querySelectorAll('.ub').forEach(g=>g.classList.toggle('off',!inl(+g.dataset.ul)));s.querySelectorAll('.un,.ul').forEach(u=>{const id=u.dataset.u;u.classList.toggle('off',!(k==null||id==k||LINKS.some((l,i)=>inl(i)&&(l.a==id||l.b==id))))})}
function linkPanel(i){const l=LINKS[i],A=UNI[l.a],B=UNI[l.b];uOn=i;lit();const ev=l.ev?.split('|');panel(LK[l.k][0],`<h2>${esc(l.t)}</h2><p><b>${esc(A.t)}</b> and <b>${esc(B.t)}</b></p><p>${esc(l.d)}</p>${l.src?`<p><a href="${esc(l.src)}" target="_blank" rel="noopener">Source: ${esc(l.srcn)}</a></p>`:''}${ev?`<div class="links"><button data-uev="${esc(l.ev)}"><span>See it in the story<small>Opens that moment</small></span><b>→</b></button></div>`:''}`)}
function uniPanel(k){const u=UNI[k];uOn=k;lit();const i=LIB.findIndex(s=>s.id==u.s);panel('Universe',`<h2>${esc(u.t)}</h2><p>${esc(u.d)}</p><h3>Where it overlaps</h3><div class="links">${LINKS.map((l,j)=>l.a==k||l.b==k?`<button data-ul="${j}"><span class="dot" style="--c:${LK[l.k][1]};flex:none"></span><span>${esc(l.t)}<small>${esc(UNI[l.a==k?l.b:l.a].t)}. ${LK[l.k][0]}.</small></span></button>`:'').join('')}</div>${i>=0?`<h3>Its story</h3><div class="chips"><button class="pill go" data-lib="${i}">Open ${esc(LIB[i].title)}</button></div>`:''}`)}

function setView(v){view=v;const ov=v!='one';document.body.classList.toggle('cv',v=='con');document.body.classList.toggle('ov',ov);document.body.classList.toggle('uv',v=='uni');stop();if(ov){closeP();$('#ttl').textContent=v=='uni'?'Universes':v=='con'?'Connections':'Film timelines';$$('#otop button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v));$('#over').scrollTop=0;if(v!='one')home=v;if(v=='con')openConn();else if(v=='uni'){uOn=null;buildUni()}else placeAll()}else if(S)$('#ttl').textContent=S.title}
$('#bBack').onclick=()=>setView(home);
const rowBtn=()=>{$('#bRows').textContent=hid.size?`Showing ${LIB.length-hid.size} of ${LIB.length}`:`Choose series (${LIB.length})`};
function rowPanel(){panel('Series on the timeline',`<h2>Choose what to compare</h2><p>Turn rows on or off. The timeline refits around what is left.</p><div class="links">${LIB.map(s=>`<button class="row" data-row="${esc(s.id)}" aria-pressed="${!hid.has(s.id)}"><span class="dot" style="--c:${hexy(s.color,'#888')}"></span><span>${esc(s.title)}<small>${s.items.filter(main).length} ${s.unit||(s.items.find(main).kind=='film'?'films':'seasons')}, ${s.items.filter(c=>!main(c)).length} spin-offs</small></span><span class="sw"></span></button>`).join('')}</div><div class="chips" style="margin-top:14px"><button class="pill" data-rows="1">Show all</button><button class="pill" data-rows="0">Hide all but the first</button></div>`,{tall:1})}
$('#bRows').onclick=rowPanel;
$('#onear').onclick=()=>O.set=='rel'?dom(...span0()):zoomTo(-150,400,.02);
$('#otop').onclick=e=>{const v=e.target.dataset.v;if(v)setView(v)};
$('#oset').onclick=e=>{const v=e.target.dataset.v;if(!v)return;O.set=v;$$('#oset button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v));$('#oscale').hidden=v=='rel';dom(...span0())};
$('#oscale').onclick=e=>{const v=e.target.dataset.v;if(!v)return;const a=fT(O.a),b=fT(O.b),all=$('#ofit').disabled;O.scale=v;$$('#oscale button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v));all?dom(...span0()):dom(fU(a),fU(b))};
$('#ozi').onclick=()=>zoomBy(.5);$('#ozo').onclick=()=>zoomBy(2);$('#ofit').onclick=()=>dom(...span0());
$('#orows').addEventListener('change',e=>{if(e.target.classList.contains('ago')){O.ago=+e.target.value;store.set('ago',O.ago);CF.forEach(f=>f.t=T(f.s,f.c.y0));dom(...span0())}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.open||d.os){const[i,id]=(d.open||d.os).split('|');if(d.open){closeP();start(LIB[+i],id)}else{start(LIB[+i]);goSci(id)}}
 else if(d.grp){const[i,p,q]=d.grp.split('|'),s=LIB[+i],f=x=>tOf(s,s.items.find(c=>c.id==x));zoomTo(f(p),f(q))}
 else if(d.era){const[p,q]=d.era.split('|').map(Number);zoomTo(p,q,.04)}
 else if(d.z){if(d.z=='sci')return zoomTo(-82,4);const[i,k]=d.z.split('|'),s=LIB[+i],l=s.items.filter(c=>k=='all'||main(c)).map(c=>tOf(s,c));zoomTo(Math.min(...l),Math.max(...l))}
 else if(d.row){hid.has(d.row)?hid.delete(d.row):hid.size<LIB.length-1&&hid.add(d.row);b.setAttribute('aria-pressed',!hid.has(d.row));store.set('hid',[...hid]);rowBtn();dom(...span0())}
 else if(d.rows){hid.clear();if(d.rows=='0')LIB.slice(1).forEach(s=>hid.add(s.id));store.set('hid',[...hid]);$$('[data-row]').forEach(x=>x.setAttribute('aria-pressed',!hid.has(x.dataset.row)));rowBtn();dom(...span0())}
 else if(d.today)zoomTo(-60,60);else if(d.ul)linkPanel(+d.ul);else if(d.u)uniPanel(d.u);
 else if(d.uev){const[s,id]=d.uev.split('|');start(LIB.find(l=>l.id==s));goEv(id)}});
{ // drag sideways to travel, pinch or ctrl + wheel to zoom
 const el=$('#orows'),pt=new Map;let st=null,moved=false;const fr=x=>(x-el.getBoundingClientRect().left-16)/W();
 const begin=()=>{const p=[...pt.values()];st={a:O.a,b:O.b,x:p.reduce((s,q)=>s+q.x,0)/p.length,y:p[0].y,d:p.length>1?Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y):0}};
 el.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('select,summary'))return;moved=false;pt.set(e.pointerId,{x:e.clientX,y:e.clientY});begin()});
 addEventListener('pointermove',e=>{if(!pt.has(e.pointerId)||!st)return;pt.set(e.pointerId,{x:e.clientX,y:e.clientY});const p=[...pt.values()],x=p.reduce((s,q)=>s+q.x,0)/p.length;if(p.length==1&&!moved&&(Math.abs(x-st.x)<8||Math.abs(p[0].y-st.y)>Math.abs(x-st.x)))return;moved=true;const z=p.length>1?st.d/Math.max(20,Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)):1,w=(st.b-st.a)*z,u=st.a+(st.b-st.a)*fr(st.x),a=u-w*fr(x);dom(a,a+w,true)});
 const up=e=>{if(pt.delete(e.pointerId)){pt.size?begin():st=null;el.classList.remove('live')}};addEventListener('pointerup',up);addEventListener('pointercancel',up);
 el.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
 el.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();zoomBy(Math.exp(Math.max(-40,Math.min(40,e.deltaY))*.012),fr(e.clientX),true)}else if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey){e.preventDefault();const d=(e.deltaX||e.deltaY)/W()*(O.b-O.a);dom(O.a+d,O.b+d,true)}},{passive:false})}

/* ---------- Connect: any films, joined by what they share, on one map that rearranges itself ---------- */
const C={sel:new Set,lens:'time',kind:'tech',iso:null,foc:null,route:null,pick:0,cam:{x:0,y:0,k:1},to:null,pos:new Map,dec:{},W:0,H:0,st:[]};
const cv=$('#ccv'),cx2=cv.getContext('2d'),PAL=['#ff6b5e','#ffd23f','#7dff9a','#5fc8ff','#ff9ed2','#b59cff','#ff9d4d','#4fe0c8','#f4f0e6','#c6e34f','#8fa8ff','#ff7ab0','#e0b07a','#7fe0ff'];
let CF=[],CK=new Map,TG={};
const shortT=(s,c)=>s.id=='bsg'&&/^(Season|The Mini)/.test(c.title)?'Battlestar: '+c.title:s.id=='halo'&&/^Season/.test(c.title)?'Halo: '+c.title:c.title.replace(/^(Avengers|Terminator|Star Trek|Predator|Jurassic World|Black Panther): (?=\w)/,(m,p)=>p=='Avengers'?'':m);
function buildConn(){CF=[];CK=new Map;TG={tech:{},people:{},story:{}};
 LIB.forEach((s,si)=>{const tg={};(TAGS[s.id]||'').split(',').forEach(p=>{const[i,t]=p.split(':');if(t)tg[i]=t.split(' ')});s.items.forEach(c=>{const key=s.id+'|'+c.id,f={key,s,si,c,t:T(s,c.y0),col:hexy(s.color,'#cfc6ff'),name:shortT(s,c),ring:RINGX[key]??RING[s.id]??0,tags:{tech:tg[c.id]||[],people:[],story:[...new Set(c.ev.filter(e=>STORY[e.mo]).map(e=>e.mo))]}};CF.push(f);CK.set(key,f)})});
 PEOPLE.forEach((p,n)=>p[2].split(',').forEach(q=>{const[s,l]=q.split(':');l.split(' ').forEach(i=>CK.get(s+'|'+i)?.tags.people.push(String(n)))}));
 CF.forEach(f=>['tech','people','story'].forEach(k=>f.tags[k].forEach(t=>(TG[k][t]=TG[k][t]||[]).push(f))));
 if(!C.sel.size){const v=store.get('csel');C.sel=new Set((v&&v.length?v:CPICK.Highlights.split(' ')).filter(k=>CK.has(k)))}else C.sel=new Set([...C.sel].filter(k=>CK.has(k)))}
const tName=(k,t)=>k=='tech'?TECH[t][0]:k=='people'?PEOPLE[t][0]:STORY[t],picked=()=>CF.filter(f=>C.sel.has(f.key)).sort((a,b)=>a.t-b.t);
/* lines that join at least two chosen films, best mixers first */
function lines(){const l=Object.entries(TG[C.kind]).map(([t,a])=>{const f=a.filter(f=>C.sel.has(f.key)).sort((p,q)=>p.t-q.t);return{t,k:C.kind,f,n:new Set(f.map(x=>x.s)).size}}).filter(x=>x.f.length>1).sort((a,b)=>b.n-a.n||b.f.length-a.f.length);l.forEach((x,i)=>x.c=PAL[i%PAL.length]);C.st=l;if(C.iso&&!l.some(x=>x.t==C.iso))C.iso=null}
const shown=()=>C.iso?C.st.filter(x=>x.t==C.iso):C.st.slice(0,C.lens=='web'?10:7);

/* ---- four ways to lay out the same films ---- */
function relax(n,min,it,fix){for(let r=0;r<it;r++){let mv=0;for(let i=0;i<n.length;i++)for(let j=i+1;j<n.length;j++){const a=n[i],b=n[j];let dx=b.x-a.x,dy=b.y-a.y;if(Math.abs(dx)>min||Math.abs(dy)>min)continue;let d=Math.hypot(dx,dy);if(d>=min)continue;if(d<.01){dx=(i%2?1:-1);dy=.3;d=1}const p=(min-d)/2/d;const fx=fix=='x'?.12:1,fy=fix=='y'?.12:1;a.x-=dx*p*fx;b.x+=dx*p*fx;a.y-=dy*p*fy;b.y+=dy*p*fy;mv=1}if(!mv)break}}
function arrange(){const F=picked(),W=C.W,H=C.H,por=H>W*1.05,N=new Map,D={};if(!F.length||!W)return;const asp=Math.max(.45,Math.min(2.2,W/H));
 if(C.lens=='time'){const L=Math.max(560,F.length*25),X=L*(por?asp:1/asp)*(por?.86:.8),s0=[...new Set(F.map(f=>f.s))],st=Math.max(1,Math.round(s0.length*.38)),ss=s0.map((s,i)=>[s,(i*st)%s0.length+i/99]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]),u=F.map(f=>Math.sign(f.t)*Math.log10(1+Math.abs(f.t)/10)),lo=u[0],hi=u.at(-1),nn=F.map((f,i)=>{const a=L*(.74*(F.length>1?i/(F.length-1):.5)+.26*(hi>lo?(u[i]-lo)/(hi-lo):.5)),b=X*((ss.indexOf(f.s)+.5)/ss.length*.86+.07+(i%2?.035:-.035));return por?{x:b,y:a}:{x:a,y:b}});relax(nn,38,40,por?'y':'x');F.forEach((f,i)=>N.set(f.key,nn[i]));
  D.axis=F.map((f,i)=>({v:por?nn[i].y:nn[i].x,t:f.t})).sort((a,b)=>a.v-b.v);const k=D.axis.findIndex(a=>a.t>=0);if(k>0){const a=D.axis[k-1],b=D.axis[k];D.now=a.v+(b.v-a.v)*Math.min(.85,Math.max(.15,-a.t/((b.t-a.t)||1)))}else D.now=k<0?D.axis.at(-1).v+40:D.axis[0].v-40;D.por=por}
 else if(C.lens=='space'){const sx=por?.82:1.32,sy=por?1.22:.86;let r=0;D.rings=[];RINGN.forEach((nm,i)=>{const l=F.filter(f=>f.ring==i).sort((a,b)=>a.si-b.si||a.t-b.t);if(!l.length)return;const need=l.length*42/6.28;if(i==0&&l.length<=26){r=Math.max(44,need*.62);l.forEach((f,j)=>{const a=j*2.4,q=r*Math.sqrt((j+.5)/l.length);N.set(f.key,{x:Math.cos(a)*q*sx,y:Math.sin(a)*q*sy})});relax(l.map(f=>N.get(f.key)),36,40);r+=20}else{r=Math.max(r+62,need);l.forEach((f,j)=>{const a=(j+.5)/l.length*6.283-1.57+.34+i*.5;N.set(f.key,{x:Math.cos(a)*r*sx,y:Math.sin(a)*r*sy})})}D.rings.push({r,sx,sy,nm});if(i==0)r+=6})}
 else if(C.lens=='uni'){const G={};F.forEach(f=>{const k=f.s.title+(f.c.u?' · '+uName(f.c.u):'');(G[k]=G[k]||[]).push(f)});const cl=Object.entries(G).map(([nm,l])=>({nm,l,r:l.length==1?30:24+17*Math.sqrt(l.length)*1.12})).sort((a,b)=>b.r-a.r),pl=[];cl.forEach(c=>{for(let i=0;i<9000;i++){const a=i*.35,q=1.6*Math.sqrt(i)*3.4,x=Math.cos(a)*q*Math.sqrt(asp),y=Math.sin(a)*q/Math.sqrt(asp);if(pl.every(p=>Math.hypot(p.x-x,p.y-y)>p.r+c.r+24)){c.x=x;c.y=y;pl.push(c);break}}const n=c.l.map((f,j)=>{const a=j*2.4,q=(c.r-18)*Math.sqrt(c.l.length==1?0:(j+.4)/c.l.length);return{x:c.x+Math.cos(a)*q,y:c.y+Math.sin(a)*q}});relax(n,33,40);c.l.forEach((f,j)=>N.set(f.key,n[j]));c.r=Math.max(c.r,...n.map(p=>Math.hypot(p.x-c.x,p.y-c.y)+20))});D.cl=cl.map(c=>({x:c.x,y:c.y,r:c.r,nm:c.nm,col:c.l[0].col}))}
 else{const h=shown(),R=Math.max(150,F.length*7.5),rx=R*Math.sqrt(asp),ry=R/Math.sqrt(asp);D.hub=h.map((x,i)=>{const a=i/h.length*6.283-1.57;return{x:h.length==1?0:Math.cos(a)*rx,y:h.length==1?0:Math.sin(a)*ry,l:x}});let q=0;const n=F.map(f=>{const m=D.hub.filter(b=>b.l.f.includes(f));if(!m.length){const a=q++*2.4;return{x:Math.cos(a)*rx*1.42,y:Math.sin(a)*ry*1.42}}const o={x:m.reduce((s,b)=>s+b.x,0)/m.length,y:m.reduce((s,b)=>s+b.y,0)/m.length};if(m.length==1){const a=(q++)*2.4,d=54+(q%3)*20;o.x+=Math.cos(a)*d;o.y+=Math.sin(a)*d}return o});relax([...n,...D.hub.map(b=>b)],46,70);F.forEach((f,i)=>N.set(f.key,n[i]))}
 // carry every film from where it was to where it goes
 const now=performance.now();for(const[k,p]of N){const o=C.pos.get(k);C.pos.set(k,{x:o?o.x:p.x,y:o?o.y:p.y,sx:o?o.x:p.x*1.25,sy:o?o.y:p.y*1.25,tx:p.x,ty:p.y,t0:now+(o?Math.random()*220:0),a:o?o.a:0})}for(const k of[...C.pos.keys()])if(!N.has(k))C.pos.delete(k);C.dec=D;C.decT=now;fitC()}
function fitC(keys){const P=(keys||[...C.pos.keys()]).map(k=>C.pos.get(k)).filter(Boolean);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const ad=(x,y,r)=>{x0=Math.min(x0,x-r);x1=Math.max(x1,x+r);y0=Math.min(y0,y-r);y1=Math.max(y1,y+r)};P.forEach(p=>ad(p.tx,p.ty,26));if(!keys){C.dec.cl?.forEach(c=>ad(c.x,c.y,c.r+16));C.dec.rings?.forEach(r=>{ad(r.r*r.sx,r.r*r.sy,8);ad(-r.r*r.sx,-r.r*r.sy,18)});C.dec.hub?.forEach(b=>ad(b.x,b.y,40))}if(x0>x1)return;const m=C.lens=='time'&&!keys?46:14,W=C.W-(C.dec.por?m:0),H=C.H-(C.lens=='time'&&!C.dec.por?m:0)-16,k=Math.min(keys?1.9:2.4,W/(x1-x0),H/(y1-y0));C.to={k,x:(x0+x1)/2-(C.dec.por&&C.lens=='time'?m/2/k:0),y:(y0+y1)/2+(C.lens=='time'&&!C.dec.por?m/2/k:0)};if(still)Object.assign(C.cam,C.to)}
const sc=(x,y)=>[(x-C.cam.x)*C.cam.k+C.W/2,(y-C.cam.y)*C.cam.k+C.H/2];

/* ---- drawing ---- */
const imgs={};function pic(f){const u=artURL(f.c.scene,f.si*3+f.s.items.indexOf(f.c)),k=u;if(!imgs[k]){const i=new Image;i.onload=()=>{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.beginPath();x.arc(48,48,48,0,7);x.clip();x.drawImage(i,-20,-4,139,104);imgs[k]=c;C.dirty=1};i.src=u.slice(5,-2);imgs[k]=1}return imgs[k]===1?null:imgs[k]}
const spl=(P,f)=>{for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],d=P[i+2]||c;f(b,[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6],[c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6],c)}};
const bez=(a,b,c,d,t)=>{const u=1-t;return[0,1].map(i=>u*u*u*a[i]+3*u*u*t*b[i]+3*u*t*t*c[i]+t*t*t*d[i])};
function cdraw(n){C.W=cv.clientWidth;C.H=cv.clientHeight;const g=cx2,W=C.W,H=C.H,dp=Math.min(2,devicePixelRatio||1);if(!W)return;if(cv.width!=Math.round(W*dp)||cv.height!=Math.round(H*dp)){cv.width=Math.round(W*dp);cv.height=Math.round(H*dp)}g.setTransform(dp,0,0,dp,0,0);g.clearRect(0,0,W,H);
 if(C.to){const q=still?1:.13;['x','y','k'].forEach(k=>C.cam[k]+=(C.to[k]-C.cam[k])*q);if(Math.abs(C.to.k-C.cam.k)<.001&&Math.hypot(C.to.x-C.cam.x,C.to.y-C.cam.y)<.3)C.to=null}
 for(const p of C.pos.values()){const u=still?1:Math.max(0,Math.min(1,(n-p.t0)/950)),e=ease(u);p.x=p.sx+(p.tx-p.sx)*e;p.y=p.sy+(p.ty-p.sy)*e;p.a=Math.min(1,p.a+(still?1:.07));p.s=sc(p.x,p.y)}
 const k=C.cam.k,D=C.dec,da=still?1:Math.min(1,Math.max(0,(n-C.decT-350)/600)),R=Math.max(8,Math.min(34,15.5*k)),font=(s,w=600)=>g.font=`${w} ${s}px Barlow,system-ui,sans-serif`;g.textBaseline='middle';
 C.ln=[];const boxes=[];const label=(t,x,y,c,o={})=>{font(o.s||13,o.w||600);const w=g.measureText(t).width+8,h=(o.s||13)+5;if(!o.left)x=Math.max(w/2+2,Math.min(W-w/2-2,x));const X=o.left?x:x-w/2,b=[X,y-h/2,X+w,y+h/2];if(!o.force&&(b[0]<0||b[2]>W||b[1]<0||b[3]>H||boxes.some(q=>b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1])))return false;boxes.push(b);g.globalAlpha=(o.a??1)*.78;g.fillStyle='#120b18';g.beginPath();g.roundRect(X,y-h/2,w,h,5);g.fill();g.globalAlpha=o.a??1;g.fillStyle=c;g.textAlign='left';g.fillText(t,X+4,y+.5);g.globalAlpha=1;return true};
 g.lineCap='round';
 // scenery for the current lens
 g.globalAlpha=da;
 if(D.rings){[...D.rings].reverse().forEach((r,i)=>{const[x,y]=sc(0,0);g.beginPath();g.ellipse(x,y,r.r*r.sx*k,r.r*r.sy*k,0,0,7);g.fillStyle=i%2?'#ffffff08':'#00000022';g.fill();g.strokeStyle='#8a76a8';g.setLineDash([3,7]);g.lineWidth=1.4;g.stroke();g.setLineDash([])})}
 if(D.cl)D.cl.forEach(c=>{const[x,y]=sc(c.x,c.y),r=c.r*k,q=g.createRadialGradient(x,y,r*.2,x,y,r);q.addColorStop(0,c.col+'10');q.addColorStop(1,c.col+'38');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=c.col;g.lineWidth=1.8;g.stroke()});
 if(D.now!=null){const v=D.por?sc(0,D.now)[1]:sc(D.now,0)[0];g.strokeStyle='#d9ff4f';g.lineWidth=2;g.beginPath();D.por?(g.moveTo(0,v),g.lineTo(W,v)):(g.moveTo(v,0),g.lineTo(v,H));g.stroke()}
 g.globalAlpha=1;
 const rt=C.route,vis=rt?[]:shown(),onIso=C.iso&&vis[0]?new Set(vis[0].f.map(f=>f.key)):null,near=C.foc?new Set([C.foc,...C.st.filter(l=>l.f.some(f=>f.key==C.foc)).flatMap(l=>l.f.map(f=>f.key))]):null,hot=rt?new Set(rt.keys):onIso||near;
 const run=(P,c,wd,al,sp,ph)=>{if(P.length<2)return;const pass=(w,a)=>{g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(...P[0]);spl(P,(a,b,q,d)=>g.bezierCurveTo(...b,...q,...d));g.stroke()};pass(wd*3.2,al*.16);pass(wd,al);if(!still&&al>.3){const m=P.length-1,z=((n/1000*sp+ph)%1)*m,i=Math.min(m-1,z|0);let s=0;spl(P,(a,b,q,d)=>{if(s++==i)for(let j=0;j<5;j++){const t=z-i-j*.035;if(t<0)break;const o=bez(a,b,q,d,t);g.globalAlpha=(1-j/5)*al;g.fillStyle='#fff';g.beginPath();g.arc(o[0],o[1],Math.max(2,wd*.8)-j*.3,0,7);g.fill()}})}g.globalAlpha=1};
 const th=Math.max(2,Math.min(5,3*k));
 if(D.hub&&!rt)D.hub.forEach((b,i)=>{const[x,y]=sc(b.x,b.y);b.l.f.forEach((f,j)=>{const p=C.pos.get(f.key);if(!p)return;const on=!C.foc||C.foc==f.key;run([[x,y],p.s],b.l.c,th*.7,da*(on?.72:.1),.35,j*.17+i*.1)})});
 else if(!rt)vis.forEach((l,i)=>{const o=(i-(vis.length-1)/2)*Math.min(3.2,1.6*k+1),P=l.f.map(f=>C.pos.get(f.key)).filter(Boolean).map(p=>[p.s[0]+o,p.s[1]+o]),on=!C.foc||l.f.some(f=>f.key==C.foc);C.ln.push([l.t,P]);run(P,l.c,C.iso?th*1.5:th,on?C.iso?1:.82:.08,.06+.4/Math.max(4,P.length),i*.23)});
 else run(rt.keys.map(k=>C.pos.get(k)?.s).filter(Boolean),'#d9ff4f',th*1.8,1,.22,0);
 // films
 const L=[];for(const[key,p]of C.pos){const f=CK.get(key),[x,y]=p.s;if(x<-50||y<-50||x>W+50||y>H+50)continue;const on=!hot||hot.has(key),big=C.foc==key||rt?.keys.includes(key),r=big?R*1.28:R;g.globalAlpha=p.a*(on?1:.2);const im=pic(f);g.beginPath();g.arc(x,y,r+2.6,0,7);g.fillStyle='#0c0711';g.fill();if(im)g.drawImage(im,x-r,y-r,r*2,r*2);g.lineWidth=big?4:2.6;g.strokeStyle=C.foc==key?'#d9ff4f':f.col;g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.globalAlpha=1;L.push([f,x,y,r,on,big])}
 if(D.hub&&!rt)D.hub.forEach(b=>{const[x,y]=sc(b.x,b.y);g.globalAlpha=da;g.fillStyle=b.l.c;g.beginPath();g.arc(x,y,9,0,7);g.fill();g.globalAlpha=1;label(tName(b.l.k,b.l.t),x,y-19,b.l.c,{s:15,w:700,force:1,a:da})});
 if(D.cl)D.cl.forEach(c=>{const[x,y]=sc(c.x,c.y);label(c.nm,x,y-c.r*k-1,c.col,{s:14,w:700,a:da})});
 if(D.rings)D.rings.forEach(r=>{const[x,y]=sc(0,-r.r*r.sy);label(r.nm,x,y,'#e6dced',{s:14,w:700,a:da})});
 if(D.axis){let last=-99;D.axis.forEach(a=>{const v=D.por?sc(0,a.v)[1]:sc(a.v,0)[0];if(v-last<(D.por?30:104)||v<12||v>(D.por?H:W)-12||Math.abs(v-(D.por?sc(0,D.now)[1]:sc(D.now,0)[0]))<(D.por?22:78))return;last=v;const t=Math.abs(a.t)<6000?cal(a.t):far(a.t).replace(' years','').replace('from now','ahead');D.por?label(t,3,v,'#d8cbdf',{left:1,a:da}):label(t,v,H-12,'#d8cbdf',{a:da})});const v=D.por?sc(0,D.now)[1]:sc(D.now,0)[0];D.por?label('Today',3,v,'#d9ff4f',{left:1,w:700,a:da}):label('Today',v,H-12,'#d9ff4f',{w:700,a:da})}
 L.sort((a,b)=>(b[5]-a[5])||(hot?b[4]-a[4]:0)||b[0].c.ev.length-a[0].c.ev.length).forEach(([f,x,y,r,on,big])=>{if(!on||R<7.5&&!big&&!hot)return;const nm=f.name.length>26&&!big?f.name.slice(0,24)+'…':f.name,c=big?'#fff':'#f6efe4';label(nm,x,y+r+11,c,{w:big?700:600,force:big})||(hot&&label(nm,x,y-r-11,c,{}))});
}
let cl2=0;function cframe(n){requestAnimationFrame(cframe);if(document.hidden||view!='con'||n-cl2<(C.to||n-(C.decT||0)<1800?15:32))return;cl2=n;cdraw(n)}
const kick=()=>{if(still&&view=='con')requestAnimationFrame(()=>cdraw(performance.now()))};

/* ---- what the map is telling you, in words ---- */
const lineOf=(k,t)=>C.st.find(l=>l.k==k&&l.t==t);
function chipsC(){$('#cstr').innerHTML=C.st.slice(0,30).map(l=>`<button class="pill" data-cl="${esc(l.t)}" aria-pressed="${C.iso==l.t}" style="--c:${l.c}"><span class="dot"></span>${esc(tName(l.k,l.t))} <small>${l.f.length}</small></button>`).join('')||'<p>These films share nothing here. Add more, or connect by something else.</p>';$('#bPick').textContent=`Films (${C.sel.size})`;capC()}
function capC(){const e=$('#ccap');let h;if(C.pick)h=`<p><b>${C.pick==1?'Tap a film to start from':'Now tap the film to reach'}</b>${C.pick==2?` From ${esc(CK.get(C.from).name)}.`:' Or let the map choose.'}</p>${C.pick==1?'<button class="pill" data-csur="1">Surprise me</button>':''}<button class="pill" data-cx="1">Cancel</button>`;
 else if(C.route)h=`<p><b>${esc(CK.get(C.route.keys[0]).name)} to ${esc(CK.get(C.route.keys.at(-1)).name)}</b> in ${C.route.keys.length-1} ${C.route.keys.length>2?'steps':'step'}.</p><button class="pill go" data-cmore="1">See the steps</button><button class="pill" data-cx="1">Clear</button>`;
 else if(C.foc){const f=CK.get(C.foc),n=C.st.filter(l=>l.f.includes(f)).length;h=`<p><b>${esc(f.name)}</b> ${esc(ey(f.s,f.c.y0))}${f.s.era?.neg?'':', released '+f.c.rel}. On ${n} ${n==1?'line':'lines'} here.</p><button class="pill go" data-cmore="1">Explore</button><button class="pill" data-cx="1">Clear</button>`}
 else if(C.iso){const l=C.st[0]&&lineOf(C.kind,C.iso);h=`<p><b>${esc(tName(C.kind,C.iso))}</b> ${l.f.length} films, ${l.n} ${l.n==1?'series':'different series'}.${C.kind=='tech'?' '+['Still only an idea.','Real, but only in the lab.','Real, and in use.'][TECH[C.iso][1]]:''}</p><button class="pill go" data-cmore="1">Explore</button><button class="pill" data-cx="1">Clear</button>`}
 else h=`<p>${({time:'Placed by when they are set.',space:'Placed by how far from home they go.',uni:'Grouped by which universe they belong to.',web:'Pulled towards whatever they share.'})[C.lens]} <span>Tap a film or a line.</span></p>${wide()?'':'<button class="pill" data-cpath="1">Link two films</button>'}`;e.innerHTML=h;kick()}
function refreshC(move=1){lines();if(move)arrange();chipsC()}
const connected=f=>{const m=new Map;['people','tech','story'].forEach(k=>f.tags[k].forEach(t=>TG[k][t].forEach(o=>{if(o==f)return;const e=m.get(o)||{o,s:0,w:[]};e.s+=(k=='people'?5:k=='tech'?9/Math.sqrt(TG[k][t].length):2/Math.sqrt(TG[k][t].length))*(o.s==f.s?.25:1);e.w.push([k,t]);m.set(o,e)})));return[...m.values()].sort((a,b)=>b.s-a.s)};
const why=([k,t])=>k=='people'?PEOPLE[t][0]:k=='tech'?TECH[t][0].toLowerCase():STORY[t].toLowerCase();
const filmBtn=(f,s)=>`<button data-cf="${esc(f.key)}"><span class="dot" style="--c:${f.col}"></span><span>${esc(f.name)}<small>${esc(s)}</small></span></button>`;
const tagChips=f=>['tech','people','story'].map(k=>f.tags[k].length?`<h3>${{tech:'Technology in it',people:'People who link it to other series',story:'Story patterns'}[k]}</h3><div class="chips">${f.tags[k].map(t=>`<button class="pill" data-ct="${k}|${esc(t)}">${esc(tName(k,t))}</button>`).join('')}</div>`:'').join('');
function filmPanel(f){window.here='films:'+f.s.id+'/'+f.c.id;const c=connected(f).filter(x=>x.o.s!=f.s).slice(0,8);panel(f.s.title,`<h2>${esc(f.name)}</h2><p>${esc(f.c.sum)}</p><p><b>Set</b> ${esc(ey(f.s,f.c.y0))}, ${esc(far(f.t))}. <b>Released</b> ${f.c.rel}. <b>Where</b> ${esc(RINGN[f.ring][0].toLowerCase()+RINGN[f.ring].slice(1))}.</p><div class="chips"><button class="pill go" data-open="${f.si}|${esc(f.c.id)}">Open its story</button><button class="pill" data-cfrom="${esc(f.key)}">Find a path from here</button><button class="pill" data-ctog="${esc(f.key)}">${C.sel.has(f.key)?'Remove from map':'Add to map'}</button></div><h3>Closest films from other series</h3><div class="links">${c.map(x=>filmBtn(x.o,'Shares '+x.w.slice(0,3).map(why).join(', '))).join('')||'<p>None yet.</p>'}</div>${tagChips(f)}`)}
function linePanel(k,t){const a=TG[k][t].slice(),byRel=a.slice().sort((p,q)=>p.c.rel-q.c.rel),first=byRel[0];let h=`<h2>${esc(tName(k,t))}</h2>`;
 if(k=='tech'){const x=TECH[t];h+=`<div class="real">${['Idea','In the lab','In use'].map((s,i)=>`<span class="${i<=x[1]?'on':''}">${s}</span>`).join('')}</div><p><b>In our world:</b> ${esc(x[2])}</p>`;const sc=x[3].map(q=>{const[s,id]=q.split('|'),i=LIB.findIndex(l=>l.id==s),e=LIB[i]?.sci.find(z=>z.id==id);return e?`<button data-os="${i}|${esc(id)}"><span class="dot" style="--c:${KC[e.k]}"></span><span>${esc(e.t)}, ${e.y}<small>${KT[e.k]}: ${esc(e.item)}</small></span></button>`:''}).join('');if(sc)h+=`<h3>The real science</h3><div class="links">${sc}</div>`;const pa=a.filter(f=>f.t<0&&f.t>-150&&f.c.rel<f.c.y0);if(pa.length)h+=`<p><b>Already out of date:</b> ${pa.map(f=>`${esc(f.name)} (${f.c.rel}) expected it by ${Math.round(f.c.y0)}`).join('. ')}.</p>`}
 else if(k=='people')h+=`<p>${esc(PEOPLE[t][0])} ${PEOPLE[t][1]} ${a.length} of these titles, across ${new Set(a.map(f=>f.s)).size} series.</p>`;
 else h+=`<p>${esc(MOTIF[t])}</p>`;
 h+=`<p>First of these on screen: <b>${esc(first.name)}</b> (${first.c.rel}). Earliest by story date: <b>${esc(a.slice().sort((p,q)=>p.t-q.t)[0].name)}</b>.</p><div class="chips"><button class="pill go" data-conly="${k}|${esc(t)}">Show only these ${a.length}</button><button class="pill" data-cadd="${k}|${esc(t)}">Add them all</button></div><h3>In order of release</h3><div class="links">${byRel.map(f=>{const e=k=='story'&&f.c.ev.find(e=>e.mo==t);return filmBtn(f,e?`${f.c.rel}. ${e.t}`:`${f.c.rel}, set ${ey(f.s,f.c.y0)}`)}).join('')}</div>`;panel({tech:'Shared technology',people:'Shared people',story:'Shared story pattern'}[k],h)}
/* shortest interesting route: people and rare technologies count as short hops, common ones as long */
function route(a,b){const dist=new Map([[a,0]]),prev=new Map,Q=new Set(CF.map(f=>f.key)),ev={};CF.forEach(f=>f.c.ev.forEach(e=>ev[f.s.id+e.id]=[f,e]));const fl={};CF.forEach(f=>f.c.ev.forEach(e=>{const l=(x,s)=>{const o=ev[f.s.id+x];if(o&&o[0]!=f){(fl[f.key]=fl[f.key]||[]).push([o[0],s==1?`${o[1].t}” sets up “${e.t}`:`${e.t}” sets up “${o[1].t}`]);(fl[o[0].key]=fl[o[0].key]||[]).push([f,s==1?`${o[1].t}” sets up “${e.t}`:`${e.t}” sets up “${o[1].t}`])}};(e.from||[]).forEach(x=>l(x,1));(e.to||[]).forEach(x=>l(x,2))}));
 while(Q.size){let u=null,m=1e9;for(const k of Q){const d=dist.get(k);if(d<m){m=d;u=k}}if(!u||u==b)break;Q.delete(u);const f=CK.get(u),go=(o,w,y)=>{if(!Q.has(o.key))return;const d=m+w;if(d<(dist.get(o.key)??1e9)){dist.set(o.key,d);prev.set(o.key,[u,y])}};
  f.tags.people.forEach(t=>TG.people[t].forEach(o=>go(o,o.s==f.s?1.5:1,['people',t])));f.tags.tech.forEach(t=>TG.tech[t].forEach(o=>go(o,1.35+TG.tech[t].length*.022+(o.s==f.s?.3:0),['tech',t])));(fl[u]||[]).forEach(([o,s])=>go(o,1.25,['plot',s]))}
 if(!prev.has(b))return null;const keys=[b],w=[];let c=b;while(c!=a){const[p,y]=prev.get(c);w.unshift(y);keys.unshift(p);c=p}return{keys,why:w}}
const hop=(y,a,b)=>y[0]=='people'?`${PEOPLE[y[1]][0]} ${PEOPLE[y[1]][1]} both.`:y[0]=='tech'?`Both have ${TECH[y[1]][0].toLowerCase()}.`:`Same story: “${y[1]}”.`;
function showRoute(a,b){const r=route(a,b);C.pick=0;if(!r){C.route=null;capC();return}r.keys.forEach(k=>C.sel.add(k));C.route=r;C.iso=C.foc=null;refreshC();fitC(r.keys)}
function routePanel(){const r=C.route;panel('How they connect',`<h2>${esc(CK.get(r.keys[0]).name)} to ${esc(CK.get(r.keys.at(-1)).name)}</h2><ol class="rt">${r.keys.map((k,i)=>{const f=CK.get(k);return`<li style="--c:${f.col}"><button data-cf="${esc(k)}"><b>${esc(f.name)}</b><small>${esc(f.s.title)}, ${f.c.rel}</small></button>${i<r.why.length?`<p>${esc(hop(r.why[i],k,r.keys[i+1]))}</p>`:''}</li>`}).join('')}</ol><div class="chips"><button class="pill go" data-csur="1">Try another at random</button><button class="pill" data-cpath="1">Pick two films</button></div>`)}
const surprise=()=>{const l=CF.filter(main1);let a,b,n=0;do{a=l[Math.random()*l.length|0];b=l[Math.random()*l.length|0]}while((a.s==b.s||(route(a.key,b.key)?.keys.length||9)<4)&&n++<14);showRoute(a.key,b.key)},main1=f=>main(f.c);
const SETS={Highlights:()=>CPICK.Highlights.split(' '),'Time travel':()=>TG.tech.time.map(f=>f.key),'Machines that think':()=>[...TG.tech.ai].map(f=>f.key),'Actors who cross over':()=>[...new Set(Object.values(TG.people).flat().filter(main1))].map(f=>f.key),'Every film':()=>CF.filter(main1).map(f=>f.key),'Absolutely everything':()=>CF.map(f=>f.key),Clear:()=>[]};
function pickPanel(open){panel('Your map',`<h2>Choose films</h2><p id="cn"></p><div class="chips">${Object.keys(SETS).map(k=>`<button class="pill" data-cset="${esc(k)}">${esc(k)}</button>`).join('')}</div><h3>By series</h3>${LIB.map((s,i)=>`<details class="cs" ${open==i?'open':''}><summary><span class="dot" style="--c:${hexy(s.color,'#888')}"></span><span>${esc(s.title)}</span><small data-cc="${i}"></small></summary><div class="chips"><button class="pill" data-call="${i}|1">All</button><button class="pill" data-call="${i}|2">Main only</button><button class="pill" data-call="${i}|0">None</button></div><div class="chips">${s.items.map(c=>`<button class="pill" data-ctog="${esc(s.id+'|'+c.id)}" aria-pressed="${C.sel.has(s.id+'|'+c.id)}">${esc(c.title)}</button>`).join('')}</div></details>`).join('')}`,{tall:1});countC()}
function countC(){LIB.forEach((s,i)=>{const e=$(`[data-cc="${i}"]`);if(e)e.textContent=`${s.items.filter(c=>C.sel.has(s.id+'|'+c.id)).length} of ${s.items.length}`});$$('#pb [data-ctog]').forEach(b=>{if(b.hasAttribute('aria-pressed'))b.setAttribute('aria-pressed',C.sel.has(b.dataset.ctog))});const n=$('#cn');if(n)n.textContent=`${C.sel.size} on the map. Up to about 40 is easiest to read; more looks like a galaxy.`}
function setSel(k){C.sel=new Set(k);C.route=null;C.foc=null;store.set('csel',[...C.sel]);refreshC();countC()}
function focusF(k,pan){if(C.pick==1){C.from=k;C.pick=2;C.foc=k;capC();return}if(C.pick==2){if(k!=C.from)showRoute(C.from,k);return}if(!C.sel.has(k)){C.sel.add(k);store.set('csel',[...C.sel]);C.foc=k;C.iso=null;C.route=null;refreshC()}else{C.route=null;C.iso=null;C.foc=C.foc==k&&!pan?null:k;chipsC()}if(pan)filmPanel(CK.get(k))}
function setLens(v){C.lens=v;$$('#clens button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v));refreshC()}
function openConn(){const s=$('#cmap');C.W=s.clientWidth;C.H=s.clientHeight;C.pos.clear();refreshC();if(C.to)Object.assign(C.cam,C.to,{k:C.to.k*.8});kick()}
$('#clens').onclick=e=>{const v=e.target.dataset.v;if(v)setLens(v)};
$('#ckind').onclick=e=>{const v=e.target.dataset.v;if(!v)return;C.kind=v;C.iso=C.route=null;$$('#ckind button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v));refreshC(C.lens=='web')};
$('#bPick').onclick=()=>pickPanel();$('#bPath').onclick=()=>{closeP();C.route=C.iso=C.foc=null;C.pick=1;chipsC()};$('#cfit').onclick=()=>{fitC();kick()};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.cl!=null){C.route=C.foc=null;C.pick=0;C.iso=C.iso==d.cl?null:d.cl;C.lens=='web'?refreshC():chipsC();if(C.iso&&C.lens!='web')fitC(lineOf(C.kind,C.iso).f.map(f=>f.key));else if(C.lens!='web')fitC();b.isConnected||$(`[data-cl="${CSS.escape(d.cl)}"]`)?.scrollIntoView({block:'nearest',inline:'center'})}
 else if(d.cmore)C.route?routePanel():C.foc?filmPanel(CK.get(C.foc)):C.iso&&linePanel(C.kind,C.iso);
 else if(d.cx){const w=C.lens=='web'&&C.iso;C.route=C.foc=C.iso=null;C.pick=0;refreshC(!!w);w||fitC()}
 else if(d.cf)focusF(d.cf,1);else if(d.csur){closeP();surprise()}else if(d.cpath)$('#bPath').onclick();
 else if(d.cfrom){closeP();C.route=C.iso=null;C.from=C.foc=d.cfrom;C.pick=2;capC()}
 else if(d.ct){const[k,t]=d.ct.split('|');linePanel(k,t)}
 else if(d.conly||d.cadd){const[k,t]=(d.conly||d.cadd).split('|'),l=TG[k][t].map(f=>f.key);C.kind=k;$$('#ckind button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.v==k));setSel(d.conly?l:[...C.sel,...l]);C.iso=t;refreshC(C.lens=='web');closeP(1);C.lens=='web'||fitC(l)}
 else if(d.cset)setSel(SETS[d.cset]());
 else if(d.call){const[i,m]=d.call.split('|'),s=LIB[+i],k=new Set(C.sel);s.items.forEach(c=>{const q=s.id+'|'+c.id;m!='0'&&(m=='1'||main(c))?k.add(q):k.delete(q)});setSel(k)}
 else if(d.ctog){const k=new Set(C.sel);k.has(d.ctog)?k.delete(d.ctog):k.add(d.ctog);setSel(k);if(!b.hasAttribute('aria-pressed'))b.textContent=k.has(d.ctog)?'Remove from map':'Add to map'}});
{ // pan, pinch, wheel and tap on the map
 const pt=new Map;let s0=null,mv=false;const at=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}},beg=()=>{const p=[...pt.values()];s0={c:{...C.cam},x:p.reduce((a,q)=>a+q.x,0)/p.length,y:p.reduce((a,q)=>a+q.y,0)/p.length,d:p.length>1?Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y):0}};
 const zm=(f,x,y,c=C.cam)=>{const k=Math.max(.12,Math.min(5,c.k*f)),wx=c.x+(x-C.W/2)/c.k,wy=c.y+(y-C.H/2)/c.k;return{k,x:wx-(x-C.W/2)/k,y:wy-(y-C.H/2)/k}};
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);if(!pt.size)mv=false;pt.set(e.pointerId,at(e));C.to=null;beg()});
 cv.addEventListener('pointermove',e=>{if(!pt.has(e.pointerId)){if(e.pointerType=='mouse')cv.style.cursor=hit(at(e))?'pointer':'grab';return}pt.set(e.pointerId,at(e));const p=[...pt.values()],x=p.reduce((a,q)=>a+q.x,0)/p.length,y=p.reduce((a,q)=>a+q.y,0)/p.length;if(!mv&&p.length==1&&Math.hypot(x-s0.x,y-s0.y)<7)return;mv=true;const z=p.length>1?Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)/Math.max(20,s0.d):1,q=zm(z,s0.x,s0.y,s0.c);C.cam.k=q.k;C.cam.x=q.x-(x-s0.x)/q.k;C.cam.y=q.y-(y-s0.y)/q.k;kick()});
 const hit=p=>{let b=null,m=26;for(const[k,q]of C.pos){if(!q.s)continue;const d=Math.hypot(q.s[0]-p.x,q.s[1]-p.y);if(d<m){m=d;b=k}}return b};
 const up=e=>{if(!pt.has(e.pointerId))return;const p=at(e);pt.delete(e.pointerId);if(pt.size)return beg();if(!mv&&e.type=='pointerup'){const k=hit(p);if(k)focusF(k);else{const h=C.dec.hub?.find(h=>{const q=sc(h.x,h.y);return Math.hypot(q[0]-p.x,q[1]-p.y)<34});let ln=null,md=16;if(!h&&!C.pick)(C.ln||[]).forEach(([t,P])=>spl(P,(a,b,q,d)=>{for(let i=0;i<=24;i++){const o=bez(a,b,q,d,i/24),z=Math.hypot(o[0]-p.x,o[1]-p.y);if(z<md){md=z;ln=t}}}));if(h){C.iso=C.iso==h.l.t?null:h.l.t;refreshC()}else if(ln&&!C.iso){C.foc=null;C.iso=ln;chipsC();document.querySelector('#cstr [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'})}else if(C.foc&&!C.pick){C.foc=null;chipsC()}}}};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{e.preventDefault();C.to=null;const p=at(e),q=zm(Math.exp(-Math.max(-60,Math.min(60,e.deltaY))*.004),p.x,p.y);Object.assign(C.cam,q);kick()},{passive:false})}
if(!still)requestAnimationFrame(cframe);

/* ---------- weather and travelling lights ---------- */
const PT=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),s:.4+Math.random(),p:Math.random()*6}));let last=0;
function frame(n){requestAnimationFrame(frame);if(document.hidden||view!='one'||n-last<24)return;const dt=Math.min(.06,(n-last)/1000);last=n;motif(n);
 const d=Math.min(2,devicePixelRatio||1),w=fx.clientWidth,h=fx.clientHeight;if(fx.width!=Math.round(w*d)||fx.height!=Math.round(h*d)){fx.width=Math.round(w*d);fx.height=Math.round(h*d)}const g=fx.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);const sl=scroll.scrollLeft;
 for(const c of cols){const q=cur[c.id];if(!q)continue;const x0=q.x-sl,x1=x0+q.w;if(x1<0||x0>w)continue;const k=(SCENES[c.scene]||SCENES.space)[6],a=Math.max(0,x0),b=Math.min(w,x1);if(b-a<4)continue;g.save();g.beginPath();g.rect(a,8,b-a,geo.bot-8);g.clip();
  for(const p of PT){const X=p.x*w;let y,x=X,t=n/1000;if(k=='rain'){y=(p.y+t*(.9+p.s*.5))%1;g.strokeStyle='#cfe8ff66';g.lineWidth=1.2;g.beginPath();g.moveTo(x,y*geo.bot);g.lineTo(x-4,y*geo.bot+15*p.s+5);g.stroke();continue}
   if(k=='snow'){y=(p.y+t*.05*p.s)%1;x+=Math.sin(t*.7+p.p)*16;g.fillStyle='#ffffffcc'}else if(k=='ember'){y=1-(p.y+t*.09*p.s)%1;x+=Math.sin(t+p.p)*12;g.fillStyle=p.s>1?'#ffd257':'#ff7a2a'}else if(k=='red'){y=.55+(p.y+Math.sin(t*.3+p.p)*.05)*.45;x=(X+t*24*p.s)%w;g.fillStyle='#c62b3aaa'}else if(k=='star'){y=p.y;g.fillStyle=`rgba(255,255,255,${.3+.5*Math.abs(Math.sin(t+p.p))})`}else if(k=='fly'){y=p.y+Math.sin(t*.5+p.p)*.04;x+=Math.cos(t*.4+p.p)*20;g.fillStyle=`rgba(225,255,160,${Math.max(0,Math.sin(t*1.3+p.p))})`}else{y=p.y+Math.sin(t*.4+p.p)*.02;x=(X+t*14*p.s)%w;g.fillStyle=k=='dust'?'#ffe0b077':'#ffe9c899'}
   g.beginPath();g.arc(x,y*geo.bot,1+p.s*1.1,0,7);g.fill()}g.restore()}
 const vs=segs.filter(s=>!s[3]&&s[2][0]>sl&&s[1][0]<sl+w&&s[2][0]-s[1][0]>8&&(!who||s[0]==who));
 if(vs.length)for(const c of CM){c.u+=dt*(c.v||.5);if(c.u>1||!c.s){c.s=vs[Math.random()*vs.length|0];c.u=0;c.v=150/Math.max(60,c.s[2][0]-c.s[1][0])*(.7+Math.random()*.6);if(c.v<.12)c.u=Math.random()*.8}const[,a,b]=c.s,dx=b[0]-a[0];for(let j=0;j<6;j++){const u=c.u-j*Math.min(.03,6/dx);if(u<0)break;const x=a[0]+dx*(1.5*u*(1-u)**2+1.5*u*u*(1-u)+u**3)-sl,y=a[1]+(b[1]-a[1])*(3*u*u*(1-u)+u**3);g.globalAlpha=1-j/6;g.fillStyle='#fff';g.beginPath();g.arc(x,y,3.4-j*.4,0,7);g.fill()}g.globalAlpha=1}
}
function start(s,film){setView('one');P=s.P||(innerWidth<600?19:26);load(s);Object.keys(threads).forEach(k=>{threads[k].g.remove();delete threads[k]});$('#cols').innerHTML=$('#labs').innerHTML='';cur={};if(!s.sci?.length)sciOn=false;setClock(s.start||'story');spin();if(film){if(IT[film].hue)on.add(film);open.add(film);hint=false;go(mid(IT[film]),0)}else go(()=>0,0)}
window.topicGo=v=>{if(v.id){const[s,c]=v.id.split('|'),i=LIB.findIndex(l=>l.id==s);if(i>=0){setView('con');focusF(v.id,1)}}};buildAll();start(STARWARS);setView('con');
const boot=d=>{if(d?.draft)draft=d.draft};window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);window.claude?.hot?.snapshot?.(()=>({draft}));
const ro=new ResizeObserver(()=>{if(stage.clientHeight&&Math.abs(stage.clientHeight-H)>2||stage.clientWidth!=ro.w){if(view!='one'){ro.w=stage.clientWidth;view=='con'?openConn():view=='uni'?buildUni():placeAll();return}ro.w=stage.clientWidth;go(IT[nearId]?scroll.scrollLeft<20?()=>0:mid(IT[nearId]):null,0)}});ro.w=stage.clientWidth;ro.observe(stage);
if(!still)requestAnimationFrame(frame);
}
/* Desktop: the wheel moves along time (ctrl or cmd + wheel zooms), and the timeline can be dragged with a mouse. */
{
const s=document.querySelector('#scroll');let d=null,moved=false,zt=0;
s.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();if(e.timeStamp-zt>350){zt=e.timeStamp;document.querySelector(e.deltaY<0?'#zi':'#zo').click()}return}if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();s.scrollLeft+=e.deltaY*(e.deltaMode==1?32:1)}},{passive:false});
s.addEventListener('pointerdown',e=>{moved=false;if(e.pointerType=='mouse'&&e.button==0)d=[e.clientX,s.scrollLeft]});
addEventListener('pointermove',e=>{if(!d)return;const x=e.clientX-d[0];if(Math.abs(x)>5)moved=true;if(moved){s.scrollLeft=d[1]-x;s.style.cursor='grabbing'}});
addEventListener('pointerup',()=>{d=null;s.style.cursor=''});addEventListener('pointercancel',()=>{d=null;s.style.cursor=''});
s.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
}
