"""Синтез гула возвращения: h1..h3 (6.8 с, одна фигура) и l1..l3 (11 с, группа).
Запуск: python hums.py h  и  python hums.py l. Нужны numpy и ffmpeg."""
import subprocess,sys
from pathlib import Path
import numpy as np
KIND=sys.argv[1] if len(sys.argv)>1 else "h"
R=44100;DL=10.2;RL={"h":6.8,"l":11.0}[KIND];TL=1.6;OUT=Path(__file__).resolve().parent.parent/"assets/sounds"
tm=lambda s:np.arange(int(s*R))/R
ss=lambda a,b,x:(lambda u:u*u*(3-2*u))(np.clip((np.asarray(x,float)-a)/(b-a),0,1))
def sl(s,rate,rng,n=None):           # smooth random 0..1
    n=n or int(s*R);k=max(5,int(s*rate)+4);p=rng.random(k);x=np.linspace(0,k-1.001,n);i=x.astype(int);f=x-i;f=f*f*(3-2*f);return p[i]*(1-f)+p[i+1]*f
def turb(s,rng,rate=.6,n=None,o=5):   # natural multi-scale gustiness, mean ~.5
    a=0;w=0
    for k in range(o):g=.62**k;a=a+g*sl(s,rate*2.1**k,rng,n);w+=g
    return np.clip((a/w-.5)*1.7+.5,0.02,1.2)
def spec(s,G,rng,corr=.35):           # noise painted in time-frequency; G(f,t)->amplitude
    nf,h=2048,512;n=int(s*R);K=n//h+5;f=np.fft.rfftfreq(nf,1/R)[:,None]+1;t=(np.arange(K)*h/R)[None,:];M=G(f,t);w=np.hanning(nf+1)[:-1]
    c=rng.standard_normal(n+nf*3);o=[]
    for _ in(0,1):
        x=c*np.sqrt(corr)+rng.standard_normal(n+nf*3)*np.sqrt(1-corr);fr=np.stack([x[i*h:i*h+nf] for i in range(K)],1)*w[:,None]
        y=np.fft.irfft(np.fft.rfft(fr,axis=0)*M,axis=0)*w[:,None];z=np.zeros(K*h+nf)
        for i in range(K):z[i*h:i*h+nf]+=y[:,i]
        o.append(z[nf//2:nf//2+n])
    return np.array(o)
def lg(f,c,w):return np.exp(-(np.log2(f/c)/w)**2)
def at(v,s):                          # sample-rate curve -> lookup for spec frames
    return lambda t:np.interp(t,np.linspace(0,s,len(v)),v)
def U(x):return x/(np.sqrt((x**2).mean())+1e-9)
def eq(x,lo=30,hi=9000,sl_=1.2):
    n=x.shape[-1];f=np.fft.rfftfreq(n,1/R)+1e-3;g=1/np.sqrt(1+(lo/f)**4)/np.sqrt(1+(f/hi)**(2*sl_*2));return np.fft.irfft(np.fft.rfft(x)*g,n)
def conv(x,h):
    m=1<<int(np.ceil(np.log2(x.shape[-1]+len(h))));return np.fft.irfft(np.fft.rfft(x,m)*np.fft.rfft(h,m),m)[:x.shape[-1]]
def room(d,rng,sec,wet,hi=3500,lo=150,pre=.015):
    o=[]
    for c in d:
        t=tm(sec);h=eq(rng.standard_normal(len(t))*np.exp(-t*6.9/sec),lo,hi);h=.6*h+.4*eq(rng.standard_normal(len(t))*np.exp(-t*14/sec),lo,hi*1.8);h*=np.minimum(1,t/.006);h/=np.sqrt((h**2).sum());o.append(c+wet*conv(c,np.r_[np.zeros(int(pre*R)),h]))
    return np.array(o)
def put(d,x,a,g=1,p=0):
    i=int(a*R)
    if i<0:x=x[-i:];i=0
    n=min(len(x),d.shape[1]-i)
    if n>0:d[0,i:i+n]+=x[:n]*g*np.sqrt(.5-.5*p);d[1,i:i+n]+=x[:n]*g*np.sqrt(.5+.5*p)
def bank(rng,c,spread,tau,q=.5,n=220,att=.0006):   # noisy micro-impacts, no sine beeps
    B=[]
    for _ in range(n):
        ta=np.exp(rng.normal(np.log(tau),.45));L=int(R*(ta*7+.004));t=np.arange(L)/R;x=rng.standard_normal(L)*np.exp(-t/ta)*(1-np.exp(-t/att));f=np.fft.rfftfreq(L,1/R)+1;fc=c*2**rng.normal(0,spread)
        x=np.fft.irfft(np.fft.rfft(x)*lg(f,fc,q),L);x*=np.minimum(1,np.arange(L)[::-1]/30);B.append(x/np.sqrt((x**2).sum()+1e-12))
    return B
def cloud(s,N,dens,B,rng,tail=2.2,pan=None,wid=.8,pick=None):
    d=np.zeros((2,int(s*R)));u=np.linspace(0,s,4000);c=np.cumsum(np.maximum(dens(u),0));T=np.interp(rng.random(N)*c[-1],c,u);g=rng.random(N)**tail+.06
    for a,k in zip(T,g):
        p=np.clip((pan(a) if pan else 0)+rng.uniform(-wid,wid)*(1 if not callable(wid) else 1),-.95,.95);j=rng.integers(len(B)) if pick is None else min(len(B)-1,max(0,int(pick(a)*len(B)+rng.normal(0,12))));put(d,B[j],a,k,p)
    return d
def rot(d,p):return np.array([d[0]*np.sqrt(np.clip(.5-.5*p,0,1)),d[1]*np.sqrt(np.clip(.5+.5*p,0,1))])*1.4
def thump(s,f0,f1,dec,k=9):
    t=tm(s);return np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*k))/R)*np.exp(-t*dec)*(1-np.exp(-t*140))
