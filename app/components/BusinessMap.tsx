"use client";
import {useEffect} from "react";
import Image from "next/image";
import L from "leaflet";
import {MapContainer,TileLayer,Marker,Popup,ZoomControl,useMap} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./HotelMap.css";
import type {MapPlace} from "../data/map-places";
const pin = L.divIcon({
  className: "bluethree-map-pin",
  html: '<svg viewBox="0 0 26 37" width="26" height="37" aria-hidden="true"><path d="M13 36C10 29 1 20 1 13a12 12 0 0 1 24 0c0 7-9 16-12 23Z" fill="#d93025" stroke="#a9221b"/><circle cx="13" cy="13" r="4.5" fill="white"/></svg>',
  iconSize: [26, 37],
  iconAnchor: [13, 37],
  popupAnchor: [0, -37],
});


function FitPlaces({places}:{places:MapPlace[]}) {
  const map=useMap();
  useEffect(()=>{
    if(places.length>1) map.fitBounds(L.latLngBounds(places.map(place=>place.position)),{padding:[36,36],maxZoom:19});
    const observer=new ResizeObserver(()=>map.invalidateSize());
    observer.observe(map.getContainer());
    return ()=>observer.disconnect();
  },[map,places]);
  return null;
}

function Fullscreen({ english }: { english: boolean }) {
  const map = useMap();
  useEffect(() => {
    const control = new L.Control({ position: "topright" });
    control.onAdd = () => {
      const wrapper = L.DomUtil.create("div", "leaflet-bar bluethree-fullscreen");
      const button = L.DomUtil.create("button", "", wrapper);
      button.type = "button";
      button.disabled = !document.fullscreenEnabled;
      button.textContent = "⛶";
      button.title = english ? "Toggle fullscreen" : "Pantalla completa";
      button.setAttribute("aria-label", button.title);
      L.DomEvent.disableClickPropagation(wrapper);
      button.addEventListener("click", () => {
        const action = document.fullscreenElement === map.getContainer()
          ? document.exitFullscreen()
          : map.getContainer().requestFullscreen?.();
        action?.catch(() => {});
      });
      return wrapper;
    };
    const resize = () => map.invalidateSize();
    control.addTo(map);
    document.addEventListener("fullscreenchange", resize);
    return () => {
      control.remove();
      document.removeEventListener("fullscreenchange", resize);
    };
  }, [map, english]);
  return null;
}


export default function BusinessMap({places,english=false}:{places:MapPlace[];english?:boolean}){
if(!places.length)return null;
return <MapContainer className="bluethree-leaflet" center={places[0].position} zoom={places.length>1?19:17} zoomControl={false} scrollWheelZoom={false}>
<TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'/>
<ZoomControl position="bottomright" zoomInTitle={english?"Zoom in":"Acercar"} zoomOutTitle={english?"Zoom out":"Alejar"}/>
<FitPlaces places={places}/><Fullscreen english={english}/>
{places.map(place=><Marker key={place.name} position={place.position} icon={pin} title={place.name} ref={marker=>{if(marker&&places.length===1)marker.openPopup()}}><Popup className="bluethree-popup" maxWidth={300} minWidth={180} autoPan={false}><div className="bluethree-popup-content"><Image src={place.logo} alt="" width={48} height={48} unoptimized/><div><strong>{place.name}</strong><span>{place.address}</span><a href={"https://www.google.com/maps/dir/?api=1&destination="+place.position.join(",")} target="_blank" rel="noopener noreferrer">{english?"Directions":"Cómo llegar"} ↗</a>{place.listing&&<a href={place.listing} target="_blank" rel="noopener noreferrer">Google Maps ↗</a>}</div></div></Popup></Marker>)}
</MapContainer>}
