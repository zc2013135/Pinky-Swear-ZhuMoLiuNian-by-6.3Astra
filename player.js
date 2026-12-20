(()=>{
'use strict'
const $=id=>document.getElementById(id),audio=$('track'),original=audio.src
const fonts=Object.create(null),files=new Map()
const api=sceneEngine(fonts)
const galaxy=makeGalaxy(fonts,api)
const ns='http://www.w3.org/2000/svg'
const caption=document.createElementNS(ns,'text')
for(let [key,value] of Object.entries({id:'bottomLyric',x:640,y:671,'text-anchor':'middle',
  'font-size':34,'letter-spacing':4,'text-rendering':'geometricPrecision','stroke-opacity':.54,
  'stroke-width':2.7,'stroke-linejoin':'round','paint-order':'stroke fill'}))caption.setAttribute(key,value)
api.surface.append(caption)
function setCaption(t,visible){
 const i=visible&&$('bottomToggle').checked?lyrics.findLastIndex(([start])=>start<=t+.06):-1
 const start=lyrics[i]?.[0],end=Math.min(lyrics[i+1]?.[0]??duration,start+3.65)
 if(i<0||t>=end){caption.setAttribute('display','none');return}
 caption.removeAttribute('display')
 const night=t>=30.95&&t<38.8||t>=109.89&&t<115.56||t>129.4&&(shortCut||t<146||t>=174.62)
 const glow=night?'#10222d':'#fff7df'
 caption.setAttribute('fill',night?'#fff6d9':'#172f32')
 caption.setAttribute('stroke',glow)
 caption.style.textShadow='0 0 5px '+glow+',0 0 9px '+glow
 caption.setAttribute('font-family',(fonts.bottom?'"'+fonts.bottom+'",':'')+'STKaiti,KaiTi,Kaiti SC,SimSun,serif')
 caption.setAttribute('opacity',Math.max(0,Math.min(1,(t-start+.06)*7,(end-t)*5)))
 if(caption.textContent!==lyrics[i][1])caption.textContent=lyrics[i][1]
}
const bound=s=>Math.min(duration,Math.max(0,s)),label=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
window.visit=(t,sub=true)=>{
 t=bound(t)
 setCaption(t,sub)
 if(galaxy.show(t,sub,shortCut,caption,exporting)<1)api.paint(t,sub,shortCut,galaxy.ready)
}
let ready=false,playing=false,sub=true,time=0,delay=0,anchor=0,follow=false,url='',timer,fade,raf,stopTimer,drag=false,resume=false,serial=0
function flash(s,hold=2500){
 clearTimeout(timer);$('msg').textContent=s;$('msg').hidden=false
 timer=setTimeout(()=>$('msg').hidden=true,hold)
}
function paint(){
 if(!ready)return
 window.visit(time===0&&!playing?18.48:time,sub);$('seek').value=time;$('fill').style.width=time/duration*100+'%'
 const counter=label(time>=duration-.01?Math.round(duration):time)+'<span> / '+label(Math.round(duration))+'</span>'
 if($('clock').innerHTML!==counter)$('clock').innerHTML=counter
}
function state(){
 $('symbol').setAttribute('d',playing?'M6 4h4v16H6zM15 4h4v16h-4z':'M6 3L21 12 6 21Z')
 $('play').setAttribute('aria-label',playing?'暂停':'播放')
}
function refreshTimeline(){
 $('seek').max=duration
 $('ticks').replaceChildren(...chapters.slice(1).map(([v])=>{let i=document.createElement('i');i.style.left=(v/duration*100)+'%';return i}))
 paint()
}
function pause(){
 playing=false;serial++;cancelAnimationFrame(raf);clearTimeout(stopTimer);audio.pause();state()
}
function finish(){
 pause();time=duration
 if(audio.duration&&audio.currentTime>time-delay)audio.currentTime=Math.max(0,time-delay)
 paint()
}
function stopAtEnd(){
 clearTimeout(stopTimer)
 if(!playing)return
 let left=duration-(follow?audio.currentTime+delay:(performance.now()-anchor)/1000)
 if(left<=.006)finish()
 else stopTimer=setTimeout(stopAtEnd,Math.max(10,left*1000))
}
function soundStart(){
 follow=true;let id=serial
 audio.currentTime=Math.max(0,time-delay)
 audio.play().catch(e=>{if(id!==serial)return;pause();flash('无法播放，请重新选择本地音轨。')})
}
function tick(){
 if(!playing)return
 const before=time
 if(follow){
 time=audio.currentTime+delay
 if(audio.ended){follow=false;anchor=performance.now()-time*1000}
 }else{
 time=(performance.now()-anchor)/1000
 if(time>=delay&&time-delay<audio.duration&&!audio.error&&!audio.ended)soundStart()
 }
 if(time>=duration-.004){finish();return}
 if(Math.abs(time-before)>.0001)paint()
 raf=requestAnimationFrame(tick)
}
function run(){
 if(!ready||playing)return
 if(time>=duration-.005)time=0;clearTimeout(timer);$("msg").hidden=true
 if(audio.error){flash('无法解码，请更换音轨。');return}
 if(!audio.readyState){audio.onloadedmetadata=()=>{audio.onloadedmetadata=null;run()};return}
 playing=true;follow=false;anchor=performance.now()-time*1000;serial++
 if(time>=delay&&time-delay<audio.duration)soundStart()
 else if(time<delay)audio.currentTime=0
 state();stopAtEnd();paint();raf=requestAnimationFrame(tick)
}
function toggle(){if(!exporting)playing?pause():run()}
function go(v){
 let moving=playing;pause();time=bound(v);paint()
 if(moving&&time<duration)run()
}
function mode(short){
 let moving=playing;pause();timeline(short);time=bound(time)
 $('mode').value=short?'short':'full';refreshTimeline()
 if(moving&&time<duration)run()
}
function offset(d){
 delay=Math.max(-30,Math.min(30,Math.round(d*10)/10))
 $('offset').value=(delay>0?'+':'')+delay.toFixed(1)+' 秒'
 go(time)
}
let exportSource=null,exporting=false
function bind(file){
 if(exporting)return
 exportSource=file
 pause();audio.onloadedmetadata=null
 if(url)URL.revokeObjectURL(url)
 url=file?URL.createObjectURL(file):''
 audio.src=url||original;audio.load();time=0;delay=0;$('offset').value='0.0 秒'
 $('reset').hidden=!file;$('name').textContent=file?.name||'勾指起誓.mp3'
 mode(!!file)
 flash(file?'已选精简版140秒，超出部分自动停止。可在右上角切换至完整版184秒。':'已恢复洛天依原曲和完整版184秒',3500)
}
audio.onerror=()=>{pause();flash('此音轨无法播放，请点「换歌」载入本地音频。',5000)}
$('play').onclick=toggle;$('stage').onclick=toggle
$('mode').onchange=e=>{mode(e.target.value==='short');e.target.blur()}
$('adjust').onclick=()=>$('panel').hidden=!$('panel').hidden
$('early').onclick=()=>offset(delay-.1);$('late').onclick=()=>offset(delay+.1);$('zero').onclick=()=>offset(0)
document.addEventListener('click',e=>{if(!e.target.closest('#sync'))$('panel').hidden=true})
$('file').onchange=e=>{if(e.target.files[0])bind(e.target.files[0]);e.target.value=''}
$('bind').onclick=()=>$('file').click();$('reset').onclick=()=>bind(null)
window.ondragover=e=>e.preventDefault();window.ondrop=e=>{
 e.preventDefault()
 const f=e.dataTransfer.files[0]
 if(!f||exporting)return
 if(/\.(ttf|otf|woff2?)$/i.test(f.name)){flash('请点「字体」，选择要更换的文字。');return}
 bind(f)
}
$('lyric').onclick=()=>{sub=!sub;$('lyric').setAttribute('aria-pressed',String(sub));paint()}
$('mute').onclick=()=>{audio.muted=!audio.muted;$('sound').setAttribute('d',audio.muted?'M16 9l6 6m0-6-6 6':'M16 9q3 3 0 6M19 6q6 6 0 12')}
// Font overrides are local to this document. Never send a font to a server.
const fields={},defaultFace={hero:'楷体',kaix:'楷体',bottom:'楷体'}
const aliases={'宋体':'SimSun','楷体':'KaiTi','微软雅黑':'Microsoft YaHei','黑体':'SimHei','仿宋':'FangSong','华文行楷':'STXingkai'}
let slot='hero',fontSerial=0
function clearFace(id){
 const old=files.get(id)
 if(old){document.fonts.delete(old.face);files.delete(id)}
 delete fonts[id]
}
for(const [id,label] of [['hero','画面大字'],['kaix','画面小字'],['bottom','底部字幕']]){
 const box=document.createElement('label'),input=document.createElement('input'),choose=document.createElement('button')
 fields[id]=input
 input.type='text';input.maxLength=88;input.setAttribute('list','knownFaces')
 input.setAttribute('aria-label',label+'字体');input.placeholder='自动 · '+defaultFace[id]
 input.oninput=()=>{
   clearFace(id)
   const value=input.value.trim().replace(/["'<>;{}\\]/g,'')
   if(value)fonts[id]=aliases[value]||value
   paint()
 }
 choose.textContent='载入';choose.title='选取'+label+'的字体文件'
 choose.onclick=e=>{e.preventDefault();slot=id;$('faceFile').click()}
 box.append(label,input,choose);$('faceRows').append(box)
}
$('faceFile').onchange=async e=>{
 const file=e.target.files[0],id=slot
 e.target.value=''
 if(!file)return
 try{
   const bytes=await file.arrayBuffer(),family='InkFile'+(++fontSerial)
   const face=await new FontFace(family,bytes).load()
   if(exporting)return
   clearFace(id);document.fonts.add(face);fonts[id]=family
   files.set(id,{face,bytes,family});fields[id].value=file.name;paint()
 }catch{flash('载入失败，请使用包含中文字形的 TTF、OTF 或 WOFF 字体。')}
}
$('bottomToggle').onchange=()=>{if($('bottomToggle').checked&&!sub)$('lyric').click();else paint()}
$('resetFace').onclick=()=>{
 for(let id in fields){clearFace(id);fields[id].value=''}
 $('bottomToggle').checked=false;paint()
}
function menu(root,button,panel){
 function show(open){$(panel).hidden=!open;$(button).setAttribute('aria-expanded',String(open))}
 $(button).onclick=()=>show($(panel).hidden)
 document.addEventListener('click',e=>{if(!$(root).contains(e.target))show(false)})
 return ()=>show(false)
}
const closeFonts=menu('typeTools','fontButton','typePanel'),closeExport=menu('exportTools','exportExtra','exportMenu')
async function exportVideo(fromHere){
 if(exporting||!ready)return
 const start=fromHere?time:0,wasPlaying=playing
 if(start>=duration-.005){flash('已到片尾，请先把进度移回要导出的画面。');return}
 exporting=true;pause();closeFonts();closeExport();$('panel').hidden=true
 try{
   await saveFilm({galaxy,start,end:duration,surface:api.surface,draw:t=>window.visit(t,sub),audio,
     source:exportSource,delay,files,title:'勾指起誓·朱墨流年v4·'+$('mode').selectedOptions[0].text+(start?'·从'+start.toFixed(2)+'秒起':'')})
 }finally{
   exporting=false;paint()
   if(wasPlaying)run()
 }
}
$('exportVideo').onclick=()=>exportVideo(false)
$('exportHere').onclick=()=>exportVideo(true)
const seek=$('seek'),root=$('view')
seek.onpointerdown=e=>{drag=true;resume=playing;pause();seek.setPointerCapture(e.pointerId)}
seek.oninput=()=>go(+seek.value)
seek.onlostpointercapture=()=>{if(drag&&resume&&time<duration)run();drag=false;resume=false}
seek.onpointermove=e=>{let b=seek.getBoundingClientRect(),t=bound((e.clientX-b.x)/b.width*duration);seek.title=label(t)+'　'+chapters[sceneAt(t)][2]}
function clean(on){root.classList.toggle('clean',on);reveal()}
function reveal(){clearTimeout(fade);root.classList.remove('idle');if(root.classList.contains('clean'))fade=setTimeout(()=>root.classList.add('idle'),2100)}
root.onpointermove=reveal
function hide(){if(document.fullscreenElement)document.exitFullscreen();else clean(!root.classList.contains('clean'))}
$('hide').onclick=hide;$('back').onclick=e=>{e.stopPropagation();hide()}
$('full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else root.requestFullscreen().catch(()=>clean(true))}
document.onfullscreenchange=()=>clean(!!document.fullscreenElement)
window.addEventListener('keydown',e=>{
 if(exporting||e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==='SELECT'||!ready)return
 if(e.code==='Escape'&&(!$('typePanel').hidden||!$('exportMenu').hidden)){closeFonts();closeExport();return}
 if(e.target.matches('input:not([type=range])'))return
 if(e.code==='Space'&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&e.target!==$('play'))return
 let fn={Digit1:()=>go(69),Digit2:()=>go(112),Digit3:()=>go(134),Digit4:()=>go(shortCut?132.5:175),Space:toggle,KeyK:toggle,KeyM:$('mute').onclick,KeyL:$('lyric').onclick,KeyF:$('full').onclick,KeyH:hide,Escape:()=>clean(false),ArrowLeft:()=>go(time-5),ArrowRight:()=>go(time+5),Comma:()=>{pause();go(time-1/30)},Period:()=>{pause();go(time+1/30)},Home:()=>go(0),End:()=>go(duration)}[e.code]
 if(fn){e.preventDefault();fn()}
})
refreshTimeline()
Promise.resolve().then(()=>{api.warm();galaxy.warm()
 ready=true;$('msg').hidden=true;$('play').disabled=false;paint()
 let width=$('stage').clientWidth
 new ResizeObserver(()=>{
   const w=$('stage').clientWidth
   if(w!==width&&!playing&&!exporting&&!$('galaxy').hidden)paint()
   width=w
 }).observe($('stage'))
}).catch(e=>{console.error(e);flash('SVG 初始化失败，请用新版 Edge 或 Chrome 打开。',60000)})
})()

