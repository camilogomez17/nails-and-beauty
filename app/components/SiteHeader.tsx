import Image from "next/image";
import {asset,contact} from "../data/salon";
export default function SiteHeader(){return <header className="header shell"><a className="brand" href="#home"><Image src={asset(4)} alt="" width={54} height={54}/><span>Calle 82</span></a><nav aria-label="Main navigation"><a href="#menu">Services &amp; prices</a><a href="#gallery">Gallery</a><a href="#visit">Visit</a><a href={contact.phoneUrl}>Call for appointments</a></nav></header>;}
