import ResponsiveNav from "./ResponsiveNav";
import Image from "next/image";
import {asset,contact} from "../data/salon";
export default function SiteHeader(){return <header className="header shell"><a className="brand" href="#home"><Image src={asset(4)} alt="" width={54} height={54}/><span>Calle 82</span></a><ResponsiveNav label="Main navigation" menuLabel="Menu" links={[{href:"#menu",label:"Services & prices"},{href:"#gallery",label:"Gallery"},{href:"#visit",label:"Visit"},{href:contact.phoneUrl,label:"Call for appointments"}]}/></header>;}
