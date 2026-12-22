/* Fleur de Lune: 3D flower hero (Three.js, installed locally in ./vendor).
   Each photo cut-out is stacked as several gently curved planes at different depths, lit softly, with mouse / tilt parallax. */
import * as THREE from './vendor/three.module.js';

const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s);
const FL=Object.fromEntries(FLOWERS.map(f=>[f.id,f]));
const hero=$('#hero'),host=$('#heroGL');
let idx=0,busy=false;

/* ---------- text ---------- */
const dots=$('#hDots');
dots.innerHTML=HERO.map((h,i)=>`<button role="tab" aria-selected="${i===0}" aria-label="${FL[h.id].name}" data-i="${i}"></button>`).join('');
$('#hTot').textContent=String(HERO.length).padStart(2,'0');
function setText(i){
  const h=HERO[i],f=FL[h.id];
  $('#hIdx').textContent=String(i+1).padStart(2,'0');
  $('#hName').textContent=f.name;$('#hLatin').textContent=h.latin;$('#hMean').textContent=f.meaning;
  $('#hDetails').innerHTML=[['Family',h.family],['Origin',h.origin],['Season',f.season],['Lasts',f.vase.split('.')[0]],['Pairs well with',f.pairs.filter(p=>FL[p]).slice(0,3).map(p=>FL[p].name).join(', ')]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  $('#hAdd').textContent=`Add ${f.name.toLowerCase()} to my bouquet`;
  [...dots.children].forEach((b,j)=>b.setAttribute('aria-selected',String(j===i)));
}
setText(0);
$('#hAdd').addEventListener('click',()=>{if(window.__fdl)window.__fdl.addFromHero(HERO[idx].id)});

/* ---------- WebGL ---------- */
let renderer=null;
try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){renderer=null}
const slots={};
let scene,camera,holder,baseX=0.8,baseY=0;

function setOpacity(g,o){g.traverse(m=>{if(m.material){m.material.opacity=o;m.material.transparent=true}})}
function makeFlower(h){
  const g=new THREE.Group(),ph=PH[h.photo];
  const tex=new THREE.TextureLoader().load(ph.file);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
  const W=3.0,H=Math.min(W*ph.h/ph.w,W*1.15),N=7;
  for(let i=0;i<N;i++){
    const geo=new THREE.PlaneGeometry(W,H,28,28),pos=geo.attributes.position;
    for(let v=0;v<pos.count;v++){const x=pos.getX(v)/(W/2),y=pos.getY(v)/(H/2),r2=x*x+y*y;pos.setZ(v,-.46*r2+.05*Math.sin(x*3+i)*Math.cos(y*3))}
    geo.computeVertexNormals();
    const mat=new THREE.MeshStandardMaterial({map:tex,transparent:true,alphaTest:.04,roughness:.62,metalness:0,side:THREE.DoubleSide,color:new THREE.Color().setScalar(1-i*.065)});
    const m=new THREE.Mesh(geo,mat);m.position.z=-i*.075;m.scale.setScalar(1-i*.03);m.rotation.z=i*.012;g.add(m);
  }
  const green=new THREE.MeshStandardMaterial({color:0x7fa56e,roughness:.45,metalness:0,transparent:true,side:THREE.DoubleSide});
  const dgreen=new THREE.MeshStandardMaterial({color:0x5f8a58,roughness:.5,metalness:0,transparent:true,side:THREE.DoubleSide});
  /* stem: tapered tube that leaves from behind the head */
  const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(0,-1.25,-.55),new THREE.Vector3(.07,-2.3,-.55),new THREE.Vector3(-.06,-3.8,-.45),new THREE.Vector3(.03,-5.8,-.35)]);
  const SEG=56,RAD=12,tube=new THREE.TubeGeometry(curve,SEG,1,RAD,false),tp=tube.attributes.position;
  for(let i=0;i<=SEG;i++){const t=i/SEG,c=curve.getPointAt(t),r=.1-.04*t;for(let j=0;j<=RAD;j++){const k=i*(RAD+1)+j;tp.setXYZ(k,c.x+(tp.getX(k)-c.x)*r,c.y+(tp.getY(k)-c.y)*r,c.z+(tp.getZ(k)-c.z)*r)}}
  tube.computeVertexNormals();g.add(new THREE.Mesh(tube,green));
  /* calyx: a small cup of sepals where the stem meets the bloom */
  const prof=[];for(let i=0;i<=10;i++){const t=i/10;prof.push(new THREE.Vector2(.085+.2*Math.pow(1-t,1.7),-t*.5))}
  const calyx=new THREE.Mesh(new THREE.LatheGeometry(prof,16),dgreen);calyx.position.set(0,-1.12,-.5);g.add(calyx);
  /* leaves: curled, double-sided blades with a midrib */
  const leaf=(len,wid)=>{const sh=new THREE.Shape();sh.moveTo(0,0);sh.bezierCurveTo(wid,len*.2,wid*.9,len*.7,0,len);sh.bezierCurveTo(-wid*.9,len*.7,-wid,len*.2,0,0);
    const geo=new THREE.ShapeGeometry(sh,18),p=geo.attributes.position,cols=[];
    for(let v=0;v<p.count;v++){const x=p.getX(v),y=p.getY(v);p.setZ(v,.5*(x*x)/(wid||1)+.18*Math.sin(y/len*Math.PI)*0-.12*(y/len)*(y/len)*len*.5);const m=Math.abs(x)/wid;const c=new THREE.Color().lerpColors(new THREE.Color(0x4f7d4c),new THREE.Color(0x8fb383),Math.min(1,m*1.1));cols.push(c.r,c.g,c.b)}
    geo.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));geo.computeVertexNormals();
    return new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:0,transparent:true,side:THREE.DoubleSide}))};
  const l1=leaf(1.55,.42);l1.position.set(.05,-2.5,-.45);l1.rotation.set(.1,.3,-.85);g.add(l1);
  const l2=leaf(1.3,.38);l2.position.set(-.04,-3.3,-.4);l2.rotation.set(.1,-.3,.9);g.add(l2);
  g.position.y=.55;
  const wrap=new THREE.Group();wrap.add(g);return wrap;
}
function slot(i){if(!slots[i])slots[i]=makeFlower(HERO[i]);return slots[i]}

