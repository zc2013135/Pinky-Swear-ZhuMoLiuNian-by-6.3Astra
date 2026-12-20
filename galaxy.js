// 水彩星河。海陆轮廓沿用原画的 cosmShore，星带、纸纹和云雾由着色器生成。
function makeGalaxy(fonts,scene){
'use strict'
const {horizon,mistFront}=scene
const $=q=>document.getElementById(q)
const canvas=document.createElement('canvas'),ink=document.createElement('canvas'),ctx=ink.getContext('2d')
ink.id='galaxy'
ink.hidden=true
ink.setAttribute('aria-hidden','true')
$('stage').insertBefore(ink,$('msg'))
const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
const {PI,sin,cos,pow,exp,abs,sqrt}=Math,T=2*PI,clamp=x=>Math.min(1,Math.max(0,x)),mix=(a,b,x)=>a+(b-a)*x;
function S(a,b,x){x=clamp((x-a)/(b-a));return x*x*(3-2*x)}
let res=1,pipeline,loc={};
const vertex=`#version 300 es
out vec2 uv;
void main(){
 vec2 a=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 uv=a;
 gl_Position=vec4(a*2.-1.,0.,1.);
}`
function program(code){
 let p=gl.createProgram()
 for(let [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,code.trim()]]){
   let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s)
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
   gl.attachShader(p,s);gl.deleteShader(s)
 }
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 return p
}
function texture(i){
 gl.activeTexture(gl.TEXTURE0+i)
 let id=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,id);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 return id
}
function prepare(){
 if(!gl)throw Error('WebGL 2 不可用')
 const paper=document.createElement('canvas')
 paper.width=paper.height=2048
 const b=paper.getContext('2d')
 b.fillStyle='#000';b.fillRect(0,0,2048,2048)
 b.translate(1024,1024);b.scale(1024/251,1024/251)
 const coast=new Path2D($('cosmShore').getAttribute('d'))
 b.lineJoin='round';b.lineCap='round'
 for(let [weight,col] of [[11,'#181818'],[5,'#393939'],[2.2,'#696969']]){
   b.strokeStyle=col;b.lineWidth=weight;b.stroke(coast)
 }
 b.fillStyle='#fff';b.fill(coast)
 b.strokeStyle='#b8b8b8';b.lineWidth=1.41;b.stroke(coast)
 let cloud=program(washesShader);pipeline=program(skyShader);
 let fbo=gl.createFramebuffer(),tex=texture(0)
 gl.texStorage2D(gl.TEXTURE_2D,12,gl.RGBA8,3072,2304);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('帧缓冲不可用')
 gl.useProgram(cloud);gl.viewport(0,0,3072,2304);gl.drawArrays(gl.TRIANGLES,0,3)
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(fbo);gl.deleteProgram(cloud);gl.generateMipmap(gl.TEXTURE_2D)
 let paints=[paper]
 gl.useProgram(pipeline)
 for(let [i,img] of paints.entries()){
   texture(i+1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);
 }
 for(let [i,name] of ['veil','terran'].entries())gl.uniform1i(gl.getUniformLocation(pipeline,name),i)
 for(let k of ['time','E','M','sky','key','wind','landing'])loc[k]=gl.getUniformLocation(pipeline,k);
 if(gl.getError()!==gl.NO_ERROR)throw Error('行星贴图加载失败')
}
function size(forExport){
 let w=Math.max(1280,Math.min(3840,forExport?1280:Math.round($('stage').clientWidth*window.devicePixelRatio/16)*16))
 if(canvas.width!==w){canvas.width=ink.width=w;canvas.height=ink.height=w*9/16}
 res=w/1280;gl.viewport(0,0,w,w*9/16);ctx.setTransform(res,0,0,res,0,0);
}
// Three separate camera paths, measured in song seconds.
const acts=[[109.67,115.57],[128.92,135.88],[173.98,183.53683]];
function orbit(i,t){
 const v=t-acts[i][0],final=i===2;
 let turn=final?.82*v+.014*v*v:.693*v+.085*sin(v*1.1);
 let a=final?turn-1.11:turn-.32;
 let approach=S(0,2.4,v),pull=final?S(1.9,9.7,v):S(.69,7.58,v);
 let w=final?mix(355,227,pull):mix(393,345,pull);
 let center=final?[(523+22*sin(v*.46)),321+12*sin(.51*v)]:[524+16*sin(v*.53),381-42*pull];
 let tilt=final?-.51:-.293;
 let motion=(theta,k)=>{
   const x=w*k*cos(theta),y=(final?.39:.44)*w*k*sin(theta);
   const z=w*k*.91*sin(theta);
   let perspective=1620/(1620-z)
   return [center[0]+(x*cos(tilt)-y*sin(tilt))*perspective,center[1]+(x*sin(tilt)+y*cos(tilt))*perspective,z,perspective]
 }
 let [x,y,z,s]=motion(a+PI,.238),[u,b,m,n]=motion(a,.93)
 let R=final?mix(211,106,pull):mix(188,141,pull);
 let E=[x,y,R*s],M=[u,b,R*.342*n*(final?1:S(.43,1.58,v))];
 if(final){
  const k=1-S(-.36,3.54,v)
  E[0]-=71*k;E[1]-=27*k;E[2]+=37*k;
 }
 return {E,M,a,z:m-z,w,motion,approach,pull}
}
function frame(i,t){
 const v=t-acts[i][0]
 if(!i){
   const edge=horizon(t),lock=S(112.24,114.4,t),enter=S(-.61,3.8,v)
   const start=[511+31*sin(v*.6),mix(327,335,enter),mix(199,269,enter)]
   const E=start.map((value,k)=>mix(value,edge.E[k],lock))
   return {E,M:[0,0,0],key:[edge.ink,edge.m,0,1],edge,
     sky:[1.11-.024*v-.134*edge.z,-.136+.003*v,.39+.009*v],
     wind:[0,0,.19-.022*v,0]}
 }
 const final=i===2,o=orbit(i,t),p=o.pull;
 return {...o,key:[0,0,0,o.z],
   sky:final?[.89+.31*p,.06-.14*p,-.33+.36*p]:[.91+.22*p,-.12+.09*p,.06+.18*p],
   wind:[0,0,final?.19-.28*p:-.11+.024*v,p]}
}
function draw(i,t){
 let state=frame(i,t);align(i,t,state)
 if(state.edge)gl.uniform3fv(loc.landing,state.edge.landing)
 gl.uniform1f(loc.time,t)
 for(let k of ['E','M','sky'])gl.uniform3fv(loc[k],state[k])
 for(let k of ['wind','key'])gl.uniform4fv(loc[k],state[k])
 gl.drawArrays(gl.TRIANGLES,0,3)
 ctx.clearRect(0,0,1280,720)
 decorate(i,t,state)
 return state.edge
}

