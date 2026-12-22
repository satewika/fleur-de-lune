'use strict';
/* Fleur de Lune: one-screen bouquet studio (design concept). Flower heads are real photo cut-outs (see Photo credits). */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const F=Object.fromEntries(FLOWERS.map(f=>[f.id,f]));
const idr=n=>'Rp '+Math.round(n).toLocaleString('id-ID');
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const NSV='http://www.w3.org/2000/svg';
const SERIF="'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif",SANS="'Avenir Next','Helvetica Neue',Arial,sans-serif",HAND="'Bradley Hand','Segoe Script','Snell Roundhand','Lucida Handwriting','Comic Sans MS',cursive";
const mixHex=(a,b,t)=>{const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),A=h(a),B=h(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2800)}
const defCol=(f,kind=S.mode)=>{const cs=rangeFor(f,kind),real=cs.filter(c=>f.photos.some(p=>p[1]===c));return real.includes('pink')?'pink':real[0]||cs[0]};
const ROLE_W={green:0,filler:1,main:2};
const zw=f=>f.role==='green'?0:f.role==='filler'?1:(f.tier==='focal'?3:2);
const TIE={x:300,y:571},PACK_T='translate(45px,30px) scale(.85)',PACK_A='translate(45 30) scale(.85)';
const BACK='M96,408Q300,380 504,408L322,738Q300,746 278,738Z',FLEFT='M118,446Q220,470 340,476L332,735Q300,746 268,735Z',FRIGHT='M482,446Q410,468 322,476L270,733Q300,746 332,735Z';
const BAND='M176,556Q300,586 424,556';

/* ---------- logo ---------- */
const logoSVG=(c='#6E2A45',w=40)=>`<svg viewBox="0 0 60 60" width="${w}" height="${w}" aria-hidden="true"><path d="M32 6A24 24 0 1 0 54 38A19 19 0 1 1 32 6Z" fill="${c}"/><g transform="translate(40 21)" fill="${c==='#6E2A45'?'#D98CA0':'#F7D6DF'}"><ellipse cy="-4.5" rx="2.6" ry="4.4"/><ellipse cy="-4.5" rx="2.6" ry="4.4" transform="rotate(72)"/><ellipse cy="-4.5" rx="2.6" ry="4.4" transform="rotate(144)"/><ellipse cy="-4.5" rx="2.6" ry="4.4" transform="rotate(216)"/><ellipse cy="-4.5" rx="2.6" ry="4.4" transform="rotate(288)"/></g></svg>`;
$$('.brandLogo').forEach(e=>e.innerHTML=logoSVG(e.closest('.hnav')?'#FFF4F1':'#6E2A45',36));

/* ---------- shared SVG defs ---------- */
function buildDefs(){
  let d=`<filter id="hs" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#241810" flood-opacity=".34"/></filter>
<filter id="sh" x="-20%" y="-10%" width="140%" height="130%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#241810" flood-opacity=".3"/></filter>
<filter id="ss" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#241810" flood-opacity=".35"/></filter>
<filter id="blur6" x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="blur3" x="-20%" y="-100%" width="140%" height="300%"><feGaussianBlur stdDeviation="3"/></filter>
<pattern id="kt" width="320" height="320" patternUnits="userSpaceOnUse"><image href="${PH['kraft-paper-1'].file}" width="320" height="320"/></pattern>
<linearGradient id="sd" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".2"/><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset=".6" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
<linearGradient id="tin" x1="0" x2="1"><stop offset="0" stop-color="#7d8a90"/><stop offset=".3" stop-color="#e3eaec"/><stop offset=".55" stop-color="#9eaab0"/><stop offset="1" stop-color="#697479"/></linearGradient>
<pattern id="bgmono" width="52" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)"><text x="26" y="25" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="13" fill="${bagColors().t}" opacity=".5">fdl</text></pattern>
<path id="bd" d="${BAND}"/>`;
  WRAPS.forEach(w=>d+=`<pattern id="mg-${w.id}" width="52" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)"><text x="26" y="25" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="13" fill="${w.ink}" opacity=".55">fdl</text></pattern>`);
  const cw=customWrapObj();d+=`<pattern id="mg-custom" width="52" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)"><text x="26" y="25" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="13" fill="${cw.ink}" opacity=".55">fdl</text></pattern>`;
  return d;
}
let DEFS='';
function rebuildDefs(){DEFS=buildDefs();$('#gd').innerHTML=DEFS}

/* ---------- state ---------- */
const S={stems:[],nid:1,sel:null,wrap:null,ribbon:null,rib:null,msg:'',from:'',cardOn:false,packed:false,budget:350000,type:'hand',pick:{},mode:'fresh',tab:'focal',q:'',col:'',wrapHex:'#F7D6DF',ribHex:'#A8456A',card:{paper:'#FFFDF8',ink:'#26366B',font:'hand'},bEnt:{occ:'birthday',mood:'blush',budget:200000,kind:'fresh'}};
const freshRib=()=>({l:false,r:false,tied:false,lh:{x:105,y:670},rh:{x:495,y:670}});
S.rib=freshRib();
/* ---------- colour helpers ---------- */
const hexRGB=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));
const hexOk=h=>/^#[0-9a-f]{6}$/i.test(h);
function normHex(v){v=String(v).trim();if(!v.startsWith('#'))v='#'+v;if(/^#[0-9a-f]{3}$/i.test(v))v='#'+[...v.slice(1)].map(c=>c+c).join('');return hexOk(v)?v.toUpperCase():null}
const lum=h=>{const[r,g,b]=hexRGB(h).map(c=>c/255).map(c=>c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4));return .2126*r+.7152*g+.0722*b};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const readableOn=bg=>contrast(bg,'#2B1620')>=contrast(bg,'#FFFFFF')?'#2B1620':'#FFFFFF';
const CN=c=>c.charAt(0).toUpperCase()+c.slice(1);
const priceOf=(fid,kind)=>kind==='art'?ART_PRICE[fid]:F[fid].price;
const KN=k=>k==='art'?'Artificial':'Fresh';
function customWrapObj(){const b=S.wrapHex;return{id:'custom',name:'Custom '+b,base:b,tex:.2,ink:mixHex(b,lum(b)<.4?'#ffffff':'#000000',.35)}}
function bagColors(){const r=S.ribbon?curRib():null,c=r?r.c:'#6E2A45',t=r?r.t:'#F7D6DF';return{c,t,back:mixHex(c,'#000000',.5),stk:contrast(c,'#FFF4F1')>=3?c:'#6E2A45'}}
/* ---------- recolour engine (colour preview) ---------- */
const RC=new Map(),RCP=new Map();
function rgb2hsl(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h/=6}return[h,s,l]}
function hsl2rgb(h,s,l){if(s===0){const v=Math.round(l*255);return[v,v,v]}const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q,f=t=>{t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p};return[f(h+1/3),f(h),f(h-1/3)].map(v=>Math.round(v*255))}
function ensureRC(p,hex){
  const key=p+'|'+hex;if(RC.has(key))return Promise.resolve(RC.get(key));if(RCP.has(key))return RCP.get(key);
  const pr=new Promise(res=>{const im=new Image();im.onload=()=>{try{
    const w=im.naturalWidth,h=im.naturalHeight,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);
    const d=x.getImageData(0,0,w,h),a=d.data;let sl=0,ss=0,n=0;
    for(let i=0;i<a.length;i+=4)if(a[i+3]>200){const q=rgb2hsl(a[i],a[i+1],a[i+2]);sl+=q[2];ss+=q[1];n++}
    const ml=sl/Math.max(1,n),ms=Math.max(.05,ss/Math.max(1,n)),T=rgb2hsl(...hexRGB(hex)),th=T[0],ts=T[1],tl=T[2],ext=tl<.2||tl>.88||ts<.12;
    for(let i=0;i<a.length;i+=4){if(a[i+3]<8)continue;const q=rgb2hsl(a[i],a[i+1],a[i+2]);
      const s1=ts<.12?Math.min(.14,ts*(.5+q[1])):clamp(q[1]*(ts/ms),0,1),l1=clamp(tl+(q[2]-ml)*(ext?.55:.85),.03,.97),o=hsl2rgb(th,s1,l1);a[i]=o[0];a[i+1]=o[1];a[i+2]=o[2]}
    x.putImageData(d,0,0);const u=c.toDataURL('image/webp',.88);RC.set(key,u);res(u)}catch(e){res(PH[p].file)}};im.onerror=()=>res(PH[p].file);im.src=PH[p].file});
  RCP.set(key,pr);return pr;
}
const imgFor=(p,hex)=>hex?(RC.get(p+'|'+hex)||PH[p].file):PH[p].file;
function rangeFor(f,kind){if(kind==='art')return f.role==='green'?ART_GREEN:ART_FLOWER;return FRESH_RANGE[f.id]||[...new Set(f.photos.map(p=>p[1]))]}
function resolveColour(f,c,n){
  const have=f.photos.filter(p=>p[1]===c);if(have.length)return{p:have[n%have.length][0],hex:null};
  const t=NAMED[c]||'#888888',cols=[...new Set(f.photos.map(p=>p[1]))],tr=hexRGB(t);let best=cols[0],bd=1e12;
  cols.forEach(sc=>{const r=hexRGB(NAMED[sc]),d=(r[0]-tr[0])**2+(r[1]-tr[1])**2+(r[2]-tr[2])**2;if(d<bd){bd=d;best=sc}});
  const ph=f.photos.filter(p=>p[1]===best).map(p=>p[0]);return{p:ph[n%ph.length],hex:t};
}
const isDyed=(f,c,kind)=>kind==='fresh'&&(FRESH_DYED[f.id]||[]).includes(c);
const isPreview=(f,c,kind)=>kind==='art'||!f.photos.some(p=>p[1]===c);
const flags=(f,c,kind)=>[isDyed(f,c,kind)?'dyed':'',isPreview(f,c,kind)?'colour preview':''].filter(Boolean).join(' · ');
const stemsG=$('#stems'),ui=$('#ui'),bq=$('#bq'),stage=$('#stage');
stemsG.setAttribute('filter','url(#hs)');
const byId=id=>S.stems.find(s=>s.id===id);
const selStem=()=>S.sel?byId(S.sel):null;
const maxStems=()=>TYPES.find(t=>t.id===S.type).max;
function coloursFor(f,mood,kind=S.mode){
  const all=rangeFor(f,kind);if(!mood||f.role==='green')return all;
  const m=MOODS.find(x=>x.id===mood).colors;return all.filter(c=>m.includes(FAMILY[c]));
}

