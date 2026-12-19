"use client";
import {useState,useRef} from "react";
import Image from "next/image";
export default function Filmstrip({photos,english=false}:{photos:{src:string;alt:string;title:string}[];english?:boolean}){const [active,setActive]=useState(0);const [showAll,setShowAll]=useState(false);const touch=useRef<{x:number;y:number}|null>(null);const swiped=useRef(false);if(!photos.length)return null;const previous=()=>setActive(current=>(current-1+photos.length)%photos.length);const next=()=>setActive(current=>(current+1)%photos.length);const labels=english?{gallery:"Photo gallery",all:"View all photos",view:"View photo",prev:"Previous photo",next:"Next photo",select:"Select"}:{gallery:"Galería de fotografías",all:"Ver todas las fotos",view:"Ver fotografía",prev:"Fotografía anterior",next:"Fotografía siguiente",select:"Seleccionar"};return (<section className="filmstrip-hero" aria-label={labels.gallery} onKeyDown={e=>{if(e.key==="ArrowLeft"){e.preventDefault();previous()}else if(e.key==="ArrowRight"){e.preventDefault();next()}}}>
        <div className="filmstrip-frame" onTouchStart={e=>{swiped.current=false;touch.current=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null}} onTouchCancel={()=>{touch.current=null}} onTouchEnd={e=>{const start=touch.current;touch.current=null;if(!start||!e.changedTouches.length)return;const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){swiped.current=true;if(dx<0)next();else previous()}}}>
          <div className="filmstrip-track">
            {(photos.length === 1 ? [0] : [-1, 0, 1]).map((offset) => {
              const index = (active + offset + photos.length) % photos.length;
              const photo = photos[index];
              return <button key={offset} type="button" className={offset === 0 ? "filmstrip-slide is-current" : "filmstrip-slide"} onClick={() => {if(swiped.current){swiped.current=false;return;}if(offset < 0) previous(); else if(offset > 0) next(); else setShowAll(!showAll)}} aria-expanded={offset === 0 ? showAll : undefined} aria-label={offset === 0 ? labels.all : `${labels.view}: ${photo.title}`}>
               <Image width={1200} height={800} src={photo.src} alt={photo.alt} sizes="(max-width: 480px) 86vw, (max-width: 800px) 78vw, (max-width: 1097px) 70vw, 768px" fetchPriority={active === 0 && offset === 0 ? "high" : undefined} loading={offset === 0 ? "eager" : "lazy"} />
              </button>;
            })}
          </div>
          <button className="filmstrip-arrow filmstrip-prev" type="button" disabled={photos.length < 2} onClick={previous} aria-label={labels.prev}>‹</button>
          <button className="filmstrip-arrow filmstrip-next" type="button" disabled={photos.length < 2} onClick={next} aria-label={labels.next}>›</button>
          <button className="filmstrip-count" type="button" onClick={() => setShowAll(!showAll)} aria-expanded={showAll} aria-label={labels.all}>{active + 1}/{photos.length}</button>
        </div>
        {showAll && <div className="filmstrip-thumbnails" aria-label={labels.all}>
          {photos.map((photo, index) => <button key={photo.src} type="button" className={active === index ? "filmstrip-thumb is-active" : "filmstrip-thumb"} onClick={() => setActive(index)} aria-pressed={active === index} aria-label={`${labels.select} ${photo.title}`}><Image width={1200} height={800} src={photo.src} alt="" sizes="(max-width: 800px) 50vw, (max-width: 1120px) 25vw, 270px" loading="lazy" /></button>)}
        </div>}
      </section>);}