// 山水与流云用同一组水色。所有笔触均由坐标生成，镜头只移动落笔的位置。
const washes=new Map()
function soft(c,x,y,w,h,tone,a){
 c.save();c.translate(x,y);c.scale(w,h)
 const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,tone);g.addColorStop(1,tone+'00')
 c.globalAlpha*=a;c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
}
function stroke(c,d,col,w,a=1){
 c.save();c.lineJoin='round';c.lineCap='round';c.globalAlpha*=a;c.strokeStyle=col;c.lineWidth=w;c.stroke(new Path2D(d));c.restore()
}
function fill(c,d,col,a=1){
 c.save();c.globalAlpha*=a;c.fillStyle=col;c.fill(new Path2D(d));c.restore()
}
function summit(c,x,y,w,h,top,base,j){
 const R=n=>rng(j*653+n)
 const height=u=>{
   const t=Math.max(0,1-abs(u)**1.17)
   let r=t**1.42*(.84+.094*cos(u*11+j)+.076*sin(7*u+.8*j)+.045*sin(26*u-j)+.023*sin(68*u+j)+.015*cos(113*u+j*7)+.008*sin(171*u+j*5))
   return h*(r+.096*t*sin(8*u+.3*j)+.018*t*sin(42*u+j))
 }
 c.save();c.translate(x,y)
 let ridge='M'+(-w)+' 0'
 for(let i=1;i<=360;i++){
  const u=(i-180)/180
  ridge+='L'+(w*u).toFixed(2)+' '+(-height(u)-R(i)*.005*h).toFixed(2)
 }
 const g=c.createLinearGradient(0,-h,0,0)
 g.addColorStop(0,top);g.addColorStop(.38,top+'e9');g.addColorStop(.76,base+'d5');g.addColorStop(1,base+'00')
 fill(c,ridge+'Z',g)
 stroke(c,ridge,'#ffe9b8',.8,.61)
 c.save();c.clip(new Path2D(ridge+'Z'))
 for(let i=0;i<70;i++){
    const u=R(i+397)*1.78-.89,x=w*u,v=height(u)
    const dz=.23+.57*R(i+198),q=dz*v,k=(u*.55+.22*sin(j+u*5))*q
    let d='M'+x+' '+-v+'q'+(k*.68+1.6)+' '+(q*.34)+' '+k+' '+q
    fill(c,d+'l'+(-2-7*R(i+304))+' 0Z',i%3?top:'#ffe8ac',.14+.14*R(i+67))
    stroke(c,d,i%3?top:'#f1e8c5',.41+R(i+275)*.77,.16)
 }
 c.restore()
 for(let i=0;i<41;i++){
   let u=.77*sin(j+sin(i*54.)*2.7),v=height(u)
   if(v<.25*h)continue
   let x=w*u,y=-v+1,H=(.019+.039*R(i))*h
   c.fillStyle=top;c.globalAlpha=.68
   c.fillRect(x,y-H,Math.min(1,.01*h),H+1)
   for(let z=0;z<3;z++){
     c.beginPath();c.ellipse(x,y-H+z*H*.24,1+z*.042*H,.76+H*.076,0,0,2*PI);c.fill()
   }
 }
 c.restore()
}
function coast(i,k){
 const id='bank'+i+'-'+k
 if(washes.has(id))return washes.get(id)
 const plate=document.createElement('canvas');plate.width=3296;plate.height=534
 let c=plate.getContext('2d');c.scale(2,2);c.translate(180,235)
 const peaks=[
   [[-8,207,157],[142,162,94],[282,192,116],[466,176,46],[711,182,57],[946,198,85],[1094,186,91],[1261,254,144]],
   [[37,161,101],[228,197,72],[462,241,50],[636,186,84],[796,166,61],[968,177,70],[1147,228,86],[1279,161,102]],
   [[-56,186,158],[143,226,102],[312,164,66],[462,201,49],[587,212,51],[847,198,86],[1042,172,78],[1179,142,96],[1329,243,156]]
 ][i]
 const tint=i===1?['#8a9495','#496773']:['#7c9490','#366163']
 peaks.forEach(([x,w,h],j)=>{
   if(!k)summit(c,x,-16+5*cos(17*j),w,h,tint[0],'#e8ddbd',j+3*i)
   else if(j<3||j>=peaks.length-3)summit(c,x+49*cos(j),6,w*.84,h*.78,tint[1],'#b6bca5',j+17*i+25)
 })
 for(let j=0;j<7;j++)soft(c,245*j-55,-12-9*sin(17*j),247,18+9*rng(j),'#fff3d4',.77)
 if(k){
   for(let j=0;j<156;j++){
     const x=-130+1532*rng(j),y=4+30*rng(j+41)
     stroke(c,'M'+x+' '+y+'h'+(3+52*rng(307+j)),j%3?'#466b6d':'#fff9d1',.58+.6*rng(19+j),.24)
   }
 }
 washes.set(id,plate);return plate
}
function isle(c,x,y,k){
 const ink='#345459',opacity=c.globalAlpha
 c.save();c.translate(x,y);c.scale(k,k)
 fill(c,'M-197 1Q-147 -2 -119 -7L-29 -11L17 -8L72 -10L147 -4L196 2Z',ink,.8)
 for(let j=0;j<32;j++){
   let u=275*rng(34+j)-139,r=2+rng(78+j)*8,v=8+r*2*rng(j)
   c.globalAlpha=opacity*(.6+.35*rng(33+j));c.fillStyle=j%3?ink:'#5c795f'
   c.fillRect(u,-v,1.3,v-4)
   for(let l=0;l<4;l++){
     c.beginPath();c.ellipse(u+(rng(16*j+l)-.5)*13,-v-3*rng(11*j+l),r,r*.53,0,0,T);c.fill()
   }
 }
 c.globalAlpha=opacity
 for(let j=0;j<4;j++){
   c.save();c.translate(31,-13-j*16);c.scale(1-j*.126,1-j*.082)
   fill(c,'M-13 2V-17H13V2Z','#635340')
   for(let l=-2;l<=2;l++)c.fillStyle='#ffcd75',c.fillRect(4.5*l-1.25,-8,2.4,6)
   fill(c,'M-28-14Q-14-10 0-23Q14-10 28-14Q24-8 17-8H-17Q-24-8-28-14Z',ink)
   stroke(c,'M-28-14Q-14-10 0-23Q14-10 28-14','#f7cb81',1.33)
   c.restore()
 }
 stroke(c,'M31-73V-94',ink,2.2);soft(c,31,-88,16,16,'#ffe58c',.76)
 c.restore()
}
function skiff(c,x,y,k){
 c.save();c.translate(x,y);c.scale(k,k)
 stroke(c,'M-51 -6Q-10 1 43-7Q32 0 17 0H-26Q-41-1-51-6','#254247',2)
 fill(c,'M-51 -6Q-10 1 43-7Q32 0 17 0H-26Q-41-1-51-6','#354440')
 fill(c,'M-17-5Q-16-29 -2-24H16Q28-22 26-5Z','#405257')
 for(let j=0;j<5;j++)stroke(c,'M'+(j*6-16)+' -5q0 -18 9 -19','#eab268',.9)
 stroke(c,'M31-4V-45M-59 8L-26 -21','#3b4441',1.3)
 fill(c,'M30-44Q19-40 7-44L12-39L5-37Q22-35 30-39Z','#bd4934')
 soft(c,29,-15,14,14,'#ffd966',.92)
 c.fillStyle='#ffecac';c.fillRect(28,-18,3,7)
 for(let j=0;j<13;j++)stroke(c,'M'+(-88+rng(j)*104)+' '+(2+11*rng(j+36))+'h'+(12+rng(j+124)*35),j%3?'#345159':'#ffeeb4',.98,.49)
 c.restore()
}
function wisp(c,x,y,w,alpha,flip=1){
 c.save();c.translate(x,y);c.scale(w*flip,w);c.globalAlpha=alpha
 soft(c,10,-4,144,14,'#fffae5',.64)
 const d='M-163 5C-109 1-112-10-60-6C-42-5-42-31-15-21C7-41 38-42 52-20Q69-22 89-11C111-13 145 6 184 4Q142 11 89 9Q18 19-30 9Q-100 11-163 5Z'
 fill(c,d,'#fcf5d9',.36)
 stroke(c,'M-207 6Q-145 5-105-3Q-64-9-56-7Q-41-29-19-20Q5-47 40-30Q56-20 37-15Q22-12 17-19Q19-26 30-21M46-24Q64-23 74-15Q82-9 101-10Q142 5 205 6','#ffdb95',1.2,.9)
 stroke(c,'M-203 11Q-137 10-102 4Q-81 0-50 1Q-19 4 5-9Q29-15 61-5T130 6M-84 16Q-15 15 0 9T71 5M-50 0Q-26 5 -19 -4Q-17 -12 -32 -10Q-38-8 -30-6','#fef1be',1,.84)
 c.restore()
}
function motifs(i,t,o){
 const [x,y,r]=o.E,u=t-acts[i][0]
 ctx.save();ctx.translate(x,y);ctx.scale(r/250,r/250)
 ctx.beginPath();ctx.arc(0,0,249.8,0,T);ctx.clip()
 ctx.rotate(.067+.018*u)
 ctx.globalAlpha=.68
 summit(ctx,-72,-19,101,47,'#446f63','#e1d596',24)
 summit(ctx,12,-21,86,36,'#5e866e','#eadb9e',26)
 summit(ctx,78,-72,54,24,'#53786a','#d3c893',18)
 for(let j=0;j<13;j++)soft(ctx,-119+j*17,-16,48,8,'#ffeed9',.28)
 ctx.restore()
 ctx.save()
 if(o.z>=0&&o.M[2]>1){
   ctx.beginPath();ctx.rect(-2,-2,1284,724);ctx.moveTo(o.M[0]+o.M[2],o.M[1]);ctx.arc(...o.M,0,T);ctx.clip('evenodd')
 }
 const a=r/250
 wisp(ctx,x+(-170+u*3)*a,y-87*a,.586*a,.86)
 wisp(ctx,x+(145-u*3)*a,y+76*a,.729*a,.86,-1)
 wisp(ctx,x+(-130+u*4)*a,y+163*a,.398*a,.46)
 ctx.restore()
}
function valley(i,t,o){
 const u=t-acts[i][0],m=i===0?1-S(3.57,4.22,u):1
 // 第一段推近前让整片前景完全退场，包括塔、树、岸线与水纹。
 if(m<=0)return
 ctx.save()
 ctx.globalAlpha=m*.98
 const h=[694,697,686][i]
 const dir=i===1?-1:1
 soft(ctx,610,705,1150,83,'#faeaca',.8)
 ctx.drawImage(coast(i,0),-163-u*3*dir,h-247,1648,267)
 ctx.drawImage(coast(i,1),-163-u*8*dir,h-235,1648,267)
 if(!i)isle(ctx,861-u*10,h-6,.64)
 if(i===1)isle(ctx,132+u*6,h-6,.74)
 if(i===2)skiff(ctx,692+u*6,h+7+sin(u*2),.82)
 ctx.restore()
}