/* ---------- sound ---------- */
let AC=null,muted=false,nbuf=null,lastTick=0;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function tone(f,d=.12,type='sine',v=.12,to=null,delay=0){if(muted)return;const a=ac();if(!a)return;const t=a.currentTime+delay,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.03)}
function noise(d=.3,f=2500,q=.8,v=.1,type='bandpass',delay=0){if(muted)return;const a=ac();if(!a)return;if(!nbuf){nbuf=a.createBuffer(1,a.sampleRate,a.sampleRate);const b=nbuf.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=Math.random()*2-1}const t=a.currentTime+delay,s=a.createBufferSource();s.buffer=nbuf;s.loop=true;const fl=a.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=a.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+d*.3);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(g);g.connect(a.destination);s.start(t);s.stop(t+d+.03)}
const sfx={
 pop(){tone(520+Math.random()*80,.12,'sine',.13,780);noise(.05,4000,1,.03)},
 drop(){tone(300,.1,'triangle',.1,200)},
 remove(){tone(380,.14,'sine',.1,160)},
 nope(){tone(180,.14,'square',.05)},
 rustle(){noise(.5,3200,.7,.14);noise(.3,5200,1,.06,'bandpass',.18)},
 snap(){tone(190,.1,'sine',.18,90);noise(.05,2500,1,.1);tone(880,.3,'sine',.07,null,.08);tone(1320,.35,'sine',.05,null,.14)},
 tick(){const n=performance.now();if(n-lastTick<45)return;lastTick=n;noise(.03,5200+Math.random()*1500,2,.05)},
 thud(){tone(95,.22,'sine',.25,50);noise(.18,300,.7,.12,'lowpass')},
 sticker(){tone(900,.12,'sine',.12,300);noise(.06,3000,1,.06)},
 done(){[523,659,784,1047].forEach((f,i)=>tone(f,.4,'sine',.09,null,i*.11))}
};
$('#btnMute').onclick=()=>{muted=!muted;const b=$('#btnMute');b.setAttribute('aria-pressed',muted);b.setAttribute('aria-label',muted?'Unmute sound':'Mute sound');b.title=b.getAttribute('aria-label');$('.x',b).style.display=muted?'':'none';$('.w',b).style.display=muted?'none':'';if(!muted)sfx.pop()};

/* ---------- animation helpers ---------- */
const easeBack=k=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(k-1,3)+c1*Math.pow(k-1,2)};
function tween(dur,fn,done){const t0=performance.now();const step=t=>{const k=Math.min(1,Math.max(0,(t-t0)/dur));fn(k);if(k<1)requestAnimationFrame(step);else if(done)done()};requestAnimationFrame(step)}
const stagePt=(cx,cy)=>new DOMPoint(cx,cy).matrixTransform(stage.getScreenCTM().inverse());
const centerOf=el=>{const r=el.getBoundingClientRect();return stagePt(r.left+r.width/2,r.top+r.height/2)};

/* ---------- stems ---------- */
function geo(st){
  const ph=PH[st.p],a=ph.h/ph.w,sz=F[st.f].size*1.1;let W,H;
  if(a>1.2){H=sz*1.45;W=H/a}else{W=sz;H=sz*a}
  const tall=a>1.2;return{W,H,tall,top:tall?-W/2:-H/2,off:tall?W*.45:Math.min(H,W)*.35};
}
function stemD(st){
  const g=st.gm,sc=st.sc*(st.k||1),a=st.rot*Math.PI/180,sx=st.x-Math.sin(a)*g.off*sc,sy=st.y+Math.cos(a)*g.off*sc,ex=TIE.x+((st.id*37)%13-6)*1.6;
  return `M${sx.toFixed(1)},${sy.toFixed(1)}Q${(sx+(TIE.x-sx)*.15).toFixed(1)},${(sy+(TIE.y-sy)*.55).toFixed(1)} ${TIE.x},${TIE.y}L${ex.toFixed(1)},690`;
}
const headT=st=>`translate(${st.x.toFixed(1)} ${st.y.toFixed(1)}) rotate(${st.rot.toFixed(1)}) scale(${(st.sc*(st.k||1)).toFixed(3)})`;
function mkStem(st){
  st.gm=geo(st);const g=st.gm,f=F[st.f];
  const el=document.createElementNS(NSV,'g');el.setAttribute('class','stem');el.dataset.id=st.id;el.setAttribute('tabindex','0');el.setAttribute('role','button');el.setAttribute('aria-label',f.name+' stem. Arrow keys move, brackets rotate, Delete removes.');
  el.innerHTML=`<g class="pop"><g class="sway" style="animation-delay:${-(st.id*.9%5).toFixed(2)}s;animation-duration:${4+(st.id%4)*.6}s"><path class="s1" fill="none" stroke="#3d5c33" stroke-width="3.4" stroke-linecap="round"/><path class="s2" fill="none" stroke="#7fa56b" stroke-width="1" stroke-linecap="round" opacity=".55" transform="translate(-1,0)"/><g class="head"><ellipse class="hit" cx="0" cy="0" rx="${(g.W/2*.85).toFixed(1)}" ry="${((g.tall?g.W:g.H)/2*.85).toFixed(1)}" fill="transparent"/><g transform="${st.flip?'scale(-1 1)':''}"><image href="${imgFor(st.p,st.hex)}" x="${(-g.W/2).toFixed(1)}" y="${g.top.toFixed(1)}" width="${g.W.toFixed(1)}" height="${g.H.toFixed(1)}" style="pointer-events:none"/></g></g></g></g>`;
  st.el=el;placeStem(st);if(st.hex&&!RC.has(st.p+'|'+st.hex))ensureRC(st.p,st.hex).then(u=>{const im=$('image',st.el);if(im)im.setAttribute('href',u)});return el;
}
function placeStem(st){const d=stemD(st);$('.s1',st.el).setAttribute('d',d);$('.s2',st.el).setAttribute('d',d);$('.head',st.el).setAttribute('transform',headT(st))}
function reorder(){
  S.stems.sort((a,b)=>zw(F[a.f])-zw(F[b.f])||a.y-b.y);
  S.stems.forEach(s=>stemsG.appendChild(s.el));
}
const jit=(a)=>(Math.random()-.5)*a;
function slot(f){
  const role=f.role,tier=f.tier,n=S.stems.filter(s=>F[s.f].tier===tier).length;let x,y,rot;
  if(tier==='focal'){const a=n*2.4+.5,r=Math.sqrt(n+.6)*46;x=300+Math.cos(a)*r*1.1;y=300+Math.sin(a)*r*.85}
  else if(tier==='secondary'){const a=n*2.1+1,r=105+(n%3)*26;x=300+Math.cos(a)*r*1.25;y=315+Math.sin(a)*r*.8}
  else if(role==='filler'){const a=(((n*.618)%1)-.5)*Math.PI*1.7,r=125+(n%3)*24;x=300+Math.sin(a)*r*1.3;y=325-Math.cos(a)*r*.75}
  else{const a=(((n*.7548)%1)-.5)*Math.PI*.9;x=300+Math.sin(a)*190;y=360-Math.cos(a)*115}
  x=clamp(x+jit(14),95,505);y=clamp(y+jit(14),110,440);rot=role==='green'?(x-300)*.3:(x-300)*.18+jit(26);
  return{x,y,rot,sc:(.94+Math.random()*.12)*(tier==='secondary'?.92:1)};
}
function pickPhoto(f,c,n){const ps=f.photos.filter(p=>p[1]===c).map(p=>p[0]);return ps[n%ps.length]||f.photos[0][0]}
function addStem(fid,o={}){
  if(S.packed)unpack();
  if(S.stems.length>=maxStems()){toast(S.type==='mini'?'Mini bouquets hold up to 7 stems.':'That is a full bouquet.');sfx.nope();return null}
  const kind=o.kind||S.mode,f=F[fid],c=o.c||S.pick[kind+':'+fid]||defCol(f,kind),n=S.stems.filter(s=>s.f===fid&&s.c===c&&s.kind===kind).length,rs=o.p?{p:o.p,hex:o.hex||null}:resolveColour(f,c,n+(Math.random()*3|0));
  const at=o.at||slot(f);
  const st={d:(({green:-.9,filler:-.4,main:.15})[f.role])+(Math.random()-.5)*.9,id:S.nid++,f:fid,c,kind,p:rs.p,hex:rs.hex,flip:n%2===1,x:at.x,y:at.y,rot:at.rot,sc:at.sc||1,k:1};
  S.stems.push(st);const el=mkStem(st);stemsG.appendChild(el);reorder();
  const fin=()=>{el.classList.add('settle');setTimeout(()=>el.classList.remove('settle'),950)};
  if(o.from&&!RM.matches){
    const tx=st.x,ty=st.y,fx=o.from.x,fy=o.from.y;st.x=fx;st.y=fy;st.k=.35;placeStem(st);el.style.opacity='0';
    setTimeout(()=>{el.style.opacity='';tween(620,k=>{const e=easeBack(k);st.x=fx+(tx-fx)*e;st.y=fy+(ty-fy)*e;st.k=.35+.65*Math.min(1,k*1.4);placeStem(st)},()=>{st.x=tx;st.y=ty;st.k=1;placeStem(st);fin();sfx.drop()});if(!o.quiet)sfx.pop()},o.delay||0);
  }else{fin();if(!o.quiet)sfx.pop()}
  if(!o.quiet)refresh();
  return st;
}
function removeStem(st,quiet){st.el.remove();S.stems.splice(S.stems.indexOf(st),1);if(S.sel===st.id)select(null);if(!quiet){sfx.remove();refresh()}}
function clearStems(){S.stems.forEach(s=>s.el.remove());S.stems=[];S.sel=null;ui.innerHTML=''}

/* selection + tools */
function select(id){S.sel=id;$$('.stem').forEach(e=>e.classList.toggle('sel',+e.dataset.id===id));drawUI();renderTools();setHint()}
function drawUI(){
  ui.innerHTML='';const st=selStem();if(!st||S.packed)return;
  const g=st.gm,k=st.sc,rx=g.W/2*k+8,ry=(g.tall?g.W:g.H)/2*k+8;
  ui.innerHTML=`<g transform="translate(${st.x.toFixed(1)},${st.y.toFixed(1)}) rotate(${st.rot.toFixed(1)})" style="pointer-events:none"><ellipse rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="none" stroke="#6E2A45" stroke-width="2" stroke-dasharray="5 4"/><line x1="0" y1="${-ry}" x2="0" y2="${-ry-14}" stroke="#6E2A45" stroke-width="1.8"/><g id="rh" style="pointer-events:all;cursor:grab"><circle cy="${-ry-24}" r="11" fill="#fff" stroke="#6E2A45" stroke-width="2.4"/><path d="M-4.5,${-ry-24}a4.5,4.5 0 1 1 1.4,3.2M-4.5,${-ry-28}v4h4" fill="none" stroke="#6E2A45" stroke-width="1.6" stroke-linecap="round"/></g></g>`;
}
function renderTools(){
  const t=$('#tools'),st=selStem();if(!st||S.packed){t.hidden=true;return}
  const ic=p=>`<svg viewBox="0 0 24 24">${p}</svg>`;t.hidden=false;
  t.innerHTML=`<button class="btn small" data-t="rl" aria-label="Rotate left">${ic('<path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/>')}</button><button class="btn small" data-t="rr" aria-label="Rotate right"><svg viewBox="0 0 24 24" style="transform:scaleX(-1)"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/></svg></button><button class="btn small" data-t="sm" aria-label="Smaller">${ic('<path d="M5 12h14"/>')}</button><button class="btn small" data-t="bg" aria-label="Bigger">${ic('<path d="M5 12h14M12 5v14"/>')}</button><button class="btn small" data-t="del" aria-label="Remove stem">${ic('<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>')}</button><button class="btn small dark" data-t="done">Done</button>`;
}
$('#tools').addEventListener('click',e=>{
  const b=e.target.closest('[data-t]');if(!b)return;const st=selStem();if(!st)return;const a=b.dataset.t;
  if(a==='rl'||a==='rr'){st.rot=clamp(st.rot+(a==='rl'?-12:12),-150,150);sfx.drop()}
  if(a==='sm'||a==='bg'){st.sc=clamp(st.sc*(a==='sm'?.9:1.1),.5,1.8);sfx.drop()}
  if(a==='del'){removeStem(st);return}
  if(a==='done'){select(null);return}
  placeStem(st);drawUI();
});

