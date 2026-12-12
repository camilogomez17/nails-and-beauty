"use client";
import Image from "next/image";
import { useRef, useState } from "react";
type Photo = {src:string;alt:string;width?:number;height?:number};
export default function GalleryViewer({photos}:{photos:Photo[]}) {
  const [active,setActive]=useState(0);
  const dialog=useRef<HTMLDialogElement>(null);
  const opener=useRef<HTMLButtonElement|null>(null);
  if(!photos.length)return null;
  const move=(offset:number)=>setActive(i=>(i+offset+photos.length)%photos.length);
  const photo=photos[active%photos.length];
  return <section className="shell section-inner" id="gallery"><h2>Explore the salon</h2>
    <ul className="gallery-grid">{photos.map((item,i)=><li key={item.src}><button type="button" className="gallery-open" aria-label={"Enlarge: "+item.alt} onClick={e=>{opener.current=e.currentTarget;setActive(i);dialog.current?.showModal();}}><Image src={item.src} alt={item.alt} fill sizes="(max-width: 540px) 90vw, (max-width: 850px) 44vw, 28vw" className="photo"/></button></li>)}</ul>
    <dialog ref={dialog} className="gallery-dialog" aria-label="Photo viewer" onClose={()=>opener.current?.focus()} onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();move(e.key==="ArrowLeft"?-1:1);}}}>
      <button className="gallery-close" type="button" onClick={()=>dialog.current?.close()} autoFocus>Close ×</button>
      <Image src={photo.src} alt={photo.alt} width={photo.width??1448} height={photo.height??1086} className="gallery-enlarged"/>
      <p>{photo.alt}</p><div className="carousel-controls"><button type="button" aria-label="Previous photo" onClick={()=>move(-1)}>←</button><output aria-live="polite">{active+1} / {photos.length}</output><button type="button" aria-label="Next photo" onClick={()=>move(1)}>→</button></div>
    </dialog>
  </section>;
}
