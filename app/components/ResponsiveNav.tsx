"use client";
import {useState} from "react";
export default function ResponsiveNav({links,label,menuLabel}:{links:{href:string;label:string}[];label:string;menuLabel:string}){const [open,setOpen]=useState(false);return <nav className="responsive-nav" aria-label={label}><button className="nav-toggle" type="button" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{menuLabel} <span aria-hidden="true">{open?"×":"☰"}</span></button><ul className={open?"nav-links is-open":"nav-links"}>{links.map(l=><li key={l.href}><a href={l.href} onClick={()=>setOpen(false)}>{l.label}</a></li>)}</ul></nav>;}
