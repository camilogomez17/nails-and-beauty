import Link from "next/link";
import ResponsiveNav from "./ResponsiveNav";
import Image from "next/image";
import {asset,contact} from "../data/salon";
export default function SiteHeader(){return <header className="header shell"><Link className="brand" href="/"><Image src={asset(4)} alt="" width={54} height={54}/><span>Calle 82</span></Link><ResponsiveNav label="Main navigation" menuLabel="Menu" links={[{href:"/services",label:"Services & prices"},{href:"/#gallery",label:"Gallery"},{href:"/#visit",label:"Visit"},{href:contact.phoneUrl,label:"Call for appointments"}]}/></header>;}
