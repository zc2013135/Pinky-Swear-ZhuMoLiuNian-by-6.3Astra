// 朱墨流年。矢量图版只建一次，动画按原有视角投影。
function yearScenes({make,staticDefs,precise,S,WX,WAY,BASE,CUT,canalLens}){
 const {sin,cos,abs,PI:pi}=Math,clamp=x=>Math.max(0,Math.min(1,x))
 const n=x=>Math.round(x*100)/100,xy=(x,y)=>n(x)+' '+n(y),deg=180/Math.PI
 const many=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('')
 const r=i=>{const x=sin(52.79*i+7.186)*7193.712;return x-Math.floor(x)}
 const op=a=>a>=.999?'':' opacity="'+(Math.round(1000*clamp(a))/1000)+'"'
 const paint=(f,s,w,a)=>' fill="'+f+'"'+(s?' stroke="'+s+'" stroke-width="'+n(w)+'"':'')+op(a)
 const path=(d,f,s,w=1,a=1)=>'<path d="'+d+'"'+paint(f,s,w,a) + '/>'
 const pen=(d,s,w=1,a=1)=>path(d,'none',s,w,a)
 const e=(x,y,rx,ry,f,a=1,s,w=1)=>'<ellipse cx="'+n(x)+'" cy="'+n(y)+'" rx="'+n(rx)+'" ry="'+n(ry)+'"'+paint(f,s,w,a)+'/>'
 const tr=(x,y,k=1,angle=0,v=k)=>'translate('+xy(x,y)+') rotate('+precise(angle)+') scale('+precise(k)+' '+precise(v)+')'
 const g=(body,m='',a=1)=>a<.002?'':'<g transform="'+m+'"'+op(a)+'>'+body+'</g>'
 const use=(id,x=0,y=0,k=1,ang=0,a=1,v=k)=>a<.002?'':'<use href="#wi-'+id+'" transform="'+tr(x,y,k,ang,v)+'"'+op(a)+'/>'
 const url=id=>'url(#wi-'+id+')'
 let book=''
 function def(id,body){book+='<g id="wi-'+id+'">'+body+'</g>'}
 function wash(id,stops,radial=false,dir='x1="0" x2="0" y1="0" y2="1"'){
   let tag=radial?'radialGradient':'linearGradient'
   book+='<'+tag+' id="wi-'+id+'" '+(radial?'':dir)+'>'+stops.map(([p,h,a=1])=>'<stop offset="'+p+'" stop-color="'+h+'" stop-opacity="'+a+'"/>').join('')+'</'+tag+'>'
 }
 const blue='#163b40',pitch='#10282e',jade='#386360',silk='#f9ebc8',glint='#ffdf93',gold='#c79a52',cinnabar='#b44327'
 wash('inlay',[[0,'#80542d'],[.31,'#fee6a0'],[.7,'#ad7737'],[1,'#ffdea0']])
 wash('depth',[[0,'#10272e'],[.47,'#315658'],[1,'#152c32']])
 wash('sky',[[0,'#396669',.66],[.44,'#cbd6bd',.25],[1,'#fce5b5',0]])
 wash('gleam',[[0,'#fffbdd'],[.23,'#ffe2a0',.68],[1,'#ffce80',0]],true)
 wash('shade',[[0,blue,0],[.64,blue,0],[1,'#06343c',.48]],true)
 wash('moss',[[0,'#838b63'],[.43,'#48695d'],[1,'#183b40']])
 wash('ruby',[[0,'#9b2518'],[.53,'#dc5533'],[1,'#722722']])
 wash('cloud',[[0,'#fffff4',.91],[1,silk,0]],true)
 wash('pond',[[0,'#678e87',0],[.39,'#9ab8a6',.59],[1,'#568884',.9]])
 // Gilded cedar tracery and cut silk, drawn once. The opening is transparent.
 def('fret',pen('M-29 0V-14H14V2H-1V-5H6M29 0V14H-14V-2H-7M21-14H29V0M-21 14H-29V0',gold,2.4))
 def('flower',many(6,j=>g(path('M0 0C-7-8-6-14 0-19C6-14 7-8 0 0',gold,glint,.8,.82)+pen('M0-2V-12',blue,.8),'rotate('+60*j+')'))+e(0,0,3.8,3.8,cinnabar,1,glint,1.3))
 const cell=pen('M0 40L23 0H69L92 40L69 80H23ZM23 0L69 80M69 0L23 80M0 40H92',gold,1.3,.77)+
   pen('M46 40L46 13L69 26V54L46 67L23 54V26L46 13M46 40L69 26M46 40L69 54M46 40V67M46 40L23 54M46 40L23 26',silk,.85,.67)+e(46,40,4,4,gold)
 book+='<pattern id="wi-weave" width="138" height="80" patternUnits="userSpaceOnUse">'+cell+g(cell,tr(69,40))+g(cell,tr(69,-40))+g(cell,tr(-69,40))+g(cell,tr(-69,-40))+'</pattern>'
 // A small gilt wind bell with a cinnabar silk knot.
 def('tassel',pen('M0 0V49M0 6C-18 25-18 1 0 16S18 6 0 6M0 16L-13 29L0 41L13 29Z',cinnabar,2.6)+
   e(0,23,5,7,url('inlay'))+e(0,46,6,6,url('ruby'))+
   path('M-4 52Q-4 87-10 118Q0 125 9 117Q5 85 4 52Z',url('ruby'))+
   many(5,i=>pen('M'+(i-2)+' 54q1 23 '+(i-2)*2+' 63',i%2?gold:'#f79959',.8,.72))+pen('M-5 55H5M-5 59H5',glint,2))
 def('bell',pen('M0-380V-47',pitch,3.5)+e(0,-39,7,9,'none',1,gold,3)+
   path('M-30 0Q-20-4-19-23Q-17-35 0-35Q17-35 19-23Q20-4 30 0Q0 10-30 0',url('depth'),gold,2)+
   pen('M-24-6Q0 1 24-6M-17-26Q0-21 17-26M-20-12Q0-5 20-12',glint,1.2)+use('flower',0,-17,.34)+e(0,2,28,3.5,pitch,.94,gold))
 function bell(x,y,k,t,phase=0){
   const b=sin(t*2.7+phase)*4.5+sin(t*1.32)*3
   return g(use('bell')+use('tassel',0,3,1,b*1.7),tr(x,y,k,b*.22))
 }
 // One riverside pavilion, raised above a rocky promontory.
 def('pine',path('M-5 0Q-9-19 2-38L-6-72L5-110L-2-71L8-39L0-21L3 0Z',pitch)+
   pen('M0-30L-25-49L-49-48M0-45L29-67H48M-3-69L-21-83L-35-82M-2-72L23-83',pitch,3)+
   [[-38,-51,34],[34,-68,37],[-20,-84,27],[9,-104,33],[14,-41,18]].map(([x,y,d],j)=>g(
     many(14,i=>e(d*(r(j*15+i)*2-1),-13*r(81+i+j),d*(.13+.2*r(i)),3+6*r(i+80),i%4?blue:jade,.9))+
     many(26,i=>e(d*(r(j*113+i)*2-1),-9-13*r(i+48),.8+r(i)*2,1.23,i%4?'#90a268':glint,.61)),tr(x,y))).join(''))
 def('roof',path('M-125-32C-89-3-43-32-14-45L0-59L14-45C43-32 89-3 125-32Q120-12 88-5H-88Q-120-12-125-32Z',url('depth'),pitch,1.9)+
   many(25,i=>{let u=i-12;return pen('M'+xy(u*7,-44+23*sin(abs(u)*.15))+'L'+xy(u*8.3,-7-5*(u/12)**4),'#60807a',1.8,.84)})+
   pen('M-124-32C-89-3-43-32-14-45L0-59L14-45C43-32 89-3 124-32',gold,2.5)+pen('M-117-25Q-85 0 0-8Q85 0 117-25',silk,1.25)+
   pen('M-89-4H89',pitch,8)+pen('M-86-3H86',gold,1.4)+many(11,i=>path('M'+(i*15-80)+' 0l3 5h4l3-5Z',blue))+
   e(0,-61,4,5,gold)+pen('M0-66V-76',pitch,2.8))
 def('pavilion',
   path('M-96 0H96L105 8H-105Z',blue,gold,1.4)+
   path('M-57-79H57V-11H-57Z','#d4a875',null,1,.33)+
   many(6,i=>{let x=[-75,-52,-31,31,52,75][i];return pen('M'+x+'-82V-2',pitch,6.6)+pen('M'+(x+2)+'-76V-11',gold,1.1)})+
   path('M-82-90H82V-72H-82Z',jade,pitch,2)+many(5,i=>use('fret',i*29-58,-80,.44))+
   use('roof',0,-87)+use('roof',0,-123,.63)+
   pen('M-97-23H97M-97-5H97',pitch,4)+pen('M-97-20H97M-97-10H97',gold,1)+
   many(13,i=>pen('M'+(15*i-90)+'-26V-4',blue,3.4))+
   many(2,i=>g(pen('M0-105V-47',cinnabar,1.5)+e(0,-67,17,17,url('gleam'),.67)+e(0,-67,7,11,url('ruby'))+pen('M-4-77H4M-4-58H4M0-73V-61',gold,2),tr(i?98:-98,0))))
 def('shore',path('M-310-10L-165-39L-84-30L-30-45L98-31L224-12L293-2L195 6H-315Z',url('moss'))+
   many(19,i=>{let x=i*26-262,y=-(1-(x/320)**2)*(15+22*r(i));return g(path('M-20 1L-14-6L13-6L21 4L43 8L50 22L-41 24Z',i%2?jade:blue)+path('M-18 0L-11-8L13-6L5 0L-1 16L-36 19Z','#a0a879',null,1,.54)+pen('M-18 0L-11-8L13-6L22 4M-16 4L-2-1L9-1',gold,.96),tr(x,y,.76+r(i+61)*.59,-4+8*r(i+80),-y/25))})+
   use('pine',-177,-21,1.25)+use('pine',-83,-28,.76)+use('pine',185,-16,.62)+use('pine',-244,-11,.53)+use('pavilion',42,-38,.89)+
   pen('M-367 4H304M-265 7H273',blue,2)+many(90,i=>pen('M'+xy(r(300+i)*535-293,9+r(i)*42)+'h'+n(8+52*r(i+388)),i%3?jade:gold,.7+r(18+i)*1.7,.58*(1-r(i)))))
 function shore(x,y,k,a){
   return g(use('shore',1,5,1,0,.18,-.43)+use('shore')+e(0,24,438,31,url('cloud'),.51),tr(x,y,k),a)
 }
 // Leaves on one switch flex together about their point of attachment.
 for(let j=0;j<3;j++){
   const trunk=x=>sin(x*4.8+j)*12+16*x*x
   def('switch'+j,pen('M'+many(23,i=>xy(trunk(i/22),226*i/22)+' '),jade,1.43)+
    many(17,i=>{let p=i/17,l=(.5+r(j*47+i)*.76)*(1-.31*p)
     return g(path('M0 0Q-2 23 10 54Q-12 30 0 0Z',i%3?jade:'#667b4c','#2e5650',.38)+pen('M0 1Q-3 19 6 46','#bdb373',.81),tr(trunk(p),226*p,l,(i%2?34:-14)+10*sin(j+i),l))}))
 }
 def('willow',path('M-203-78Q-113 67 35 46C203 65 193-24 353-2L428-51L354-13C197-46 197 32 49 24Q-88 1-112-122Z',pitch)+
   pen('M-43 50Q64 32 99 42Q154 38 206 13M109 35Q138 23 149-16M199 12Q282-4 348-5L376-22','#9d8b5a',3,.76))
 const sprigs=[[-23,42,1.31],[9,39,.84],[39,39,1.17],[54,41,.63],[78,40,.87],[91,39,.48],[116,39,.71],[147,32,.98],[163,27,.56],[194,16,.33],[229,-1,.67],[263,-10,.41],[284,-11,.54],[324,-8,.31]]
 function willow(x,y,k,dir,t,al=1){
    return g(use('willow')+sprigs.map(([u,v,f],i)=>use('switch'+i%3,u,v,f,6*sin(t*1.35+.3*i)+3.6*sin(2*t+i)+4,.77+.18*r(i))).join(''),tr(x,y,k*dir,0,k),al)
 }
 // Shallow cornice at snow time. The far roof moves less than the hanging bell.
 def('snowRoof',path('M-1560 0V-259H-90Q-122-112 64-106Q101-101 144-136Q119-23 17-5L-67 3Z',url('depth'),blue,3)+
   path('M-517-67Q-222-57 43-82Q119-99 144-136Q113-79 51-61Q-123-34-517-32Z','#476467')+
   many(16,i=>g(path('M0 0H19L12 21H8Z',blue)+pen('M-4-40V-14L9-8L13-15V-42',gold,1.6,.68),tr(-i*29,1-13*(1-i/16)**3)))+
   pen('M-665-17Q-299-6-12-29Q101-45 138-119M-545-51Q-20-45 60-80',gold,2.1)+
   path('M-501-32Q-286-24-12-42Q108-64 144-136Q111-51-10-33Q-293-11-501-20Z','#f1f1e4')+
   path('M-5-8L43-31L13 6H2L-30-2Z',pitch))
 // Reeds and slender flags anchored to the water surface.
 def('rush',many(16,i=>{let h=-38-r(i)*83,x=(r(i+31)-.5)*134
   return path('M0 0Q'+xy(x*.21,h*.9)+' '+xy(x,h)+' Q'+xy(.31*x+5,h*.84)+' 4 0Z',i%4?jade:'#909057',null,1,.9)})+
   many(4,i=>g(pen('M0 0Q0-60 12-135',jade,1.4)+pen('M10-112L14-139',i%2?'#864629':'#b48144',5),tr(i*5,0,.72+r(i)*.27,19*i-35))))
 def('grass',use('rush',0,0,1,0,.24,-.36)+use('rush')+use('rush',57,6,.66,9)+use('rush',-57,-8,.47,-13)+many(17,i=>pen('M'+xy(r(i)*170-108,42*r(i+5))+'h'+n(21+r(i)*18),i%2?gold:jade,1.4,.74)))
 def('drift',path('M-9-1Q-5-10 6-5L5-3L9-2C9 7-2 8-9-1Z','#ce4935','#ab3126',.55)+pen('M-8-1L3 0','#ffb881',.86))
 def('foil',path('M-8 0L0-6L7-2L1 5Z',url('inlay')))
 // 以独立种子绘制山势，外轮廓、披麻皴、点苔和林木分别落笔。
 // 参考 shan-shui-inf 与 SVG_ShanShui-cli 的分层构图思路。图版初始化后不再取随机数。
 const tones=[
  ['#2d595a','#56877c','#c3cda4','#f0ead4','#c9a65a'],
  ['#25495a','#327076','#95aea2','#e1e9d8','#dfbd76'],
  ['#824030','#bb7144','#ebbb69','#faebcc','#f6ce7b'],
  ['#294958','#577789','#afc6c7','#e4ede8','#f4f3e7'],
  ['#204444','#617650','#aabc73','#f4e4cc','#eed7a3']
 ]
 function fold(id,seed,palette,profile){
  const [ink,mid,light,base,rim]=tones[palette]
  const rnd=i=>r(seed*617+i)
  const noise=(p,o)=>{
   let lo=Math.floor(p),a=p-lo
   return (1-a)*rnd(o+lo)+a*rnd(o+lo+1)-.5
  }
  // 以手绘峰顶、峭壁和鞍部为锚点，保留每组山脊的辨识度。
  function h(x){
    const u=clamp(x/600),p=u*(profile.length-1)
    let lo=Math.min(profile.length-2,Math.floor(p)),a=p-lo
    let y=profile[lo]+(profile[lo+1]-profile[lo])*(a*.69+.31*S(0,1,a))
    return y*(1+.176*noise(u*21,31)+.088*noise(u*56,90)+.048*noise(u*136,191))+
          sin(pi*u)*(21*noise(u*12,470)+9*noise(u*72,307))
  }
  const ridge='M'+many(241,i=>xy(i*2.5,-h(i*2.5))+' ')
  wash(id+'h',[[0,ink],[.28,mid],[.68,light],[.9,base,.19],[1,base,0]])
  // 两端沿原坡向逐渐入雾，整条闭合线位于透明的山脚下。
  const foot=ridge+'C619 8 629 13 652 17S684 26 709 28Q753 34 788 62H-188Q-152 36-102 30C-71 26-59 17-44 15Q-22 11 0 0Z'
  let face=path(foot,url(id+'h'))
  let facets='',lightLines='',darkLines='',dots='',trees=''
  for(let i=0;i<82;i++){
    let x=5+590*rnd(1031+i),y=h(x)-3
    if(y<16)continue
    let dir=.43*sin(x*.034+seed)+.5*(x/300-1)
    let f=(v,off)=>{
      let k=v*(y*.81),p=x+k*dir+6*sin(8*v+i)+off
      return xy(p,Math.max(-h(p)+1,k-y+3*noise(17*v,850+i)))
    }
    let top=x,shade=noise(x*.034,919)
    let stroke='M'+xy(top,-y)+' '+many(11,j=>f((j+1)/11,0)+' ')
    facets+=path(stroke+' '+many(10,j=>f(1-j/10,(1-j/10)*(rnd(1201+i)*31-14))+' ')+'Z',shade>.06?ink:base,null,1,.1+.19*rnd(i))
    for(let k=0;k<4;k++){
     let start=rnd(i*5+k+3180)*.47,len=.17+.36*rnd(2600+i*4+k)
     let line='M'+many(7,j=>f(start+j*len/6,2.38*k+2*noise(j*.43,4900+k*83+i))+' ')
     if(k===0||shade<-.16)lightLines+=line
     else darkLines+=line
    }
    if(i%3===0)for(let k=0;k<13;k++){
     let p=x+23*rnd(511+i*40+k)-9,depth=rnd(4000+i*14+k)*19
     dots+='M'+xy(p,-h(p)+depth)+'l'+xy(.6+2.7*rnd(192+i+k),-.7)
    }
  }
  for(let j=0;j<8;j++){
    const a=53+490*rnd(1630+j)
    for(let k=0;k<6;k++){
      let x=a+43*rnd(j*8+k+1540)-21
      let y=-h(x)+3,w=6+14*rnd(1513+k*13+j)
      trees+=pen('M'+xy(x,y)+'v'+n(-w),ink,1.3)+many(4,l=>e(x+2*sin(l+k),y-w*(1-l*.16),w*(.1+.054*l),w*.086,l%3?ink:mid,.94))
    }
  }
  def(id,face+facets+pen(lightLines,base,.78,.55)+pen(darkLines,ink,.98,.46)+pen(ridge,rim,1.7,.94)+trees+
   pen(dots,ink,2.4,.74)+e(307,9,404,58,url('cloud'),.86))
 }
 fold('peak0',11,0,[0,21,72,61,125,133,217,224,172,137,156,76,45,59,20,0])
 fold('peak1',21,1,[0,32,28,84,108,196,172,187,269,258,156,117,128,60,54,22,0])
 fold('sunset',139,2,[0,35,72,103,87,108,93,155,167,136,82,91,54,58,13,0])
 fold('apricot',447,2,[0,12,24,43,32,55,134,157,191,148,104,75,97,46,19,0])
 fold('cliff',496,3,[0,24,48,105,181,154,144,82,105,99,63,41,38,7,0])
 fold('grove',286,4,[0,52,61,99,114,106,129,114,83,98,68,31,42,19,0])
 // 花信。花瓣与枝干的墨线分开，枝梢从画幅上方垂下。
 wash('blush',[[0,'#ffefe1'],[.47,'#ffa999'],[1,'#b52e35']])
 wash('spring',[[0,'#3f888e',.69],[.39,'#9cc7af',.19],[.71,'#ffd9a8',0],[1,'#ffab9d',.27]])
 wash('haze',[[0,'#c77346',.52],[.29,'#ffc586',.28],[.69,'#f8ba6e',0],[1,'#cb742c',.41]])
 wash('lilac',[[0,'#675984',.41],[.38,'#f4cfc5',.19],[.74,'#f9dfad',0],[1,'#7571a1',.33]])
 wash('winter',[[0,'#144761',.49],[.43,'#a4ceda',0],[.73,'#96cdeb',.12],[1,'#4b7f9b',.67]])
 wash('dusk',[[0,'#225268',.78],[.45,'#70a39d',.4],[.63,'#fed89f',.09],[1,'#144f57',.92]])
 wash('fall',[[0,'#c8652c',.51],[.41,'#fed47c',.08],[.76,'#fea543',.18],[1,'#ad6237',.56]])
 wash('rain',[[0,'#395e69',.48],[.54,'#8db6bc',.09],[1,'#3f7880',.38]])
 wash('vein',[[0,'#ffef9f'],[.43,'#efb431'],[.87,'#d37f1b'],[1,'#ad4c23']])
 wash('scarlet',[[0,'#e99534'],[.32,'#d04219'],[1,'#8b2c26']])
 def('leaflet',path('M0 0Q-25-20 1-58Q19-28 0 0Z',url('moss'),jade,.81)+pen('M0 0Q-7-27 1-57M-4-25L6-40M-4-17L-10-28','#dde0a6',.81))
 for(let i=0;i<2;i++)def('peach'+i,
   many(5,j=>g(path('M0 0C-12-2-18-19-5-23L0-21L4-24C15-24 15-6 0 0Z',i?url('blush'):'#ffe3d7','#bc5454',.66)+pen('M0 0L-6-14M1-2L3-16','#b93837',.82,.52),tr(0,0,.89+.18*r(j+2),72*j)))+
   e(0,0,6,6,'#a62632')+many(11,j=>g(pen('M0 0L1-11','#f5ae5d',.84)+e(1,-11,1.3,1.3,glint),tr(0,0,.73+.36*r(j),j*32))))
 def('sprig',path('M0-12Q6 36 42 57L111 84L40 61Q3 45-5-8Z',pitch)+pen('M12 32L-9 58L-42 65M69 70L92 48L95 21M40 60L34 97L50 120',blue,2)+
   [[-43,65],[15,31],[38,97],[76,62],[109,84]].map(([x,y],j)=>use('leaflet',x,y,.78,j*128+62)+use('peach'+j%2,x,y,.54+.31*r(j+1),j*57)).join('')+
   many(5,i=>use('peach1',20+14*i,46+7*i,.39+.21*r(i),56*i))+e(51,119,4,7,cinnabar)+e(94,24,4,7,cinnabar))
 def('flowering',path('M-144-164Q-31 13 83 21L165 15L253 40L345 26L514 94L345 33L253 52L165 30L80 43Q-66 37-162-70Z',pitch)+
    pen('M-57-24Q-19 36 75 29L164 23L250 43M344 30L400 51','#e4aa78',2.4,.74)+
    many(7,i=>use('sprig',51+63*i,29+[0,-2,-4,12,9,10,37][i],1.12-.086*i,18-21*r(i))))
 // 芦汀。枫叶和银杏各用一套叶脉，朝向随风转动。
 def('maple',path('M0 0L-30 6L-23 0L-34-4L-19-5L-39-22L-21-19L-29-33L-10-19L-11-46L-4-39L0-64L6-36L12-42L7-17L31-36L25-21L41-24L17-5L32-5L21 1L32 5Z',url('scarlet'),'#9c4221',.65)+
    pen('M2 25Q-1 6 0-51M0 0L-25-25M0 0L-26-2M0 0L27-26M0 0L26-2',glint,1.1,.83))
 def('mapleArm',path('M-122-87Q10 32 102 20L222 43L356 29L220 52L108 35Q-5 68-140-40Z',pitch)+
   many(6,i=>g(pen('M0 0L-21 58L-1 92L70 119M-21 57L61 66L81 49M18 96L-26 144',pitch,2.1)+
    [[-21,55],[1,91],[70,118],[61,64],[81,49],[-26,144],[17,60]].map(([x,y],j)=>use('maple',x,y,.46+.43*r(i*7+j),82+154*r(i+j),.68+.3*r(i+12*j))).join(''),tr(i*57+23,27+15*sin(i*.5),.99-.08*i,7-10*i))))
 def('ginkgo',path('M0 2C-6-26-37-23-44-44L-37-46L-35-52L-26-50L-23-57L-16-55L-11-59L-4-58L1-30L4-58L16-55L19-51L26-54L31-49L37-50L43-41C30-28 12-26 0 2Z',url('vein'),'#ae702e',.87)+
   many(13,i=>{let u=i-6;return pen('M0 1Q'+xy(u*.92,-21)+' '+xy(6.6*u,-54+.29*u*u),silk,.85,.66)})+pen('M0-3Q2 14-8 26','#8c531c',1.8))
 def('goldtree',path('M-122-111Q-48 21 86 31L167 14L264 17L451 87L307 23L268 4L162-6L91 3Q-34 7-96-170Z','#734129')+
   many(8,i=>g(pen('M0 0Q-31 65 21 111M-11 38L42 61L67 108M-10 75L-53 96',pitch,2.6)+
   [[-9,28],[40,58],[67,105],[21,109],[-50,95]].map(([x,y],j)=>many(3,h=>use('ginkgo',x,y,.48+.32*r(i*8+j+h),136+55*h+37*sin(i+j),.76+.23*r(h+j)))).join(''),
   tr(15+i*49,10+Math.max(0,i-5)*19,1-.051*i,-11-4*i))))
 def('plume',pen('M0 0Q-22-99 4-202Q12-234 40-258','#87552c',1.82)+
   many(18,i=>{let x=4+.51*i+.087*i*i,y=-203-i*3
     return path('M'+xy(x,y)+'q-4-19 15-33q-8 8-7 21q7-13 25-16q-13 7-33 28Z',i%2?'#fff4cd':'#edc786','#b0864d',.42,.84)}))
 def('reeds',many(20,i=>{let x=r(i+33)*146-73,m=110*r(i)-55
    return path('M'+xy(x,3)+'q'+xy(m,-103)+' '+xy(m*2,-80-88*r(i+99))+'q'+xy(-m*1.25,28)+' '+xy(-2*m+6,82+88*r(i+99))+'Z',i%3?'#8a693b':'#b48137',null,1,.85)})+
    many(5,i=>use('plume',i*29-67,1,.56+.42*r(i),i*6-18)))
 // 淡竹叶用两条弧线收锋，几笔成簇，避免规整下垂的花串。
 def('brushSpray',path('M-80-130C-35 33 97 1 270 110C168 29 1 38-52-126Z',blue)+
    many(8,i=>{let u=i/8,x=10+236*u,y=12+75*u
      return g(pen('M0 0Q41 17 111 53',jade,1.32)+
         many(6,j=>{let d=(j%2?1:-1),f=.46+.64*r(i*37+j)
           return g(path('M0 0Q19 37 15 96Q-4 47 0 0Z',j%3?jade:'#86925f',null,1,.6+.31*r(21+i*12+j))+
             pen('M1 0Q11 36 14 71','#b7b68b',.81,.69),tr(j*17,j*7,f,d*(19+42*r(13*i+j))-44))}),tr(x,y,.91-.29*u,i%2?12:-14))
    }))
 // 冬雪。松枝被积雪压低，村舍的窗中留有暖光。
 const snow='#f9fbf4'
 def('fir',pen('M0 0V-192','#243d47',5.2)+many(10,i=>{
   let w=9+i*5.4
   return g(path('M0-25Q-7-1-52 15L-28 13L-42 24L-7 18L0 22L17 17L50 20L33 13L53 14Q8-5 0-25','#264551')+
    path('M0-25Q-7-1-52 15L-33 12L-17 8L-26 15L-6 7L5 12L9 8L44 15L33 9L55 15Q11-4 0-25',snow)+
    pen('M-44 17L-17 12M-23 17L-7 12M7 15L29 14','#85a2ac',1.7),tr(0,-182+i*16.4,w/56,2*sin(i),.87))
 }))
 def('hut',path('M-74 0V-57L-29-103L18-56H107V0Z','#b7bdaf',pitch,2)+path('M13 0V-55H105V0Z','#34505b')+
   path('M-93-49L-30-110H76L127-49H10L-30-97L-82-49Z','#445566',pitch,3)+
   path('M-98-55Q-60-99-31-112Q20-118 81-111L126-56L26-58L-30-100L-83-54Z',snow)+
   pen('M-73-48V0M-29-92V0M-69-47H9M9-50V0M105-52V0M71-48V0',blue,4)+
   many(3,i=>g(e(0,0,47,45,url('gleam'),.68)+path('M-11-16H11V12H-11Z','#ffd785',pitch,2)+pen('M0-16V12M-11-5H11',pitch,1.8),tr(i?i*45-5:-48,-28))))
 const snowLine=x=>-18-11*cos((x-100)*.009)+.000175*(x-154)**2
 const snowRidge='M-520 44Q-225 4 -70 '+n(snowLine(-70))+many(83,i=>{
    const x=-60+10*i
    return 'L'+xy(x,snowLine(x))
 })
 def('snowbank',
    many(10,i=>{let x=47*i
       return use('fir',x,snowLine(x)+13,.37+.7*r(76+i),0,.87)})+
    path(snowRidge+'Q834 71 853 247H-520Z','#c6d9db')+
    path(snowRidge+'Q781 66 805 99Q671 59 503 43Q267 25 139 33H-520Z',snow)+
    use('hut',193,-6,.76)+
    path('M-503 19Q104-29 212-10Q307-20 395-5L607 26Q742 41 816 211H-490Z',snow)+
    use('fir',42,16,1.38)+use('fir',97,18,1.06)+use('fir',356,18,.77)+
    path('M-500-3Q144 8 246 34Q420-28 746 55Q880 84 901 257H-500Z','#acbfcb')+
    path('M-500-13Q149-4 248 30Q403-37 746 55Q880 84 901 257H-500Z','#f0f3ef')+
    pen('M116 37Q250 54 330 51M309 24Q388 11 524 20','#7295a0',1.5,.57))
 // 一只蜻蜓，在荷塘的同一张透视面上留下涟漪。
 def('wing',path('M0 0C22-20 65-10 60-1Q56 11 0 0Z','#fffbea','#3e7268',.94,.83)+
   pen('M0 0L58-4M24-2L31-9M37-3L42 3M43-4L51-9',jade,.64,.8)+pen('M50-7L57-6',cinnabar,1.7))
 def('flyBody',pen('M0-4L0 47',cinnabar,4.4)+pen('M1 1L1 46',gold,1.32)+e(0,-4,5,10,cinnabar)+e(-4,-13,4,4,pitch)+e(4,-13,4,4,pitch))
 // 夏夜萤草。
 def('blade',path('M0 0Q-64-118 4-267Q-39-128 8 0Z',url('moss'))+pen('M4 0Q-52-126-2-241','#c3be8a',1,.84))
 def('sedge',pen('M0 0Q-16-75 22-143',jade,2.1)+many(16,j=>{
    const f=j/16
    return g(path('M0 0Q-7-8 0-22Q6-15 0 0Z',j%3?'#a79660':'#d6bd7f',null,1,.86),tr(20+14*f,-141-38*f,.86-.45*f,(j%2?33:-22)+12*f))
   })+pen('M22-142L35-184','#96814f',1.1))
 def('firefly',e(0,0,23,23,url('gleam'),.79)+e(0,0,3.5,3.5,'#ffffb3')+e(-1,-2,1.6,2.6,blue))
 // 远景另绘。山的外缘用宽度不一的连笔，在峰下留出雾带。
 const ranges=[
  ['dawn','#356b6a','#d2ddbf','#658876',[0,31,66,54,94,83,98,141,94,76,110,73,53,49,82,66,96,59,39,0]],
  ['amber','#ae6550','#f4e3b4','#b6895c',[0,41,48,32,55,67,93,76,117,129,87,94,69,62,34,52,62,73,47,19,0]],
  ['flint','#485f71','#d7dde0','#869698',[0,102,125,204,182,154,96,124,165,102,76,84,93,49,89,136,188,115,136,211,154,62,0]],
  ['azurite','#19516a','#cfdfc0','#709572',[0,58,139,92,155,128,63,105,203,220,137,119,166,104,97,186,131,101,129,89,45,0]],
  ['rainy','#536f7a','#d7daca','#849990',[0,53,66,99,112,59,68,124,87,146,101,94,63,80,74,108,119,60,55,17,0]],
  ['violet','#706780','#e3cfc0','#b59177',[0,60,78,101,85,158,143,131,100,59,84,92,134,148,113,88,45,39,0]],
  ['nightbank','#194356','#94b6ae','#487777',[0,33,45,35,47,88,62,76,65,56,41,52,94,86,111,75,68,29,0]]
 ]
 ranges.forEach(([id,col,foot,edge,heights],j)=>{
   function summit(x){
     let a=clamp(x/1580)*(heights.length-1),k=Math.min(heights.length-2,Math.floor(a)),f=a-k
     return (heights[k]*(1-f)+heights[k+1]*f)*(1+.044*cos(x*.21+j)+.054*sin(.072*x-j)+.026*sin(.51*x)+.011*cos(2.21*x)) 
   }
   wash(id+'ink',[[0,col],[.44,col,.69],[.85,foot,.48],[1,foot,0]])
   let d='M'+many(701,i=>{let x=1580*i/700;return xy(x,-summit(x))+' '})
   let texture='',brush='',pines=''
   for(let i=0;i<136;i++){
     let x=25+1520*r(i*17+j),y=-summit(x)+1,w=9+22*r(i+j),dx=.43*(summit(x-19)-summit(x+19))
     let len=.34+.5*r(941+i)
     let flank='M'+xy(x,y)+'q'+xy(dx*.46,9)+' '+xy(dx*.37,-y*.32)+'t'+xy(dx*.76,-y*(len-.32))
     texture+=path(flank+'Q'+xy(x+dx*.51+w,y*.56)+' '+xy(x,y),i%4?col:foot,null,1,.08+.19*r(331+i))
     brush+=flank
     if(i%3===0)for(let k=0;k<8;k++){
       let v=x+35*r(i*15+k),h=1+9*r(53+k+i)
       pines+='M'+xy(v,-summit(v)+1)+'l'+xy(-.4,-h)
     }
   }
   let cap=j===2?path(d+'L1580 3H0Z','#f1f3ea',null,1,.94)+path(d+'L1580 3H0Z',url(id+'ink'))+
    path(d+many(280,i=>{let x=(279-i)*1580/279;return 'L'+xy(x,-summit(x)*(.91+.063*cos(.11*x)+.038*sin(.068*x)))} )+'Z','#fcfcf6',null,1,.96):
    path(d+'L1580 4H0Z',url(id+'ink'))
   def(id,cap+texture+pen(d,edge,1.3,.77)+pen(brush,col,.73,.37)+pen(pines,col,2.1,.63)+
      many(6,i=>e(i*270+116,-13-7*cos(i),321,37,url('cloud'),.71)))
 })
 // 远岸的树、屋脊和水纹随岸线一起移动，倒影压缩到水面以下。
 def('orchard',many(21,i=>{
   let x=19*i+14*sin(i*.88),y=-4-8*r(i*47),f=.27+(.82+.24*sin(i))*r(i*123+67)
   return g(path('M-3 0L-1-26L-11-40L-1-31L4-52L6-36L20-46L4-29L2 0Z',blue)+
    many(12,j=>e(36*r(17*i+j)-15,-33-22*r(i*13+j),3.1+7*r(i+j),3+4*r(1+i+j),['#b7554c','#ca8978','#ffdcbd','#ebb1a0','#f5e1cc'][j%5],.91)),tr(x,y,f))
 })+path('M-20 1Q114-24 266-15Q300-21 420 0L361 5H90Z',jade)+
  many(35,i=>pen('M'+xy(r(2*i+6)*390,-11+16*r(i+71))+'h'+n(9+20*r(i)),i%2?gold:blue,1.9,.54)))
 def('pagoda',many(5,i=>g(path('M-31-31H31V2H-31Z','#bb8956',pitch,2)+
   many(5,j=>pen('M'+(j*13-26)+'-27V0',blue,4))+
    pen('M-39-7H39M-39-1H39',pitch,2.3)+use('roof',0,-30,.49),tr(0,-i*35,1.06-.083*i)))+
    pen('M0-177V-221',pitch,3)+many(6,i=>e(0,-184-6*i,5.6-.58*i,2,gold)))
 def('springisle',use('orchard',-126,-15,.82)+use('pagoda',108,-13,.84)+use('pine',68,-11,.7)+
   use('orchard',-19,-4,.79)+use('orchard',-218,-6,.43)+path('M-252 1L-16-16L209-12L343 2Z',jade))
 def('gable',path('M-62 0V-45H46V0Z','#fff7db',jade,1.8)+path('M-69-41L-41-71H27L55-41Z',blue,pitch,2)+
    many(16,i=>pen('M'+xy(-41+i*4.4,-69)+'L'+xy(-64+i*7.7,-43),'#7a8a82',1.8))+
    path('M7 0V-49L0-54V-62H8V-70H18V-81H33V-72H43V-65H53V-58H61V-48H55V0Z','#f5eedb',blue,2.8)+
    pen('M-62-40V0M-31-40V0M0-40V0M-63-4H55',blue,4)+
    many(3,i=>g(path('M-9-24H9V-7H-9Z','#d4a165',blue,2.3)+pen('M0-24V-7M-9-18H9',blue,1.6),tr(36*i-46,-5))))
 def('canal',use('pine',-187,-12,1)+use('pine',72,-17,.94)+
    many(7,i=>use('gable',58*i-159,-14-9*sin(i),.55+.28*r(i+4)))+
    many(4,i=>use('gable',i*101-150,-6,.76+.18*r(i*51)))+
    path('M-260 0L-145-12L230-6L276 1H-268Z',blue)+pen('M-225-4H208',gold,1.69))
 def('sailboat',path('M-47-10Q-22-6 46-12L32-1H-34Z',pitch)+pen('M-1-104V-9M-2-93L36-12',blue,1.7)+
    path('M-3-99Q-42-68-27-19L8-21Q0-60-3-99Z',url('inlay'),blue,1.45)+
    many(6,i=>pen('M'+xy(-7-23*sin(i*.36),-91+i*13)+'l'+xy(9+25*sin(i*.36),-2),jade,1.19)))
 const waterside=(id,x,y,k,opacity)=>g(use(id,0,3,1,0,.24,-.41)+use(id)+
    many(27,i=>pen('M'+xy(r(i)*487-221,3+31*r(210+i))+'h'+n(8+23*r(137+i)),i%3?jade:gold,1.21,.38))+
    e(0,23,393,34,url('cloud'),.54),tr(x,y,k),opacity)
 function far(t,P,cam,layer){
   const span=(a,b,d,f)=>S(a,b,t)*(1-S(d,f,t))
   let [x,y,z,ox,oy,roll]=cam||[]
   const mist=(v,j=1)=>many(4,i=>e(424*i-48+61*sin(i)-v*.083+18*cos(t*.46+i),j+17*sin(i+.16*t),383,17+12*r(i),url('cloud'),.79))
   if(t<21.66){
     let d=x+4810,h=531+66*S(8.81,10.48,t)+18*(z-1)
     return g(use('dawn',-24-.088*d,h,1.2,0,.55,.88)+use('grove',1445-.22*d,h+28,1.04,0,.57,.79)+
        mist(d,h-27)+
        waterside('springisle',1638-d*.268,h+48,.51+.058*z,S(3,6,t)*.87)+
        waterside('orchard',555-d*.24,h+59,1.23,.7*S(2.8,5.12,t))+
        mist(d,h+79)+e(595,476,620,64,url('cloud'),.92*S(15,17.4,t)),'rotate('+n(roll*deg*.21)+' 640 360)',1-S(19.14,21.54,t))
   }
   if(t>=21.8&&t<31.4){
     const d=x-485
     return g(g(use('amber',-157,498,1.17,0,.38,.76)+mist(d,491),plane(cam,t,.18))+
       g(use('sunset',-294,522,.92,0,.59,.65)+use('apricot',870,542,.78,0,.54,.66)+
         many(3,i=>{let k=[.44,.27,.15][i],u=245-i*56-7*(t-24),v=537-9*i+sin(i+2*t)
           return use('sailboat',u,v,k,0,.71)+use('sailboat',u,v,k,0,.23,-.33*k)}),plane(cam,t,.55)),
       '',span(21.86,23.5,30.17,31.29))
   }
   if(t>=44.35&&t<65.1){
     let d=x-WX,h=556+22*(z-1)+18*sin(t*.71)
     return g(use('violet',-80-.148*d,h,1.49,0,.58*(1-S(53,56,t)),.93)+
      use('amber',320-.14*d,h,1.29,0,.73*S(53,56,t),1.02)+
      use('rainy',1344-d*.25,h+44,1.17,0,.52*(1-S(54,56.6,t)),1.07)+
      mist(d,h-7)+mist(d+315,h+59),'rotate('+n(roll*deg*.16)+' 640 360)',span(44.39,46,63.69,65.08))
   }
   if(layer===6){
      let [a,b]=P(3936,213,-978)
      return g(use('azurite',a-1110,b-17,1.54,0,.48,1.39)+mist(620-a,Math.max(371,b-108)),'',span(87.34,89.21,94.9,96.85))
   }
   if(t>=100.03&&t<107.62){
      const d=x-CUT-2382,bridge=canalLens(cam)
      return g(use('rainy',-160-d*.121,529,1.11,0,.78,1.23)+
        use('nightbank',123-d*.22,557,1.03,0,.58,.89)+mist(d,543)+
        g(waterside('canal',-454,-52,.74,.92)+
           g(use('pine',0,1,.75)+use('gable',83,0,.8)+use('pine',136,0,.43)+
             path('M-108 0Q41-15 203 0Z',jade)+e(41,11,190,20,url('cloud'),.86),
             tr(477,-47,.93),.76),tr(bridge.x,bridge.y,bridge.k))+
        mist(d,bridge.y-19),'',span(100.03,101.82,106.09,107.62))
   }
   if(t>=115.13&&t<125.12){
      return g(use('nightbank',-36-x*.131,541,1.21,0,.73,1.09)+
        use('dawn',319-x*.213,592,1.27,0,.42,.65)+mist(x,552)+mist(x,612),'',span(115.23,116.68,122.46,124.91))
   }
   return ''
 }

 const plateSet=make('g');plateSet.innerHTML=book;staticDefs.append(plateSet)
 // Depth controls translation, magnification and tilt about a common optical centre.
 function plane(cam,t,depth){
   const [x,y,z,ox,oy,roll]=cam
   const tracking=184*(S(21.54,28.7,t)-.43)
   const k=Math.pow(z/1.065,depth)
   const dx=(x-485+tracking)*depth,dy=(y+158)*depth
   return tr(475+(ox-475)*depth-dx,334+(oy-334)*depth-dy,k,roll*deg*depth)+' translate(-475 -334)'
 }
 const tint=(id,a=1)=>path('M0 0H1280V720H0Z',url(id),null,1,a)
 return function(t,P,cam,layer){
  if(layer>=4)return far(t,P,cam,layer)
  let out=''
  const span=(a,b,d,f)=>S(a,b,t)*(1-S(d,f,t))
  const [cx,cy,z,ox,oy,roll]=cam||[]
  function scene(a,fn){if(a>.002)out+=g(fn(),'',a)}
  const turn=(body,amount=1)=>g(body,'rotate('+n(roll*deg*amount)+' 640 360)')
  function loose(id,count,u,dx=0,scale=1){
   return many(count,i=>{
    const f=.28+.94*r(i*2),x=((r(i+17)*1690+u*(56+24*f)-dx*f+6760)%1690)-205+22*cos(i+u*1.31)
    const y=((r(5+i)*972+u*(42+43*f))%972)-114+19*sin(.8*i+u*2)
    return use(id,x,y,scale*f,i*42+u*(65+34*f),.31+.53*r(26+i),scale*f*cos(2.42*u+5*i))
   })
  }
  function snowflakes(t,dx,dy,count){
   return many(count,i=>{
      let k=.31+r(i+3),x=(r(i)*1580+6320-dx*.74*k)%1580-143+27*sin(i+t)
      let y=(r(i*15)*971+t*k*82+3884-dy*.56*k)%971-153
      return e(x,y,k*2.15,k*2.15,'#fffdf5',.44+.39*r(i+27))
   })
  }
  // 近景、远岸、倒影各沿自己的深度移动，笔尖仍走原手稿。
  if(layer===0){
   if(t<21.8){
    let u=cx+4810,travel=u*.43+35*Math.min(t,3),push=S(0,3.14,t)
    scene(1-S(16,21.5,t),()=>tint('spring',.86))
    scene(1-S(7.7,12.42,t),()=>
     e(807-u*.09,233+14*sin(.7*t),349,304,url('gleam'),.94)+
     e(807-u*.09,233+14*sin(.7*t),49,49,'#fffae1',.88)+
     e(834-u*.09,248,241,16,url('cloud'),.53)+
     e(585-u*.12,207,259,9,url('cloud'),.62))
    scene(1-S(5.2,9,t),()=>path('M0 463H1280V720H0Z',url('pond'),null,1,.6)+
     many(49,i=>{let y=551+146*r(i),x=807-u*.09+(r(45+i)-.5)*(y-445)+8*sin(t*2+i)
      return pen('M'+xy(x,y)+'h'+n(9+52*r(i+93)),i%2?glint:silk,1.3+r(i)*1.5,.36+.34*sin(t*3+i))}))
    scene(1-S(3.2,6.1,t),()=>use('cliff',64-u*.21,528,.8+.12*push,0,.51)+use('peak0',648-u*.21,535,.78+.19*push,0,.68)+e(650,557,750,51,url('cloud'),.58))
    scene(1-S(6,7.8,t),()=>turn(shore(514-travel,575+51*push,.83+.4*push,.97),.57))
    // 近枝固定在亭前，推镜绕同一视心放大，花梢从上沿出画。
    if(t<3.36){
      const k=1+1.23*push
      out+=turn(use('flowering',640-(167+.29*u)*k,360-388*k,1.09*k,-.8*sin(t)),.93)
    }
    scene(span(1.7,2.77,7.84,10),()=>turn(
     use('grass',1695-u*.93,742,1.41,3*sin(t),.86)+use('grass',1975-u*.93,712,.77,2*sin(t+.8),.75)))
    if(t>2.2&&t<7.7){
      const k=1+1.24*S(4.05,7.44,t)
      out+=turn(use('flowering',2130-u*.88,360-414*k,-1.34*k,1.35*sin(t*1.76),.96,1.34*k))
    }
    scene(span(2.2,4.12,10.36,12.22),()=>loose('drift',32,t,u*.71,.88))
    scene(1-S(9.23,12.07,t),()=>tint('shade',.37))
    scene(span(12.32,14.2,18.96,21.5),()=>{let x=838-(cx+1116)*.18
       return e(x,506,320,154,url('gleam'),.77)+e(x,501,43,43,'#e69155',.58)+e(x-23,516,173,29,url('cloud'),.9)})
   }
   if(t>44&&t<65){
    // 淡墨竹梢从卷边划过，横移大于远山。
    let x=cx-WX
    scene(span(44.39,45.55,53.42,55.94),()=>tint('lilac')+turn(
      use('grove',1368-x*.45,730,1.36,0,.62)+
      e(521-(x-716)*.132,216-21*(z-1),249,204,url('gleam'),.79)+
      e(602,643,920,91,url('cloud'),.63),.55))
    scene(span(44.49,45.6,47.02,47.7),()=>use('brushSpray',543-x*.51,-37,1.21,2.4*sin(t),.79))
    scene(span(47.57,48.26,49.57,50.14),()=>use('brushSpray',1420-(x-1493)*.51,-21,-1.09,1.7*cos(t),.86,1.09))
    scene(span(53.71,56.28,62.93,64.73),()=>tint('fall')+turn(
      use('sunset',13-(x-4411)*.52,742,1.47,0,.91)+use('apricot',1464-(x-4411)*.36,738,-1.08,0,.53,1.13)+
      e(621-(x-4600)*.24,366,581,469,url('gleam'),.52)+
      use('goldtree',114-(x-4358)*.62,-32,1.24,1.66*sin(t),.96)+
      use('goldtree',1446-(x-4888)*.59,-60,-.98,1.8*cos(t),S(60.81,61.78,t),.98)+
      loose('ginkgo',37,t-53.6,(x-4120)*.71,.32)+loose('foil',23,t-54,(x-4120)*.61,.71),.9))
   }
   if(t>95.22&&t<107.32){
     const x=cx-CUT
     // 起伏的金线织出山纹，横向运动和主线同向。
     scene(span(95.56,96.99,100.21,101.95),()=>turn(
      e(629,638,880,146,url('cloud'),.67)+
      many(3,j=>g(many(10,i=>{
       let h=58+36*sin(i*57+j)
       return pen('M'+xy(i*264,0)+'q50 0 94 -'+n(h)+'q38 -54 76 0q44 '+n(h)+' 94 '+n(h),j===1?'#51807a':'#ab703f',1.45,.71)+
       pen('M'+xy(i*264,8)+'q50 0 94 -'+n(h)+'q38 -54 76 0q44 '+n(h)+' 94 '+n(h),gold,1.1,.65)
      }),tr(-319-(x-832)*(.19+j*.12),642+j*53,1),.59+j*.16))+
      path('M0 654H1280V720H0Z',url('weave'),null,1,.13),.44))
     scene(span(100.28,101.63,105.44,107.31),()=>tint('rain',.81)+
       willow(232-(x-1950)*.82,-45,1.04,1,t,.88)+
       many(38,i=>{let X=(r(i)*1650-x*.26+1650)%1650-180,y=638+r(i+35)*104,b=(r(i+66)+t*.91)%1
        return e(X,y,27*b,4*b,'none',.75*(1-b),'#4d7f79',1.16)}))
   }
   if(t>115.23&&t<129.9){
     scene(span(115.46,116.98,121.58,123.67),()=>tint('dusk',.92)+use('grove',926-cx*.49,724,1.49,0,.69)+
        many(16,i=>{let x=255*i+208*r(i*3)-127-cx*1.11,y=792+21*sin(i*1.96)+72*(z-1)
          if(x< -356||x>1636)return ''
          return (i%4!==2?use('sedge',x,y,.69+.63*r(i*71),13*sin(i*4.6)+5*sin(t*1.2+i),.86):'')+many(5,j=>use('blade',x-115+j*42,y,.32+.61*r(i*16+j),33*sin(i*4+j)+6*sin(1.44*t+i),.72))
        })+
        many(46,i=>{let x=(r(i)*1550+3100-cx*(.27+.54*r(i+9)))%1550-136+37*sin(i+.97*t)
          let y=503+173*sin(i*47.7)+47*sin(i+t*1.43)
          return use('firefly',x,y,.42+.83*r(i+27),t*13,.59+.38*sin(i*7+3.46*t))}))
     scene(span(122.67,124.4,127.51,129.54),()=>loose('foil',23,t-122.51,cx*.58))
   }
  }
  if(layer===1){
   if(t<31.6){
    let x=cx-485
    scene(span(21.86,23.22,29.03,31.25),()=>tint('haze',.57)+
      g(use('mapleArm',51,-27,.93,1.6*sin(t),.96),plane(cam,t,.96))+
      g(use('reeds',95,751,.92,2*sin(t),.93)+use('reeds',193,747,.71,2*sin(t+1),.84)+
        use('reeds',1425,931,1.37,3*cos(t*1.4),.88)+use('reeds',1575,975,1.53,2*cos(t*1.4+1),.94),plane(cam,t,1.31))+
      loose('maple',18,t-21,x*.7,.28))
    scene(span(22.75,23.95,27.15,29.12),()=>many(7,i=>{
     let h=sin(t*3.4+i*.61)*7
     return g(path('M-16 0Q-7 '+n(h-4)+' 0-1Q6 '+n(h-5)+' 17 1Q7 '+n(h-2)+' 0 3Q-7 '+n(h-1)+'-16 0',blue),
       tr(323+(t-22)*51-39*i,88+abs(i-2)*14-7*sin(.8*t+i),.53+.31*r(i)),.72)
    }))
   }
   if(t>30.27&&t<39.52){
    const dx=cx-1050,dy=cy+140
    const scale=Math.pow(z/.717,.77)
    const nearX=ox-(609+dx*1.44)*scale,nearY=oy+330+36*(scale-1)-.055*dy
    scene(span(30.65,31.84,37.98,38.93),()=>turn(
     use('snowRoof',321-dx*.79,-13-dy*.48,.86,-4)+
     bell(300-dx*.79,104-dy*.48,.75,t)+
     use('snowbank',nearX,nearY,.96*scale,roll*deg*.34,.97)+
     use('fir',1504-dx*.52,792-dy*.23,-1.07,0,.69,1.07)+use('fir',1574-dx*.53,754-dy*.24,.73,0,.74)+
     snowflakes(t-30,dx,dy,89),.37))
   }
   if(t>38.4&&t<45.44){
    scene(span(39.1,39.65,43.32,44.01),()=>{
     let u=t-39.1
     let [x,y]=P(2368+u*305,283+88*cos(u*1.97))
     let [a,b]=P(2368+u*305+19,283+88*cos((u+.062)*1.97))
     let wing=.63+.29*sin(36*t)
     return g(use('wing',0,0,1,-17,1,wing)+use('wing',0,0,-1,17,1,wing)+
      use('wing',0,3,.83,19,1,wing)+use('wing',0,3,-.83,-19,1,wing)+use('flyBody'),
      tr(x,y,.59*z,90+Math.atan2(b-y,a-x)*deg))
    })
   }
  }
  if(layer===2){
   if(t>=64.31&&t<68.1&&cam.river){
    const L=cam.river
    scene(L.deep,()=>use('dawn',-327+88*sin(L.theta/57),L.horizon,.53,0,.64,.49)+use('cliff',1019+67*sin(L.theta/57),L.horizon,.71,0,.41,.38)+[[1577,183],[1663,-217],[1756,241],[1852,-197],[1972,245],[2034,-242],[2166,196],[2463,-318]].map(([u,v],i)=>{
      const [x,y]=P(WAY+u,BASE+v),scale=clamp((y-L.horizon)/548)*1.14
      if(x< -160||x>1440||scale<.035)return ''
      return use('grass',x,y,scale,1.9*sin(i+t*2),.86*S(0,.35,scale))
    }).join(''))
   }
   if(t>=67.7&&t<90.5){
     let x=cx-WAY,y=cy-BASE
     scene(span(67.74,69.65,76.8,84.6),()=>tint('winter',.63)+snowflakes(t-67,x-2450,y,73))
     scene(span(81.93,84.34,88.54,90.34),()=>loose('drift',46,t-81.7,(x-2600)*.69))
   }
   if(t>88.4&&t<96.87){
     let x=cx-WAY,y=cy-BASE
     scene(span(88.42,89.83,94.82,96.52),()=>turn(
      use('peak1',193-(x-3383)*1.19,818-y*.24,1.14,0,.83)+
      use('peak0',1191-(x-3494)*1.29,779-y*.21,1.07,0,.86)+
      use('cliff',1131-(x-4320)*1.17,751-y*.12,1.31,0,.86)+
      use('pine',1658-(x-3611)*1.51,798-y*.43,1.37,0,.84),.85))
   }
  }
  return out
 }
}
