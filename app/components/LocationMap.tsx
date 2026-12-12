"use client";
import dynamic from "next/dynamic";
import {places} from "../data/map-places";
const BusinessMap=dynamic(()=>import("./BusinessMap"),{ssr:false,loading:()=> <div style={{height:340}} aria-busy="true"/>});
export default function LocationMap({name,address,english=false}:{name:string;address:string;english?:boolean}){const selected=places.length===1?places: name.includes("Hotel")?places.filter(p=>p.name.includes("Hotel")):places.filter(p=>!p.name.includes("Hotel"));return <div className="hotel-location-wide" aria-label={name+" — "+address}><BusinessMap places={selected} english={english}/><div className="location-directions">{selected.map(p=><a key={p.name} href={"https://www.google.com/maps/dir/?api=1&destination="+p.position.join(",")} target="_blank" rel="noopener noreferrer">{english?"Get directions":"Cómo llegar"}{selected.length>1?" — "+p.name:""} ↗</a>)}</div></div>}
