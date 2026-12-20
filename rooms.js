// 双燕与江南长卷。All strokes are generated as SVG geometry in the original paper space.
function inkPassage(defs,studio){
const {S,V,mix,clamp,samples,alp,line,sizePath,dot,glow,gauss,rgb,riverSkiff,lunar,paper,
  hill,bank,spray,bridge,water,grade,cloudlet,stamp,falling,lantern,jade,far,umber}=studio
const {PI,cos,sin,sqrt,abs,max,min,hypot,pow,atan2,exp}=Math,T=PI*2
const n=x=>Math.round(x*100)/100,pt=(x,y)=>n(x)+' '+n(y),lerp=(a,b,u)=>a+(b-a)*u
const frac=x=>x-Math.floor(x),rand=i=>frac(sin(97.31*i+31.52)*12738.481),sat=x=>max(0,min(1,x))

const span=(t,a,b,c,d)=>S(a,b,t)*(1-S(c,d,t))
const many=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('')

const A=a=>a>=.999?'':' opacity="'+n(sat(a))+'"'
const fill=f=>' fill="'+f+'"',stroke=(s,w)=>!s?'':' stroke="'+s+'" stroke-width="'+n(w)+'"'
const P=(d,f='none',s,w=1,a=1)=>'<path d="'+d+'"'+fill(f)+stroke(s,w)+A(a)+'/>'
const E=(x,y,r,f,h=r,a=1,s,w)=>'<ellipse cx="'+n(x)+'" cy="'+n(y)+'" rx="'+n(abs(r))+'" ry="'+n(abs(h))+'"'+fill(f)+stroke(s,w)+A(a)+'/>'
const G=(body,tr='',a=1)=>a<.004?'':'<g'+(tr?' transform="'+tr+'"':'')+A(a)+'>'+body+'</g>'
const tr=(x,y,z=1,r=0,v=z)=>'translate('+pt(x,y)+') rotate('+n(r)+') scale('+pt(z,v)+')'
const U=(id,x=0,y=0,z=1,r=0,a=1,v=z)=>a<.004?'':'<use href="#v'+id+'" transform="'+tr(x,y,z,r,v)+'"'+A(a)+'/>'
let book=''
const def=(id,body)=>{book+='<g id="v'+id+'">'+body+'</g>'}
// White-eyes and flowering branches are projected in the original world coordinates.
for(let count of [3,5])for(let j=0;j<3;j++){
 const tone=['#9a222c','#bd3d3e','#d47756'][j]
 def('plum'+count+j,E(0,0,12.9,'#b43632',12.9,.101)+E(0,0,4.1,tone)+
   many(count,i=>G(P('M0 0C2.3-5.2 9.5-8.1 10.9-1.4C13.4 3.8 6 8.1 0 0Z',i%2?tone:'#b03232',null,0,.81+.168*sin(2*j+i*1.49))+
   E(3.2,0,2.6,'#841728',2.6,.52)+P('M7.3-4.3L9.2-3.3','none','#ffeac8',.8,.83),tr(0,0,.97+.09*sin(i+j),i*360/count+4*cos(3*i+j))))+
   P(many(5,i=>'M0 0L'+pt(4*cos(T*i/5),4*sin(T*i/5))),'none','#facb77',.7)+many(5,i=>E(4*cos(T*i/5),4*sin(T*i/5),.78,'#ffdd89')))
}
const plum=(x,y,r,rot,m,g)=>U('plum'+(g<.182?3:5)+(m<.42?0:m<.69?1:2),x,y,r*.1,rot*180/PI)


// Forked tails touch the old nib coordinates. Wing joints and the tips
// have separate phases, with moments of glide on each side of the downstroke.
function bird(x,y,z,a,t,j,alpha,night=0,tx,ty){
 if(alpha<.003)return ''
 const stone=j?'#263940':'#8e3026'
 const top=rgb(stone,j?'#c2d5d2':'#f7af87',night),end=rgb(j?'#182d32':'#6f241f',j?'#ecf3e6':'#ffddbb',night)
 const wing=rgb(j?'#446165':'#b84532',j?'#90b7c4':'#e7845a',night)
 const throat=j?'#b86741':'#f7b778'
 const phase=t*19.9+2.65*j+1.3*sin(1.9*t+j)
 const drive=.37+.63*S(-.55,.34,sin(t*3.45-j))
 const h=sin(phase)*drive,b=sin(phase-.83)*drive
 const bank=.21*sin(2.9*t-j)+.15*sin(t*5+j)
 const lead=4*sin(phase-.42)*drive
 function plume(d){
   let l=d*(25+11*h+2.7*d+6*bank*d),e=d*(34+9*b+7*bank*d),k=-30+5*b+lead
   return P('M6 0Q1 '+d*8+' -9 '+n(l*.79)+'Q-17 '+n(e*.88)+' '+pt(k,e)+
      'Q'+pt(k+12,e*.85)+' '+pt(-14,l*.42)+'L-15 '+n(l*.33)+'Q-10 '+n(l*.37)+' -5 0Z',d===1?top:wing)+
     P('M-2 '+n(d*4)+'Q-8 '+n(l*.74)+' '+pt(k+6,e-3*d)+'Q-10 '+n(l*.57)+' -8 '+n(d*5),end,null,0,.64)+
     P('M-3 '+n(d*5)+'Q-8 '+n(l*.73)+' '+pt(k+8,e-3*d),'none','#fff1d5',1.08,.72)
 }
 const tail=9.6+3*b
 let body=plume(-1)+P('M-7 -2 Q-18 -2 -38 '+n(-tail)+'Q-26 0 -13 1Q-25 4 -36 '+n(tail+4)+'Q-14 6 -4 3Z',end)
 body+=P('M-20 1Q-10 -6 2 -6Q11 -8 15 -2L22 0L14 1Q2 12 -20 1Z',top)
 body+=P('M-13 2Q-7 1 4 1L11 2Q2 10 -13 2Z','#ffecd3')+plume(1)
 body+=P('M5 1Q8 0 14 1Q8 7 5 1',throat)+P('M14-2L23-.6L14 1Z',end)
 body+=E(10,-2.7,1.6,'#fff6dc')+E(10.4,-2.8,.91,'#212729')
 const x0=x-z*10*cos(a),y0=y-z*10*sin(a)
 let join=tx==null?'':P('M'+pt(tx,ty)+'Q'+pt(x0-1.6*cos(a),y0-2*sin(a))+' '+pt(x,y),'none',top,1.34,.83)
 return '<g data-swallow="'+(j?'ink':'vermillion')+'"'+A(alpha)+'>'+join+G(body,tr(x,y,z,180*a/PI,z*(1+.115*sin(phase))))+'</g>'
}
const node=document.createElementNS('http://www.w3.org/2000/svg','g')
node.id='plum-studies';node.innerHTML=book;defs.append(node)


// A single stone arch. The near parapet, vault, far face and lamps have
// different depths, so the eye can travel below the keystone.
function archStudy(){
 const c=studio.c
 const q=x=>-108*pow(max(0,1-x*x/81000),2.35)
 const arc=(r,theta)=>[r*cos(theta),-.782*r*sin(theta)]
 const deck=samples(196,u=>{let x=-292+584*u;return [x,q(x)]})
 const arch=samples(128,u=>arc(103,PI*u))
 let pigment=c.createLinearGradient(0,-105,0,7)
 for(const [p,col] of [[0,'#526663'],[.18,'#839890'],[.44,'#9ca59a'],[.91,'#6a8281'],[1,'#345956']])pigment.addColorStop(p,col)
 const face=[...deck,[293,6],[103,6],...arch,[-103,6],[-293,6]]
 function solid(arr,col,alpha=1){
   alp(alpha,()=>{c.beginPath();for(let p of arr)c.lineTo(...p);c.closePath();c.fillStyle=col;c.fill()})
 }
 solid(face,pigment)
 // Worn masonry, with paper showing through at mortar joints.
 c.save()
 c.beginPath();for(let p of face)c.lineTo(...p);c.closePath();c.clip()
 for(let j=0;j<18;j++){
   let y=4-7*j
   for(let i=0;i<31;i++){
     let k=j*31+i,x=-314+i*21+(j%2)*10
     let u=rand(k)*1.8
     if(q(x)<y+10){
       solid([[x,y-u],[x+19,y],[x+20,y-6],[x+u,y-7]],k%2?'#f9eac0':'#1d474a',.04+.135*rand(k+116))
       line([[x+u,y-5],[x,y],[x+19,y-.9*rand(k+3)]],'#294440',.44,.48)
       line([[x+.33,y-5],[x+.38,y-.5],[x+15,y-1]],'#eadbb5',.31,.63)
     }
   }
 }
 c.restore()
 solid([...arch,...samples(128,u=>arc(113,PI*(1-u)))],'#465e5c')
 for(let i=0;i<43;i++){
   let a=i*PI/43,b=a+.069
   solid([arc(103,a),arc(112.5,a),arc(112.5,b),arc(103,b)],i%3?'#a6aa94':'#d0c7ab',.62+.33*rand(i+50))
   line([arc(103.1,a),arc(112.5,a)],'#354d4a',.65)
 }
 line(arch,'#172e34',2.18,.64)
 line(samples(128,i=>arc(114.5,PI*i)),'#e5d9b2',.79,.8)
 line(deck,'#273e3b',3.55)
 line(deck.map(([x,y])=>[x,y-1.32]),'#d0b88a',1)
 for(let i=-15;i<=15;i++){
   let x=i*18,y=q(x),tone=i%3?'#314746':'#243737'
   line([[x,y],[x,y-17]],tone,2.23)
   line([[x+.6,y],[x+.6,y-16]],'#d8c393',.57)
   dot(x,y-17,1.68,tone);dot(x+.23,y-17.65,.6,'#e6d6b1')
 }
 for(let l of [5,13,15]){
  let pts=deck.map(([x,y])=>[x,y-l])
  line(pts,'#253d3e',l===15?1.9:1.12)
 }
 for(let i=0;i<126;i++){
   let x=rand(12+i)*518-259,y=q(x)+3+rand(174+i)*6
   dot(x,y,.47+1.42*rand(207+i),i%2?'#4f6551':'#516454')
 }
 for(let d of [-1,1]){
   let x=d*89,y=q(x)
   line([[x,y],[x,y-68],[x+19*d,y-68]],'#273b35',1.92)
   line([[x,y-59],[x+7*d,y-68]],'#273b35',1)
   line([[x+14*d,y-68],[x+14*d,y-60]],'#273b35',.7)
   let l=x+14*d
   solid(V.curve([l,y-61],[l-11,y-61,l-10,y-40,l,y-40],[l+10,y-40,l+11,y-61,l,y-61]),'#a3462a')
   for(let j of [1,2,3])line([[l-6,y-59+4.6*j],[l+6,y-59+4.6*j]],'#db9c65',.57)
   line([[l,y-40],[l,y-32]],'#ab4933',1.12)
 }
}
// Masses of leaves are built from wet brushstrokes, cached locally. Rotate
// the fine tips independently so the nearest sprays bend in the wind.
function willowBough(){
 let c=studio.c
 for(let m=0;m<8;m++){
   let h=110+rand(m)*198,rx=24*m+41*rand(5+m),s=rand(m*6+8)*T
   const stem=q=>[rx+21*sin(q*2+s)-46*q*q,-45+h*q]
   const p=samples(40,stem)
   sizePath(p,'#455a40',p.map((_,i)=>2.3-i*.043),.81)
   for(let j=0;j<27;j++){
     let id=m*31+j,frac=.1+.88*(j/27),[x,y]=stem(frac)
     let d=(j%2?1:-1)*(6+rand(id+6)*13)-8,l=15+rand(id+19)*29
     const points=V.curve([x,y],[x+d*.7,y+5,x+d*.63,y+l*.66,x+d,y+l])
     sizePath(points,['#254b44','#54745a','#7f8f62','#889858'][id%4],points.map((p,i)=>pow(max(0,sin(PI*i/points.length)),.72)*(3+3.55*rand(id))),.54+.4*rand(id-3))
   }
 }
}
function willows(x,y,k,t,d){
 const c=studio.c
 for(let i=0;i<3;i++){
   c.save();c.translate(x+i*125*k*d,y-17*i*k)
   c.scale(d*k,k*(1-.13*i))
   stamp('willow',0,0,1,willowBough,.075*sin(1.61*t+i*.57))
   c.restore()
 }
}
function arch(t,cx,h,speed,night){
 const c=studio.c,z=(149.55-t)*speed
 if(z<-50)return
 const k=740/max(8,z),back=740/max(8,z+47)
 const at=r=>[640-cx*r,h+42*r]
 const [x,y]=at(k)
 if(back>19)return
 // The darker back wall becomes visible above the passing viewer.

 function archPoint(a,r){
   return [640+(103*cos(a)-cx)*r,h+(42-80.55*sin(a))*r]
 }
 if(k<27){
   for(let i=0;i<46;i++){
     let a=PI*i/46,b=PI*(i+1)/46
     let run=[archPoint(a,k),archPoint(a,back),archPoint(b,back),archPoint(b,k)]
     c.beginPath();for(let p of run)c.lineTo(...p);c.closePath()
     c.fillStyle=i%4?'#364947':'#40504b';c.fill()
     line([...run,run[0]],'#30403f',.67*k,.66)
   }
   stamp('moonArch',x,y,k,archStudy)
   let depth=night*.61
   for(let side of [-1,1]){
     glow(x+side*103*k,y-135*k,47*k,'#f7a951',.41+depth)
     glow(x+side*103*k,y-135*k,11*k,'#ffe091',.64+depth)
   }
   // Broken, foreshortened reflection in the moving water.
   for(let j=0;j<29;j++){
     let o=j*.023,r=sin(o*PI),xx=103*sqrt(max(0,1-o*o))
     for(let d of [-1,1]){
       let y1=y+k*(4+41*o),x1=x+d*k*(xx+sin(64*o+t*3)*3)
       line([[x1,y1],[x1+d*(132-44*r)*k,y1+.6*k]],j%3?'#324f51':'#ead8b2',1.7*k,.3*(1-o))
     }
   }
 }
}


// A lake at dawn. Depth is measured along a single camera path. No dissolve
// between the moon, the bridge and the cliffs on the far bank.
function skyAndWater(t,h,night,warm,drift){
 const c=studio.c
 c.place(paper,0,0)
 let sky=c.createLinearGradient(0,0,0,h+51)
 const tones=[['#809ea3','#10253b'],['#b7c9bd','#23435a'],['#fff2d8','#6e8b92'],['#fff3db','#e4c39c']]
 for(let i=0;i<4;i++)sky.addColorStop([0,.46,.85,1][i],rgb(tones[i][0],tones[i][1],night))
 alp(.91-.37*warm,()=>{c.fillStyle=sky;c.fillRect(0,0,1280,h+51)})
 grade(h-271,370,'#e8af73',.12+.31*warm)
 let mx=437+136*S(134,146,t)+52*sin(drift*.0007),my=h-209-27*cos(t*.49)
 let moon=1-S(139.8,146.31,t)
 if(moon>0){
   alp(moon,()=>{
     glow(mx,my,268,'#cbe9e9',.38)
     glow(mx,my,134,'#fff3d3',.44)
     stamp('luna',mx,my,(62+14*sin(.32*t))/75,()=>lunar(0,0,75,0),.035*(t-136))
     glow(mx,my+6,83,'#fffadd',.44)
     for(let i=0;i<146;i++){
       let x=frac(rand(i)-drift*.000022)*1320-20,y=rand(i+46)*h*.91
       if(hypot(x-mx,y-my)>80)alp(.23+.4*(.5+.5*sin(t*2.34+i)),()=>dot(x,y,.37+1.27*rand(i+23),'#fff9e4'))
     }
   })
 }
 let shine=mix(mx,670-126*sin(.36*t),1-moon)
 glow(shine,h-153,227,'#f9bd72',.64*warm,.78)
 glow(shine,h-127,137,'#fffbe5',.88*warm,.63)
 // A pale bank of cloud builds out of three broken washes.
 for(let i=0;i<9;i++){
   let x=1850*frac(rand(i+3)+t*.014-drift*.000006)-290
   glow(x,h-203+79*cos(i*4.4),280+50*cos(i),'#fff4e5',.19,.032+.042*rand(i+44),.03*sin(i))
 }
 cloudlet(123-drift*.045,132,4,.87,night>.65?'#dfebdd':'#995739',.28)
 cloudlet(1156-drift*.065,119,6,.96,night>.65?'#dfebdd':'#aa7851',.3,-1)
 const waterInk=c.createLinearGradient(0,h+10,0,750)
 waterInk.addColorStop(0,rgb('#f6ebcf','#a3b4b5',night))
 waterInk.addColorStop(.28,rgb('#bbcec5','#496a7b',night))
 waterInk.addColorStop(1,rgb('#719797','#0d263f',night))
 alp(.93-.35*warm,()=>{c.fillStyle=waterInk;c.fillRect(0,h,1280,730-h)})
 glow(shine,h+112,95,'#f8dfa2',.63,2.7,.07)
 for(let m=0;m<8;m++){
   let col=['#ffffed','#ecb871','#2a5259','#547871'][m%4]
   let d=many(50,i=>{
     let id=i*17+m*94
     let z=frac(rand(id-9)-drift*.000115),near=(1-z)**2.7
     let x=(rand(id+25)-.5)*(1420+near*1501)+632+13*sin(t*2+id)
     if(m===1||m===4)x=shine+(rand(id)-.5)*(62+231*near)
     let y=h+15+near*385,l=6+(24+near*64)*rand(id)
     return 'M'+pt(x,y)+'q'+pt(l*.61,1.58*cos(t*3+i))+' '+pt(l,.42*sin(i))
   })
   c.data+=P(d,'none',col,.74+.13*m,m===1||m===4?.73:.26)
 }
}
// Layers of ink mountains. Each outcrop passes the eye on its own plane.
function hills(t,h,drift,night,warm){
 const farInk=['#446278','#a3b8b0','#455f67','#d4e0db'],cool=['#2a5a65','#8eaaa0','#265055','#d8e3d5']
 const gorge=span(t,144,149.7,154.7,160.3)
 // 运镜转为横摇时，沿江的行程转入横移。山峰固定在岸后，山形本身不随屏幕位置变化。
 const u=sat((t-156.36)/2)
 const side=2*(u*u*u-.5*u*u*u*u)+max(0,t-158.36)
 const along=drift-speed*side,across=center(t)+panSpeed*side
 for(let layer=0;layer<3;layer++){
   const palette=[farInk,jade,cool][layer]
   for(let i=-3;i<=7;i++){
     const id=i+6+layer*9
     const depth=[11500,7770,5770][layer]+264*cos(2.83*id)
     const zoom=(depth-1450)/(depth-along)
     const x0=183+i*382+(layer%2)*149
     const x=640+(x0-640)*zoom-across*740/(depth-along)
     const factor=.63+.42*rand(id)+.19*layer+.16*sin(.7+id)
     // 侧移到右岸时，让歌词后方的山脊比峡口低一层。
     const height=1-.35*S(986,1377,x0)
     const scale=factor*(.89-.48*gauss(x0-620,275))*zoom*height
     if(x < -293*scale||x>1280+293*scale)continue
     const y=h+(33+layer*7+16*cos(i*5.3))*zoom
     hill(x,y,scale,id,palette,[.36,.55,.77][layer])
   }
   grade(h-74,156,layer===2?'#fdf4e0':'#dceddf',.43)
 }
 for(let j=0;j<6;j++){
   let x=398*j-186-(across+.11*along)*.135
   glow(x,h+3+26*sin(j),447,'#fff9e7',.66,.075)
 }
 glow(1110-.054*(across-2270),245,376,'#fff6dd',.47*S(161.62,164.07,t),.57)
 // 峡谷整体隐现，岩壁之间保持遮挡。
 if(gorge>.001){
   const c=studio.c
   c.data+='<g opacity="'+gorge.toFixed(5)+'">'
   const main=c.main;c.main=false
   for(let j of [-1,1]){
     let z=1975-75*(t-146)+j*130
     let k=880/z
     let x=646+j*667*k-49*sin(.57*t)
     let y=h+27+k*54
     hill(x+j*k*330,y+42*k,k*3.97,16+j,j===1?jade:cool,.61)
     hill(x,y,k*2.97,21+j,j===1?cool:jade,.81)
     if(j===1){
       // A river of silver ink falls into mist. Short highlights travel downstream.
       let w=202*k
       let at=v=>[x-52*k-w*(.27*sin(v*5)+v*.5),y-(1-v)*w*.91]
       for(let i=0;i<18;i++){
         let part=samples(35,q=>{let [a,b]=at(q);return [a+k*(9*sin(4*q+i)+i),b]})
         sizePath(part,i%5?'#fffdf3':'#779b9f',part.map((_,u)=>k*(.14+2.1*sin(PI*u/36))),.57)
       }
       for(let i=0;i<26;i++){
          let p=frac(1.36*t+rand(i)),[a,b]=at(p)
          alp(.7*sin(PI*p),()=>dot(a+k*rand(i+21)*22,b,k*1.94,'#fffef5'))
       }
       glow(...at(.96),166*k,'#fffdf3',.95,.25)
     }
     glow(x,y+8,410*k,'#f8fbe8',.79,.18)
   }
   c.data+='</g>';c.main=main
 }
}


const speed=102
// World distance along the canal is measured in seconds of camera travel.
// The bridge spans z=149.55. Water lies 42 units below the eye.
const axis=[[132,-248],[136,-221],[140.4,-130],[144,-30],[146,22],[148.4,9],[149.6,0],[152,-58],[154,-82],[157,0],[159,64],[162,143],[166,191],[169,169]]
const center=t=>V.key(t,axis)
function lens(t){
 const travel=(t-134)*speed
 return {travel,h:351+25*cos((t-135)*.58)-32*S(145,149,t)+40*S(151,155,t)+34*S(157,163,t),cx:center(t)}
}
const lead=[
 [[134,191],[136.7,242],[140.3,384],[143.7,259],[146.5,355],[149.6,424],[153,243],[155.7,212],[159.8,342],[162,380]],
 [[134,274],[137.6,347],[141.8,222],[144.7,348],[147.6,267],[150.2,301],[153.6,399],[157.9,233],[161,337]]
]
const lanes=[
 [[134,54],[137.3,47],[140,23],[143,42],[146,3],[149.55,18],[152.6,38],[155.6,56],[158,20],[161.6,49],[165,28]],
 [[134,-34],[137,-48],[141.8,-63],[144,-25],[147,-50],[149.55,-17],[152.8,-31],[155.8,-56],[158,-31],[161.6,-57],[165,-14]]
]
const altitude=[
 [[134,74],[137.6,45],[140.3,9],[143.7,30],[147.2,69],[149.55,31],[151.6,19],[154.3,60],[157.4,8],[159.9,57],[164.5,24]],
 [[134,39],[137.4,19],[141.3,51],[144.8,12],[147.3,25],[149.55,45],[152.4,12],[155.1,31],[157,57],[160,8],[164,53]]
]
function location3(s,j){
 let z=s+V.key(s,lead[j])/speed
 return [center(z)+V.key(z,lanes[j]),V.key(z,altitude[j])+1.14*sin(s*5.52+j),z]
}
function screenAt(where,t,cam){
 const [u,v,w]=where
 let k=740/max(18,(w-t)*speed)
 return [640+(u-cam.cx)*k,cam.h+(42-v)*k,k]
}
// The last refrain turns the view to the bank. Forward distance now
// projects to the right. The brush trails keep their place on the moving page.
const broadside=t=>S(156.36,158.36,t)
const sideMarks=[
 [[156.36,953,424],[157.18,802,352],[158.08,669,338],[159.22,706,377],
  [160.54,788,406],[161.72,863,341],[163.01,777,311],[164.38,670,377],
  [165.44,707,416],[166.28,753,478],[167.14,759,446],[167.66,715,359]],
 [[156.36,767,442],[157.18,582,487],[158.08,452,453],[159.22,526,416],
  [160.54,728,420],[161.72,817,392],[163.01,845,350],[164.38,824,316],
  [165.44,759,356],[166.28,803,427],[167.14,856,507],[167.66,800,523]]
].map(rows=>[1,2].map(i=>rows.map(row=>[row[0],row[i]])))
const panSpeed=302
function returnPath(s,j,t){
 let [xs,ys]=sideMarks[j]
 let x=V.key(s,xs)+panSpeed*(s-t),y=V.key(s,ys)
 if(t>166.32){
   const u=S(166.32,167.39,t),q=studio.returnPoint(s,j,t)
   x=mix(x,q[0],u);y=mix(y,q[1],u)
 }
 return [x,y]
}
function traceAt(s,j,t,cam){
 const w=broadside(t)
 if(w>=1)return returnPath(s,j,t)
 let p=screenAt(location3(s,j),t,cam)
 if(!w)return p
 let q=returnPath(s,j,t)
 return [mix(p[0],q[0],w),mix(p[1],q[1],w)]
}
function sideHeading(t,j,cam){
 let [a,b]=traceAt(t-.047,j,t,cam),[u,v]=traceAt(t+.047,j,t,cam)
 let heading=atan2(v-b,u-a)
 if(t>167.22){
    let q=S(167.22,167.43,t),angle=studio.joinDirection(t,j)
    heading+=q*atan2(sin(angle-heading),cos(angle-heading))
 }
 return heading
}
// Rear view. The inner arm drives the stroke, the wrist sweeps back,
// and the primaries follow with a delay. Roll follows the turn of the river.
function overWater(t,j,night,roll,pitch,zoom,x,y){
 const phase=t*20.1+2.1*j+1.72*sin(2.3*t+j)
 let drive=.2+.8*S(-.55,.51,cos(t*2.1+2*j))
 let flex=drive*sin(phase),lift=drive*sin(phase-.85)
 let mantle=rgb(j?'#1c3435':'#932b24',j?'#172c40':'#ac3622',night)
 let wing=rgb(j?'#304d52':'#b64330',j?'#405e6a':'#d7653d',night)
 let edge=rgb(j?'#162831':'#612120',j?'#182634':'#7c2923',night)
 let shape=''
 for(let d of [-1,1]){
   let e=-7-10*flex,tip=-8-19*lift
   let w=38-5*flex*flex-2*lift
   let arm='M1-2Q7 '+n(e-1)+' '+pt(18,e)+'Q28 '+n(e-1)+' '+pt(w,tip)+
     'Q'+pt(w-10,tip+6)+' '+pt(22,e+7)+'Q15 '+n(e+7)+' 4 6L1 6Z'
   let fan=P(arm,wing,edge,.56)+
     P('M3 0Q16 '+n(e-3)+' '+pt(w-2,tip)+'Q23 '+n(e+5)+' 5 4Z',mantle)+
     P('M5 0Q15 '+n(e-2)+' '+pt(w-8,tip+2),'none','#f4dfb5',.61,.8)+
     many(4,i=>P('M'+pt(6+i*3,4+(e*.22*i))+'L'+pt(12+i*3,e*.28*(i+1)+5),'none',edge,.79,.52))
   shape+=G(fan,'scale('+d+' 1)')
 }
 let tail=12+3*lift
 shape+=P('M-3 5Q-4 12 '+pt(-tail,22)+'Q-1 16 0 11Q2 17 '+pt(tail,22)+'Q5 12 3 4Z',edge)
 shape+=P('M0-9C-7-8-8 4 0 13C8 3 7-9 0-9Z',mantle,edge,.6)+
        P('M-4 4Q0 6 4 4L0 10Z','#fff1d7',null,0,.84)+E(0,-6,3.86,edge,3.65)+
        P('M-3-6Q0-8 3-6','none','#f6d8a2',.68,.82)
 return G(shape,tr(x,y,zoom,roll*180/PI,zoom*(.9+.12*pitch)))
}
function pair(t,night){
 let c=studio.c,cam=lens(t),alpha=S(135.02,136.32,t)
 if(!alpha)return
 const end=broadside(t),turn=S(157.13,158.12,t)
 let birds=[0,1].map(j=>{
   const world=location3(t,j),p=screenAt(world,t,cam)
   let [x,y]=traceAt(t,j,t,cam),k=mix(p[2]*.398,.72+.062*sin(t*1.43+j),end)
   let ds=min(1.78,(world[2]-t)*.76,t-135.02)
   let len=mix(ds,1.22,end)*(1-S(166.74,167.81,t))
   let path=samples(41,q=>traceAt(t-(1-q)*len,j,t,cam))
   let prev=location3(t-.31,j),ahead=location3(t+.31,j)
   let dx=(ahead[0]-prev[0])/(speed*(ahead[2]-prev[2]))
   let roll=.44*Math.tanh(dx*1.8)+.22*Math.tanh((ahead[0]+prev[0]-2*world[0])*.76)
   let pitch=Math.tanh((ahead[1]-prev[1])*.14)
   return {world,j,x,y,k,roll,pitch,path}
 }).sort((a,b)=>b.world[2]-a.world[2])
 for(let {j,path,k,x,y,world,roll,pitch} of birds){
    let col=rgb(j?'#203a40':'#aa3126',j?'#29414f':'#b1442d',night)
    let nib=path.map((p,i)=>pow(i/41,.77)*(.86+.14*sin(i*.14+2*t))*(2.05+1.5*k))
    sizePath(path,'#ffedc4',nib.map(w=>w*1.68),alpha*.51)
    sizePath(path,col,nib,alpha*.91)
    sizePath(path,col,nib.map(w=>w*2.56),alpha*.068)
    // Place a broken reflection below the bird when it skims the water.
    let g=(1-S(12,38,world[1]))*(1-end)*alpha
    if(g>0){
      let cy=screenAt([world[0],-world[1],world[2]],t,cam)[1]
      for(let i=0;i<6;i++){
        let off=4*sin(t*8+i*12),l=(28+11*cos(5*t+i*2)-i*2)*k
        line([[x+off-l,cy+3*i],[x+off+l,cy+3*i]],col,1.32,.27*g)
      }
    }
    if(turn<1)c.data+='<g data-swallow="'+(j?'ink':'vermillion')+'"'+A(alpha*(1-turn))+'>'+overWater(t,j,night,roll,pitch,k,x,y)+'</g>'
    if(turn>0){
      const heading=sideHeading(t,j,cam)
      if(t>166.75){
        const q=S(166.75,167.43,t)
        k=mix(k,j?.59:.63,q)
        x+=q*(9.7*k+3)*cos(heading);y+=q*(9.7*k+3)*sin(heading)
      }
      c.data+=bird(x,y,k,heading,t,j,turn,night).replace('data-swallow=',turn<1?'data-turn=':'data-swallow=')
    }
 }
}


// The same water plane carries reflections, reed beds and small foam crests.
// A mark very close to the eye crosses the frame much faster than distant ones.
function current(t,h,cx,night){
 const c=studio.c
 let a=span(t,134.75,136.64,157.79,160.51)
 if(a<.001)return
 let paths=['','','',''],grass=['','',''],pads=['','']
 for(let i=0;i<720;i++){
   let when=135+rand(i+47)*34,dist=(when-t)*speed
   if(dist<75||dist>1050)continue
   let k=740/dist,x=640+k*(center(when)-cx+(rand(i*3+143)-.5)*621)
   if(x< -100||x>1380)continue
   let y=h+k*42,w=k*(2+9*rand(217+i)),bend=k*.25*cos(t*3.76+i)
   let f=i%4
   paths[f]+='M'+pt(x-w,y)+'q'+pt(w,bend)+' '+pt(2*w,bend*.25)+'q'+pt(-w,-.42*k)+' '+pt(-2*w,-bend*.25)+'Z'
 }
 for(let i=0;i<4;i++)c.data+=P(paths[i],[night>.6?'#b4c6c4':'#4a7974','#fff8df','#fff4d4','#416865'][i],null,0,a*[.19,.47,.48,.22][i])
 // Clusters thin out beneath the bridge to leave the central channel open.
 for(let j=0;j<39;j++){
   let w=136+j*.694,side=j%2?1:-1
   if(w>146.8&&w<151.33)continue
   let dz=(w-t)*speed
   if(dz<72||dz>796)continue
   let k=740/dz,bankX=side*(103+rand(163+j)*82)+center(w)
   let x=640+k*(bankX-cx)
   if(x< -130*k||x>1280+130*k)continue
   for(let i=0;i<24;i++){
     let id=i+126*j,u=bankX+64*(rand(id)-.5),z=740/(dz+76*(rand(id+37)-.5))
     let base=640+(u-cx)*z,y=h+42*z
     if(base< -40||base>1320)continue
     let l=z*(6+rand(id+13)*17),v=l*(.28*sin(id*8)+.11*sin(3*t+j))
     let m=base+v,top=y-l
     if(i<19)grass[i%3]+='M'+pt(base,y)+'Q'+pt(base,y-l*.64)+' '+pt(m,top)+'Q'+pt(base+1.13*z,y-l*.55)+' '+pt(base,y)+'Z'
     let r=z*(2+5*rand(id+17))
     pads[i%2]+='M'+pt(base-r,y)+'q'+pt(r,-r*.22)+' '+pt(r*2,0)+'q'+pt(-r,.4*r)+' '+pt(-r*2,0)+'Z'
   }
 }
 for(let j=0;j<2;j++)if(pads[j])c.data+=P(pads[j],j?'#daae6e':'#395653',null,0,.54*a)
 for(let j=0;j<3;j++)if(grass[j])c.data+=P(grass[j],['#345e54','#627853','#9b8d55'][j],null,0,.78*a)
}

function shores(t,h,cx,night){
 const c=studio.c
 const place=(arrive,side,dist)=>{let k=740/max(10,(arrive-t)*speed);return [640+(dist*side-cx)*k,h+42*k,k]}
 // Two banks slip past at different rates. The boat's position is tied to the water plane.
 // Keep the feet of the arch fixed to their banks. A second group
 // of buildings beyond the bridge does not overtake the near village.
 if(t<147.23){
   let k=740/((149.55-t)*speed)
   for(let side of [-1,1]){
     let x=640+(486*side-cx)*k
     if(x< -332*k||x>1280+332*k)continue
     alp(.92,()=>bank(x,h+43*k,.825*k,0,side<0))
     glow(x,h+57*k,215*k,'#e5dbb7',.35,.055)
     if(night>.01){
       for(let n=0;n<9;n++){
         let px=x+(n*45-176)*.825*k,py=h+31*k
         glow(px,py,14*k,'#f5c474',.55*night)
         alp(.83*night,()=>dot(px,py,1.69*k,'#ffd789'))
       }
     }
   }
 }
 for(let i of [-1,1]){
   let [x,y,k]=place(i===-1?160.54:165.7,i,i===-1?538:691)
   let a=span(t,144,148.6,156.13,158.22)
   if(a<.001||k>4||x< -436*k||x>1280+436*k)continue
   alp(a*.86,()=>bank(x,y,k*.94,0,i===-1))
   glow(x,y+7,205*k,'#f1ece1',.46*a,.065)
 }
 let g=span(t,135,136.6,141.47,144.41)
 if(g>.001)alp(.75*g,()=>{
   for(let i=0;i<15;i++){
     let s=.09+.31*rand(i+19)
     let x=1560*rand(i*5)-107-13*(t-138)*s,y=457-((t-134)*69+80)*s-231*rand(i+2)
     stamp('small-lamp',x,y,s,()=>lantern(0,0,1,1,0),.07*sin(t*2+i))
   }
 })
 let [,y,k]=place(151.36,-1,97+12*(t-141))
 if(k<4&&t<150.2){
   let xx=640-cx*k-k*(61+15*(t-141))
   riverSkiff(xx,y+2.1*sin(t*2),k*.62,t,span(t,137,139,148.72,149.66),.81)
 }

 let z=span(t,149.17,152.3,159.44,160.21)
 if(z>0){
    let [u,v,m]=place(164.69,1,268-12*(t-155))
    let sx=u-123*(t-155.78)-498*S(157.42,159.62,t)
    if(m<3.8)riverSkiff(sx,v+74*S(155.3,160.55,t)+1.52*sin(t*3),.78*m,t,z,.91)
 }
 if(t>156.82){
   let l=S(156.82,160.45,t)
   let x=1071-(panSpeed*.315)*(t-157)
   alp(.83*l,()=>{
     bridge(x,h+168,.98)
     bank(x+400,h+175,.82,0,false)
     bank(x-413,h+171,.68,0,true)
     glow(x,h+175,460,'#fffbeb',.56,.081)
   })
 }
}
function foreground(t,cx,h){
 const c=studio.c
 for(let [when,d,side,color] of [[153.99,508,-1,jade],[156.91,628,1,jade],[162.74,658,-1,far]]){
   let k=740/max(60,(when-t)*speed)
   let x=640+(d*side-cx*.16)*k,y=h+77*k
   if(k>6.1||x< -370*k||x>1280+370*k)continue
   let opacity=S(.54,1.19,k)*(.68+.32*S(149.5,151,t))*(1-span(t,141.7,144,149.4,150.8))
   if(opacity<.01)continue
   alp(opacity,()=>{
      hill(x,y,1.16*k,23+side,color,.93)
      glow(x,y,456*k,'#f7f9ef',.61,.074)
   })
 }
 let l=span(t,136.2,138.32,142.52,144)
 if(l>0)alp(l*.78,()=>{
   let u=t-136.8
   willows(-122-u*71,-151+9*cos(t*2),1.5,t,1)
   willows(1061+u*38,-83-14*u,.96,t,-1)
 })
 let f=span(t,154.81,157.62,166.07,168.32)
 if(f>0)alp(f,()=>{
   let u=t-158
   // The sprays are the same studies used for the opening title.
   c.save();c.translate(24-u*172,-162+22*sin(t*.86));c.rotate(.061*sin(t*1.3));spray(0,0,1.23,1);c.restore()
   // The near spray passes in front of the river, at the same pan rate as the foreground.
   const branch=1470-panSpeed*1.12*(t-162.04)
   if(branch>-125&&branch<2150){
     c.save();c.translate(branch,-151+9*cos(t*.8));c.rotate(.032*cos(t*1.43));spray(0,0,1.27,-1);c.restore()
   }
   falling(t,.9,(t-155)*146)
 })
}
function landscape(t,showPair=true){
 let {travel,cx,h}=lens(t)
 let night=1-S(138.5,148.33,t),warm=S(140.1,146.9,t)*(1-S(148.2,151.7,t))+.97*S(155.4,162,t)
 skyAndWater(t,h,night,warm,travel)
 hills(t,h,travel,night,warm)
 current(t,h,cx,night)
 shores(t,h,cx,night)
 // Once they pass the bridge, let its nearer face occlude their wakes.
 if(t<146.59)arch(t,cx,h,speed,night)
 if(showPair)pair(t,night)
 if(t>=146.59&&t<149.6)arch(t,cx,h,speed,night)
 foreground(t,cx,h)
}
return {bird,plum,landscape,pair}
}
