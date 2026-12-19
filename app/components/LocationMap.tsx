"use client";
import dynamic from "next/dynamic";
import {places} from "../data/map-places";
const BusinessMap=dynamic(()=>import("./BusinessMap"),{ssr:false,loading:()=> <div style={{height:340}} aria-busy="true"/>});

export default function LocationMap({name,address,english=false,showDirectionsCard=false}:{name:string;address:string;english?:boolean;showDirectionsCard?:boolean}) {
  const selected=places.length===1?places: name.includes("Hotel")?places.filter(p=>p.name.includes("Hotel")):places.filter(p=>!p.name.includes("Hotel"));
  const heading = english ? "How to get here" : "Cómo llegar";
  const directionLinks = selected.map(p => <a key={p.name} className={showDirectionsCard ? "button" : undefined}
    href={"https://www.google.com/maps/dir/?api=1&destination="+p.position.join(",")} target="_blank" rel="noopener noreferrer">
    {showDirectionsCard ? (english ? "Get directions in Google Maps" : "Obtener indicaciones en Google Maps") : (english ? "Get directions" : "Cómo llegar")}
    {selected.length>1 ? " — "+p.name : ""} <span className="review-external-arrow" aria-hidden="true"/>
  </a>);
  return <div className="hotel-location-wide" aria-label={name+" — "+address}>
    <BusinessMap places={selected} english={english}/>
    {showDirectionsCard ? <section className="directions-card" aria-label={heading}>
      <h3>{heading}</h3>
      <p>{address}</p>
      <p>{english ? "We are a short walk from the 82nd St stop on the 7 train." : "Estamos a poca distancia a pie de la estación 82nd St de la línea 7 del metro."}</p>
      <p>{english ? "Open Google Maps and enter your starting point for directions." : "Abre Google Maps e indica tu punto de partida para obtener las indicaciones."}</p>
      {directionLinks}
    </section> : <div className="location-directions">{directionLinks}</div>}
  </div>;
}
