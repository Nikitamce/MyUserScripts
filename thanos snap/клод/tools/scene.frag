#version 300 es
precision highp float; out vec4 o; uniform vec2 R; uniform int MODE;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float n3(vec3 p){float k=floor(p.z),f=fract(p.z);f=f*f*(3.-2.*f);return mix(n(p.xy+k*17.3),n(p.xy+(k+1.)*17.3),f);}
float sm(float a,float b,float k){float q=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,q)-k*q*(1.-q);}
float cone(vec3 p,vec3 a,vec3 b,float r,float s){vec3 q=p-a,d=b-a;float t=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*t)-mix(r,s,t);}
float ell(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/b;}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float tor(vec3 p,vec3 c,vec3 ax,float R0,float r){p-=c;ax=normalize(ax);float y=dot(p,ax);return length(vec2(length(p-ax*y)-R0,y))-r;}
// materials: 1 fabric 2 teal panel 3 amber 4 dark rubber 5 visor 6 metal 7 lamp
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
const vec3 LS=vec3(-.235,1.43,0.),LE=vec3(-.40,1.16,.03),LH=vec3(-.43,.90,-.07);
const vec3 RS=vec3(.235,1.43,0.),RE=vec3(.43,1.19,-.05),RH=vec3(.40,1.36,-.29);
float folds(vec3 p){return (n3(p*vec3(9.,30.,9.)+n3(p*6.)*3.)-.5)*.011+(n3(p*vec3(30.,80.,30.))-.5)*.004;}
vec2 fig(vec3 p){
 float f=folds(p);
 float b=ell(p-vec3(0,1.28,0),vec3(.235,.29,.165));
 b=sm(b,ell(p-vec3(0,1.0,0),vec3(.19,.17,.15)),.09);
 b=sm(b,cone(p,vec3(-.1,.95,0),vec3(-.15,.53,-.03),.115,.085),.06);
 b=sm(b,cone(p,vec3(.1,.95,0),vec3(.16,.53,.0),.115,.085),.06);
 b=sm(b,cone(p,vec3(-.15,.53,-.03),vec3(-.16,.18,.02),.083,.072),.03);
 b=sm(b,cone(p,vec3(.16,.53,0),vec3(.19,.18,.05),.083,.072),.03);
 b=sm(b,cone(p,LS,LE,.086,.068),.05);b=sm(b,cone(p,LE,LH,.068,.056),.02);
 b=sm(b,cone(p,RS,RE,.086,.068),.05);b=sm(b,cone(p,RE,RH,.068,.056),.02);
 vec2 r=vec2(b+f,1.);
 // chest plate, shoulder, knee panels
 float pl=max(abs(ell(p-vec3(0,1.3,-.012),vec3(.235,.25,.18)))-.008,-p.z*-1.+.04);
 pl=max(pl,box(p-vec3(0,1.31,-.1),vec3(.155,.125,.2),.04));r=U(r,vec2(pl,2.));
 r=U(r,vec2(box(p-vec3(0,1.27,-.185),vec3(.075,.05,.03),.012),4.));
 r=U(r,vec2(length(p-vec3(-.035,1.285,-.213))-.011,7.));r=U(r,vec2(length(p-vec3(0,1.285,-.213))-.008,3.));
 r=U(r,vec2(box(p-vec3(.03,1.255,-.212),vec3(.022,.007,.008),.003),6.));
 for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec3 S=i==0?LS:RS;
  r=U(r,vec2(max(ell(p-S-vec3(s*.022,.012,0),vec3(.108,.1,.108)),-(p.y-S.y+.02-s*(p.x-S.x)*-.25)),2.));
  vec3 K=i==0?vec3(-.152,.53,-.1):vec3(.162,.53,-.07);r=U(r,vec2(ell(p-K,vec3(.064,.085,.035)),2.));
  vec3 A=i==0?vec3(-.16,.18,.02):vec3(.19,.18,.05);
  r=U(r,vec2(cone(p,A+vec3(0,.05,0),A+vec3(0,-.07,0),.088,.085),4.));
  float ft=sm(ell(p-A+vec3(-s*.015,.105,.085),vec3(.082,.07,.165)),box(p-A+vec3(0,.12,.0),vec3(.075,.05,.09),.03),.04);ft=max(ft,-(p.y-.012));r=U(r,vec2(ft,4.));
  r=U(r,vec2(tor(p,A+vec3(0,.065,0),vec3(0,1,0),.085,.012),6.));
  vec3 E=i==0?LE:RE,H=i==0?LH:RH,d=normalize(H-E);
  r=U(r,vec2(tor(p,H-d*.03,d,.055,.013),6.));r=U(r,vec2(tor(p,mix(S,E,.55),E-S,.075,.011),3.));
  // hand
  vec3 up=i==0?vec3(0,0,-1):normalize(vec3(-.35,.2,-1.));vec3 sd=normalize(cross(d,up));vec3 P=H+d*.045;
  float g=cone(p,H,P,.042,.045);
  for(int k=0;k<4;k++){float q=(float(k)-1.5)*.023;vec3 a=P+sd*q+d*.015;vec3 m=a+d*.045+up*.008;vec3 e=m+d*.03+up*.025;g=sm(g,min(cone(p,a,m,.0145,.0135),cone(p,m,e,.0135,.011)),.012);}
  vec3 th=P-sd*.04*s;g=sm(g,cone(p,th-d*.01,th+d*.035-sd*.02*s+up*.02,.017,.013),.014);r=U(r,vec2(g,4.));
  r=U(r,vec2(cone(p,vec3(s*.13,1.53,-.04),vec3(s*.15,1.12,-.155),.014,.014),4.));
 }
 r=U(r,vec2(tor(p*vec3(1,1,1.2),vec3(0,1.04,0),vec3(0,1,0),.188,.02),4.));
 r=U(r,vec2(box(p-vec3(0,1.04,-.17),vec3(.035,.026,.02),.008),6.));
 r=U(r,vec2(box(p-vec3(-.155,1.0,-.1),vec3(.042,.055,.04),.014),3.));r=U(r,vec2(box(p-vec3(.15,1.0,-.1),vec3(.038,.05,.04),.014),2.));
 r=U(r,vec2(box(p-vec3(0,1.33,.22),vec3(.2,.25,.1),.05),2.));
 r=U(r,vec2(cone(p,vec3(.17,1.55,.22),vec3(.17,1.86,.22),.006,.003),4.));r=U(r,vec2(length(p-vec3(.17,1.87,.22))-.012,7.));
 r=U(r,vec2(tor(p,vec3(0,1.55,0),vec3(0,1,.12),.125,.024),6.));
 vec3 q=p-vec3(0,1.71,-.01);q.xz=mat2(.94,.34,-.34,.94)*q.xz;q.yz=mat2(.985,-.17,.17,.985)*q.yz;
 float he=ell(q,vec3(.158,.17,.17));
 float cut=ell(q-vec3(0,-.005,-.13),vec3(.128,.108,.12));
 r=U(r,vec2(max(he,-cut),1.5));r=U(r,vec2(ell(q-vec3(0,-.004,-.025),vec3(.126,.108,.142)),5.));
 r=U(r,vec2(max(max(abs(q.x)-.014,abs(he-.002)-.006),-cut+.004),3.));
 r=U(r,vec2(cone(q,vec3(-.168,0,.0),vec3(.168,0,.0),.045,.045),4.));
 r=U(r,vec2(box(q-vec3(-.166,.06,-.045),vec3(.016,.018,.03),.007),7.));
 return r;}
