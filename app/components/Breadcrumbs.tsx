import Link from "next/link";
export default function Breadcrumbs({home,items}:{home:string;items:{label:string;href?:string}[]}){return <nav className="breadcrumbs" aria-label={home}><Link href="/">{home}</Link>{items.map((item,i)=><span key={i}> / {item.href?<a href={item.href}>{item.label}</a>:<span aria-current="page">{item.label}</span>}</span>)}</nav>;}
