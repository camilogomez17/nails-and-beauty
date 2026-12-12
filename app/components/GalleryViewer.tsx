"use client";
import Image from "next/image";
import { useRef, useState } from "react";
type Photo = {category?:string;src:string;alt:string;width?:number;height?:number};
export default function GalleryViewer({photos}:{photos:Photo[]}) {
  const [active,setActive]=useState(0);
  const [category,setCategory]=useState("");
  const categories=Array.from(new Set(photos.map(p=>p.category).filter((c):c is string=>Boolean(c))));
  const visible=category?photos.filter(p=>p.category===category):photos;
  const dialog=useRef<HTMLDialogElement>(null);
  const opener=useRef<HTMLButtonElement|null>(null);
  if(!visible.length)return null;
  const move=(offset:number)=>setActive(i=>(i+offset+visible.length)%visible.length);
  const photo=visible[active%visible.length];
  return <section className="shell section-inner" id="gallery"><h2>Explore the salon</h2>
    {categories.length>1&&<div className="category-tabs">{["",...categories].map(c=><button key={c} type="button" aria-pressed={category===c} onClick={()=>{setCategory(c);setActive(0)}}>{c||"All"}</button>)}</div>}<ul className="gallery-grid">{visible.map((item,i)=><li key={item.src}><button type="button" className="gallery-open" aria-label={"Enlarge: "+item.alt} onClick={e=>{opener.current=e.currentTarget;setActive(i);dialog.current?.showModal();}}><Image src={item.src} alt={item.alt} fill sizes="(max-width: 540px) 90vw, (max-width: 850px) 44vw, 28vw" className="photo"/></button></li>)}</ul>
    <dialog ref={dialog} className="gallery-dialog" aria-label="Photo viewer" onClose={()=>opener.current?.focus()} onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();move(e.key==="ArrowLeft"?-1:1);}}}>
      <button className="gallery-close" type="button" onClick={()=>dialog.current?.close()} autoFocus>Close ×</button>
      <Image src={photo.src} alt={photo.alt} width={photo.width??1448} height={photo.height??1086} className="gallery-enlarged"/>
      <p>{photo.alt}</p><div className="carousel-controls"><button type="button" aria-label="Previous photo" onClick={()=>move(-1)}>←</button><output aria-live="polite">{active+1} / {visible.length}</output><button type="button" aria-label="Next photo" onClick={()=>move(1)}>→</button></div>
    </dialog>
  </section>;
}
