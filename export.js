// SVG 与水彩星河先按相同的时钟合成，再交给原有编码器。
// The export clock is independent of audio playback and the display refresh rate.
async function saveFilm({galaxy,surface,start,end,draw,audio,source,delay,files,title}){
 const $=id=>document.getElementById(id)
 const dialog=$('renderBox'),info=$('renderNote'),progress=$('renderProgress'),close=$('renderCancel'),save=$('saveVideo')
 const width=1280,height=720,fps=30,rate=48000,span=end-start,count=Math.max(1,Math.round(span*fps))
 const stamp=i=>Math.round(i*1e6/fps)
 let stopped=false,closed=false,failure,video,sound,download,stage
 function check(){
   if(stopped)throw new DOMException('用户取消','AbortError')
   if(failure)throw failure
 }
 const cancel=e=>{
   if(closed)return
   e?.preventDefault()
   stopped=true;info.textContent='正在取消…'
 }
 close.onclick=cancel;close.disabled=false;close.textContent='取消导出'
 save.hidden=true;save.removeAttribute('href')
 dialog.oncancel=cancel;dialog.showModal()
 progress.value=0;info.textContent='正在准备声音和矢量画面…'
 $('renderTitle').textContent='导出视频'
 const canvas=document.createElement('canvas')
 canvas.width=width;canvas.height=height
 canvas.setAttribute('content','drawable')
 const ctx=canvas.getContext('2d',{alpha:false})
 $('renderPreview').replaceChildren(canvas)
 try{
   if(!window.VideoEncoder||!window.AudioEncoder||!window.VideoFrame||!window.AudioData)
     throw Error('请用支持 WebCodecs 的新版 Edge 或 Chrome 打开独立 HTML。')
   let cfg
   for(let [v,a,ext] of [['avc1.4d001f','mp4a.40.2','mp4'],['avc1.42001f','mp4a.40.2','mp4'],['vp8','opus','webm']]){
     const vc={codec:v,width,height,framerate:fps,bitrate:6600000,latencyMode:'quality'}
     if(ext==='mp4')vc.avc={format:'avc'}
     const ac={codec:a,numberOfChannels:2,sampleRate:rate,bitrate:192000}
     if((await VideoEncoder.isConfigSupported(vc)).supported&&(await AudioEncoder.isConfigSupported(ac)).supported){
       cfg={vc,ac,ext};break
     }
   }
   if(!cfg)throw Error('此浏览器没有可用的视频和音频编码器。请使用新版 Edge 或 Chrome。')
   const {vc,ac,ext}=cfg,mp4=ext==='mp4',lib=mp4?Mp4Muxer:WebMMuxer
   const target=new lib.ArrayBufferTarget()
   const mux=new lib.Muxer({target,video:{codec:mp4?'avc':'V_VP8',width,height,frameRate:fps},
     audio:{codec:mp4?'aac':'A_OPUS',numberOfChannels:2,sampleRate:rate},
     firstTimestampBehavior:'offset',...(mp4?{fastStart:false}:{})})
   $('renderTitle').textContent='导出 '+ext.toUpperCase()+' · 720p · 30 帧/秒'
   check()
   let track
   try{
     if(!source&&audio.src.startsWith('file:')&&!window.localAlbumAudio){
       await new Promise((ok,fail)=>{
         const local=document.createElement('script')
         local.src='制作/sound.js';local.onload=ok;local.onerror=fail;document.head.append(local)
       })
     }
     const bytes=source?await source.arrayBuffer():await (await fetch(window.localAlbumAudio||audio.src)).arrayBuffer()
     track=await new OfflineAudioContext(2,1,rate).decodeAudioData(bytes)
   }catch{
     throw Error('无法读取音轨。请在独立 HTML 中打开，或用「换歌」重新选择音频文件。')
   }
   check()
   const planes=[0,Math.min(track.numberOfChannels-1,1)].map(i=>track.getChannelData(i))
   const offset=Math.round((start-delay)*rate),last=Math.round(span*rate)
   let written=0,frameTotal=0
   function error(e){failure=e}
   video=new VideoEncoder({output(chunk,meta){
     try{mux.addVideoChunk(chunk,meta);frameTotal++}catch(e){error(e)}
   },error})
   sound=new AudioEncoder({output(chunk,meta){
     try{mux.addAudioChunk(chunk,meta)}catch(e){error(e)}
   },error})
   video.configure(vc);sound.configure(ac)
   function addAudio(until){
     while(written<until&&written<last){
       const n=Math.min(1024,last-written),data=new Float32Array(2*n)
       let from=offset+written,a=Math.max(0,from),b=Math.min(track.length,from+n)
       if(a<b)for(let channel=0;channel<2;channel++)data.set(planes[channel].subarray(a,b),channel*n+a-from)
       let block=new AudioData({format:'f32-planar',sampleRate:rate,numberOfFrames:n,numberOfChannels:2,
         timestamp:Math.round(written*1e6/rate),data})
       try{sound.encode(block)}finally{block.close()}
       written+=n
     }
   }
   await document.fonts.ready
   // A drawable HTML subtree lets the browser paint the live SVG and the
   // selected local fonts. Older engines use an isolated SVG image per frame.
   const fallback=svgFrames(surface,files,ctx,width,height)
   if(ctx.drawElementImage&&canvas.requestPaint&&canvas.content==='drawable'){
     stage=document.createElement('div')
     stage.setAttribute('drawable','')
     stage.className='exportStage'
     stage.style.cssText='width:1280px;height:720px;background:#091012'
     canvas.append(stage);stage.append(surface)
   }
   const begin=performance.now()
   for(let i=0;i<count;i++){
     check()
     if(video.encodeQueueSize>12)await video.flush()
     draw(start+i/fps)
     if(stage&&!galaxy.full){
       await new Promise(resolve=>{canvas.onpaint=()=>{canvas.onpaint=null;resolve()};canvas.requestPaint()})
       check()
       try{ctx.drawElementImage(stage,0,0,width,height)}
       catch{
         $('stage').prepend(surface);stage.remove();stage=null
       }
     }
     if(!stage&&!galaxy.full)await fallback()
     galaxy.composite(ctx,width,height)
     const frame=new VideoFrame(canvas,{timestamp:stamp(i),duration:stamp(i+1)-stamp(i)})
     try{video.encode(frame,{keyFrame:i%(fps*2)===0})}finally{frame.close()}
     addAudio(i===count-1?last:Math.min(last,Math.round((i+1)*rate/fps)))
     if(i%6===0||i===count-1){
       const left=Math.ceil((performance.now()-begin)*.001*(count-i-1)/(i+1))
       progress.value=(i+1)/count
       info.textContent='已生成 '+(i+1)+' / '+count+' 帧'+(i>30?'，预计还需 '+Math.floor(left/60)+' 分 '+left%60+' 秒':'')+'。请保持此标签页可见。'
     }
   }
   check();info.textContent='正在合并画面与声音…'
   await Promise.all([video.flush(),sound.flush()])
   check()
   if(frameTotal!==count)throw Error('编码器没有返回完整画面，请重新导出。')
   mux.finalize()
   download=URL.createObjectURL(new Blob([target.buffer],{type:'video/'+ext}))
   save.download=title+'.'+ext;save.href=download;save.hidden=false
   info.textContent='已生成 '+count+' 帧，共 '+span.toFixed(2)+' 秒。若浏览器未自动下载，可点击下方再次保存。'
   $('renderTitle').textContent='导出完成'
   save.click()
 }catch(e){
   if(!stopped){
     console.error(e)
     $('renderTitle').textContent='导出未完成'
     info.textContent=e.message||'请检查可用内存和浏览器版本。'
   }
 }finally{
   if(stage)$('stage').prepend(surface)
   canvas.onpaint=null;canvas.remove()
   for(const encoder of [video,sound])if(encoder&&encoder.state!=='closed')encoder.close()
   closed=true;close.textContent='关闭'
   if(!stopped){
     await new Promise(resolve=>{
       dialog.onclose=resolve
       close.onclick=()=>dialog.close()
       dialog.oncancel=null
     })
   }else dialog.close()
   dialog.onclose=null;dialog.oncancel=null;close.onclick=null
   if(download)URL.revokeObjectURL(download)
 }
}

