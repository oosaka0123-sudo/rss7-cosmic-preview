// Analytic ray intersections allow very large changes of camera scale without z-fighting.
const spaceWorld=frag+`
uniform sampler2D base;
vec3 sun;
float depth=1.e5;
vec3 result;
vec3 material(int id,vec3 m,vec3 light,vec3 eye){
 float l=dot(m,light);
 float day=S(-.13,.1,l);
 float rim=1.-max(0.,dot(m,eye));
 float diff=.092+.94*pow(max(.0,l),.64);
 vec3 a=m;a.xz=rot(.055*t+float(id))*a.xz;
 float band=fb(a*vec3(5.,21.,5.)+t*.012);
 if(id==3){
  a=m;a.xz=rot(-1.68+t*.015+.23*(p-3.))*m.xz;
  vec2 uv=vec2(.5+atan(a.x,-a.z)/(2.*PI),.5-asin(a.y)/PI);
  float g=fb(a*13.);
  float solid=S(.13,.8,texture(land,uv+(g-.5)*.004).r);
  vec3 rock=mix(vec3(.065,.185,.137),vec3(.64,.48,.28),S(.36,.83,g+.24*cos(12.*a.y)));
  vec3 ocean=mix(vec3(.008,.051,.17),vec3(.02,.27,.48),g*g);
  vec3 albedo=mix(ocean,rock,solid);
  albedo=mix(albedo,vec3(.86,.93,1.),S(.80,.98,abs(a.y)+(g-.5)*.24));
  vec3 w=a;w.xz=rot(.024*t+.108*sin(a.y*9.))*w.xz;
  float cl=fb(w*vec3(7.,13.,7.)+fb(w*5.+t*.017)*2.);
  float clouds=S(.47,.72,cl+.16*(fb(w*64.)-.4));
  float sparkle=pow(max(.0,dot(reflect(-light,m),eye)),48.);
  float city=pow(rnd(floor(uv*vec2(1350.,675.))),14.)*S(.48,.73,g+.18*band);
  vec3 night=vec3(1.,.55,.19)*city*(1.-day)*solid*3.*(1.-clouds);
  vec3 color=mix(albedo+vec3(1.2,1.,.74)*(1.-solid)*sparkle,vec3(1.23,1.31,1.5),clouds)*diff;
  color+=vec3(.05,.37,1.)*(pow(rim,3.)*1.32+.15)*(.21+.79*day);
  return color+night;
 }
 if(id==0){
  float plasma=fb(a*9.+t*.12+3.*band)+.24*fb(a*65.-t*.1);
  return mix(vec3(1.5,.24,.032),vec3(4.,2.05,.8),S(.29,.89,plasma))*(1.-.36*rim);
 }
 vec3 rock=vec3(.65,.67,.72)*(.23+fb(a*8.)+.35*fb(a*63.));
 if(id==1||id==2){
  float stripe=a.y+.014*sin(12.*a.x+4.*band+t*.25)+.012*band;
  float belts=sin(stripe*29.+band*2.)+.33*sin(stripe*109.)+.22*sin(stripe*228.+band);
  rock=mix(vec3(.42,.235,.12),vec3(1.21,1.07,.85),S(-1.3,1.,belts))*(.58+.68*band);
  if(id==2)rock=mix(rock,vec3(1.1,.93,.67),.63);
  else rock=mix(rock,vec3(1.,.35,.18),S(.0,.06,-a.z)*(1.-S(.06,.12,length((a.xy-vec2(.25,-.27))*vec2(.52,1.))+band*.04)));
 }
 if(id==5)rock*=vec3(1.5,.51,.23);
 if(id==6)rock*=vec3(.34,.97,1.43);
 return rock*diff+vec3(.014,.028,.063)*rim;
}
void body(vec3 ray,vec3 pos,float radius,int id,float lean){
 if(radius<.0001)return;
 vec3 dir=normalize(pos);
 float proj=dot(pos,ray);
 vec3 offset=ray*proj-pos;
 float d=length(offset)/radius;
 if(id==0){
  if(d<5.){
   float h=fb(normalize(offset)*5.+vec3(0,t*.1,d*3.));
   float hot=exp(-max(0.,d-1.)*(9.-h*8.));
   float flame=pow(sat(1.-abs(d-1.-h*.22)*12.),2.)*h;
   result+=vec3(1.,.44,.1)*(hot*(.6+h)+.23*exp(-d*.75)+flame);
  }
 }else if(id==3){
  result+=vec3(.041,.31,1.)*exp(-abs(d-1.)*56.)*sat(.38+dot(normalize(offset),normalize(sun-pos)));
 }
 vec3 axis=normalize(vec3(-sin(lean),cos(lean),.29));
 vec3 light=normalize(vec3((sun-pos).xy,-length((sun-pos).xy)*.48));
 if(d<1.){
  float hit=proj-radius*sqrt(max(.0,1.-d*d));
  if(hit<depth){
   vec3 m=normalize(ray*hit-pos);
   vec3 e=-ray;
   float shade=1.;
   if(id==2){
    float k=-dot(m,axis)/dot(light,axis);
    float ring=length(m+light*k);
    if(k>0.&&ring>1.24&&ring<2.24)shade=.39;
   }
   m.xy=rot(-lean)*m.xy;e.xy=rot(-lean)*e.xy;light.xy=rot(-lean)*light.xy;
   result=shade*material(id,m,light,e);depth=hit;
  }
 }
 if(id==2&&d<2.6){
  float hit=dot(pos,axis)/dot(ray,axis);
  vec3 loc=(ray*hit-pos)/radius;
  float r=length(loc);
  if(hit>0.&&hit<depth&&r>1.24&&r<2.24){
   vec3 l=normalize(vec3((sun-pos).xy,-length((sun-pos).xy)*.48));
   float shadow=dot(loc,l)<.0?S(.94,1.05,length(cross(loc,l))):1.;
   float bands=.62+.13*sin(90.*r)+.12*sin(277.*r)+.15*cos(27.*r);
   float opacity=(1.-S(2.1,2.24,r))*S(1.24,1.4,r)*S(.015,.036,abs(r-1.87));
   result=mix(result,vec3(1.22,1.02,.76)*bands*(.06+shadow),opacity);if(opacity>.2)depth=hit; 
  }
 }
}
vec3 orbit(vec2 coord,float z,float rate){
 float a=t*rate;
 vec2 xy=coord+vec2(.039*min(1.,ar)*cos(a),.026*sin(a));
 return vec3(xy*z,z+.21*sin(a));
}
void main(){
 vec2 q=pixel();
 float k=min(1.,ar*.88),approach=S(1.21,1.98,p),fly=S(2.04,2.96,p);
 float zoom=.035+.965*approach+9.8*fly*fly;
 float slim=1.-S(.49,1.14,ar);
 vec3 ray=normalize(vec3(q-look*.03,1.));
 vec3 bg=texture(base,gl_FragCoord.xy/res).rgb;
 result=vec3(.0);
 sun=vec3(vec2(-.27*k,.115)*zoom,1.)*8.;
 body(ray,sun,.83*k*zoom,0,0.);
 body(ray,orbit(vec2((-.49+.20*slim)*k,-.133-.035*slim)*zoom,3.6,.14),.48*zoom*k,1,-.135);
 body(ray,orbit(vec2((.355-.096*slim)*k,.143)*zoom,4.3,.1),.421*zoom*k,2,.34);
 body(ray,orbit(vec2(-.064*k,.20)*zoom,6.,.24),.16*zoom*k,5,0.);
 body(ray,orbit(vec2((.57-.24*slim)*k,-.24)*zoom,6.,.19),.25*zoom*k,6,0.);
 // Belt of irregular debris in perspective.
 vec2 belt=rot(.19)*q/vec2(zoom,.32*zoom);
 if(abs(length(belt)-.61)<.12){
  vec2 grid=vec2(atan(belt.y,belt.x)+t*.018,length(belt))*vec2(120.,90.);
  float b=rnd(floor(grid));
  float stone=length(fract(grid)-.5);
  if(b>.77&&stone<.25*b&&depth>4.)result=vec3(.49,.39,.31)*(b-stone*2.);
 }
 float fall=S(3.0,3.91,p);
 float r=k*.05*approach+(.348*min(1.,ar*1.1)-.05*k)*fly+.51*fall;
 vec2 center=mix(vec2(.07*k,-.085)*(.035+.965*approach),vec2(.052*k,-.046),fly)+vec2(-.15,-.46)*fall;
 body(ray,vec3((center+vec2((-.52+.15*slim)*k,.235+.048*slim))*3.,3.),.125*k*fly,4,0.);
 body(ray,vec3(center*2.,2.),r*2.,3,-.22);
 float fade=S(1.24,1.72,p);
 vec3 c=film(result);
 vec3 col=depth<1.e5?c:1.-(1.-bg)*(1.-c);
 outColor=vec4(mix(bg,col,fade),1.);
}`;
const ocean=frag+`
uniform sampler2D base,earth;
#define sunDir normalize(vec3(.233*min(ar*1.23,1.),.18,.955))
float climb,run,dip,clockSea;
vec3 skyColor(vec3 r){
 float y=max(.0,r.y);
 float light=sat(dot(r,sunDir));
 vec3 sky=mix(vec3(1.28,1.64,1.95),vec3(.035,.36,.90),1.-exp(-y*6.));
 sky+=vec3(1.5,1.,.42)*pow(light,19.)+.68*vec3(1.,.72,.39)*pow(light,320.);
 sky+=vec3(4.,3.7,2.8)*S(.99943,.99968,light);
 return sky;
}
vec3 air(vec3 r){
 vec3 sky=skyColor(r);
 vec3 a=r*(2.3/max(.035,r.y+.018));
 float cloud=fb(a*vec3(.44,.8,1.25)+vec3(t*.023,0,0));
 sky=mix(sky,vec3(1.84,1.94,2.27),S(.49,.74,cloud)*S(.0,.1,r.y)*.69);
 return sky;
}
// Trochoidal surface. Evaluate horizontal displacement backwards before finding the crest.
vec3 swell(vec2 v,float k,vec2 dir,float steep){
 float a=k*dot(dir,v)-sqrt(9.81*k)*clockSea;
 return vec3(dir*cos(a),sin(a))*steep/k;
}
float waves(vec2 x){
 vec3 a=swell(x,1.15,vec2(.8,.6),.19)+swell(x,1.9,vec2(-.6,.8),.13);
 vec2 y=x-a.xy;
 float h=swell(y,1.15,vec2(.8,.6),.19).z+swell(y,1.9,vec2(-.6,.8),.13).z;
 h+=swell(y,4.7,vec2(.28,.96),.12).z+swell(y,9.8,vec2(-.97,.24),.083).z;
 return h;
}
float fine(vec2 x){
 vec3 z=vec3(x*vec2(5.3,12.),clockSea);
 return waves(x)+.026*n(z)+.009*n(z.yxz*2.8)+.004*n(z*6.);
}
vec3 sea(vec3 eye,vec3 r){
 float len=-eye.y/min(-.001,r.y);
 for(int i=0;i<5;i++){
  vec2 u=eye.xz+r.xz*len;
  len=mix(len,(waves(u)-eye.y)/r.y,.61);
 }
 vec2 x=eye.xz+r.xz*len;
 float e=.011+.004*len;
 float h=fine(x);
 vec3 normal=normalize(vec3(h-fine(x+vec2(e,0)),e,h-fine(x+vec2(0,e))));
 vec3 refl=reflect(r,normal);
 float f=.035+.72*pow(1.-sat(dot(normal,-r)),4.5);
 vec3 refr=refract(r,normal,.751);
 float through=fb(vec3(x+refr.xz*2.,clockSea*.17)*.73);
 vec3 c=mix(vec3(.004,.093,.167),vec3(.014,.78,.71),sat(.37+h*1.6+.96*(through-.45)));
 c*=.66+.37*normal.y;
 c=mix(c,skyColor(refl),f*.56);
 float spec=sat(dot(refl,sunDir));
 c+=vec3(4.,3.41,2.1)*(pow(spec,640.)+.19*pow(spec,60.));
 c+=S(.205,.29,h)*S(.4,.62,fb(vec3(x*8.,clockSea)))*vec3(.64,1.,1.12);
 return mix(c,vec3(.7,1.05,1.22),1.-exp(-len*.011));
}
// Intersect a curling sheet in cross section. Radius, opening and lip vary down the wave.
vec3 barrel(vec3 c,vec3 r,vec3 eye){
 float reach=S(4.57,5.035,p)*(1.-S(5.34,5.67,p));
 if(reach<=0.)return c;
 vec2 ctr=vec2(mix(-3.6,.19,reach),1.22+.08*sin(t));
 vec2 o=eye.xy-ctr;
 vec2 rd=r.xy;
 float b=dot(o,rd),a=dot(rd,rd);
 float delta=b*b-a*(dot(o,o)-1.39);
 if(delta<=0.||a<.0001)return c;
 float z=(-b+sqrt(delta))/a;
 if(z<=0.||z>15.||eye.y+z*r.y<.015)return c;
 vec3 hit=eye+r*z;
 // Re-intersect the undulating face rather than shading a perfectly circular wall.
 float change=.088*sin(hit.z*1.77-clockSea*1.3)+.09*(n(hit*3.2)-.5);
 z+=change/max(.35,sqrt(delta));
 hit=eye+r*z;
 vec2 radial=normalize(hit.xy-ctr);
 float theta=atan(radial.y,-radial.x);
 float rip=fb(vec3(hit*vec3(2.,4.,2.4)+vec3(.0,-clockSea,0.)));
 float edge=.94+1.72*reach-.25*(1.-S(.45,.98,ar))+.53*S(5.085,5.34,p)+.18*sin(hit.z*1.8-t)+.31*(rip-.5);
 float cut=edge-theta;
 // As the lip pitches out, the near side falls in a ragged curtain.
 float breaking=S(5.08,5.36,p)*(1.-S(5.4,5.61,p));
 if(breaking>0.&&r.x>.0){
  vec3 line=eye+r*(1.13/max(.11,r.x));
  float shreds=fb(line*vec3(.7,1.2,5.)+vec3(t,t*2.,0.));
  float lipY=1.52-1.66*breaking+.65*(shreds-.5);
  float drop=S(lipY-.25,lipY+.28,line.y)*(1.-S(1.14,1.72,line.y));
  float curtain=drop*S(.0,.42,breaking)*(1.-S(3.,11.,line.z-eye.z));
  c=mix(c,mix(vec3(.008,.38,.39),vec3(1.32,1.91,2.),S(.31,.68,shreds)),curtain);
 }
 if(theta< -1.57||theta>edge+.18||radial.x>.0&&radial.y<.0)return c;
 vec3 st=vec3(theta*3.8-clockSea*1.8,hit.z*3.3,clockSea*.38);
 float streak=fb(st*vec3(.58,3.8,1.)+rip*.88);
 float small=n(st*vec3(4.,22.,1.)+rip*3.);
 float thin=sat((radial.y+.48)*.7+.46*(rip-.5));
 vec3 wall=mix(vec3(.001,.048,.12),vec3(.035,1.32,1.07),thin*thin);
 wall*=.52+.86*streak+.27*(small-.5);
 vec3 norm=normalize(vec3(-radial+vec2(-radial.y,radial.x)*(streak-.5)*.64,.48*(small-.5)));
 float f=pow(1.-sat(dot(-r,norm)),3.);
 wall+=f*vec3(.31,.72,.82)+.6*pow(sat(dot(reflect(r,norm),sunDir)),32.);
 float froth=S(.28,.72,streak+.28*small-.12)*((1.-S(.0,.36,cut))+S(.44,1.,-radial.y));
 wall=mix(wall,vec3(1.67,2.31,2.51),sat(froth+.21*S(.69,.84,streak)));
 float spray=fb(hit*vec3(12.,18.,14.)+vec3(t,-t*2.6,t*.6));
 wall+=vec3(.58,.76,.8)*S(.39,.67,spray)*(1.-S(.0,.44,cut))*.86;
 wall+=vec3(.09,.24,.27)*pow(streak,2.);
 float cover=S(-1.57,-.68,theta+.13*(rip-.5))*S(-.14,.08,cut+.18*(small-.5))*S(.0,.32,hit.y)*(1.-S(6.,15.,z));
 return mix(c,wall,cover*S(.0,.18,reach));
}
vec3 weather(vec3 r,vec3 eye,vec3 c){
 float amount=1.-S(4.1,4.62,p);
 if(amount<=.0)return c;
 float rayLight=pow(sat(dot(r,sunDir)),12.);
 float layer=(4.18-p)*6.;
 float jitter=.4+.14*rnd(gl_FragCoord.xy);
 int total=level<.75?6:11;
 for(int i=0;i<11;i++){
  if(i>=total)break;
  float z=(float(total-i)+jitter)*10./float(total);
  vec3 v=vec3(eye.x*.3,layer,clockSea*.12+p*6.)+r*z;
  float g=fb(v*vec3(.59,1.24,.64)+.28*fb(v*1.5));
  float k=S(.47,.75,g-.105*abs(v.y))*.69*amount;
  vec3 color=mix(vec3(.22,.43,.69),vec3(1.58,1.81,2.05),sat(.54+v.y*.26+.26*n(v*3.)));
  c=mix(c,color+rayLight*vec3(1.1,.69,.25),k);
 }
 return c;
}
float caustic(vec2 x){
 vec3 v=vec3(x,t*.34);
 float a=n(v*1.76)+.36*n(v*3.);
 return pow(sat(1.-abs(a-.68)*5.),3.);
}
vec3 underwater(vec3 r,vec3 eye){
 float down=S(5.5,6.61,p);
 float light=exp(-2.6*down);
 vec3 c=mix(vec3(.007,.13,.21),vec3(.025,.94,1.14),sat(.48+r.y+light*.18));
 vec2 origin=vec2(.19*min(1.,ar),.74);
 vec2 xy=r.xy/max(.1,r.z);
 float beam=(xy.x-origin.x)/max(.12,origin.y-xy.y);
 float rays=fb(vec3(beam*8.+.55*n(r*4.+t*.18),t*.15,xy.y*.63));
 float sunbeam=pow(sat(dot(r,normalize(vec3(origin,1.)))),32.);
 c+=vec3(.48,1.,.98)*(pow(rays,3.)*1.93+sunbeam*1.7);
 if(r.y>.015){
  vec2 u=eye.xz+r.xz*(1.+down*3.)/r.y;
  float h=fine(u);
  float f=abs(fine(u+vec2(.05,0))-h)*31.;
  c+=vec3(.45,1.15,1.05)*S(.01,.31,r.y)*(f+.4*h+sunbeam)*(1.-down*.65);
 }
 if(r.y<-.035){
  vec2 floorPos=eye.xz-r.xz*(2.8-down)/r.y;
  float l=caustic(floorPos)+.48*caustic(floorPos*1.3);
  vec3 rock=vec3(.025,.38,.43)*(.54+fb(vec3(floorPos,.4))+1.75*l);
  c=mix(c,rock,S(.035,.55,-r.y));
 }
 // Bubbles rise at different rates and bend the light at their edge.
 for(int i=0;i<4;i++){
  float fi=float(i);
  vec2 u=xy*(6.+fi*10.)+vec2(.14*sin(t+xy.y*4.),-t*(.39+fi*.17)+p*2.);
  vec2 id=floor(u);
  float h=rnd(id+fi);
  vec2 off=fract(u)-.24-.52*vec2(h,rnd(id+42.));
  float radius=.016+.117*pow(h,8.);
  float b=length(off)/radius;
  if(b<1.&&h>.46)c+=vec3(.55,.88,1.)*(.53*pow(b,6.)+.94*exp(-12.*length(off/radius-vec2(-.3,.53))));
 }
 return c*(.18+.9*light)*(1.-.8*S(6.2,7.,p));
}
void main(){
 vec2 q=pixel();
 float pitch=.37*(1.-S(3.55,3.98,p))+mix(.195,.018,S(4.,4.79,p))-.098*S(5.68,6.17,p);
 vec3 r=normalize(vec3(q-look*.075-vec2(.0,pitch),1.));
 r.xy=rot(-.052*sin(p*4.)-.025*look.x)*r.xy;
 dip=S(5.48,5.69,p);
 clockSea=t*.74+p*2.;
 vec3 eye=vec3(.08*sin(t*.43)+look.x*.15,.49+24.*(1.-S(3.68,4.73,p))+.034*cos(t),t*1.36+p*17.);
 vec3 c=vec3(0.);
 if(dip<1.){
  c=r.y<-.0001?sea(eye,r):air(r);
  c=barrel(c,r,eye);
  c=weather(r,eye,c);
 }
 if(dip>.0){
  vec3 deep=underwater(r,eye);
  float line=q.y+.66-1.32*dip+.055*waves(vec2(q.x*18.,clockSea));
  c=mix(deep,c,S(-.065,.065,line));
 }
 vec3 tone=film(c);
 if(p<3.94){
  // Match a veil of high-altitude moisture to the edge of the globe.
  vec3 planet=texture(earth,gl_FragCoord.xy/res).rgb;
  float veil=S(3.44,3.81,p)*(1.-S(3.81,3.94,p));
  vec3 haze=mix(vec3(.24,.47,.76),vec3(.78,.89,.96),fb(r*7.+p*3.));
  tone=mix(mix(planet,tone,S(3.58,3.94,p)),haze,veil*.77);
 }
 if(p>6.34){
  float enter=S(7.,8.,p);
  float radius=min(ar,1.)*(.005+.276*S(6.34,7.05,p))+3.*pow(enter,3.);
  vec2 d=(q-look*.032*(1.-enter))/radius;
  float b=length(d);
  float f=S(6.34,6.74,p);
  if(b<1.){
   vec3 normal=vec3(d,sqrt(1.-b*b));
   vec2 uv=mix(.5+d*.49*vec2(min(1.,1./ar),min(1.,ar))*(1.-b*b*.26),gl_FragCoord.xy/res,enter);
   vec3 soul=texture(base,uv).rgb;
   float rim=pow(1.-normal.z,2.);
   float glint=pow(sat(dot(normal,normalize(vec3(-.435,.7,.55)))),92.);
   soul+=(1.-enter)*(vec3(.37,.84,1.)*(rim+.11*normal.y*normal.y)+vec3(1.,.96,.81)*glint);
   tone=mix(tone,soul,f);
  }else tone+=vec3(.035,.24,.32)*exp(-7.*(b-1.))*f;
 }
 outColor=vec4(tone,1.);
}`;
// Wind carries beads off the breaking lip; particles follow ballistic arcs.
const mistVertex=common+`
out float alpha;
void main(){
 float id=float(gl_VertexID);
 vec3 seed=vec3(rnd(vec2(id,1.)),rnd(vec2(id,2.)),rnd(vec2(id,3.)));
 float age=fract(seed.x+t*(.58+.43*seed.z)+p*3.);
 float reach=S(4.57,5.035,p)*(1.-S(5.34,5.67,p));
 float z=.42+10.*seed.y;
 float lip=.94+1.72*reach-.25*(1.-S(.45,.98,ar))+.53*S(5.085,5.34,p)+.18*sin((z+t*1.36+p*17.)*1.8-t);
 vec2 pos=vec2(mix(-3.6,.19,reach),1.22+.08*sin(t))+1.18*vec2(-cos(lip),sin(lip));
 pos+=vec2(.56+seed.z*.48,seed.z*1.64-2.5*age)*age;
 pos-=vec2(.08*sin(t*.43)+look.x*.15,.49+24.*(1.-S(3.68,4.73,p))+.034*cos(t));
 vec2 q=rot(.052*sin(p*4.)+.025*look.x)*pos/z+look*.075+vec2(0.,mix(.235,.018,S(4.,4.79,p)));
 gl_Position=vec4(2.*q/vec2(ar,1.),0.,1.);
 gl_PointSize=clamp((.45+seed.x*1.48)*res.y/(340.*z),1.,10.);
 alpha=reach*sin(PI*age)*.56*(1.-S(5.34,5.55,p));
}`;
const mistFrag=`#version 300 es
precision highp float;
in float alpha;
out vec4 color;
void main(){color=vec4(vec3(.74,.95,1.),alpha*(1.-smoothstep(.04,.5,length(gl_PointCoord-.5))));}`;