vec3 N(vec3 p){vec2 e=vec2(.0008,0);return normalize(vec3(fig(p+e.xyy).x-fig(p-e.xyy).x,fig(p+e.yxy).x-fig(p-e.yxy).x,fig(p+e.yyx).x-fig(p-e.yyx).x));}
float sh(vec3 p,vec3 l,float k){float t=.02,r=1.;for(int i=0;i<48;i++){float d=fig(p+l*t).x;r=min(r,k*d/t);t+=clamp(d,.01,.12);if(r<.01||t>4.)break;}return clamp(r,0.,1.);}
const vec3 L=normalize(vec3(-.75,.52,.35)); // warm rim sun
const vec3 K=normalize(vec3(-.6,.65,-.75));
vec3 sky(vec3 d){float y=d.y;vec3 c=mix(vec3(.62,.47,.37),vec3(.10,.145,.19),smoothstep(-.02,.42,y));
 float s=distance(d.xy/d.z,vec2(-.34,.17));c+=vec3(1.,.72,.45)*(.34*exp(-s*5.)+.9*smoothstep(.085,.08,s)*(.75+.25*fb(d.xy*40.)));
 c+=(fb(vec2(d.x*3.,d.y*13.)+4.)-.5)*.13*smoothstep(0.,.15,y);
 for(int i=0;i<4;i++){float k=float(i);float H=.125-.034*k+(fb(vec2(d.x*(3.+k*2.)+k*9.+3.,k))-.5)*(.19-.03*k);c=mix(c,mix(vec3(.50,.40,.34),vec3(.15,.145,.15),k/3.)+.08*smoothstep(.1,-.02,y-H+.05),smoothstep(.0015,-.0015,y-H));}
 return c;}
