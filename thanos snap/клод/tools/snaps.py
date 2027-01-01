"""Синтез пяти щелчков (s1..s5). Нужны numpy и ffmpeg."""
import subprocess
from pathlib import Path
import numpy as np
OUT=Path(__file__).resolve().parent.parent/"assets/sounds"
R=44100
def N(s,rng):return rng.standard_normal(int(s*R))
def bp(x,a,b,soft=.35):
    n=len(x);F=np.fft.rfftfreq(n,1/R)+1e-6;l=np.log2(F)
    g=1/(1+np.exp(-(l-np.log2(a))/soft*3))*1/(1+np.exp((l-np.log2(b))/soft*3));return np.fft.irfft(np.fft.rfft(x)*g,n)
def T(s):return np.arange(int(s*R))/R
def lfo(s,rate,rng,lo=0,hi=1):
    k=max(4,int(s*rate)+3);p=rng.random(k);x=np.linspace(0,k-1,int(s*R));i=np.minimum(x.astype(int),k-2);f=x-i;f=f*f*(3-2*f);return lo+(hi-lo)*(p[i]*(1-f)+p[i+1]*f)
def conv(x,h):
    n=len(x)+len(h);m=1<<int(np.ceil(np.log2(n)));return np.fft.irfft(np.fft.rfft(x,m)*np.fft.rfft(h,m),m)[:len(x)]
def rev(st,sec,wet,rng,a=200,b=6000,pre=.012):
    o=[]
    for c in st:
        h=bp(N(sec,rng),a,b)*np.exp(-T(sec)*6.9/sec);h=np.r_[np.zeros(int(pre*R)),h];h/=np.sqrt((h**2).sum());o.append(c+wet*conv(c,h))
    return np.array(o)
def put(d,x,at,g=1,pan=0):
    i=int(at*R);
    if i<0 or i>=d.shape[1]:return
    n=min(len(x),d.shape[1]-i);d[0,i:i+n]+=x[:n]*g*np.sqrt(.5-.5*pan);d[1,i:i+n]+=x[:n]*g*np.sqrt(.5+.5*pan)
def snap(rng,L,tone=1.):
    d=np.zeros((2,int(L*R)))
    s=bp(N(.05,rng),2500,9000)*np.linspace(0,1,int(.05*R))**2;put(d,s,0,.10)   # skin friction
    t=T(.12)
    for at,g in((.046,1),(.0495,.55)):
        b=bp(N(.12,rng),1300*tone,5200*tone)*np.exp(-t*190);b/=abs(b).max();put(d,b,at,g,rng.uniform(-.1,.1))
        r=sum(a*np.sin(2*np.pi*f*tone*t+rng.random()*6)*np.exp(-t*q) for f,a,q in((1050,.5,75),(1920,.45,95),(2850,.3,130)));put(d,r*np.minimum(1,t*3000),at,g*.55)
    return d
def sub(L,f0,f1,k,q):
    t=T(L);f=f1+(f0-f1)*np.exp(-t*k);return np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-t*q)*np.minimum(1,t*250)
def st(s,rng,a,b):return np.array([bp(N(s,rng),a,b) for _ in(0,1)])
def unit(x):return x/np.sqrt((x**2).mean()+1e-12)
def make(i):
    rng=np.random.default_rng(i+7)
    if i==1:d=rev(snap(rng,1.1),.35,.5,rng,300,8000,.004)
    if i==2:d=rev(snap(rng,3.6),3.2,1.1,rng,250,5000,.03)
    if i==3:
        d=snap(rng,3.);put(d,sub(2.6,105,31,7,1.7),.046,1.0);put(d,bp(N(1.2,rng),60,420)*np.exp(-T(1.2)*5),.046,2.2);d=rev(d,2.2,.45,rng,80,1600,.02)
    if i==4:
        d=snap(rng,3.,1.15);t=T(2.9)
        for k,f in enumerate((812,1377,2210,3163,4471,5890)):
            for e,p in((-1.3,-.5),(1.7,.5)):put(d,np.sin(2*np.pi*(f+e)*t)*np.exp(-t*(2.2+k*1.1))*np.minimum(1,t*900),.048,.20/(1+k*.45),p)
        d=rev(d,1.8,.5,rng,400,8000)
    if i==5:
        d=snap(rng,4.2);put(d,sub(3.8,64,24,2.2,1.0),.05,.9);t=T(4.1);w=st(4.1,rng,90,900)
        d[:,-w.shape[1]:]+=unit(w)*.16*np.exp(-t*1.3)*np.minimum(1,t*7)
        put(d,np.sin(2*np.pi*3350*t)*np.minimum(1,t*1.5)*np.exp(-t*1.1),.05,.05);d=rev(d,3.5,.7,rng,150,2500,.05)
    n=d.shape[1];d*=np.clip((n-np.arange(n))/(.25*R),0,1);return d/abs(d).max()*.89
for i in range(1,6):
    d=make(i);subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(R),'-ac','2','-i','-','-b:a','112k',str(OUT/f's{i}.mp3')],input=(np.clip(d,-1,1).T*32767).astype('<i2').tobytes(),check=True)
