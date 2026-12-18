(()=>{
'use strict';
const $=s=>document.querySelector(s), canvas=$('#screen');
const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});
if(!gl)return;
const names=['Galaxy','Interstellar','Solar system','Earth','Atmosphere','Ocean','Underwater','Infinity'];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), ease=(a,b,x)=>{let y=clamp((x-a)/(b-a),0,1);return y*y*(3-2*y)};
let seed=7377;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function program(v,f){
 const id=gl.createProgram();
 for(const [type,source] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
  const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){ throw Error(gl.getShaderInfoLog(s)) }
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
let p=0,time=0,speed=0,level=1;
let lx=0,ly=0,dx=0,dy=0;
const stage=$('#art');
function resize(){
 const w=stage.clientWidth,h=stage.clientHeight;
 const scale=Math.min(1.8,devicePixelRatio,Math.sqrt(1350000/Math.max(1,w*h)))*level;
 canvas.width=Math.max(1,Math.round(w*scale));
 canvas.height=Math.max(1,Math.round(h*scale));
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
 const ratio=clamp(.79*level,.59,.85);
 {
  size(ratio);gas();lensClip();quad(sky);
  size(1);destination();lensClip();quad(copy);
 }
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
 wake();
};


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
// The website owns vertical scrolling. The background has its own clock.
const bar=$('#scenes'),toggle=$('#play'),hero=$('.hero');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let frozen=reduce.matches,inView=true,raf=0,dirty=true,previous=0,deadline=0;
let target=0,lastInput=-10000;
let sample=0,count=0;
function wake(){
 dirty=true;
 if(inView&&!document.hidden&&!gl.isContextLost()&&!raf)raf=requestAnimationFrame(draw);
}
function showPlay(){
 const label=frozen?'背景を再生':'背景を一時停止';
 toggle.title=toggle.ariaLabel=label;
 toggle.querySelector('path').setAttribute('d',frozen?'M6 4L20 12 6 20Z':'M8 5v14M16 5v14');
}
const journey=$('#journey');
journey.classList.add('ready');
function distance(){return Math.max(1,journey.offsetHeight-hero.offsetHeight)}
function sync(){
 target=clamp(scrollY/distance()*8,0,8);
 journey.style.setProperty('--progress',target*12.5+'%');
 if(!raf)wake();
}
addEventListener('scroll',sync,{passive:true});
addEventListener('resize',sync);sync();
function step(dir){
 const dest=Math.round(target)+dir;
 scrollTo({top:dest>8?$('#services').offsetTop-70:(dest<0?7:dest)*distance()/8,behavior:reduce.matches?'instant':'smooth'});
}
$('#prev').onclick=()=>step(-1);
$('#next').onclick=()=>step(1);
toggle.onclick=()=>{frozen=!frozen;showPlay();previous=0;wake()};
hero.addEventListener('pointermove',e=>{
 if(frozen||e.pointerType!=='mouse')return;
 dx=e.clientX/innerWidth-.5;dy=.5-e.clientY/innerHeight;
 lastInput=performance.now();
});
function draw(now){
 raf=0;
 if(!inView||document.hidden||gl.isContextLost()){previous=deadline=0;return}
 const moving=Math.abs(target-p)>.0001;
 if(!dirty&&frozen&&!moving)return;
 const fps=now-lastInput<670||moving?60:20;
 if(!dirty&&now<deadline-1.4){raf=requestAnimationFrame(draw);return}
 const dt=previous?Math.min(.15,(now-previous)/1000):0;
 if(previous&&dt>0&&!dirty&&!frozen){
  sample+=dt*fps;count++;
  if(count>=40){
   const old=level;
   if(sample/count>1.4)level=Math.max(.52,level-.12);
   else if(sample/count<1.07)level=Math.min(1,level+.04);
   if(old!==level)resize();
   count=sample=0;
  }
 }
 previous=now;dirty=false;deadline=Math.max(now,Math.min(now+1000/fps,(deadline||now)+1000/fps));
 if(!frozen){
  time+=dt;
  lx+=(dx-lx)*(1-Math.exp(-dt*4));ly+=(dy-ly)*(1-Math.exp(-dt*4));
 }
 const delta=target-p;
 speed=Math.min(2,Math.abs(delta)*12);
 p+=delta*(reduce.matches||Math.abs(delta)<.002?1:1-Math.exp(-dt*13));
 const visible=Math.round(p)%8;
 if(bar.dataset.scene!==String(visible)){
  bar.dataset.scene=String(visible);
  $('#no').textContent=String(visible+1).padStart(2,'0');
  $('#name').textContent=names[visible].toUpperCase();
 }
 render();
 bar.hidden=false;
 if(!raf&&(!frozen||Math.abs(target-p)>.0001))raf=requestAnimationFrame(draw);
}
function visibility(){
 if(document.hidden||!inView){cancelAnimationFrame(raf);raf=0;previous=deadline=0}
 else wake();
}
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;visibility()}).observe(stage);
document.addEventListener('visibilitychange',visibility);
new ResizeObserver(()=>{resize();sync();wake()}).observe(stage);
canvas.addEventListener('webglcontextlost',()=>{bar.hidden=true;cancelAnimationFrame(raf)});
addEventListener('pagehide',e=>{if(!e.persisted)gl.getExtension('WEBGL_lose_context')?.loseContext()});
showPlay();resize();img.src=coast;wake();
})();