let lyrics=true,shortVersion=false
const rng=j=>{let n=sin(237.8717*j+271.88)*35183.927;return n-Math.floor(n)}
function starburst(x,y,r,col,amp,a=0){
 if(r<.1||amp<=0)return
 ctx.save();ctx.translate(x,y);ctx.rotate(a)
 const fill=ctx.createRadialGradient(0,0,0,0,0,r*2)
 fill.addColorStop(0,'#fff');fill.addColorStop(.075,col+'ee');fill.addColorStop(.29,col+'55');fill.addColorStop(1,col+'00')
 ctx.globalAlpha=clamp(amp);ctx.fillStyle=fill;ctx.fillRect(-2*r,-2*r,4*r,4*r)
 ctx.fillStyle='#fffbec'
 ctx.beginPath()
 for(let j=0;j<4;j++){
   let f=j%2?1:1.55
   ctx.moveTo(-.18*r,0);ctx.quadraticCurveTo(-.032*r,-.08*r,0,-r*f);ctx.quadraticCurveTo(.032*r,-.08*r,.18*r,0)
   ctx.rotate(PI*.5)
 }
 ctx.fill();ctx.restore()
}
function glints(t,i,s){
 ctx.save();ctx.globalCompositeOperation='screen'
 let v=t-acts[i][0]
 for(let j=0;j<41;j++){
  const h=rng(j+61),f=1-(s.sky[0]-1)*(.68+h)
  let x=640+(rng(j)*1856-928)*f+v*(6-21*h),y=360+(rng(j+473)*998-499)*f+6*h*v
  if(x>990||x< -24||y<0||y>720)continue
  if([s.E,s.M].some(([X,Y,R])=>Math.hypot(X-x,Y-y)<R+4))continue
  let bright=.18+.69*pow(.5+.5*cos(t*(1.9+1.6*h)+43*j),4)
  starburst(x,y,2.1+9*h**3,j%2?'#80cdff':'#ffce87',bright,.21)
 }
 for(let j=0;j<4;j++){
   const k=(v-[.14,1.9,3.98,6.7][j])/.94
   if(k<=0||k>=1)continue
   const x=[250,1010,900,352][j]-k*296,y=[27,31,-15,94][j]+k*143
   ctx.save();ctx.beginPath();ctx.rect(-5,-5,1290,730)
   for(let [X,Y,R] of [s.E,s.M]){ctx.moveTo(X+R,Y);ctx.arc(X,Y,R,0,T)}
   ctx.clip('evenodd')
   const g=ctx.createLinearGradient(x,y,x+170,y-82)
   g.addColorStop(0,'#e9f8ff');g.addColorStop(.35,'#84dafa90');g.addColorStop(1,'#83deff00')
   ctx.strokeStyle=g;ctx.lineWidth=1.2;ctx.globalAlpha=.87*sin(PI*k)
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+170,y-82);ctx.stroke()
   starburst(x,y,4.7,'#98defc',sin(PI*k),-.47)
   ctx.restore()
 }
 ctx.restore()
}
function ribbons(t,i,o){
 if(i===0||t<=acts[i][0])return
 const v=t-acts[i][0],final=i===2
 ctx.save();ctx.lineCap='round';ctx.lineJoin='round'
 const ease=S(.04,1.87,v)
 for(const j of [1,0]){
   const base=j?'#af3725':'#eab967',light=j?'#ff8962':'#fff4c8'
   // Generate the stroke on an inclined orbit. The far arc is occluded by both spheres.
   const run=mix(.35,final?5.12:4.71,ease)
   const start=o.a+(j?0:PI),radius=j?.93:1.065
   const on=q=>{
     const angle=start-run*(1-q)
     let [x,y,z,scale]=o.motion(angle,j?radius:mix(radius,.238,S(.46,1,q)))
     if(j&&o.shift){
        const lift=S(.37,.99,q)
        x+=o.shift[0]*lift;y+=o.shift[1]*lift
     }
     if(!j){
        const k=S(.46,1,q)
        const d=o.motion(start,.238)
        x+=(o.E[0]-d[0])*k
        y+=(o.E[1]-d[1])*k
        z-=k*98
        y-=21*(1-k)*cos(angle*1.6)
     }
     return [x,y,z,scale]
   }
   const visible=(x,y,z)=>{
     let [a,b,r]=o.E,[d,e,w]=o.M
     const m=z+o.z*.203
     let dx=x-a,dy=y-b
     if(dx*dx+dy*dy<r*r&&m<sqrt(r*r-dx*dx-dy*dy))return false
     if((x-d)**2+(y-e)**2<w*w)return false
     return true
   }
   const N=315,points=Array.from({length:N+1},(_,l)=>on(l/N))
   const alpha=(final?.96:.92)*S(.05,.67,v)*(i===1&&!shortVersion?1-S(134.12,135.51,t):1)
   // Work in short segments so the long tail fades independently of the glowing nib.
   for(let [width,tone,opacity] of [[5,base,.13],[2.72,base,.98],[.82,light,.87]]){
    ctx.globalCompositeOperation=width<3.1?'source-over':'lighter'
    ctx.strokeStyle=tone
    for(let b=0;b<21;b++){
     const a=b/21
     ctx.beginPath();let drawing=false
     for(let l=b*15;l<=b*15+15;l++){
       let [x,y,z]=points[l]
       if(!visible(x,y,z)){drawing=false;continue}
       if(!drawing)ctx.moveTo(x,y);else ctx.lineTo(x,y)
       drawing=true
     }
     ctx.globalAlpha=opacity*alpha*S(-.045,.54,a)*(.83+.16*cos(a*8-t*3))
     ctx.lineWidth=width*(.27+.82*sin((a+.04)*1.51))*(j?1:.73)
     ctx.stroke()
    }
   }
   ctx.globalCompositeOperation='screen'
   ctx.fillStyle=light
   for(let n=0;n<445;n++){
     let q=(rng(n+84)+v*(.058+.011*rng(n+674)))%1
     let [x,y,z]=points[Math.floor(q*N)],dx=rng(n+102)-.5
     x+=dx*(4+37*rng(n)**3);y+=(rng(n+152)-.5)*(3+39*rng(n+334)**2)
     if(!visible(x,y,z))continue
     const d=.36+1.55*rng(n+72)**4,h=alpha*S(.01,.47,q)*(.32+.28*sin(3.1*t+n)+.3*rng(n+22))
     ctx.globalAlpha=clamp(h);ctx.fillRect(x,y,d,d)
     if(n%85===0)starburst(x,y,4.8,light,h)
   }
 }
 ctx.restore()
}
const words=[
 [[109.88,'是我的','世界','',1109,158],[112.35,'所以请你再','闪亮','一点点',992,134]],
 [[129.27,'说好从今以后都','牵','着手',1125,103],[132.45,'不管要走多','远','',1011,213]],
 [[174.38,'说好从今以后都','牵','着手',1125,103],[177.56,'因为要走','很远','',1008,205]]
]
function write(i,t){
 const v=t-acts[i][0]
 for(let [idx,[start,pre,strong,end,x,y]] of words[i].entries()){
   const until=i===0?115.22:i===1&&shortVersion?139.84:acts[i][1]
   if(shortVersion)start=[[110.16,112.2],[129.28,132.66]][i][idx]
   const fade=S(start-.07,start+.31,t)*(1-S(until-.48,until-.064,t))
   if(fade<.001)continue
   let f=t-start
   ctx.save()
   const hue=idx?'#afe8e9':'#ffe0a2'
   let g=ctx.createRadialGradient(x,y+143,0,x,y+143,229)
   g.addColorStop(0,'#0306209c');g.addColorStop(1,'#05072800')
   ctx.fillStyle=g;ctx.globalAlpha=fade*.97;ctx.fillRect(x-231,y-88,462,462)
   let rate=(idx?1.54:1.84)/(pre.length+strong.length+end.length)
   ctx.textAlign='center';ctx.textBaseline='middle'
   let n=0
   ctx.save()
   ctx.globalAlpha=fade*.74;ctx.strokeStyle=hue;ctx.lineWidth=.9
   ctx.beginPath();ctx.moveTo(x-16,y-34);ctx.lineTo(x+16,y-34);ctx.stroke()
   starburst(x,y-34,6.6,hue,.95)
   ctx.restore()
   for(let [h,piece] of [pre,strong,end].entries()){
     let hero=h===1,fontsize=hero?(idx?78:85):32,dy=hero?83:((!i&&idx)?38:43)
     if(hero)y+=23
     if(h===2)y-=9
     const face=fonts[hero?'hero':'kaix']
     ctx.font=fontsize+'px '+(face?'"'+face+'",':'')+'KaiTi,STKaiti,"Kaiti SC",SimSun,serif'
     for(let [k,ch] of [...piece].entries()){
       let age=f-rate*n++,a=S(-.13,.37,age)
       let Y=y+(1-a)*13
       if(a>0){
         ctx.globalAlpha=a*fade;ctx.shadowColor='#03091d';ctx.shadowBlur=7*res
         let c=ctx.createLinearGradient(x-16,Y-34,x+13,Y+41)
         c.addColorStop(0,'#fffade');c.addColorStop(.61,hue);c.addColorStop(1,idx?'#8dc6c7':'#ffc675')
         ctx.strokeStyle='#09162b';ctx.lineWidth=hero?1.2:.67
         ctx.strokeText(ch,x,Y);ctx.fillStyle=hero?c:'#fff8e6';ctx.fillText(ch,x,Y)
         ctx.shadowBlur=0
         if(hero){
           ctx.save();ctx.globalCompositeOperation='screen'
           for(let l=0;l<31;l++){
            const phase=clamp(age/1.49)
            let px=x+(rng(l+k*8)-.5)*(63+48*phase),py=Y+33+sin(l*8)*26*phase+11*cos(l+.51*v)
            ctx.globalAlpha=fade*(1-S(.1,1.62,age))*a*rng(l+84);ctx.fillStyle=hue;ctx.fillRect(px,py,1.48,1.48)
           }
           ctx.restore()
         }
       }
       y+=dy
     }
   }
   ctx.restore()
 }
}
function decorate(i,t,s){
 glints(t,i,s);motifs(i,t,s);ribbons(t,i,s);valley(i,t,s)
 if(lyrics)write(i,t)

}
const washesShader=`#version 300 es
precision highp float;
in vec2 uv;
out vec4 frag;
float hash(vec2 p){
 vec3 p3=fract(p.xyx*vec3(.1031,.103,.0973));
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
 vec2 b=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(b),hash(b+vec2(1,0)),f.x),mix(hash(b+vec2(0,1)),hash(b+1.),f.x),f.y);
}
const mat2 spin=mat2(.8,.6,-.6,.8);
float fb(vec2 p){
 float s=0.,a=.49;
 for(int i=0;i<9;i++){
   s+=a*noise(p);
   p=spin*p*2.089+vec2(5.3,1.8);
   a*=.52;
 }
 return s;
}
void main(){
 vec2 p=uv*7.;
 vec2 bend=vec2(fb(p*1.6),fb(p*1.7+17.));
 vec2 w=p+.73*bend;
 float a=fb(w*2.7+.35*fb(p*7.));
 float b=fb(w*6.66+vec2(bend.x,a)*.57);
 float c=fb(p*21.+a*.9);
 float k=fb(vec2(1.,3.8)*p*47.);
 frag=vec4(a,b,c,k);
}`
const skyShader=`#version 300 es
precision highp float;
in vec2 uv;
out vec4 frag;
uniform sampler2D veil,terran;
uniform vec3 E,M,sky,landing;
uniform vec4 key,wind;
uniform float time;
const float pi=3.14159265359;
float sat(float v){return clamp(v,0.,1.);}
float sq(float x){return x*x;}
mat2 rot(float w){return mat2(cos(w),sin(w),-sin(w),cos(w));}
float hash(vec2 p){
 vec3 p3=fract(p.xyx*vec3(.1031,.103,.0973));
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
const vec3 silk=vec3(1.,.945,.799),gold=vec3(.993,.77,.441);
vec4 cloud(vec2 q){return texture(veil,q);}
float grain(vec2 q){return hash(floor(q))-.5;}
float dust(vec2 p,float cell,float size){
 vec2 a=p/cell,id=floor(a);
 float h=hash(id),r=hash(id+5.33);
 vec2 q=(fract(a)-.5-(vec2(r,hash(id-1.42))-.5)*.81)*cell;
 float d=length(q);
 float pul=.64+.36*sin(42.*h+time*(.8+1.6*r));
 float g=size*(.35+.68*h)*(.72+.42*pul);
 return (exp(-d*d/(g*g))*1.6+exp(-d/(g*3.1))*.098)*smoothstep(.59,1.,h)*(.32+pul);
}
float timeInShot(){return time-(time<120.?109.67:time<150.?128.92:173.98);}
float river(vec2 w){return w.y+.094*sin(w.x*4.+.16)+.054*cos(w.x*6.2-.55);}
vec3 heavens(vec2 p){
 float v=timeInShot();
 float third=step(150.,time);
 float mid=step(120.,time)-third;
 float yy=p.y/720.;
 vec2 f=(p-vec2(640.,360.))/720.;
 vec2 w=rot(-sky.z)*vec2(f.x,-f.y)*sky.x+vec2(wind.z,sky.y);
 vec4 a=cloud(vec2(.48,.53)+w*.326);
 vec4 b=cloud(vec2(.4,.51)+w*vec2(.302,.393)+vec2(.0013*v,-.002*v));
 vec4 m=cloud(vec2(.4,.5)+w*vec2(.231,.397));
 float Y=yy+.124*(a.r-.5)+.058*(a.g-.5);
 vec3 upper=mix(vec3(.051,.158,.241),vec3(.149,.177,.295),mid);
 vec3 low=mix(vec3(.26,.497,.524),vec3(.471,.503,.625),mid);
 upper=mix(upper,vec3(.084,.202,.278),third);
 vec3 col=mix(upper,low,smoothstep(-.17,.92,Y));
 col+=vec3(.116,.139,.109)*(b.r-.54)+vec3(.045,.065,.061)*(m.b-.5);
 vec3 sunset=mix(vec3(.974,.814,.641),vec3(.948,.758,.598),mid);
 col=mix(col,sunset,.91*smoothstep(.494,1.08,Y));
 col=mix(col,vec3(.965,.942,.805),smoothstep(.748,.977,Y)*.65);
 // Thin blue-green and pale apricot washes. Pigment drifts more slowly than the stars.
 float line=river(w),u=line+.129*(a.r-.5)+.061*(b.g-.5);
 float y=u+.045*(a.g-.5)+.036*(a.b-.5);
 float broad=exp(-sq(y/.24)),core=exp(-sq(y/.077)),sweep=exp(-sq((u+.092)/.104));
 float pale=sat(.71+(b.r-.51)*1.84+.7*(m.g-.5));
 float grit=grain(gl_FragCoord.xy);
 float quiet=1.-.56*smoothstep(.52,.858,uv.x);
 vec3 cyan=mix(vec3(.32,.748,.736),vec3(.618,.727,.821),mid);
 col=mix(col,cyan,broad*quiet*pale*.79);
 col=mix(col,vec3(.878,.703,.581),sweep*pale*quiet*(.46+.33*mid));
 float tide=core*sat(.7+2.42*(a.b-.48)+1.4*(m.r-.51));
 float silkiness=.46+.24*sin(w.x*6.3+1.4)+.24*cos(w.x*9.71);
 col=mix(col,silk,quiet*sat((.31+.46*silkiness)*tide+.27*broad*core));
 col+=vec3(.19,.166,.11)*core*pow(sat(m.g+.19),3.)*quiet;
 col+=vec3(.016,.043,.051)*sin(37.*u+8.*m.r)*broad;
 float l=(dust(w*720.,11.4,.74)*.68+dust(w*700.+155.,5.3,.51)*.49+dust(w*680.-35.,3.3,.45)*.38);
 float fleck=smoothstep(.29,.478,grit)*core*(.14+.09*a.g);
 float stars=dust(w*745.,24.6,1.1)*.52+dust(w*602.+vec2(2.2*v,0.),55.7,1.68)*.59;
 col+=(stars+(core+.53*broad)*l*.91+fleck)*vec3(1.,.874,.61)*quiet*(1.-smoothstep(.57,.84,Y));
 col+=vec3(.057,.041,.018)*exp(-sq((yy-.774)/.123));
 return col;
}
float vein(vec2 p,float k){
 float d=p.y+.15*sin(p.x*3.87+k)+.048*sin(10.73*p.x-k);
 return exp(-sq(d*6.7));
}
vec3 world(vec2 q){
 vec2 v=rot(-.067-.018*timeInShot())*q;
 vec4 a=cloud(.55+v*.297);
 vec4 b=cloud(.5+v*.452);
 vec4 c=cloud(.5+v*.192);
 vec2 u=v+.021*(a.bg-.52)+.013*(b.gb-.5);
 float cst=textureLod(terran,.5+u*.5,.92).r;
 float coast=1.-smoothstep(.03,.24,abs(cst-.683));
 float shore=1.-smoothstep(.035,.43,abs(cst-.43));
 float h=a.r*.3+b.r*.15+a.g*.18+c.r*.48-.081+.146*v.x-.098*v.y;
 float t=.51+.39*v.y+.17*v.x+.44*(a.r-.48)+.134*(c.g-.51);
 vec3 sea=mix(vec3(.53,.755,.71),vec3(.082,.336,.41),smoothstep(.03,.93,t));
 sea+=vec3(.053,.081,.088)*(b.g-.47);
 sea=mix(sea,vec3(.494,.802,.759),shore*.36);
 vec3 land=mix(vec3(.218,.476,.387),vec3(.639,.728,.456),smoothstep(.268,.61,h));
 land=mix(land,vec3(.965,.811,.502),smoothstep(.49,.774,h));
 land=mix(land,vec3(.999,.925,.735),smoothstep(.726,.92,h));
 land-=vec3(.144,.088,.129)*(c.b-.5);
 float ridge=.16*(b.b-.5)+.086*(b.g-.5)+.259*(a.r-.51);
 land+=vec3(.097,.058,.081)*sin(33.*ridge+4.4*v.x+3.1*v.y)*(.21+.74*b.b);
 land=mix(land,vec3(.89,.82,.614),.24);
 vec3 col=mix(sea,land,smoothstep(.47,.834,cst));
 col=mix(col,vec3(.967,.831,.477),coast*.86);
 col=mix(col,vec3(.979,.927,.777),smoothstep(.65,1.,-v.y+.16*(c.r-.53))*.77);
 col+=.062*(a.a-.47)+.073*(a.b-.5)+.055*(b.a-.46);
 float salt=smoothstep(.658,.786,c.b)*smoothstep(.4,.63,b.g);
 col+=salt*vec3(.12,.093,.069);
 float wash=vein(u*vec2(.64,1.01)+vec2(-.34,.23)+.063*(b.gb-.51),1.04);
 col=mix(col,silk,.133*wash);
 float rim=length(q);
 col=mix(col,vec3(.058,.258,.319),.15*smoothstep(.67,1.,rim));
 return col;
}
vec3 moon(vec2 q){
 vec4 a=cloud(.416+q*.196),b=cloud(.51+q*.36);
 float m=.54*a.r+.42*b.r+.68*a.g-.31;
 float v=sat(1.76*(.55-m)+q.y*.16+.071*q.x);
 vec3 col=mix(vec3(1.,.98,.861),vec3(.87,.675,.408),v*.76);
 col+=.047*(b.b-.5)+.037*(a.a-.5);
 return col;
}
vec3 disk(vec3 bg,vec2 p,vec3 sphere,bool lunar){
 float R=sphere.z;
 if(R<.7)return bg;
 vec2 v=p-sphere.xy;
 float r=length(v);
 vec2 q=v/R;
 float e=r-R;
 vec4 gr=cloud(.5+q*.416);
 // 收起金色复线，地球与下一镜共用一条墨色外沿。
 float rim=1.-key.x;
 e+=rim*(.54*(gr.b-.5)+.48*(gr.g-.5)+.34*sin(26.*atan(q.y,q.x)));
 if(key.y>0.){
   float base=landing.y+sq(p.x-landing.x)/(2.*landing.z);
   float arc=sphere.y-sqrt(max(0.,R*R-v.x*v.x));
   e=mix(arc,base,key.y)-p.y;
 }
 bg=mix(bg,silk,(lunar?.43:.26)*exp(-sq(e/(R*.416))));
 bg+=vec3(.98,.676,.259)*exp(-abs(e)/(.16*R))*(lunar?.24:.074);
 if(e<1.6){
    vec3 fill=lunar?moon(q):world(q);
    bg=mix(bg,fill,1.-smoothstep(-1.3,1.2,e));
 }
 float goldline=1.-smoothstep(.26,1.32,abs(e-.25));
 bg=mix(bg,mix(gold,silk,gr.r*.64),goldline*.95*rim);
 if(!lunar){
   bg=mix(bg,gold,(1.-smoothstep(.08,.83,abs(e-4.33)))*.59*rim);
   bg=mix(bg,silk,(1.-smoothstep(.05,.81,abs(e+3.1)))*.63*rim);
 }
 return bg;
}
void main(){
 vec2 p=vec2(uv.x,1.-uv.y)*vec2(1280.,720.);
 vec3 col=heavens(p);
 if(key.w<0.)col=disk(col,p,M,true);
 col=disk(col,p,E,false);
 if(key.w>=0.)col=disk(col,p,M,true);
 vec4 paper=cloud(.149+vec2(uv.x,.63*uv.y)*.71);
 col+=.046*grain(gl_FragCoord.xy)+.07*(paper.a-.5)+.037*(paper.b-.5);
 col=mix(col,vec3(.948,.774,.555),.046);
 frag=vec4(col,1.);
}`
let ready=false,alpha=0,partial=false
// Match the old circular seal and rings before the new sky opens.
// The orbital moon subsequently lands at the moon over the river bridge.
function align(i,t,state){
 const u=i===0?S(109.86,111.97,t):i===1?S(129.28,131.07,t):S(174.4,176.14,t)
 const home=i===0?[592,357,251]:[570,358,232]
 state.E=state.E.map((v,j)=>mix(home[j],v,u))
 if(i===1&&!shortVersion&&t>134.05){
   const f=S(134.05,135.54,t)
   const riverHeight=351+25*cos((t-135)*.58)
   const target=[437+136*S(134,146,t)+52*sin((t-134)*102*.0007),riverHeight-209-27*cos(t*.49),62+14*sin(.32*t)]
   const from=state.M
   state.M=from.map((v,j)=>mix(v,target[j],f))
   state.shift=[state.M[0]-from[0],state.M[1]-from[1]]
 }
}
// 云雾从地球下方漫上来，最后落下的墨线始终在雾前。
const fog=document.createElement('canvas')
fog.width=320;fog.height=180
const fogCtx=fog.getContext('2d'),veil=fogCtx.createImageData(320,180)
function liftMist(t){
 const q=S(114.4,116.3,t)
 for(let x=0;x<320;x++){
   const h=mistFront(4*x+2,q)
   for(let y=0;y<180;y++)veil.data[(y*320+x)*4+3]=255*S(-97,99,h-(4*y+2))
 }
 fogCtx.putImageData(veil,0,0)
 ctx.save();ctx.globalCompositeOperation='destination-in'
 ctx.drawImage(fog,0,0,1280,720);ctx.restore()
}
function drawEdge({ink,pts,color}){
 if(!pts)return
 ctx.save();ctx.globalAlpha=ink;ctx.strokeStyle=color
 ctx.lineWidth=1.43+.67*ink;ctx.lineCap=ctx.lineJoin='round'
 ctx.beginPath();ctx.moveTo(...pts[0])
 for(let j=1;j<pts.length;j++)ctx.lineTo(...pts[j])
 ctx.stroke();ctx.restore()
}
function dissolve(i,t){
 if(!partial)return
 if(i===0&&t>114.4){liftMist(t);return}
 const incoming= i===0?t<110.32:i===1?t<129.68:t<174.89
 const g=ctx
 let mask
 if(incoming){
   const radius=alpha*1240
   const x=i===0?592:570,y=i===0?357:358
   mask=g.createRadialGradient(x,y,Math.max(0,radius-303),x,y,radius+20)
   mask.addColorStop(0,'rgba(0,0,0,'+S(0,.15,alpha)+')')
   mask.addColorStop(1,'rgba(0,0,0,0)')
 }else{
   const edge=alpha*1220-250
   mask=g.createLinearGradient(0,edge-243,0,edge+243)
   mask.addColorStop(0,'black');mask.addColorStop(1,'rgba(0,0,0,0)')
 }
 g.save();g.globalCompositeOperation='destination-in'
 g.fillStyle=mask;g.fillRect(0,0,1280,720);g.restore()
}
function warm(){
 try{
   prepare()
   ready=true
 }catch(err){
   console.warn('水彩星河未能初始化，保留原来的矢量星空。',err)
   ready=false
 }
}
canvas.addEventListener('webglcontextlost',event=>{
 event.preventDefault()
 ready=false;ink.hidden=true;alpha=0
})
canvas.addEventListener('webglcontextrestored',warm)
function bottomCaption(caption){
 if(!caption||caption.getAttribute('display')==='none'||!caption.textContent)return
 ctx.save();ctx.globalAlpha=Number(caption.getAttribute('opacity')||1)
 ctx.textAlign='center';ctx.textBaseline='alphabetic'
 ctx.font='34px '+caption.getAttribute('font-family')
 ctx.lineWidth=2.7;ctx.lineJoin='round';ctx.strokeStyle='#10222db0'
 ctx.shadowColor='#172b32';ctx.shadowBlur=6*res;ctx.fillStyle='#fffae5'
 ctx.letterSpacing='4px'
 ctx.strokeText(caption.textContent,640,671);ctx.fillText(caption.textContent,640,671)
 ctx.restore()
}
// The song clock drives all four transitions. Keep the final orbit visible until the musical cadence.
function show(t,showLyrics,short,caption,forExport){
 lyrics=showLyrics;shortVersion=short
 let i=0,amount=0
 if(ready){
   if(t>=109.3&&t<116.3)amount=S(109.31,110.32,t)*(1-S(114.4,116.3,t))
   else if(t>=128.6&&(short||t<136.96)){
     i=1
     amount=S(128.61,129.68,t)*(short?1:1-S(134.34,136.96,t))
   }else if(!short&&t>=173.82){
     i=2;amount=S(173.82,174.89,t)
   }
 }
 alpha=amount<.0001?0:amount>.9999?1:amount
 partial=alpha>0&&alpha<1
 if(!alpha){ink.hidden=true;return 0}
 size(forExport)
 const edge=draw(i,t)
 ctx.save()
 ctx.globalCompositeOperation='destination-over'
 ctx.drawImage(canvas,0,0,1280,720)
 ctx.restore()
 bottomCaption(caption)
 const fade=short?S(138.39,139.91,t):S(182.44,183.5,t)
 if(fade>0){ctx.fillStyle='rgba(8,13,20,'+fade+')';ctx.fillRect(0,0,1280,720)}
 dissolve(i,t)
 if(edge)drawEdge(edge)
 ink.hidden=false
 return alpha
}
function composite(c,w,h){
 if(!alpha)return
 c.save();c.globalAlpha=1
 c.drawImage(ink,0,0,w,h)
 c.restore()
}
return {warm,show,composite,get ready(){return ready},get full(){return alpha===1}}
}
