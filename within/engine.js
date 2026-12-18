'use strict';
const $=s=>document.querySelector(s), canvas=$('#screen');
const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'high-performance'});
if(!gl){$('#error').hidden=false;throw Error('WebGL 2 required')}
const names=['Galaxy','Interstellar','Solar system','Earth','Atmosphere','Ocean','Underwater','Infinity'];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), ease=(a,b,x)=>{let y=clamp((x-a)/(b-a),0,1);return y*y*(3-2*y)};
let seed=7377;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function program(v,f){
 const id=gl.createProgram();
 for(const [type,source] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
  const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){ $('#error').hidden=false;throw Error(gl.getShaderInfoLog(s)) }
  gl.attachShader(id,s);gl.deleteShader(s);
 }
 gl.linkProgram(id);if(!gl.getProgramParameter(id,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(id));
 const u={};for(let i=0;i<gl.getProgramParameter(id,gl.ACTIVE_UNIFORMS);i++){
  let key=gl.getActiveUniform(id,i).name;u[key]=gl.getUniformLocation(id,key);
 }
 return {id,u};
}
const sky=program(vertex,galaxy),stars=program(starVertex,starFrag),copy=program(vertex,upscale);
function texture(i,type=gl.TEXTURE_2D){
 let x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(type,x);
 gl.texParameteri(type,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(type,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 return x;
}
texture(0,gl.TEXTURE_3D);
gl.texImage3D(gl.TEXTURE_3D,0,gl.R8,64,64,64,0,gl.RED,gl.UNSIGNED_BYTE,Uint8Array.from({length:64**3},()=>random()*256));
const vao=gl.createVertexArray();gl.bindVertexArray(vao);
const cloud=[];
for(let i=0;i<150000;i++){
 const field=i<15000;
 let x,y,z;
 if(field){x=random()*2-1;y=random()*2-1;z=random()}
 else{
  const r=.006+random()**1.55*1.38;
  const a=4.65*Math.log(.14+r)+Math.floor(random()*3)*Math.PI*2/3+(random()+random()-1)*(.52+random()**5*5.);
  x=Math.cos(a)*r;y=Math.sin(a)*r;z=(random()+random()-1)*(.063+.12*Math.exp(-r*11.));
 }
 cloud.push(x,y,z,+field,random()**12,random());
}
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(cloud),gl.STATIC_DRAW);cloud.length=0;
for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i?2:4,gl.FLOAT,false,24,i*16)}
gl.bindVertexArray(null);
let p=0,target=0,time=0,speed=0,level=1,quality=0,paused=false,auto=false;
let lx=0,ly=0,dx=0,dy=0;
function resize(){
 const dpr=Math.min(devicePixelRatio,2.5);
 const scale=Math.min(quality===2?Math.max(1.5,dpr):quality?Math.max(1,dpr):dpr*level,
 Math.sqrt(([1850000,2900000,6000000][quality]*Math.min(1,level*level))/(innerWidth*innerHeight)));
 canvas.width=Math.round(innerWidth*scale);canvas.height=Math.round(innerHeight*scale);
 gl.viewport(0,0,canvas.width,canvas.height);
}
function use({id,u}){
 gl.useProgram(id);gl.uniform2f(u.res,width,height);gl.uniform1i(u.gas,4);
 gl.uniform2f(u.look,lx,ly);gl.uniform1f(u.t,time);gl.uniform1f(u.p,p);
 gl.uniform1f(u.speed,speed);gl.uniform1f(u.level,level);
 gl.uniform1i(u.field,0);gl.uniform1i(u.land,1);gl.uniform1i(u.base,2);gl.uniform1i(u.earth,3);
}
function quad(prog){use(prog);gl.drawArrays(gl.TRIANGLES,0,3)}
// In the drop, shade only texels reachable by refraction, including a filter guard.
function lensClip(){
 if(p<=6.34||p>7.92)return;
 const blend=ease(7,8,p),aspect=width/height;
 const halfX=Math.min(.5,.37*Math.min(1,1/aspect)*(1-blend)+blend*.5);
 const halfY=Math.min(.5,.37*Math.min(1,aspect)*(1-blend)+blend*.5);
 const x=Math.max(0,Math.floor((.5-halfX)*width)-3);
 const y=Math.max(0,Math.floor((.5-halfY)*height)-3);
 gl.enable(gl.SCISSOR_TEST);gl.scissor(x,y,width-2*x,height-2*y);
}
function drawSky(destination){
 const ratio=quality===2?1:quality ? .85 : clamp(.75*level,.54,.88);
 if(ratio<1){
  size(ratio);gas();lensClip();quad(sky);
  size(1);destination();lensClip();quad(copy);
 }else{destination();lensClip();quad(sky)}
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
 use(stars);gl.bindVertexArray(vao);gl.drawArrays(gl.POINTS,0,p>=1.2&&p<4?15000:level<.75?70000:level>1.2?150000:114000);
 gl.bindVertexArray(null);gl.disable(gl.BLEND);gl.disable(gl.SCISSOR_TEST);
}
let solar,water,mist;
function warm(){ if(!solar)solar=program(vertex,spaceWorld);else if(!water){water=program(vertex,ocean);mist=program(mistVertex,mistFrag);} }
const map=texture(1);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));
const img=new Image();
img.onload=()=>{
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,map);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
 gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 dirty=true;
};
img.src=coast;
let dirty=true;
function surface(unit){
 const tex=texture(unit),fb=gl.createFramebuffer();
 let w=0,h=0;
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 return ()=>{
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
  if(w!==width||h!==height){
   w=width;h=height;gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,tex);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
   gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
  }
 };
}
let width,height;
function size(scale){
 width=Math.max(1,Math.round(canvas.width*scale));height=Math.max(1,Math.round(canvas.height*scale));
 gl.viewport(0,0,width,height);
}
const gas=surface(4),background=surface(2),foreground=surface(3),display=()=>gl.bindFramebuffer(gl.FRAMEBUFFER,null);
function render(){
 size(1);
 if(p>1.24&&p<3.94&&!solar)warm();if(p>3.35&&!water){if(!solar)warm();warm();}
 const system=p>1.24&&p<3.94;
 if(p<3.94||p>6.34){
  drawSky(system||p>6.34?background:display);
 }
 if(system){
  if(p>3.35)foreground();else display();
  quad(solar);
 }
 if(p>3.35){display();quad(water);}
 if(p>4.57&&p<5.55){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);use(mist);gl.drawArrays(gl.POINTS,0,level<.75?2100:5600);gl.disable(gl.BLEND);}
}
const dialog=$('#chapters'),nav=$('#rail'),num=i=>String(i+1).padStart(2,'0');
const mod=x=>((x%8)+8)%8;
let pos=0,active=-1,drag=null;
function toggle(id,on){$(id).setAttribute('aria-pressed',String(on))}
function autoplay(on){auto=on;toggle('#auto',auto);if(auto)pause(false)}
function pause(on){
 if(on){target=pos;velocity=0;speed=0}
 paused=on;toggle('#pause',on);
 $('#pause').ariaLabel=$('#pause').title=on?'再開':'一時停止';
 if(audioCtx)mixAudio();
 dirty=true;
}
function go(i){
 autoplay(false);
 target=Math.round((pos-i)/8)*8+i;
 if(dialog.open)dialog.close();
 dirty=true;
}
for(const [i,name] of names.entries()){
 for(const parent of [nav,$('section')]){
  const b=document.createElement('button');
  b.innerHTML='<b>'+num(i)+'</b>'+(parent===nav?'':name.toUpperCase());
  b.ariaLabel=b.title=name;b.onclick=()=>go(i);parent.append(b);
 }
}
function labels(){
 const i=Math.round(p)%8;
 if(i!==active){
  active=i;
  nav.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-current',String(i===j)));
  $('#title').textContent=i?names[i].toUpperCase():'';
  $('#scroll').firstChild.nodeValue=i?'NEXT SCENE':'SCROLL TO EXPLORE';
 }
 $('#opening').style.opacity=1-ease(.06,.46,Math.min(p,8-p));
 $('#title').style.opacity=1-ease(.21,.497,Math.abs(p-Math.round(p)));
}
$('.logo').onclick=e=>{e.preventDefault();go(0)};
$('#scroll').onclick=()=>go(active+1);
$('#auto').onclick=()=>{autoplay(!auto);target=pos};
$('#pause').onclick=()=>pause(!paused);
$('#menu').onclick=()=>{dialog.showModal();$('#menu').setAttribute('aria-expanded','true')};
$('#close').onclick=()=>dialog.close();
dialog.onclose=()=>{$('#menu').setAttribute('aria-expanded','false');tick=performance.now()};
const root=document.documentElement;
const full=$('#full');
if(!document.fullscreenEnabled&&!document.webkitFullscreenEnabled)full.hidden=true;
full.onclick=async()=>{
 try{
  if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
  else await (root.requestFullscreen||root.webkitRequestFullscreen).call(root);
 }catch(e){full.hidden=true}
};
function switchQuality(){
 quality=(quality+1)%3;
 level=[1,1.1,1.55][quality];
 const name=['AUTO','HIGH','ULTRA'][quality];
 $('#quality span').textContent=name;$('#quality').ariaLabel='画質 '+name;
 resize();dirty=true;resetLoad();
}
$('#quality').onclick=switchQuality;
function move(x){
 autoplay(false);target=clamp(target+x,pos-1.45,pos+1.45);dirty=true;
}
addEventListener('wheel',e=>{
 if(dialog.open||e.ctrlKey)return;
 e.preventDefault();move(clamp(e.deltaY*(e.deltaMode?16:1)*.00093,-.3,.3));
},{passive:false});
canvas.onpointerdown=e=>{
 canvas.setPointerCapture(e.pointerId);
 drag={x:e.clientX,y:e.clientY,ox:dx,oy:dy,axis:''};
};
canvas.onpointermove=e=>{
 if(drag){
  const x=e.clientX-drag.x,y=e.clientY-drag.y;
  if(!drag.axis&&Math.hypot(x,y)>4)drag.axis=e.pointerType!=='mouse'&&Math.abs(y)>Math.abs(x)?'scroll':'view';
  if(drag.axis==='scroll'){move(-y/innerHeight*1.32);drag.y=e.clientY}
  else{dx=clamp(drag.ox+x/innerWidth*4,-2,2);dy=clamp(drag.oy-y/innerHeight*4,-2,2)}
 }else if(e.pointerType==='mouse'){dx=e.clientX/innerWidth-.5;dy=.5-e.clientY/innerHeight}
 dirty=true;
};
canvas.onlostpointercapture=()=>{drag=null};
canvas.onpointerleave=()=>{if(!drag)dx=dy=0};
addEventListener('keydown',e=>{
 if(dialog.open||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='ArrowDown'||e.key==='ArrowRight')go(active+1);
 else if(e.key==='ArrowUp'||e.key==='ArrowLeft')go(active-1);
 else if(e.key==='Home')go(0);
 else if(e.key===' '&&e.target===document.body){e.preventDefault();pause(!paused)}
 else if(/^[1-8]$/.test(e.key))go(Number(e.key)-1);
});
let audioCtx,volume,low,bed,enabled=false;
function mixAudio(){
 const now=audioCtx.currentTime;
 const sea=ease(3.45,4.87,p)*(1-ease(6,7,p));
 volume.gain.setTargetAtTime(enabled&&!paused&&!document.hidden ? .17 : 0,now,.16);
 low.frequency.setTargetAtTime(280+sea*1090,now,.32);
 bed.gain.setTargetAtTime(.06+.34*sea,now,.35);
}
$('#audio').onclick=async()=>{
 if(!audioCtx){
  const a=audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  volume=a.createGain();volume.gain.value=0;volume.connect(a.destination);
  for(const [i,hz] of [55,82.41,110.14,164.81,220.35,329.62].entries()){
   const osc=a.createOscillator(),amp=a.createGain(),lfo=a.createOscillator(),depth=a.createGain();
   osc.frequency.value=hz;amp.gain.value=.105/(1+i*.52);
   lfo.frequency.value=.026+i*.011;depth.gain.value=amp.gain.value*.81;
   lfo.connect(depth).connect(amp.gain);osc.connect(amp).connect(volume);osc.start();lfo.start();
  }
  const src=a.createBufferSource(),buf=a.createBuffer(1,a.sampleRate*6,a.sampleRate);
  let data=buf.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
  src.buffer=buf;src.loop=true;bed=a.createGain();low=a.createBiquadFilter();
  src.connect(low).connect(bed).connect(volume);src.start();
 }
 await audioCtx.resume();enabled=!enabled;toggle('#audio',enabled);$('#audio span').textContent=enabled?'ON':'OFF';mixAudio();
};
let tick=0,loadTime=0,samples=0,velocity=0;
function resetLoad(){loadTime=samples=0}
function adapt(elapsed){
 if(quality||elapsed<=0)return;
 loadTime+=elapsed;samples++;
 if(loadTime<1.5||samples<8)return;
 const fps=samples/loadTime,old=level;
 if(fps<29)level=Math.max(.42,level-.145);
 else if(fps>52)level=Math.min(1.22,level+.055);
 if(old!==level)resize();
 resetLoad();
}
function frame(now){
 requestAnimationFrame(frame);
 let elapsed=(now-tick)*.001,dt=Math.min(.085,elapsed);tick=now;
 if(document.hidden||dialog.open)return;
 if(paused&&!dirty&&(auto||Math.abs(target-pos)<.0002))return;
 if(!paused){
  time+=dt;
  if(auto)target+=dt*(p>4.52&&p<5.52 ? .055 : .085);
  adapt(elapsed);
 }
 // Critically damped motion. Wrap coordinates without resetting the clock.
 const delta=target-pos,omega=auto?6:8;
 const k=(velocity-omega*delta)*dt,fall=Math.exp(-omega*dt);
 velocity=(velocity-omega*k)*fall;
 pos=target-(delta-k)*fall;
 if(Math.abs(target-pos)<.00005&&Math.abs(velocity)<.001){pos=target;velocity=0}
 speed=Math.abs(velocity);p=mod(pos);
 let follow=1-Math.exp(-dt*4.4);lx+=(dx-lx)*follow;ly+=(dy-ly)*follow;
 labels();render();dirty=false;
 if(enabled)mixAudio();
}
addEventListener('resize',()=>{resize();dirty=true;resetLoad()});
document.addEventListener('visibilitychange',()=>{tick=performance.now();resetLoad();if(audioCtx)mixAudio()});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();pause(true);$('#error').hidden=false});
canvas.addEventListener('webglcontextrestored',()=>location.reload());
addEventListener('pagehide',e=>{if(!e.persisted){audioCtx?.close();gl.getExtension('WEBGL_lose_context')?.loseContext()}});
if(matchMedia('(prefers-reduced-motion: reduce)').matches)pause(true);
resize();labels();requestAnimationFrame(frame);
setTimeout(warm,900);setTimeout(warm,2100);