if(renderer){
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(32,1,.1,60);camera.position.set(0,.1,10);camera.lookAt(0,-.3,0);
  scene.add(new THREE.HemisphereLight(0xfff1f4,0xd98ca0,1.25));
  const key=new THREE.DirectionalLight(0xfff0f5,1.7);key.position.set(-3,4,6);scene.add(key);
  const rim=new THREE.PointLight(0xf7d6df,30,22);rim.position.set(4,2,-2);scene.add(rim);
  const fill=new THREE.PointLight(0xd98ca0,18,20);fill.position.set(-4,-2,4);scene.add(fill);
  holder=new THREE.Group();scene.add(holder);holder.add(slot(0));
  const size=()=>{const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;const as=w/h;camera.position.z=10+Math.max(0,1.1-as)*7;baseX=as>1.15?-.05:0;baseY=as<1?-.9:0;camera.updateProjectionMatrix()};
  new ResizeObserver(size).observe(host);size();
}else{
  const fb=$('#hFallback');fb.hidden=false;const show=()=>{fb.innerHTML=`<img src="${PH[HERO[idx].photo].file}" alt="${FL[HERO[idx].id].name}">`};show();window.__heroFallback=show;
}

/* ---------- change flower: slide and turn ---------- */
const ease=k=>1-Math.pow(1-k,3);
function go(to,dir){
  if(busy||to===idx)return;busy=true;hero.classList.add('out');
  const swap=()=>{setText(to);hero.classList.remove('out')};
  if(!renderer){idx=to;swap();window.__heroFallback&&window.__heroFallback();busy=false;return}
  const old=slot(idx),nu=slot(to);holder.add(nu);
  if(RM){holder.remove(old);idx=to;swap();setOpacity(nu,1);nu.position.x=0;nu.rotation.y=0;busy=false;return}
  setOpacity(nu,0);nu.position.x=dir*5.6;nu.rotation.y=-dir*1.0;
  setTimeout(swap,330);
  const t0=performance.now(),D=1000;
  const step=t=>{
    const k=Math.min(1,(t-t0)/D),e=ease(k);
    old.position.x=-dir*5.6*e;old.rotation.y=dir*1.0*e;setOpacity(old,1-e);
    nu.position.x=dir*5.6*(1-e);nu.rotation.y=-dir*1.0*(1-e);setOpacity(nu,e);
    if(k<1)requestAnimationFrame(step);else{holder.remove(old);old.position.x=0;old.rotation.y=0;idx=to;busy=false}
  };
  requestAnimationFrame(step);
}
const N=HERO.length;
const next=()=>go((idx+1)%N,1),prev=()=>go((idx-1+N)%N,-1);
$('#hNext').onclick=next;$('#hPrev').onclick=prev;
dots.onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;go(i,i>idx?1:-1)};
let inView=true;
addEventListener('keydown',e=>{if(!inView)return;if(e.target.closest('input,textarea,select'))return;if(e.key==='ArrowRight')next();if(e.key==='ArrowLeft')prev()});
let sx=null;host.addEventListener('pointerdown',e=>{sx=e.clientX});
addEventListener('pointerup',e=>{if(sx==null)return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>70&&inView){d<0?next():prev()}});

/* ---------- parallax: mouse and device tilt ---------- */
let tx=0,ty=0,cx=0,cy=0;
if(!RM){
  addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2});
  addEventListener('deviceorientation',e=>{if(e.gamma==null)return;tx=Math.max(-1,Math.min(1,e.gamma/25));ty=Math.max(-1,Math.min(1,((e.beta||45)-45)/25))});
  hero.addEventListener('pointerdown',()=>{try{if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)DeviceOrientationEvent.requestPermission().catch(()=>{})}catch(e){}},{once:true});
}
let raf=0;
function frame(t){
  raf=requestAnimationFrame(frame);
  cx+=(tx-cx)*.06;cy+=(ty-cy)*.06;
  holder.rotation.y=cx*.34+(RM?0:Math.sin(t/1900)*.06);holder.rotation.x=-cy*.17;holder.position.x=baseX+cx*.12;holder.position.y=baseY;
  renderer.render(scene,camera);
}
if(renderer){
  new IntersectionObserver(es=>{inView=es[0].isIntersecting;if(inView&&!raf)raf=requestAnimationFrame(frame);if(!inView){cancelAnimationFrame(raf);raf=0}}).observe(hero);
  raf=requestAnimationFrame(frame);
  window.__hero={renderer,get idx(){return idx},go};
}
