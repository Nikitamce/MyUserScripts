const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
// Рендер сцены с космонавтом (программно, без видеокарты). Запуск: node render_scene.js 2560 1440. Нужен playwright.
const OUT=path.join(__dirname,'..','assets','images');const[W,H]=process.argv.slice(2).map(Number);
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage();p.on('console',m=>console.log(m.text()));
p.setDefaultTimeout(0);
for(const[mode,nm]of[[0,'full'],[1,'clean'],[2,'mask']]){const d=await p.evaluate(async([fs,W,H,mode])=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('webgl2',{preserveDrawingBuffer:true});const P=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,`#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID==1?3:-1,gl_VertexID==2?3:-1),0,1);}`],[g.FRAGMENT_SHADER,fs]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.log(g.getShaderInfoLog(x));g.attachShader(P,x)}g.linkProgram(P);g.useProgram(P);g.uniform2f(g.getUniformLocation(P,'R'),W,H);g.uniform1i(g.getUniformLocation(P,'MODE'),mode);g.viewport(0,0,W,H);g.enable(g.SCISSOR_TEST);for(let y=0;y<H;y+=120)for(let x=0;x<W;x+=160){g.scissor(x,y,160,120);g.drawArrays(g.TRIANGLES,0,3);g.finish();await new Promise(r=>setTimeout(r))}
return c.toDataURL('image/webp',mode==2?.9:.9)},[fs.readFileSync(path.join(__dirname,'scene.frag'),'utf8'),W,H,mode]);fs.writeFileSync(path.join(OUT,nm+'.webp'),Buffer.from(d.split(',')[1],'base64'));}
await b.close()})()