/* pointer interaction on the table */
let drag=null;
const pt=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(stage.getScreenCTM().inverse());
stage.addEventListener('pointerdown',e=>{
  ac();
  const h=e.target.closest('.endh');
  if(h){e.preventDefault();drag={kind:'end',side:h.dataset.side,sx:e.clientX,sy:e.clientY,moved:false};stage.setPointerCapture(e.pointerId);return}
  if(S.packed)return;
  const p=pt(e),rh=e.target.closest('#rh');
  if(rh){e.preventDefault();drag={kind:'rot'};stage.setPointerCapture(e.pointerId);return}
  const g=e.target.closest('.stem');
  if(g){e.preventDefault();const st=byId(+g.dataset.id),was=S.sel===st.id;if(!was)select(st.id);drag={kind:'stem',id:st.id,dx:st.x-p.x,dy:st.y-p.y,sx:e.clientX,sy:e.clientY,moved:false,was};g.classList.add('drag');stage.setPointerCapture(e.pointerId);return}
  drag={kind:'bg',sx:e.clientX,sy:e.clientY,moved:false};stage.setPointerCapture(e.pointerId);
});
stage.addEventListener('pointermove',e=>{
  if(!drag)return;const p=pt(e);
  if(drag.sx!=null&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)>5)drag.moved=true;
  if(drag.kind==='stem'&&drag.moved){const st=byId(drag.id);st.x=clamp(p.x+drag.dx,90,510);st.y=clamp(p.y+drag.dy,90,430);placeStem(st);drawUI()}
  if(drag.kind==='rot'){const st=selStem();if(st){st.rot=clamp(Math.atan2(p.y-st.y,p.x-st.x)*180/Math.PI+90,-150,150);placeStem(st);drawUI()}}
  if(drag.kind==='end'&&drag.moved){const h=S.rib[drag.side==='l'?'lh':'rh'];h.x=clamp(p.x,20,580);h.y=clamp(p.y,300,780);drawEnds()}
});
function endDrag(e){
  if(!drag)return;const d=drag;drag=null;
  if(d.kind==='stem'){const st=byId(d.id);if(!st)return;st.el.classList.remove('drag');if(d.moved){reorder();sfx.drop();st.el.classList.remove('settle');void st.el.getBoundingClientRect();st.el.classList.add('settle');setTimeout(()=>st.el.classList.remove('settle'),950)}else if(d.was)select(null)}
  if(d.kind==='bg'&&!d.moved){const st=selStem();if(st&&!S.packed){const p=pt(e);st.x=clamp(p.x,90,510);st.y=clamp(p.y,90,430);placeStem(st);drawUI();reorder();sfx.drop();st.el.classList.add('settle');setTimeout(()=>st.el.classList.remove('settle'),950)}else select(null)}
  if(d.kind==='end'){const sd=d.side;if(!d.moved)snapEnd(sd);else{const h=S.rib[sd==='l'?'lh':'rh'];if(Math.hypot(h.x-TIE.x,h.y-TIE.y)<50)snapEnd(sd);else drawEnds()}}
}
stage.addEventListener('pointerup',endDrag);stage.addEventListener('pointercancel',endDrag);
stemsG.addEventListener('keydown',e=>{
  const g=e.target.closest('.stem');if(!g||S.packed)return;const st=byId(+g.dataset.id);let used=true;
  if(e.key==='Enter'||e.key===' '){S.sel===st.id?select(null):select(st.id)}
  else if(e.key.startsWith('Arrow')){select(st.id);st.x=clamp(st.x+(e.key==='ArrowRight'?8:e.key==='ArrowLeft'?-8:0),90,510);st.y=clamp(st.y+(e.key==='ArrowDown'?8:e.key==='ArrowUp'?-8:0),90,430);placeStem(st);drawUI()}
  else if(e.key==='['||e.key===']'){select(st.id);st.rot=clamp(st.rot+(e.key==='['?-8:8),-150,150);placeStem(st);drawUI()}
  else if(e.key==='Delete'||e.key==='Backspace'){removeStem(st)}
  else if(e.key==='Escape'){select(null)}
  else used=false;
  if(used)e.preventDefault();
});

/* ---------- wrap ---------- */
const curWrap=()=>S.wrap==='custom'?customWrapObj():WRAPS.find(w=>w.id===S.wrap);
function wrapMarkup(w){
  const dk=mixHex(w.base,'#000000',.2),lt=mixHex(w.base,'#ffffff',.3);
  const surf=d=>`<path d="${d}" fill="${w.base}"/><path d="${d}" fill="url(#kt)" opacity="${w.tex}"/><path d="${d}" fill="url(#mg-${w.id})"/><path d="${d}" fill="url(#sd)"/>`;
  return{back:`<g class="pb"><g filter="url(#sh)"><path d="${BACK}" fill="${dk}"/></g><path d="${BACK}" fill="url(#kt)" opacity="${w.tex*.7}"/><path d="${BACK}" fill="url(#mg-${w.id})" opacity=".7"/><path d="${BACK}" fill="url(#sd)"/><path d="M96,408Q300,380 504,408L498,420Q300,394 102,420Z" fill="${lt}" opacity=".8"/></g>`,
   front:`<g class="pl"><g filter="url(#sh)">${surf(FLEFT)}<path d="M176,462L288,736M236,470L300,738" stroke="rgba(0,0,0,.1)" stroke-width="1.2" fill="none"/></g><path d="M118,446Q220,470 340,476L338,488Q220,482 124,462Z" fill="${lt}" opacity=".7"/></g><g class="pr"><g filter="url(#sh)">${surf(FRIGHT)}<path d="M322,476L270,733" stroke="rgba(255,255,255,.4)" stroke-width="1.6" fill="none"/></g><path d="M482,446Q410,468 322,476L326,488Q410,480 476,464Z" fill="${lt}" opacity=".7"/></g></g>`};
}
function renderWrap(anim){
  const wb=$('#wrapBack'),wf=$('#wrapFront'),w=curWrap();
  if(!w){wb.innerHTML=wf.innerHTML='';return}
  const m=wrapMarkup(w);wb.setAttribute('class',anim?'anim':'');wf.setAttribute('class',anim?'anim':'');wb.innerHTML=m.back;wf.innerHTML=m.front;
}
function setWrap(id,quiet){
  S.wrap=id;if(id==='custom')rebuildDefs();renderWrap(!S.packed);if(!quiet)sfx.rustle();$$('#pWrap .opt').forEach(o=>o.setAttribute('aria-pressed',String(o.dataset.wrap===id)));
  S.stems.forEach(s=>placeStem(s));refresh();
}
function renderBag(){if(!S.packed)return;rebuildDefs();const m=bagMarkup();$('#bagBack').innerHTML=m.back;$('#bagFront').innerHTML=m.front(false)}

/* ---------- ribbon ---------- */
const curRib=()=>S.ribbon==='custom'?{id:'custom',name:'Custom '+S.ribHex,c:S.ribHex,t:readableOn(S.ribHex)}:RIBBONS.find(r=>r.id===S.ribbon);
function bandMarkup(r){
  const c=r.c,d=mixHex(c,'#000000',.32),l=mixHex(c,'#ffffff',.55);
  return `<g filter="url(#ss)"><path d="${BAND}" fill="none" stroke="${d}" stroke-width="21"/><path d="${BAND}" fill="none" stroke="${c}" stroke-width="18.5"/></g><path d="${BAND}" fill="none" stroke="${l}" stroke-width="4.5" opacity=".45" transform="translate(0,-4)"/><text font-family="${SANS}" font-size="7.5" font-weight="700" letter-spacing="1.6" fill="${r.t}" dy="2.6"><textPath href="#bd">FLEUR DE LUNE · FLEUR DE LUNE · FLEUR DE LUNE ·</textPath></text>`;
}
function bowMarkup(r,anim){
  const c=r.c,d=mixHex(c,'#000000',.32),l=mixHex(c,'#ffffff',.55);
  const loop=`<path d="M0,0C-26,-38 -66,-34 -62,-6C-59,16 -24,14 0,0Z" fill="${c}" stroke="${d}"/><path d="M-8,-2C-26,-24 -50,-24 -50,-8C-48,6 -24,8 -8,-2Z" fill="${d}" opacity=".35"/><path d="M-14,-14C-30,-26 -48,-26 -54,-18" fill="none" stroke="${l}" stroke-width="2.6" opacity=".55" stroke-linecap="round"/>`;
  const tail=`<path d="M-5,4L6,6C2,34 -10,66 -24,96L-31,84L-43,94C-33,64 -16,34 -5,4Z" fill="${c}" stroke="${d}"/><path d="M-1,10C-6,34 -16,60 -27,86" fill="none" stroke="${l}" stroke-width="2.2" opacity=".45" stroke-linecap="round"/>`;
  return `<g transform="translate(${TIE.x},${TIE.y-2})"><g class="${anim?'bowPop':''}" filter="url(#ss)">${tail}<g transform="scale(-1,1)">${tail}</g>${loop}<g transform="scale(-1,1)">${loop}</g><rect x="-8" y="-9" width="16" height="18" rx="5" fill="${c}" stroke="${d}"/></g></g>`;
}
function renderRibbon(anim){
  const g=$('#ribbonG');if(!S.ribbon){g.innerHTML='';return}
  const r=curRib();let s=bandMarkup(r);
  if(S.rib.tied)s+=bowMarkup(r,anim);else s+=`<circle cx="${TIE.x}" cy="${TIE.y}" r="24" class="pulse target" fill="none" stroke="#6E2A45" stroke-width="2" stroke-dasharray="4 4"/><g id="ends"></g>`;
  g.innerHTML=s;if(!S.rib.tied)drawEnds();
}
function drawEnds(){
  const e=$('#ends');if(!e)return;const r=curRib();let s='';
  [['l',{x:176,y:556},S.rib.lh],['r',{x:424,y:556},S.rib.rh]].forEach(([sd,a,h])=>{
    const mx=(a.x+h.x)/2+(h.x>a.x?12:-12),my=a.y+(h.y-a.y)*.35,d=`M${a.x},${a.y}Q${mx},${my} ${h.x},${h.y}`;
    s+=`<g filter="url(#ss)"><path d="${d}" fill="none" stroke="${mixHex(r.c,'#000000',.35)}" stroke-width="18"/><path d="${d}" fill="none" stroke="${r.c}" stroke-width="15.5"/></g><path d="${d}" fill="none" stroke="${mixHex(r.c,'#ffffff',.55)}" stroke-width="3" opacity=".4" transform="translate(-2,0)"/><circle class="endh" data-side="${sd}" cx="${h.x}" cy="${h.y}" r="20" fill="rgba(255,255,255,.4)" stroke="#fff" stroke-width="2" stroke-dasharray="3 4" role="button" aria-label="Ribbon end: drag to the knot or tap"/>`;
  });
  e.innerHTML=s;
}
function setRibbon(id){
  if(!S.wrap){setWrap('kraft',true);toast('Wrapped it in kraft first. You can change it.')}
  const first=!S.ribbon;S.ribbon=id;renderRibbon(false);sfx.rustle();$$('#pRibbon .opt').forEach(o=>o.setAttribute('aria-pressed',String(o.dataset.rib===id)));
  if(first)S.rib=freshRib(),renderRibbon(false);
  rebuildDefs();renderBag();refresh();
}
function snapEnd(sd){
  if(!S.ribbon||S.rib.tied)return;
  S.rib[sd]=true;S.rib[sd==='l'?'lh':'rh']={x:TIE.x+(sd==='l'?-4:4),y:TIE.y+4};sfx.drop();
  if(S.rib.l&&S.rib.r)tieNow(true);else drawEnds();
}
function tieNow(anim){
  if(!S.ribbon)return;S.rib.l=S.rib.r=S.rib.tied=true;renderRibbon(anim);if(anim)sfx.snap();refresh();
}
function untie(){S.rib=freshRib();renderRibbon(false);refresh()}

