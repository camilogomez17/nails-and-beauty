"use client";
import Image from "next/image";
import { useRef, useState } from "react";

export type Photo = {src:string; alt:string; width?:number; height?:number};
export default function PhotoCarousel({photos,label,previous="Previous photo",next="Next photo",current="Current photo",className="carousel",sizes="100vw"}:{photos:Photo[];label:string;previous?:string;next?:string;current?:string;className?:string;sizes?:string}) {
  const [active,setActive]=useState(0);
  const touch=useRef<{x:number;y:number}|null>(null);
  const count=photos.length;
  if (!count) return null;
  const index=active%count;
  const photo=photos[index];
  const move=(offset:number)=>setActive(i=>(i+offset+count)%count);
  return <section className={className} aria-label={label} aria-roledescription="carousel" tabIndex={0}
    onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();move(e.key==="ArrowLeft"?-1:1);}}}
    onTouchStart={e=>{touch.current=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;}}
    onTouchCancel={()=>{touch.current=null;}}
    onTouchEnd={e=>{const start=touch.current;touch.current=null;if(!start||!e.changedTouches.length)return;const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))move(dx<0?1:-1);}}>
    <Image src={photo.src} alt={photo.alt} width={photo.width??1448} height={photo.height??1086} sizes={sizes} priority={index===0}/>
    {count>1&&<div className="carousel-controls"><button type="button" onClick={()=>move(-1)} aria-label={previous}>←</button><output aria-live="polite" aria-label={current}>{index+1} / {count}</output><button type="button" onClick={()=>move(1)} aria-label={next}>→</button></div>}
  </section>;
}
