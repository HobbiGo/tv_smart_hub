'use client';
import { useEffect, useRef } from 'react';
import Hls from 'hls.js';
export default function WatchPlayer({src,title}:{src:string;title:string}){const ref=useRef<HTMLVideoElement>(null);useEffect(()=>{const video=ref.current;if(!video)return;let hls:Hls|undefined;if(src.toLowerCase().includes('.m3u8')&&Hls.isSupported()){hls=new Hls({enableWorker:true});hls.loadSource(src);hls.attachMedia(video)}else{video.src=src}return()=>{hls?.destroy();video.removeAttribute('src');video.load()}},[src]);return <video ref={ref} controls playsInline preload="metadata" aria-label={title}/>}