function svgFrames(svg,files,ctx,width,height){
 const cache=new Map()
 let fontCSS=''
 return async()=>{
   if(!fontCSS&&files.size){
     for(const {family,bytes} of files.values()){
       const uri=await new Promise((ok,fail)=>{
         const read=new FileReader()
         read.onload=()=>ok(read.result);read.onerror=fail
         read.readAsDataURL(new Blob([bytes],{type:'application/octet-stream'}))
       })
       fontCSS+='@font-face{font-family:'+family+';src:url('+uri+')}'
     }
   }
   const live=svg.querySelector('#frame-defs').outerHTML+svg.querySelector('#drawing').outerHTML+
     (svg.querySelector('#bottomLyric')?.outerHTML||'')
   let sources=[],seen=new Set()
   function collect(markup){
     for(const m of markup.matchAll(/(?:url\(#|href="#)([-\w:]+)/g)){
       const id=m[1]
       if(seen.has(id))continue
       seen.add(id)
       let data=cache.get(id)
       if(!data){
         const e=document.getElementById(id)
         if(!e||!e.closest('#plates'))continue
         data=e.outerHTML;cache.set(id,data)
       }
       sources.push(data);collect(data)
     }
   }
   collect(live)
   const data=['<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 1280 720" stroke-linecap="round" stroke-linejoin="round"><style>',fontCSS,'</style><defs>',...sources,'</defs>',live,'</svg>']
   const image=new Image(),url=URL.createObjectURL(new Blob(data,{type:'image/svg+xml;charset=utf-8'}))
   try{
     image.src=url;await image.decode()
     ctx.fillStyle='#091012';ctx.fillRect(0,0,width,height);ctx.drawImage(image,0,0,width,height)
   }finally{URL.revokeObjectURL(url)}
 }
}