/* ---------- card ---------- */
function wrapLines(msg,max){
  const nf=NOTE_FONTS.find(x=>x.id===S.card.font),m=$('#meas');m.setAttribute('font-family',nf.fam);m.setAttribute('font-size',nf.size);m.setAttribute('font-style',nf.style);const W=124,lines=[];
  const len=t=>{m.textContent=t;const w=m.getComputedTextLength();return w||t.length*6.2};
  msg.split(/\n/).forEach(par=>{let cur='';par.split(/\s+/).filter(Boolean).forEach(w=>{
    while(len(w)>W){let i=w.length-1;while(i>1&&len(w.slice(0,i))>W)i--;if(cur){lines.push(cur);cur=''}lines.push(w.slice(0,i));w=w.slice(i)}
    const c=cur?cur+' '+w:w;if(len(c)>W&&cur){lines.push(cur);cur=w}else cur=c});if(cur)lines.push(cur)});
  return lines.slice(0,5).map(t=>({t,w:Math.ceil(len(t))+6}));
}
let prevLast='',prevLastW=0,revealRAF=0;
function renderCard(mode){
  const g=$('#cardG');if(!S.cardOn||!(S.msg.trim()||S.from.trim())){g.innerHTML='';return}
  const lines=wrapLines(S.msg),LH=15,nf=NOTE_FONTS.find(x=>x.id===S.card.font),ink=S.card.ink,hdr=contrast(S.card.paper,'#6E2A45')>=4.5?'#6E2A45':readableOn(S.card.paper);
  let s=`<path d="M306,572C335,590 372,580 400,566" fill="none" stroke="#B28A57" stroke-width="1.8" stroke-linecap="round"/><g transform="translate(392,548) rotate(8)"><g filter="url(#sh)"><rect width="152" height="128" rx="3" fill="${S.card.paper}"/></g><rect width="152" height="128" rx="3" fill="url(#kt)" opacity=".12"/><circle cx="9" cy="9" r="3.2" fill="#E8E1D2" stroke="#B28A57" stroke-width=".8"/><text x="22" y="14" font-family="${SANS}" font-size="7" font-weight="700" letter-spacing="1.8" fill="${hdr}">FLEUR DE LUNE</text><path d="M10,22H142" stroke="${hdr}" stroke-width=".5" opacity=".35"/>`;
  let defs='',txt='';
  lines.forEach((l,i)=>{const y=42+i*LH;defs+=`<clipPath id="cl${i}"><rect class="rv" data-i="${i}" x="0" y="${y-15}" width="${l.w+14}" height="22" data-w="${l.w+14}"/></clipPath>`;txt+=`<text x="12" y="${y}" font-family="${nf.fam}" font-size="${nf.size}" font-style="${nf.style}" fill="${ink}" clip-path="url(#cl${i})">${esc(l.t)}</text>`});
  if(S.from.trim()){defs+=`<clipPath id="clS"><rect class="rv" data-i="s" x="0" y="100" width="152" height="28" data-w="152"/></clipPath>`;txt+=`<text x="140" y="118" text-anchor="end" font-family="${nf.fam}" font-size="${nf.size}" font-style="italic" fill="${ink}" clip-path="url(#clS)">${esc('- '+S.from.trim().slice(0,20))}</text>`}
  s+=`<defs>${defs}</defs>${txt}</g>`;g.innerHTML=s;
  const rects=$$('.rv',g);cancelAnimationFrame(revealRAF);const last=lines.length-1,plan=[];
  rects.forEach(r=>{const i=r.dataset.i,W=+r.dataset.w;let from=W,dur=0;
    if(mode==='all'&&!RM.matches){from=0;dur=Math.max(300,W*8)}
    if(mode==='type'&&!RM.matches&&i==String(last)){from=(prevLast&&lines[last].t.startsWith(prevLast))?Math.min(prevLastW,W):0;dur=220}
    plan.push({r,from,W,delay:0,dur})});
  if(lines.length){prevLast=lines[last].t;prevLastW=lines[last].w+14}else{prevLast='';prevLastW=0}
  if(mode==='all'){let acc=0;plan.forEach(p=>{p.delay=acc;acc+=p.dur})}
  plan.forEach(p=>p.r.setAttribute('width',p.dur>0?p.from:p.W));
  if(plan.some(p=>p.dur>0&&p.from<p.W)){const t0=performance.now(),tick=now=>{let live=false;plan.forEach(p=>{if(p.dur<=0)return;const t=(now-t0-p.delay)/p.dur,v=t<=0?p.from:t>=1?p.W:p.from+(p.W-p.from)*t;p.r.setAttribute('width',v);if(t<1)live=true});if(live)revealRAF=requestAnimationFrame(tick)};revealRAF=requestAnimationFrame(tick)}
}

/* ---------- bag + packing ---------- */
function bagMarkup(){
  const B=bagColors();
  const back=`<ellipse cx="300" cy="797" rx="160" ry="9" fill="rgba(70,20,45,.28)" filter="url(#blur6)"/><path d="M198,604C192,520 246,510 250,604" fill="none" stroke="${B.t}" stroke-width="5.5" stroke-linecap="round"/><path d="M350,604C354,510 408,520 402,604" fill="none" stroke="${B.t}" stroke-width="5.5" stroke-linecap="round"/><path d="M176,596L424,596L432,786L168,786Z" fill="${B.back}"/><path d="M176,596L424,596L432,786L168,786Z" fill="url(#sd)"/>`;
  const front=(anim)=>`<g filter="url(#sh)"><path d="M168,612L432,612L440,792Q300,804 160,792Z" fill="${B.c}"/></g><path d="M168,612L432,612L440,792Q300,804 160,792Z" fill="url(#bgmono)"/><path d="M168,612L432,612L440,792Q300,804 160,792Z" fill="url(#sd)"/><path d="M168,612L432,612L432,640L168,640Z" fill="#fff" opacity=".12"/><path d="M168,640L432,640" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/><g transform="translate(300,706) rotate(-8)"><g class="${anim?'popIn':''}" filter="url(#ss)"><circle r="34" fill="#FFF4F1"/><circle r="30" fill="none" stroke="${B.stk}" stroke-width="1" opacity=".5"/><text y="7" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="22" fill="${B.stk}">fdl</text></g></g>`;
  return{back,front};
}
let packTimers=[];
function pack(){
  if(S.stems.length<3){toast('Add at least 3 stems first.');sfx.nope();return}
  if(S.packed)return;
  select(null);
  if(!S.wrap)setWrap('kraft',true);
  if(S.ribbon&&!S.rib.tied)tieNow(false);
  rebuildDefs();S.packed=true;const m=bagMarkup();
  $('#bagBack').innerHTML=m.back;$('#bagFront').innerHTML=m.front(false).replace(/<g transform="translate\(300,706\).*$/s,'');
  $('#tsh').style.display='none';
  bq.style.transition='none';bq.style.transform='translate(45px,-300px) scale(.85)';void bq.getBoundingClientRect();bq.style.transition='';bq.style.transform=PACK_T;
  packTimers.forEach(clearTimeout);
  packTimers=[setTimeout(()=>sfx.thud(),RM.matches?0:700),setTimeout(()=>{$('#bagFront').innerHTML=m.front(true);sfx.sticker();setTimeout(()=>sfx.done(),300);toast('Packed! Download your mockup or send the demo order.')},RM.matches?0:950)];
  document.getElementById('wb').dataset.tab='slip';
  refresh();
}
function unpack(){
  packTimers.forEach(clearTimeout);S.packed=false;$('#bagBack').innerHTML='';$('#bagFront').innerHTML='';bq.style.transform='none';$('#tsh').style.display='';refresh();
}

/* ---------- pricing + slip ---------- */
function groups(){
  const m=new Map();
  S.stems.forEach(s=>{const k=s.f+'|'+s.c+'|'+s.kind;if(!m.has(k))m.set(k,{f:s.f,c:s.c,kind:s.kind,qty:0,p:s.p,hex:s.hex});m.get(k).qty++});
  return [...m.values()].sort((a,b)=>zw(F[b.f])-zw(F[a.f]));
}
function quote(){
  const lines=[];let total=0;
  groups().forEach(g=>{const f=F[g.f],pp=priceOf(g.f,g.kind),v=pp*g.qty;total+=v;lines.push({img:imgFor(g.p,g.hex),n:f.name,sub:`${CN(g.c)} · ${idr(pp)}${g.kind==='art'||!f.ref?' (sample)':''}${flags(f,g.c,g.kind)?' · '+flags(f,g.c,g.kind):''}`,v,g})});
  const add=(n,v)=>{total+=v;lines.push({n,v})};
  if(S.wrap)add('Wrap: '+curWrap().name,FEES.wrap);
  if(S.ribbon)add('Printed ribbon: '+curRib().name,FEES.ribbon);
  if(S.cardOn&&S.msg.trim())add('Gift card',FEES.card);
  if(S.stems.length)add('Styling and tying',FEES.styling);
  return{lines,total};
}
function renderSlip(){
  const q=quote(),over=q.total>S.budget,pct=Math.min(100,q.total/S.budget*100);
  const el=$('#pSlip');
  el.innerHTML=`<div class="sbody"><div class="shead"><div class="hrow"><h2>Order slip</h2><span class="dcn" style="font-size:10px;padding:1px 7px">Demo · sample prices</span></div>
  <div><span class="lbl">Budget</span><div class="chips" id="bchips" style="margin-top:4px">${[100000,200000,350000,600000].map(b=>`<button class="chip" data-b="${b}" aria-pressed="${S.budget===b}">${idr(b).replace('Rp ','')}</button>`).join('')}</div></div>
  <div class="meter ${over?'over':''}"><i style="width:${pct}%"></i></div><p class="note" style="margin:-4px 0 0">${over?idr(q.total-S.budget)+' over budget':idr(S.budget-q.total)+' left'} · ${S.stems.length} stems</p>
  <div class="chips" id="tchips" title="Mini holds 5 to 7 stems. Bloom box, rose box and table arrangement are not in this demo.">${TYPES.map(t=>`<button class="chip" data-ty="${t.id}" aria-pressed="${S.type===t.id}">${t.name}${t.id==='mini'?' (5 to 7)':''}</button>`).join('')}</div></div>
  <div class="lines">${q.lines.length?q.lines.map(l=>l.g?`<div class="line"><img src="${l.img}" alt=""><span class="n"><span class="kb ${l.g.kind}">${KN(l.g.kind)}</span>${esc(l.n)}<small>${esc(l.sub)}</small></span><span class="qty"><button data-qm="${l.g.f}|${l.g.c}|${l.g.kind}" aria-label="Fewer ${esc(l.n)}">−</button><output>${l.g.qty}</output><button data-qp="${l.g.f}|${l.g.c}|${l.g.kind}" aria-label="More ${esc(l.n)}">+</button></span><span>${idr(l.v)}</span></div>`:`<div class="line"><span class="n">${esc(l.n)}</span><span>${idr(l.v)}</span></div>`).join(''):'<p class="empty">The table is empty. Tap or drag a flower to start.</p>'}
    <p class="note" style="margin-top:8px"><b>Fresh:</b> lasts days and varies by season. <b>Artificial:</b> lasts long and has no scent. Both can be mixed.</p><p class="note">Sample prices. Fresh rose, lily, sunflower, baby's breath and caspia follow public prices seen on 22 Dec 2026; all others, and every artificial price, are made up for this demo.</p></div>
  </div><div class="act"><div class="total"><span>Total</span><span>${idr(q.total)}</span></div>${S.packed?`<button class="btn hot" id="bDl">Download 4:5 mockup (PNG)</button><button class="btn dark" id="bWa">Order on WhatsApp (demo)</button><button class="btn" id="bUn">Unpack and keep editing</button><p class="note" style="margin:0">Demo only: nothing is ordered or charged.</p>`:`<button class="btn hot" id="bPack" ${S.stems.length<3?'disabled':''}>Pack it in a bag</button>`}</div>`;
}
$('#pSlip').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.b){S.budget=+b.dataset.b;return refresh()}
  if(b.dataset.ty){if(b.dataset.ty==='mini'&&S.stems.length>7){toast('Remove down to 7 stems first.');sfx.nope();return}S.type=b.dataset.ty;return refresh()}
  if(b.dataset.qp){const[f,c,k]=b.dataset.qp.split('|');addStem(f,{c,kind:k,from:centerOf(b)});return}
  if(b.dataset.qm){const[f,c,k]=b.dataset.qm.split('|');const st=[...S.stems].reverse().find(s=>s.f===f&&s.c===c&&s.kind===k);if(st)removeStem(st);return}
  if(b.id==='bPack')pack();
  if(b.id==='bDl')downloadMockup(b);
  if(b.id==='bWa')whatsapp();
  if(b.id==='bUn')unpack();
});
function refresh(){renderSlip();updateCounts();setHint();renderTools();stage.style.touchAction='none'}
function setHint(){
  let h;const n=S.stems.length;
  if(S.packed)h='Packed! Download your mockup or send the demo order from the slip.';
  else if(S.sel)h='Drag to move. Use the tools to rotate, resize or remove. Tap empty space to move it there.';
  else if(!n)h='Tap or drag flowers from the buckets onto the table.';
  else if(n<3)h='Add a few more stems. Mains in front, fillers and greenery behind.';
  else if(!S.wrap)h='Pick a wrap below. The paper folds around your stems.';
  else if(!S.ribbon)h='Add a ribbon, then drag its ends to tie a bow.';
  else if(!S.rib.tied)h='Drag both ribbon ends to the knot, or just tap them.';
  else if(!S.msg.trim())h='Write a gift card, then pack it in a bag.';
  else h='Looking good. Pack it in a bag when you are happy.';
  $('#hint').textContent=h;
}

