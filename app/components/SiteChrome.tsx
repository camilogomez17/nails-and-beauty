"use client";
import LegalFooter from "./LegalFooter";
import {useState} from "react";
import {usePathname} from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import SocialLinks from "./SocialLinks";
import {business} from "../data/chrome";
export function SiteHeader(){
 const [menuOpen,setMenuOpen]=useState(false);
 const pathname=usePathname();
 return <>
 <header className="site-header" onKeyDown={event=>{if(event.key==="Escape"&&menuOpen){setMenuOpen(false);event.currentTarget.querySelector<HTMLButtonElement>(".menu-toggle")?.focus()}}}>
 <div className="hotel-top-navigation"><button className="menu-toggle" type="button" aria-label={menuOpen?business.closeMenu:business.openMenu} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={()=>setMenuOpen(open=>!open)}><span></span><span></span><span></span></button><a className="directory-link" href={business.directoryUrl}>{business.directoryLabel}</a></div>
 <div className="header-inner"><Link className="brand" href="/" aria-label={business.name} onClick={()=>setMenuOpen(false)}><Image className="brand-logo" src={business.logo} alt={business.name} width={88} height={88} unoptimized/></Link>
 <nav className={menuOpen?"main-nav is-open":"main-nav"} id="main-navigation" aria-label={business.navLabel}>{business.links.map(link=><Link key={link.href} href={link.href} aria-current={pathname===link.href?"page":undefined} onClick={()=>setMenuOpen(false)}>{link.label}</Link>)}</nav>
 <div className="header-actions"><a className="header-cta" href={business.action.href}>{business.action.label} <span aria-hidden="true">↗</span></a></div></div></header>
 <section className="hotel-search-widget" aria-label={business.name}><div className="hotel-search-inner"><div className="hotel-search-identity"><p className="hotel-search-name">{business.name}</p><a href={business.subtitle.href}>{business.subtitle.label} <span aria-hidden="true">↗</span></a></div></div></section>
 </>;
}
export function SiteFooter(){
 const pathname=usePathname();const page=business.links.find(link=>link.href===pathname);
 return <footer className="site-footer"><div className="footer-breadcrumbs"><nav aria-label={business.navLabel} className="footer-breadcrumbs-inner"><ol><li><Link href="/">{business.name}</Link></li>{pathname!=="/"&&page&&<li><span aria-hidden="true">/</span><span aria-current="page">{page.label}</span></li>}</ol></nav></div><div className="footer-inner"><div className="footer-split"><div className="footer-help"><h2>{business.help}</h2><a href={business.action.href}>{business.action.label} ↗</a></div><div className="footer-main"><div className="footer-column">{business.links.map(link=><Link key={link.href} href={link.href}>{link.label}</Link>)}</div><div className="footer-column"><a href={business.directoryUrl}>{business.directoryLabel}</a><a href={business.subtitle.href}>{business.subtitle.label}</a><SocialLinks/></div></div></div><div className="footer-bottom"><span>{business.name}</span><a href="#top">{business.backTop} ↑</a></div><LegalFooter/></div></footer>;
}
