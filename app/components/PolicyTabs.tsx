"use client";
import {useState} from "react";
export default function PolicyTabs({items}:{items:{title:string;body:string}[]}){const [active,setActive]=useState(0);return <div><div className="category-tabs">{items.map((item,i)=><button type="button" key={item.title} aria-pressed={active===i} onClick={()=>setActive(i)}>{item.title}</button>)}</div><section aria-live="polite"><h2>{items[active].title}</h2><p>{items[active].body}</p></section></div>}