def arc(t,pk=2.6,a=.35,end=DL):return ss(0,a,t)*(.55+.45*ss(.2,pk,t))*(1-ss(end*.56,end*.995,t))**1.15
def rise(t,p=2.,end=RL,fl=.07):u=np.clip(t/end,0,1);return (fl+(1-fl)*u**p)*ss(0,.25,t)
def cutoff(t,rel=18):return np.where(t>RL,np.exp(-(t-RL)*rel),1)
ramp=lambda t,a,b,T=RL,p=1:a*(b/a)**(np.clip(t/T,0,1)**p)

def air(rng,s,c,w,tb,env,tilt=0,corr=.35):
    c_=c if callable(c) else(lambda t:c);e=at(tb,s);return U(spec(s,lambda f,t:lg(f,c_(t)*(.72+.56*e(t)),w)*(f/1000)**tilt*(.18+e(t)**1.5)*env(t),rng,corr))
SR=RL+TL
def rair(rng,c0,c1,w,p=2,tr=.8,rel=18,cp=1.3,corr=.35):
    return U(spec(SR,(lambda e:lambda f,t:lg(f,ramp(t,c0,c1,RL,cp),w)*(.45+.75*e(t))*rise(t,p)*cutoff(t,rel))(at(turb(SR,rng,tr),SR)),rng,corr))
def hum(v,rng):
    t=tm(SR);d=np.zeros((2,len(t)));A=rise(t,1.5,RL,.10)*np.where(t>RL,np.exp(-(t-RL)*2.3),1);gl=2**(-(1-np.clip(t/RL,0,1))**1.5*(1. if v!=3 else .6));op=ss(0,RL,t)
    ch={1:(110,164.8,220,277.2,329.6,440),2:(110,164.8,220,277.2,329.6),3:(55,110,164.8,220,277.2),4:(110,164.8,220,277.2,329.6,440,554.4),5:(73.4,110,146.8,220,293.7,370)}[v]
    for j,f in enumerate(ch):
        for e in(-1.1,-.4,.35,1.2) if v in(2,4) else(-.5,.45):
            vb=1+.0022*np.sin(2*np.pi*(4.3+rng.random())*t+rng.random()*6)*op;ph=2*np.pi*np.cumsum(f*gl*vb*2**(e*3.2/1200*2))/R+rng.random()*6
            br={1:.45,2:.85,3:.5,4:.9,5:.8}[v];y=sum(np.sin(k*ph)*np.exp(-(k-1)*(1.9-1.45*op)*(1.15-br*.75))/k for k in range(1,10 if v!=1 else 6));p=np.clip(e*.7+rng.uniform(-.15,.15),-.9,.9);g=1/(1+.22*j);d+=np.array([y*np.sqrt(.5-.5*p),y*np.sqrt(.5+.5*p)])*g
    if v==2:
        n=d.shape[1];f=np.fft.rfftfreq(n,1/R)+1;F=lambda a:np.fft.irfft(np.fft.rfft(d)*(sum(w*lg(f,c,.3) for c,w in a)+.08),n);o=F(((360,1),(800,.5),(2300,.2)));a=F(((680,1),(1100,.9),(2500,.35)));d=o*(1-op)+a*op
    if v==5:
        pu=.5+.5*np.cos(2*np.pi*np.cumsum(ramp(t,1.2,7,RL,1.2))/R);d*=1-.55*(1-pu)*(1-ss(RL-.5,RL,t))*(t<RL)
    d=U(d)*A;d+=.10*rair(rng,500,2200,.9,2.2)
    put(d,thump(1.5,72,ch[0] if ch[0]<80 else 55,3.2),RL,{1:.5,2:.35,3:1.3,4:.6,5:1.2}[v]);return eq(room(d,rng,2.6,.55,2600),30,{1:3000,2:3600,3:1800,4:4600,5:3800}[v])
for v in(1,2,3):
    d=hum(v,np.random.default_rng(7000+v*17+3));L=d.shape[1];t=np.arange(L)/R;d=d*np.clip((t[-1]-t)/.25,0,1)
    F=np.fft.rfftfreq(L,1/R)+1;wt=1/np.sqrt(1+(90/F)**4)*(1+.7*ss(1000,3000,F));x=np.fft.irfft(np.fft.rfft(d)*wt,L);h=int(.4*R);b=np.array([np.sqrt((x[:,i:i+h]**2).mean()) for i in range(0,L-h,h//2)]);d*=.13/np.sort(b)[-max(3,len(b)//3):].mean();pk0=abs(d).max();d=np.where(abs(d)>.6,np.sign(d)*(.6+.33*np.tanh((abs(d)-.6)/.33)),d)
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(R),'-ac','2','-i','-','-b:a','160k',str(OUT/f'{KIND}{v}.mp3')],input=(d.T*32767).astype('<i2').tobytes(),check=True)
