import type {Metadata} from "next";
import SiteHeader from "../components/SiteHeader";
import ServicesGrid from "../components/ServicesGrid";
import Breadcrumbs from "../components/Breadcrumbs";
import {menus,contact,asset} from "../data/salon";
export const metadata:Metadata={title:"Services & prices | Calle 82 Nails & Beauty Spa",description:"Explore manicure, pedicure, spa and additional nail services."};
export default function ServicesPage(){return <><SiteHeader/><main className="shell section-inner"><Breadcrumbs home="Home" items={[{label:"Services & prices"}]}/><h1>Services &amp; prices</h1><ServicesGrid menus={menus}/><div className="page-actions"><a href={contact.phoneUrl}>Call for appointments</a><a href={asset(5)}>Original nail menu</a><a href={asset(7)}>Original spa menu</a></div></main></>;}