vec3 ren(vec2 fc,out float m){vec2 u=(fc-.5*R)/R.y;vec3 ro=vec3(0,1.02,-4.6),rd=normalize(vec3(u.x,u.y-.016,2.08));m=0.;
 vec3 c;float tg=rd.y<0.?-ro.y/rd.y:1e5;
 if(MODE!=1){float t=3.6;vec2 q;bool hit=false;for(int i=0;i<160;i++){q=fig(ro+rd*t);if(q.x<.0006){hit=true;break;}t+=q.x*.7;if(t>5.8)break;}
  if(hit&&t<tg){m=1.;vec3 p=ro+rd*t,nn=N(p);float id=q.y;vec3 al=vec3(.62,.58,.51);float sp=.15,gl=18.;
   if(id>1.9)al=vec3(.055,.20,.215),sp=.4,gl=40.;if(id>2.9)al=vec3(.74,.31,.055),sp=.3;if(id>3.9)al=vec3(.045,.045,.05),sp=.35,gl=25.;
   if(id>5.5)al=vec3(.33,.32,.30),sp=1.1,gl=60.;
   if(id<1.9){float seam=smoothstep(.004,.0015,abs(p.x+.0)*step(p.y,1.2)+step(1.2,p.y));al*=1.-.4*seam;if(id<1.2){al*=.9+.1*sin(p.x*900.)*sin(p.y*900.);} }
   float dirt=fb(p.xy*9.+p.z*5.);al*=mix(1.,.55,smoothstep(.45,.75,dirt)*.7);al=mix(al,vec3(.30,.22,.16),smoothstep(.75,.0,p.y)*.55*(.4+dirt));
   float ao=1.;for(int i=1;i<5;i++){float d=.03*float(i);ao-=(d-fig(p+nn*d).x)*2.3/float(i);}ao=clamp(ao,.12,1.);
   float fr=pow(1.-max(dot(nn,-rd),0.),4.);
   c=al*(vec3(2.1,1.55,1.05)*max(dot(nn,K),0.)*sh(p+nn*.004,K,10.)+vec3(3.,2.,1.2)*max(dot(nn,L),0.)*sh(p+nn*.004,L,14.)+vec3(.34,.42,.50)*(.5+.5*nn.y)*ao+vec3(.34,.24,.17)*(.5-.5*nn.y)*ao+vec3(.22,.36,.48)*max(dot(nn,normalize(vec3(.9,.2,-.1))),0.)*ao);
   vec3 hh=normalize(K-rd);c+=sp*vec3(1.,.8,.6)*pow(max(dot(nn,hh),0.),gl)*ao+fr*.28*ao*sky(normalize(vec3(reflect(rd,nn).xy,1.)));
   if(id>4.5&&id<5.5){vec3 r=reflect(rd,nn);float y=r.y;c=mix(vec3(.035,.035,.045),vec3(.55,.30,.13),smoothstep(-.1,.02,y)*smoothstep(.8,.05,y));c*=.55+.5*fb(r.xy*3.);c+=vec3(1.5,1.,.55)*smoothstep(.965,.985,dot(r,K));c+=vec3(.25,.5,.65)*smoothstep(.93,.96,dot(r,normalize(vec3(.8,.35,-.5))))*.5;c+=fr*vec3(.5,.45,.4);}
   if(id>6.5)c=vec3(1.4,1.1,.65);
  }}
 if(m<.5){if(tg<200.){vec3 p=ro+rd*tg;float g=fb(p.xz*2.5),g2=fb(p.xz*vec2(5.,22.));c=mix(vec3(.17,.125,.095),vec3(.34,.25,.185),g*.7+g2*.35);c*=.72+.6*n(p.xz*46.)*exp(-tg*.12);
    float st=smoothstep(.73,.76,n(p.xz*9.+3.));c=mix(c,vec3(.10,.085,.075),st*.7*exp(-tg*.07));
    if(MODE!=1&&length(p.xz)<4.)c*=mix(.34,1.,sh(p+vec3(0,.004,0),normalize(vec3(-.75,.52,.35)),7.))*mix(1.,.45,exp(-9.*length((p.xz-vec2(.02,-.02))*vec2(1.,1.4))));
    c=mix(c,vec3(.50,.385,.31),1.-exp(-max(tg-3.,0.)*.03));}
  else c=sky(rd);}
 c*=1.-.35*dot(u,u);c=c/(1.+c*.28);c=pow(max(c,0.),vec3(.86));c=mix(c,c*c*(3.-2.*c),.45);return c;}
void main(){vec3 s=vec3(0);float a=0.,m;for(int i=0;i<4;i++){s+=ren(gl_FragCoord.xy+vec2(float(i%2),float(i/2))*.5-.25,m);a+=m;}
 s*=.25;a*=.25;o=vec4(MODE==2?vec3(a):sqrt(s*s),1);}
