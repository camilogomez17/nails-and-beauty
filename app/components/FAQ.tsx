"use client";
import {useState} from "react";
export default function FAQ({title,items}:{title:string;items:{question:string;answer:string}[]}){const [active,setActive]=useState<number|null>(null);return <section className="shared-faq" aria-label={title}><h2>{title}</h2>{items.map(({question,answer},i)=><div className="faq-item" key={question}><button type="button" aria-expanded={active===i} onClick={()=>setActive(active===i?null:i)}>{question}<span aria-hidden="true">{active===i?"−":"+"}</span></button>{active===i&&<p>{answer}</p>}</div>)}</section>;}