/* ---------- buckets ---------- */
function pailSVG(f,c,kind,onReady){
  let st='',hd='';
  [[30,46,-14,0],[60,30,2,1],[90,48,14,2]].forEach(([x,y,r,i])=>{
    const rs=resolveColour(f,c,i),ph=PH[rs.p],a=ph.h/ph.w,k=f.size*.42;let W,H;if(a>1.2){H=k*1.45;W=H/a}else{W=k;H=k*a}
    if(rs.hex&&!RC.has(rs.p+'|'+rs.hex)&&onReady)ensureRC(rs.p,rs.hex).then(onReady);
    const off=(a>1.2?W*.45:Math.min(H,W)*.35),ar=r*Math.PI/180,sx=x-Math.sin(ar)*off,sy=y+Math.cos(ar)*off;
    st+=`<path d="M${sx.toFixed(1)},${sy.toFixed(1)}Q${(sx*.3+42).toFixed(1)},${(sy+14).toFixed(1)} 60,86" stroke="#6fa377" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    hd+=`<g transform="translate(${x} ${y}) rotate(${r})"><image href="${imgFor(rs.p,rs.hex)}" x="${(-W/2).toFixed(1)}" y="${(a>1.2?-W/2:-H/2).toFixed(1)}" width="${W.toFixed(1)}" height="${H.toFixed(1)}"/></g>`;
  });
  return `<svg viewBox="0 0 120 124">${st}${hd}<path d="M26,82H94L88,120H32Z" fill="url(#tin)" stroke="rgba(0,0,0,.3)" stroke-width=".8"/><path d="M28,94H92M30,106H90" stroke="rgba(0,0,0,.14)" stroke-width="1"/><ellipse cx="60" cy="82" rx="34" ry="4.5" fill="#cfd8db" stroke="rgba(0,0,0,.3)" stroke-width=".8"/><rect x="47" y="96" width="26" height="14" rx="2" fill="#FFF4F1" stroke="rgba(0,0,0,.2)" stroke-width=".6"/><text x="60" y="106.5" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="9" fill="#6E2A45">fdl</text></svg>`;
}
const curCol=(f,kind=S.mode)=>{const cs=rangeFor(f,kind),p=S.pick[kind+':'+f.id];return p&&cs.includes(p)?p:defCol(f,kind)};
function paintPail(b){const f=F[b.dataset.f],c=curCol(f);$('.pv',b).innerHTML=pailSVG(f,c,S.mode,()=>{if(b.isConnected&&curCol(f)===c)$('.pv',b).innerHTML=pailSVG(f,c,S.mode)});$('.cn',b).innerHTML=`${CN(c)}${flags(f,c,S.mode)?` <em>${flags(f,c,S.mode)}</em>`:''}`}
function matches(f,t){
  const kind=S.mode,q=S.q;
  return (t===undefined||f.tier===t)&&(!q||f.name.toLowerCase().includes(q))&&(!S.col||rangeFor(f,kind).includes(S.col));
}
function renderShelfCtl(){
  const kind=S.mode,order=Object.keys(NAMED),cols=[...new Set(FLOWERS.flatMap(f=>rangeFor(f,kind)))].sort((x,y)=>order.indexOf(x)-order.indexOf(y));
  if(S.col&&!cols.includes(S.col))S.col='';
  $('#fcol').innerHTML='<option value="">All colours</option>'+cols.map(c=>`<option value="${c}" ${S.col===c?'selected':''}>${CN(c)}</option>`).join('');
  $('#tiers').innerHTML=TIERS.map(([id,n])=>`<button role="tab" data-t="${id}" aria-selected="${S.tab===id}">${n}<small>${FLOWERS.filter(f=>matches(f,id)).length}</small></button>`).join('');
}
function renderBuckets(){
  const kind=S.mode;
  $$('#kindsw button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.k===kind)));$('#kindnote').textContent=KIND_NOTE[kind];
  renderShelfCtl();
  const list=FLOWERS.filter(f=>matches(f,S.tab));
  $('#buckets').innerHTML=list.map(f=>{const cs=rangeFor(f,kind),cur=curCol(f,kind);
    return `<div class="bucket" data-f="${f.id}" tabindex="0" role="button" aria-label="Add ${esc(f.name)}, ${KN(kind)}, ${idr(priceOf(f.id,kind))} per stem"><span class="cnt" hidden></span><div class="pv"></div><b>${esc(f.name)}</b><small>${idr(priceOf(f.id,kind))}</small><span class="cn"></span>${cs.length>1?`<div class="bdots">${cs.map(c=>`<i data-pc="${f.id}|${c}" class="${c===cur?'on':''}" style="background:${NAMED[c]}" title="${CN(c)}${flags(f,c,kind)?' ('+flags(f,c,kind)+')':''}" aria-label="${esc(f.name)} in ${CN(c)}${flags(f,c,kind)?', '+flags(f,c,kind):''}" role="button"></i>`).join('')}</div>`:''}</div>`}).join('')||'<p class="nomatch">No flowers match. Try another colour or clear the search.</p>';
  $$('.bucket').forEach(paintPail);updateCounts();
}
$('#tiers').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;S.tab=b.dataset.t;renderBuckets();$('#buckets').scrollTop=0});
$('#fsearch').addEventListener('input',e=>{S.q=e.target.value.trim().toLowerCase();renderBuckets()});
$('#fcol').addEventListener('change',e=>{S.col=e.target.value;renderBuckets()});
$('#kindsw').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.mode=b.dataset.k;renderBuckets();sfx.drop()});
function updateCounts(){
  $$('.bucket').forEach(b=>{const n=S.stems.filter(s=>s.f===b.dataset.f).length,e=$('.cnt',b);e.hidden=!n;e.textContent=n});
}
function showInfo(id){
  const f=F[id],k=S.mode;$('#info').innerHTML=`<b>${esc(f.name)}</b><span>${esc(f.meaning)}</span><small>${KN(k)} ${idr(priceOf(id,k))} per stem${k==='art'||!f.ref?' (sample price)':''} · ${f.role==='main'?'main flower':f.role==='filler'?'filler':'greenery'} · ${k==='art'?'lasts long, no scent':'lasts '+esc(f.vase.split('.')[0].toLowerCase())}</small>`;
}
const bk=$('#buckets');
bk.addEventListener('pointerover',e=>{const b=e.target.closest('.bucket');if(b)showInfo(b.dataset.f)});
bk.addEventListener('focusin',e=>{const b=e.target.closest('.bucket');if(b)showInfo(b.dataset.f)});
let bd=null;const ghost=$('#ghost');
bk.addEventListener('pointerdown',e=>{
  const dot=e.target.closest('[data-pc]');
  if(dot){const[f,c]=dot.dataset.pc.split('|');S.pick[S.mode+':'+f]=c;const b=dot.closest('.bucket');paintPail(b);$$('[data-pc]',b).forEach(x=>x.classList.toggle('on',x===dot));showInfo(f);e.preventDefault();return}
  const b=e.target.closest('.bucket');if(!b||e.button>0)return;ac();showInfo(b.dataset.f);
  bd={f:b.dataset.f,el:b,sx:e.clientX,sy:e.clientY,moved:false};
});
window.addEventListener('pointermove',e=>{
  if(!bd)return;
  if(!bd.moved&&Math.hypot(e.clientX-bd.sx,e.clientY-bd.sy)>8){bd.moved=true;const f=F[bd.f],rs=resolveColour(f,curCol(f),0);ghost.hidden=false;ghost.innerHTML=`<img src="${imgFor(rs.p,rs.hex)}" alt="" style="width:100%;height:100%;object-fit:contain">`}
  if(bd.moved){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';e.preventDefault()}
});
function bdEnd(e,cancel){
  if(!bd)return;const d=bd;bd=null;ghost.hidden=true;if(cancel)return;
  if(!d.moved){addStem(d.f,{from:centerOf(d.el)});return}
  const r=stage.getBoundingClientRect();
  if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom){const p=pt(e);addStem(d.f,{at:{x:clamp(p.x,95,505),y:clamp(p.y,105,430),rot:clamp((p.x-300)*.18,-40,40),sc:1}})}
}
window.addEventListener('pointerup',e=>bdEnd(e,false));window.addEventListener('pointercancel',e=>bdEnd(e,true));
bk.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('bucket')){e.preventDefault();addStem(e.target.dataset.f,{from:centerOf(e.target)})}});

/* ---------- dock panels ---------- */
function renderPanels(){
  const pk=(id,val,lab)=>`<div class="custom"><b>${lab}</b><div class="cin"><input type="color" id="${id}" value="${val}" aria-label="${lab} picker"><input type="text" id="${id}T" value="${val}" maxlength="7" spellcheck="false" aria-label="${lab} hex code"></div></div>`;
  $('#pWrap').innerHTML=`<div class="ptext"><b>Wrap paper</b><span>Pick a preset or your own colour. It folds around your stems.</span></div>${WRAPS.map(w=>`<button class="opt" data-wrap="${w.id}" aria-pressed="${S.wrap===w.id}"><i style="background:${w.base} url(${PH['kraft-paper-1'].file});background-size:cover;background-blend-mode:${w.id==='kraft'?'normal':'soft-light'}"></i>${w.name}</button>`).join('')}<button class="opt" data-wrap="custom" aria-pressed="${S.wrap==='custom'}"><i style="background:${S.wrapHex}"></i>Custom</button>${pk('wrapPick',S.wrapHex,'Your wrap colour')}`;
  $('#pRibbon').innerHTML=`<div class="ptext"><b>Printed ribbon</b><span>Pick a colour, then drag both ends to the knot to tie a bow. Or tap the ends.</span><span><button class="btn small" id="bTie">Tie it for me</button> <button class="btn small" id="bUntie">Untie</button></span></div>${RIBBONS.map(r=>`<button class="opt" data-rib="${r.id}" aria-pressed="${S.ribbon===r.id}"><i style="background:linear-gradient(135deg,${r.c},${mixHex(r.c,'#000000',.2)})"></i>${r.name}</button>`).join('')}<button class="opt" data-rib="custom" aria-pressed="${S.ribbon==='custom'}"><i style="background:${S.ribHex}"></i>Custom</button>${pk('ribPick',S.ribHex,'Your ribbon colour')}`;
  const C=S.card,sw=(list,key,lab)=>`<div class="swr" role="group" aria-label="${lab} presets">${list.map(c=>`<button data-${key}="${c}" aria-pressed="${C[key]===c}" style="background:${c}" aria-label="${lab} ${c}" title="${c}"></button>`).join('')}</div>`;
  $('#pCard').innerHTML=`<div class="cardform"><div class="f"><label for="msg">Message (up to 100 characters)</label><textarea id="msg" maxlength="100" placeholder="Write something kind. It writes itself onto the card.">${esc(S.msg)}</textarea><p class="warn" id="warn" role="status" hidden></p></div><div class="f" style="max-width:220px"><label for="from">Signed</label><input id="from" maxlength="20" value="${esc(S.from)}" placeholder="Your name"><div class="chips" style="margin-top:6px">${OCC.map(o=>`<button class="chip" data-m="${o[0]}">${o[1]}</button>`).join('')}</div></div>
  <div class="f notestyle"><div class="sg"><label>Paper colour</label><div class="cin">${sw(NOTE_PAPERS,'paper','Paper')}<input type="color" id="paperPick" value="${C.paper}" aria-label="Paper colour picker"><input type="text" id="paperPickT" value="${C.paper}" maxlength="7" spellcheck="false" aria-label="Paper hex"></div></div>
  <div class="sg"><label>Ink colour</label><div class="cin">${sw(NOTE_INKS,'ink','Ink')}<input type="color" id="inkPick" value="${C.ink}" aria-label="Ink colour picker"><input type="text" id="inkPickT" value="${C.ink}" maxlength="7" spellcheck="false" aria-label="Ink hex"></div></div>
  <div class="sg"><label>Font style</label><div class="fontsel" role="group" aria-label="Font style">${NOTE_FONTS.map(f=>`<button data-font="${f.id}" aria-pressed="${C.font===f.id}" style="font-family:${f.fam};font-style:${f.style}">${f.name}</button>`).join('')}</div></div></div></div>`;
  updateWarn();
}
function updateWarn(){
  const w=$('#warn');if(!w)return;const r=contrast(S.card.ink,S.card.paper);
  if(r<4.5){const s=readableOn(S.card.paper);w.hidden=false;w.innerHTML=`Low contrast (${r.toFixed(1)}:1). Hard to read. Try <button class="link" id="fixInk">${s==='#FFFFFF'?'white':'dark'} ink (${s})</button>.`}else w.hidden=true;
}
function colourChanged(){rebuildDefs();renderWrap(false);renderRibbon(false);renderCard('static');renderBag();refresh()}
function setHexPair(id,v){const c=$('#'+id),t=$('#'+id+'T');if(c)c.value=v;if(t&&document.activeElement!==t)t.value=v}
function onColourInput(e){
  const id=e.target.id;if(!id)return;
  let key=null,val=null;
  if(/T$/.test(id)){val=normHex(e.target.value);key=id.slice(0,-1)}else if(e.target.type==='color'){val=e.target.value.toUpperCase();key=id}
  if(!val)return;
  if(key==='wrapPick'){if(S.wrap!=='custom'){const first=!S.wrap;S.wrap='custom';renderWrap(first)}S.wrapHex=val;setHexPair(key,val);$$('#pWrap .opt').forEach(o=>o.setAttribute('aria-pressed',String(o.dataset.wrap==='custom')));$('[data-wrap=custom] i',$('#pWrap')).style.background=val;colourChanged()}
  else if(key==='ribPick'){if(S.ribbon!=='custom')setRibbon('custom');S.ribHex=val;setHexPair(key,val);$$('#pRibbon .opt').forEach(o=>o.setAttribute('aria-pressed',String(o.dataset.rib==='custom')));$('[data-rib=custom] i',$('#pRibbon')).style.background=val;colourChanged()}
  else if(key==='paperPick'){S.card.paper=val;S.cardOn=true;setHexPair(key,val);$$('[data-paper]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.paper===val)));colourChanged();updateWarn()}
  else if(key==='inkPick'){S.card.ink=val;S.cardOn=true;setHexPair(key,val);$$('[data-ink]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ink===val)));colourChanged();updateWarn()}
}
['#pWrap','#pRibbon','#pCard'].forEach(s=>$(s).addEventListener('input',onColourInput));
$('#pWrap').addEventListener('click',e=>{const b=e.target.closest('[data-wrap]');if(b){if(b.dataset.wrap==='custom'){S.wrap='custom'}setWrap(b.dataset.wrap)}});
$('#pRibbon').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.rib)setRibbon(b.dataset.rib);
  if(b.id==='bTie'){if(!S.ribbon)setRibbon('berry');tieNow(true)}
  if(b.id==='bUntie')untie();
});
$('#pCard').addEventListener('input',e=>{
  if(e.target.id==='msg'){S.msg=e.target.value;S.cardOn=true;sfx.tick();renderCard('type');refresh()}
  if(e.target.id==='from'){S.from=e.target.value;S.cardOn=true;renderCard('static');refresh()}
});
$('#pCard').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.m){S.msg=CARD_MSGS[b.dataset.m];S.cardOn=true;$('#msg').value=S.msg;renderCard('all');sfx.rustle();refresh()}
  else if(b.dataset.paper){S.card.paper=b.dataset.paper;S.cardOn=true;renderPanels();colourChanged()}
  else if(b.dataset.ink){S.card.ink=b.dataset.ink;S.cardOn=true;renderPanels();colourChanged()}
  else if(b.dataset.font){S.card.font=b.dataset.font;S.cardOn=true;renderPanels();renderCard('static');refresh()}
  else if(b.id==='fixInk'){S.card.ink=readableOn(S.card.paper);renderPanels();colourChanged()}
});

/* ready-made tray */
const rSize={},rKind={};
function readyItems(r,sz,kind='fresh'){const k=SIZES.find(s=>s.id===sz).k;return r.items.map(([f,c,q])=>{let n=Math.max(1,Math.round(q*k));if(F[f].tier==='focal')n=sz==='mini'?3:sz==='large'?5:clamp(q,3,5);return{f,c,kind,qty:n}})}
function itemsTotal(items){return items.reduce((a,i)=>a+priceOf(i.f,i.kind||'fresh')*i.qty,0)+FEES.wrap+FEES.ribbon+FEES.styling}
function renderReady(){
  $('#pReady').innerHTML=`<div class="ptext"><b>Ready-made</b><span>One tap flies the stems onto your table. You can still change everything.</span></div>${READY.map(r=>{const sz=rSize[r.id]||'medium',kd=rKind[r.id]||'fresh',it=readyItems(r,sz,kd),n=it.reduce((a,i)=>a+i.qty,0);
    return `<div class="rcard" data-r="${r.id}"><div class="pv" data-pv="${r.id}"></div><div class="tx"><b>${esc(r.name)} <span class="occ-t">${OCC.find(o=>o[0]===r.occ)[1]}</span></b><div class="seg">${SIZES.map(s=>`<button data-s="${s.id}" aria-pressed="${s.id===sz}">${s.name}</button>`).join('')}</div><div class="seg">${KINDS.map(k=>`<button data-kd="${k.id}" aria-pressed="${k.id===kd}">${k.name}</button>`).join('')}</div><span class="rp">${idr(itemsTotal(it))} · ${n} stems</span><div class="row"><button class="btn small hot" data-use="1">Use this</button><button class="btn small" data-inspo="1">Inspo</button></div></div></div>`}).join('')}`;
  $$('[data-pv]').forEach(el=>paintPv(el));
}
function paintPv(el){const r=READY.find(x=>x.id===el.dataset.pv),rp=()=>{if(el.isConnected)el.innerHTML=staticBouquet(readyItems(r,rSize[r.id]||'medium',rKind[r.id]||'fresh'),r.wrap,r.ribbon)};rp();ensureAllFor(readyItems(r,rSize[r.id]||'medium',rKind[r.id]||'fresh'),rp)}
function ensureAllFor(items,cb){const jobs=[];items.forEach(it=>{const f=F[it.f];for(let i=0;i<it.qty;i++){const rs=resolveColour(f,it.c,i);if(rs.hex&&!RC.has(rs.p+'|'+rs.hex))jobs.push(ensureRC(rs.p,rs.hex))}});if(jobs.length)Promise.all(jobs).then(cb)}
$('#pReady').addEventListener('click',e=>{
  const card=e.target.closest('.rcard');if(!card)return;const r=READY.find(x=>x.id===card.dataset.r);
  const s=e.target.closest('[data-s]');
  if(s){rSize[r.id]=s.dataset.s;const it=readyItems(r,s.dataset.s,rKind[r.id]||'fresh'),n=it.reduce((a,i)=>a+i.qty,0);$$('[data-s]',card).forEach(x=>x.setAttribute('aria-pressed',String(x===s)));$('.rp',card).textContent=`${idr(itemsTotal(it))} · ${n} stems`;paintPv($('.pv',card));return}
  const kdb=e.target.closest('[data-kd]');
  if(kdb){rKind[r.id]=kdb.dataset.kd;const it=readyItems(r,rSize[r.id]||'medium',rKind[r.id]),n=it.reduce((a,i)=>a+i.qty,0);$$('[data-kd]',card).forEach(x=>x.setAttribute('aria-pressed',String(x===kdb)));$('.rp',card).textContent=`${idr(itemsTotal(it))} · ${n} stems`;paintPv($('.pv',card));return}
  if(e.target.closest('[data-inspo]')){openInspo(r);return}
  if(e.target.closest('[data-use]')){const sz=rSize[r.id]||'medium';S.type=sz==='mini'?'mini':'hand';setBouquet(readyItems(r,sz,rKind[r.id]||'fresh'),{from:centerOf(card),wrap:r.wrap,ribbon:r.ribbon});toast(`${r.name} is on your table. Change anything you like.`)}
});

function openInspo(r){
  const L=INSPO.filter(x=>x.occ===r.occ),occ=OCC.find(o=>o[0]===r.occ)[1];
  dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
  dlg.innerHTML=`<div class="dbody"><h2>Inspo: ${esc(occ)}</h2><p style="margin:0;font-size:13.5px"><b>Inspiration only, not this exact bouquet.</b> A look at how ${esc(occ.toLowerCase())} flowers are carried or placed on a table.</p><div class="insp">${L.map(x=>`<figure><img src="${x.file}" alt="Inspiration photo: ${esc(occ.toLowerCase())}" loading="lazy"><figcaption>${esc(x.license)} · <a href="${esc(x.source)}" target="_blank" rel="noopener">Source</a></figcaption></figure>`).join('')}</div><button class="btn dark" id="ix" style="align-self:flex-start">Close</button></div>`;
  dlg.showModal();$('#ix',dlg).onclick=()=>dlg.close();
}
/* ---------- balanced layout + building ---------- */
function seeded(str){let h=2166136261;for(const c of str){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h+=0x6D2B79F5;let t=Math.imul(h^h>>>15,1|h);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296}}
function balanced(items){
  const st=[];items.forEach(it=>{for(let i=0;i<it.qty;i++){const rs=resolveColour(F[it.f],it.c,i);st.push({f:it.f,c:it.c,kind:it.kind||'fresh',p:rs.p,hex:rs.hex,flip:i%2===1})}});
  const n=st.length,R=seeded(st.map(s=>s.p).join()+n),sf=clamp(1.32-n*.011,.9,1.22);
  const role=s=>F[s.f].role,mains=st.filter(s=>role(s)==='main'),fills=st.filter(s=>role(s)==='filler'),greens=st.filter(s=>role(s)==='green'),out=[];
  const put=(s,x,y,rot,m)=>out.push({...s,x:clamp(x,90,510),y:clamp(y,110,440),rot,sc:sf*m*(.94+R()*.12)});
  greens.forEach((s,i)=>{const k=greens.length,a=(k===1?(R()-.5)*.5:(-1+2*i/(k-1)))*Math.PI*.4+(R()-.5)*.15;put(s,300+Math.sin(a)*(160+R()*40),372-Math.cos(a)*(105+R()*30),a*57.3*.9,.85)});
  const N=mains.length+fills.length,pts=[];
  for(let i=0;i<N;i++){const r=Math.sqrt((i+.6)/N),a=i*2.39996+R()*.2;pts.push({x:300+Math.cos(a)*r*168,y:292+Math.sin(a)*r*120,r})}
  pts.sort((p,q)=>p.r-q.r);
  const fr=new Set(),lo=Math.floor(N*.2),cand=[];for(let i=lo;i<N;i++)cand.push(i);
  if(fills.length>=cand.length)cand.forEach(i=>fr.add(i));else for(let j=0;j<fills.length;j++)fr.add(cand[Math.round(j*(cand.length-1)/Math.max(1,fills.length-1))]);
  const fw=s=>F[s.f].tier==='focal'?0:1,mq=mains.slice().sort((p,q)=>fw(p)-fw(q)||R()-.5),fq=fills.slice().sort(()=>R()-.5);
  pts.forEach((p,i)=>{const isF=fr.has(i)&&fq.length||!mq.length,s=isF?fq.shift():mq.shift();if(!s)return;put(s,p.x,p.y,(p.x-300)*.18+(R()-.5)*30,isF?1:(1.06-.12*p.r)*(F[s.f].tier==='focal'?1:.9))});
  return out;
}
function setBouquet(items,o={}){
  if(S.packed)unpack();
  clearStems();S.nid=S.nid;
  const list=balanced(items);if(o.from&&o.from.x==null)o.from=null;
  list.sort((a,b)=>zw(F[a.f])-zw(F[b.f]));
  list.forEach((s,i)=>addStem(s.f,{c:s.c,kind:s.kind,p:s.p,hex:s.hex,at:{x:s.x,y:s.y,rot:s.rot,sc:s.sc},from:o.from,delay:i*(RM.matches?0:38),quiet:i%3!==0}));
  if(o.wrap){setTimeout(()=>{setWrap(o.wrap)},RM.matches?0:list.length*38+350)}
  if(o.ribbon){setTimeout(()=>{S.ribbon=o.ribbon;S.rib=freshRib();renderRibbon(false);tieNow(true);renderPanels();refresh()},RM.matches?0:list.length*38+900)}
  if(o.msg!=null){S.msg=o.msg;S.cardOn=true;setTimeout(()=>{renderCard('all');renderPanels()},RM.matches?0:list.length*38+1500)}
  renderPanels();refresh();
}
function planBouquet({occ,mood,budget,type,kind='fresh'}){
  const pr=f=>priceOf(f.id,kind),fees=FEES.wrap+FEES.ribbon+FEES.card+FEES.styling,cap=budget-fees,left=Math.max(30000,cap),rnd=a=>a[Math.floor(Math.random()*a.length)],mini=type==='mini';
  const okc=f=>coloursFor(f,mood,kind).length,tier=t=>FLOWERS.filter(f=>f.tier===t);
  let fc=tier('focal').filter(f=>okc(f)&&f.occ.includes(occ)&&pr(f)*3<=left*.55);
  if(!fc.length)fc=tier('focal').filter(f=>okc(f)&&pr(f)*3<=left*.85);
  if(!fc.length)fc=tier('focal').filter(f=>okc(f));
  if(!fc.length)fc=tier('focal');
  const focal=rnd(fc.slice().sort((p,q)=>pr(p)-pr(q)).slice(0,5)),items=[];
  const compat=f=>okc(f)&&(focal.pairs.includes(f.id)||f.pairs.includes(focal.id));
  const pick=t=>{let l=tier(t).filter(compat);if(!l.length)l=tier(t).filter(okc);return l};
  const cheap=l=>l.map(f=>[f,pr(f)*(.7+Math.random()*.6)]).sort((p,q)=>p[1]-q[1]).map(p=>p[0]);
  const colour=f=>rnd(coloursFor(f,mood,kind));
  const add=(f,qty,c)=>items.push({f:f.id,c:c||colour(f),kind,qty,tier:f.tier});
  add(focal,mini?3:clamp(Math.round(left*.4/pr(focal)),3,5));
  cheap(pick('secondary')).slice(0,mini?1:2).forEach(f=>add(f,mini?1:clamp(Math.round(left*.2/pr(f)),2,8)));
  cheap(pick('filler')).slice(0,mini?1:2).forEach(f=>add(f,mini?1:clamp(Math.round(left*.1/pr(f)),1,5)));
  cheap(pick('green')).slice(0,1).forEach(f=>add(f,mini?1:clamp(Math.round(left*.12/pr(f)),2,5),'green'));
  const tot=()=>items.reduce((a,i)=>a+pr(F[i.f])*i.qty,0),cost=i=>pr(F[i.f]),isF=i=>i.tier==='focal';
  let g=0;
  while(tot()>cap&&g++<300){
    let m=items.filter(i=>!isF(i)&&i.qty>1).sort((x,y)=>cost(y)*y.qty-cost(x)*x.qty)[0];if(m){m.qty--;continue}
    m=items.filter(i=>!isF(i)).sort((x,y)=>cost(y)-cost(x))[0];if(m){items.splice(items.indexOf(m),1);continue}
    m=items.find(i=>isF(i)&&i.qty>3);if(m){m.qty--;continue}
    m=items.find(i=>isF(i)&&i.qty>1);if(m){m.qty--;continue}
    break;
  }
  if(!mini){const lim=i=>isF(i)?5:i.tier==='secondary'?8:i.tier==='filler'?6:5;g=0;let grew=true;
    while(grew&&g++<100){grew=false;for(const it of items.slice().sort((x,y)=>isF(x)-isF(y))){if(it.qty<lim(it)&&tot()+cost(it)<=cap){it.qty++;grew=true}}}}
  const wrap={blush:'blush',berry:'berry',glow:'kraft',lilac:'cream',fresh:'cream'}[mood],ribbon={blush:'berry',berry:'blush',glow:'rose',lilac:'mauve',fresh:'berry'}[mood];
  return{items,wrap,ribbon,msg:CARD_MSGS[occ]};
}
function autoBuild(p,fromEl){
  const plan=planBouquet(p);S.type=p.type||'hand';S.mode=p.kind||'fresh';renderBuckets();S.budget=p.budget<=100000?100000:p.budget<=200000?200000:p.budget<=350000?350000:600000;
  setBouquet(plan.items,{from:fromEl?centerOf(fromEl):{x:300,y:760},wrap:plan.wrap,ribbon:plan.ribbon,msg:plan.msg});
}

/* ---------- dialogs ---------- */
const dlg=$('#dlg');
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
function openBeginner(){
  const E=S.bEnt;
  const draw=()=>{dlg.innerHTML=`<div class="dbody"><h2>Make it for me</h2><p style="margin:0">Four quick choices. We build a balanced bouquet inside your budget that you can still change.</p>
  <div><span class="lbl">Occasion</span><div class="chips" style="margin-top:6px">${OCC.map(o=>`<button class="chip" data-o="${o[0]}" aria-pressed="${E.occ===o[0]}">${o[1]}</button>`).join('')}</div></div>
  <div><span class="lbl">Colour mood</span><div class="chips" style="margin-top:6px">${MOODS.map(m=>`<button class="chip" data-m="${m.id}" aria-pressed="${E.mood===m.id}"><i style="display:inline-flex;gap:2px">${m.sw.map(c=>`<i style="width:11px;height:11px;border-radius:50%;background:${c};border:1px solid rgba(0,0,0,.2);display:block"></i>`).join('')}</i> ${m.name}</button>`).join('')}</div></div>
  <div><span class="lbl">Fresh or artificial?</span><div class="chips" style="margin-top:6px">${KINDS.map(k=>`<button class="chip" data-kd="${k.id}" aria-pressed="${E.kind===k.id}">${k.name}</button>`).join('')}</div><p class="note" style="margin:6px 0 0">${KIND_NOTE[E.kind]}</p></div>
  <div><span class="lbl">Budget (sample prices)</span><div class="chips" style="margin-top:6px">${BUDGETS.map(b=>`<button class="chip" data-b="${b}" aria-pressed="${E.budget===b}">${idr(b)}</button>`).join('')}</div></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn hot" id="goMake">Make it for me</button><button class="btn" id="goClose">Cancel</button></div></div>`};
  draw();dlg.showModal();
  dlg.onclick=e=>{
    if(e.target===dlg)return dlg.close();
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.o){E.occ=b.dataset.o;draw()}else if(b.dataset.m){E.mood=b.dataset.m;draw()}else if(b.dataset.b){E.budget=+b.dataset.b;draw()}else if(b.dataset.kd){E.kind=b.dataset.kd;draw()}
    else if(b.id==='goClose')dlg.close();
    else if(b.id==='goMake'){dlg.close();dlg.onclick=null;ac();autoBuild({occ:E.occ,mood:E.mood,budget:E.budget,type:'hand',kind:E.kind},$('#btnBeginner'));document.getElementById('wb').dataset.tab='wrap'}
  };
}
$('#btnBeginner').onclick=()=>{ac();openBeginner()};
const openCredits=()=>{
  const irows=INSPO.map(x=>`<tr><td><img src="${x.file}" alt="" width="36" height="36" loading="lazy" style="object-fit:cover;border-radius:6px"></td><td>inspo ${esc(x.occ)}</td><td>${esc(x.author)}</td><td>${esc(x.license)}</td><td><a href="${esc(x.source)}" target="_blank" rel="noopener">Source</a></td><td>Kept as is</td></tr>`).join('');
  const rows=Object.entries(PH).map(([id,p])=>`<tr><td><img src="${p.file}" alt="" width="36" height="36" loading="lazy" style="object-fit:contain;background:#eef1ec;border-radius:6px"></td><td>${esc(id)}</td><td>${esc(p.author.replace(/<[^>]+>/g,''))}</td><td>${esc(p.license)}</td><td><a href="${esc(p.source)}" target="_blank" rel="noopener">Source</a></td><td>${p.cut?'Background removed':'Kept as is'}</td></tr>`).join('');
  dlg.onclick=null;dlg.innerHTML=`<div class="dbody"><h2>Photo credits</h2><p style="margin:0;font-size:13.5px">Flower photos are from Wikimedia Commons under free licences; inspiration photos are from Pexels (Pexels License), with three replaced from Wikimedia Commons because the originals did not suit the pink theme. Flower and foliage photos were edited: backgrounds removed with the open-source tool rembg, then cropped and resized. Where a licence asks for share-alike, the edited versions carry the same licence. Zinnia photos stand in for "Thumbelina" (a dwarf zinnia). The "spray rose" photos came supplied as "pink rose".</p><div class="tw"><table><thead><tr><th></th><th>Photo</th><th>Author</th><th>Licence</th><th>Link</th><th>Edit</th></tr></thead><tbody>${rows}${irows}</tbody></table></div><button class="btn dark" id="cx" style="align-self:flex-start">Close</button></div>`;
  dlg.showModal();$('#cx',dlg).onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
};
function resetAll(){
  if(S.packed)unpack();
  clearStems();S.wrap=null;S.ribbon=null;S.rib=freshRib();S.msg='';S.from='';S.cardOn=false;S.type='hand';
  renderWrap(false);renderRibbon(false);$('#cardG').innerHTML='';prevLast='';renderPanels();refresh();sfx.remove();document.getElementById('wb').dataset.tab='flowers';
}
$('#btnReset').onclick=resetAll;$('#btnCredits').onclick=openCredits;$('#hCredits').onclick=openCredits;

/* ---------- tabs ---------- */
$('#tabs').addEventListener('click',e=>{
  const b=e.target.closest('[data-tab]');if(!b)return;const t=b.dataset.tab,wb=document.getElementById('wb');
  wb.dataset.tab=t;if(['wrap','ribbon','card','ready'].includes(t)){wb.dataset.dock=t;if(t==='ready')renderReady()}
  $$('#tabs button').forEach(x=>x.setAttribute('aria-selected',String(x.dataset.tab===t||(x.dataset.tab===wb.dataset.dock&&!x.classList.contains('mob')&&innerWidth>900))));
});
function syncTabs(){const wb=document.getElementById('wb');$$('#tabs button').forEach(x=>x.setAttribute('aria-selected',String(innerWidth>900?x.dataset.tab===wb.dataset.dock:x.dataset.tab===wb.dataset.tab)))}
new MutationObserver(syncTabs).observe(document.getElementById('wb'),{attributes:true});addEventListener('resize',syncTabs);

/* ---------- export (4:5 mockup) ---------- */
function snapshotBQ(){
  const c=bq.cloneNode(true);c.removeAttribute('style');c.removeAttribute('id');c.setAttribute('transform',PACK_A);
  $$('.rv',c).forEach(r=>r.setAttribute('width',r.dataset.w));$$('.target,#ends,.endh',c).forEach(n=>n.remove());
  return c.outerHTML.replace(/ class="(stem|stem [^"]*)"/g,' class="stem"').replace(/ class="anim"/g,'').replace(/ tabindex="0"| role="button"/g,'');
}
function staticBouquet(items,wrapId,ribbonId){
  const list=balanced(items).sort((a,b)=>zw(F[a.f])-zw(F[b.f])||a.y-b.y),w=WRAPS.find(x=>x.id===wrapId),r=RIBBONS.find(x=>x.id===ribbonId),m=wrapMarkup(w);
  let heads='',stems='';
  list.forEach((s,i)=>{s.id=i+1;s.gm=geo(s);stems+=`<path d="${stemD(s)}" fill="none" stroke="#3d5c33" stroke-width="3.4" stroke-linecap="round"/>`;
    heads+=`<g transform="${headT(s)}"><g transform="${s.flip?'scale(-1 1)':''}"><image href="${imgFor(s.p,s.hex)}" x="${(-s.gm.W/2).toFixed(1)}" y="${s.gm.top.toFixed(1)}" width="${s.gm.W.toFixed(1)}" height="${s.gm.H.toFixed(1)}"/></g></g>`});
  return `<svg viewBox="0 0 600 780" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${m.back}${stems}<g filter="url(#hs)">${heads}</g>${m.front}${bandMarkup(r)}${bowMarkup(r,false)}</svg>`;
}
function mockupSVG(){
  const m=bagMarkup();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350"><defs>${buildDefs()}
<linearGradient id="bgw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7D9DF"/><stop offset="1" stop-color="#FFF4F1"/></linearGradient>
<linearGradient id="tbl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EFA9B8"/><stop offset="1" stop-color="#E58FA2"/></linearGradient></defs>
<rect width="1080" height="1350" fill="url(#bgw)"/><path d="M0,0H430L170,1000H0Z" fill="#fff" opacity=".3"/><path d="M520,0H690L430,1000H290Z" fill="#fff" opacity=".14"/>
<rect y="1000" width="1080" height="350" fill="url(#tbl)"/><rect y="998" width="1080" height="4" fill="rgba(120,30,50,.18)"/>
<g transform="translate(48,60)">${logoSVG('#6E2A45',52)}<text x="68" y="48" font-family="${SERIF}" font-size="40" fill="#6E2A45">Fleur <tspan font-style="italic" fill="#A8456A">de</tspan> Lune</text></g>
<g transform="translate(90,-20) scale(1.5)">${m.back}${snapshotBQ()}${m.front(false)}</g>
<text x="540" y="1286" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="36" fill="#6E2A45">Arranged by you, wrapped by us.</text>
<text x="540" y="1328" text-anchor="middle" font-family="${SANS}" font-size="17" letter-spacing="3" fill="#6E2A45" opacity=".75">DESIGN CONCEPT · SAMPLE PRICES</text></svg>`;
}
async function downloadMockup(btn){
  if(btn)btn.disabled=true;
  try{
    await Promise.all(S.stems.filter(s=>s.hex).map(s=>ensureRC(s.p,s.hex)));S.stems.forEach(s=>{if(s.hex){const im=$('image',s.el);if(im)im.setAttribute('href',RC.get(s.p+'|'+s.hex))}});
    let svg=mockupSVG();
    const urls=[...new Set([...svg.matchAll(/href="(assets\/[^"]+)"/g)].map(m=>m[1]))],map={};
    await Promise.all(urls.map(async u=>{const r=await fetch(u);if(!r.ok)throw new Error('fetch '+u);const b=await r.blob();map[u]=await new Promise(res=>{const fr=new FileReader();fr.onload=()=>res(fr.result);fr.readAsDataURL(b)})}));
    svg=svg.replace(/href="(assets\/[^"]+)"/g,(m,u)=>`href="${map[u]}"`);
    const im=new Image();await new Promise((res,rej)=>{im.onload=res;im.onerror=()=>rej(new Error('svg image'));im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
    const c=document.createElement('canvas');c.width=1080;c.height=1350;c.getContext('2d').drawImage(im,0,0,1080,1350);
    const blob=await new Promise(r=>c.toBlob(r,'image/png'));
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='fleur-de-lune-bouquet-4x5.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    toast('Saved: fleur-de-lune-bouquet-4x5.png');window.__png=blob.size;
  }catch(e){console.error(e);toast('Could not create the image. Open the site from the local server.')}
  if(btn)btn.disabled=false;
}
function whatsapp(){
  const q=quote(),lines=q.lines.map(l=>`- ${l.g?l.g.qty+' x ':''}${l.n}${l.g?' ('+l.g.c+', '+KN(l.g.kind).toLowerCase()+')':''}: ${idr(l.v)}`).join('\n');
  const msg=`Hello Fleur de Lune (demo)! I would like this bouquet.\n${lines}\nTotal (sample prices): ${idr(q.total)}\n${S.msg.trim()?`Card: "${S.msg.trim()}"${S.from.trim()?' - '+S.from.trim():''}\n`:''}(This is a design concept demo.)`;
  window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank','noopener');
}

/* ---------- depth: tilt parallax (mouse / device tilt) ---------- */
const tilt={x:0,y:0,cx:0,cy:0};let tiltRAF=0;
const DEPTH={wrapBack:-.9,wrapFront:.5,ribbonG:.7,cardG:.9};
function applyTilt(){
  const t=tilt;stage.style.transform=`perspective(1100px) rotateY(${(t.cx*5).toFixed(2)}deg) rotateX(${(-t.cy*3.5).toFixed(2)}deg)`;
  Object.entries(DEPTH).forEach(([id,d])=>$('#'+id).setAttribute('transform',`translate(${(t.cx*d*14).toFixed(1)} ${(t.cy*d*8).toFixed(1)})`));
  S.stems.forEach(st=>{const d=(st.d||0);$('.pop',st.el).setAttribute('transform',`translate(${(t.cx*d*16).toFixed(1)} ${(t.cy*d*9).toFixed(1)})`)});
}
function tiltLoop(){
  const calm=!!(drag||bd||S.sel||S.packed);const tx=calm?0:tilt.x,ty=calm?0:tilt.y;
  tilt.cx+=(tx-tilt.cx)*.08;tilt.cy+=(ty-tilt.cy)*.08;applyTilt();
  if(Math.abs(tx-tilt.cx)>.002||Math.abs(ty-tilt.cy)>.002)tiltRAF=requestAnimationFrame(tiltLoop);else tiltRAF=0;
}
const kick=()=>{if(!tiltRAF)tiltRAF=requestAnimationFrame(tiltLoop)};
if(!RM.matches){
  $('.table').addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=$('.table').getBoundingClientRect();tilt.x=((e.clientX-r.left)/r.width-.5)*2;tilt.y=((e.clientY-r.top)/r.height-.5)*2;kick()});
  $('.table').addEventListener('pointerleave',()=>{tilt.x=tilt.y=0;kick()});
  addEventListener('deviceorientation',e=>{if(e.gamma==null)return;tilt.x=clamp(e.gamma/25,-1,1);tilt.y=clamp(((e.beta||45)-45)/25,-1,1);kick()});
  stage.addEventListener('pointerdown',()=>kick());
}
/* hero hook */
function addFromHero(id){const f=F[id];addStem(id,{c:defCol(f,'fresh'),kind:'fresh',from:{x:300,y:760}});document.getElementById('bench').scrollIntoView({behavior:RM.matches?'auto':'smooth'});toast(`${f.name} added. Tap more flowers from the buckets.`)}
/* ---------- init ---------- */
rebuildDefs();renderBuckets();renderPanels();refresh();syncTabs();
window.__fdl={addFromHero};window.__abc={planBouquet,S,addStem,setBouquet,autoBuild,pack,unpack,setWrap,setRibbon,tieNow,quote,mockupSVG,balanced};
