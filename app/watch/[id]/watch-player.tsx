'use client';
import { useEffect, useRef } from 'react';
import Hls from 'hls.js';
import { Maximize2 } from 'lucide-react';

export default function WatchPlayer({src,title}:{src:string;title:string}){
  const ref=useRef<HTMLVideoElement>(null);
  const shell=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const video=ref.current;
    if(!video)return;
    let hls:Hls|undefined;
    if(src.toLowerCase().includes('.m3u8')&&Hls.isSupported()){
      hls=new Hls({enableWorker:true});
      hls.loadSource(src);
      hls.attachMedia(video);
    }else{
      video.src=src;
    }
    return()=>{hls?.destroy();video.removeAttribute('src');video.load()};
  },[src]);
  async function enterFullscreen(){
    const target=shell.current;
    if(!target)return;
    try{
      if(!document.fullscreenElement)await target.requestFullscreen();
      const orientation=screen.orientation as ScreenOrientation & {lock?:(value:'landscape')=>Promise<void>};
      try{await orientation.lock?.('landscape')}catch{}
    }catch{
      // Fullscreen/orientation support depends on the browser and device.
    }
  }
  return <div className="watch-video-shell" ref={shell}>
    <video ref={ref} controls playsInline preload="metadata" aria-label={title}/>
    <button type="button" className="watch-fullscreen" onClick={enterFullscreen} aria-label="Layar penuh" title="Layar penuh"><Maximize2 size={19}/><span>Layar penuh</span></button>
  </div>;
}
