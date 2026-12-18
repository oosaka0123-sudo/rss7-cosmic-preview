// Camera coordinates use one viewport height as the unit. +Z points into the frame.
const common=`#version 300 es
precision highp float;
precision highp sampler3D;
uniform vec2 res,look;
uniform float t,p,speed,level;
uniform sampler3D field;
uniform sampler2D land;
#define S smoothstep
#define PI 3.14159265
#define ar (res.x/res.y)
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float rnd(vec2 v){
 vec3 h=fract(v.xyx*vec3(.1031,.1030,.0973));
 h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);
}
float n(vec3 v){return texture(field,v/64.).r;}
float fb(vec3 v){
 float a=.54*n(v);v=v.yzx*2.07+13.;
 a+=.26*n(v);v=v.zxy*2.13+24.;
 return a+.13*n(v)+.07*n(v*2.05);
}
float aspectScale(){return clamp(ar*.79+.46,.78,1.65);}
float opening(){return p<4.?p:p-8.;}
float dive(){return S(.04,1.35,opening());}
float angle(){return .34+.18*(1.-S(.5,1.15,ar))+.16*dive()+look.x*.055;}
float tilt(){return 1.085-.43*dive()+look.y*.095;}
float spin(){return .019*t+.52*dive();}
vec2 focus(){return (vec2(min(.094*ar,.16),.083)+look*.025)*(1.-S(.0,.78,opening()));}
float dist(){return mix(2.04,.115,dive());}
float phase(float r){return 4.65*log(.14+r);}
`;
const vertex=`#version 300 es
void main(){gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0,1);}`;
const frag=common+`
out vec4 outColor;
vec2 pixel(){return (gl_FragCoord.xy-.5*res)/res.y;}
vec3 film(vec3 x){
 x=max(x,vec3(.0));
 return 1.-exp(-x);
}
void finish(vec3 c,vec2 q){
 float vignette=1.-.34*smoothstep(.25,.79,length(q/vec2(ar,1.)));
 outColor=vec4(film(c)*vignette+(rnd(gl_FragCoord.xy)-.5)*.008,1.);
}
`;
const galaxy=frag+`
// Integrate luminous gas and foreground extinction along the tilted disc normal.
vec3 disc(vec2 q){
 vec2 uv=rot(-angle())*(q-focus())/aspectScale();
 float c=cos(tilt()),s=sin(tilt());
 vec3 ray=vec3(uv,1.);
 ray.yz=rot(-tilt())*ray.yz;
 vec3 eye=vec3(0.,-s,-c)*dist();
 float den=max(ray.z,.055);
 vec3 mid=eye-ray*eye.z/den;
 float r0=length(mid.xy);
 vec3 sum=vec3(0.);
 if(r0<1.95){
  int count=level<.75?6:level<1.3?10:16;
  float hz=.065+.055*exp(-r0*8.);
  float seed=.24+.52*rnd(floor(gl_FragCoord.xy));
  for(int i=0;i<16;i++){
   if(i>=count)break;
   float h=(1.-2.*(float(i)+seed)/float(count))*hz;
   vec3 a=mid+ray*(h/den);
   a.xy=rot(-spin())*a.xy;
   float r=length(a.xy);
   vec3 v=a*vec3(10.,10.,27.);
   float lump=fb(v);
   float w=atan(a.y,a.x)-phase(r)+.95*(lump-.5);
   float arms=pow(.5+.5*cos(3.*w+.7*sin(2.*w+r*9.)),3.);
   arms+=.38*pow(.5+.5*cos(6.*w-.7),6.);
   vec3 knotPos=v*4.6+vec3(lump*2.4,1.,.0);
   float cloud=level<.75?.68*n(knotPos)+.32*n(knotPos.yzx*2.07+13.):fb(knotPos);
   float knot=sat((cloud*.65+lump*.35-.25)*2.2);
   float vol=exp(-abs(h)*47.-r*2.7)*(1.-S(.85,1.65,r))*15./float(count);
   float dust=(.05+1.5*arms)*pow(sat(1.35-1.65*cloud+.3*lump),3.)*vol;
   vec3 ice=mix(vec3(.105,.27,.65),vec3(.57,.74,1.),knot);
   vec3 hue=mix(vec3(1.,.65,.36),ice,S(.065,.38,r+.13*(lump-.5)));
   sum*=exp(-dust*vec3(1.2,1.4,1.8));
   sum+=hue*(.10+arms*2.35)*vol*(.16+2.4*knot*knot);
   sum+=vec3(.6,.15,.21)*pow(knot,6.)*arms*vol;
  }
 }
 float core=length(uv*vec2(1.,1.47))*dist();
 sum+=vec3(1.0,.70,.40)*(.58*exp(-10.*core)+1.35*exp(-57.*core));
 return sum;
}
vec3 cloudSpace(vec2 q,float d){
 vec3 v=vec3(q*2.1+look*.12,d*3.5+t*.008);
 float j=fb(v);
 float k=fb(v*2.95+j*2.);
 float l=fb(v*11.+k);
 float gas=pow(sat(j*.9+k*.88+l*.36-.56),3.);
 return (.12+1.45*S(.26,.97,d)*(1.-S(1.13,1.98,d)))*gas*
 mix(vec3(.085,.32,.86),vec3(.9,.49,.24),S(.45,.8,k+.15*q.x));
}
void main(){
 vec2 q=pixel();
 vec3 c=vec3(.009,.019,.049)+cloudSpace(q,opening());
 if(opening()<1.12)c+=disc(q)*(1.-S(.35,1.12,opening()));
 finish(c,q);
}`;
const starVertex=common+`
layout(location=0)in vec4 star;
layout(location=1)in vec2 prop;
out vec3 hue;
out float trail;
out vec2 axis;
void main(){
 float lum=prop.x,u=prop.y;
 float d=opening(),travel=S(.24,1.86,d);
 vec2 q;float power,size;
 if(star.w<.5){
  vec3 a=star.xyz;
  a.xy=rot(spin())*a.xy;
  a.yz=rot(tilt())*a.yz;
  float z=dist()+a.z;
  q=focus()+rot(angle())*a.xy*aspectScale()/max(.02,z);
  power=S(.08,.32,z)*(1.-S(.45,1.04,d))*(.11+.85*lum)*(.55+.45*S(.0,.16,length(star.xy)));
  size=(.54+lum*1.8)*sqrt(1.66/max(.14,z));
  hue=mix(vec3(1.,.76,.45),vec3(.53,.76,1.),S(.09,.36,length(star.xy)+.22*(u-.5)));
 }else{
  float z=fract(star.z-travel*1.73)*4.+.045;
  q=(star.xy*2.6+look*.09+vec2(.09*sin(travel*6.),.018*cos(t*.083)))/z;
  power=S(.08,.53,z)*(1.-S(3.6,4.,z))*(.42+1.45*lum);
  size=(.82+lum*3.6)*sqrt(1.7/z);
  hue=mix(vec3(.45,.64,1.),vec3(1.,.79,.56),u);
 }
 hue*=power*(.92+.08*sin(2.*t+star.z*900.));
 axis=normalize(q+vec2(.0001));
 trail=1.+min(4.,speed*length(q)*8.*S(.27,.81,d)*(1.-S(1.48,1.88,d)));
 gl_Position=vec4(2.*q/vec2(ar,1.),0,1);
 gl_PointSize=clamp(size*res.y/670.,1.,13.)*trail;
}`;
const starFrag=`#version 300 es
precision highp float;
in vec3 hue;in float trail;in vec2 axis;out vec4 color;
void main(){
 vec2 v=(gl_PointCoord-.5)*vec2(2.,-2.);
 float a=dot(v,axis),b=dot(v,vec2(-axis.y,axis.x))*trail;
 float r=a*a+b*b;
 color=vec4(hue*(exp(-5.*r)+.15*exp(-1.8*r))/sqrt(trail),0.);
}`;

const upscale=frag+`
uniform sampler2D gas;
void main(){outColor=texture(gas,gl_FragCoord.xy/res);}
`;
