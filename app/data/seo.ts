import type {Metadata} from "next";
import {siteUrl} from "./site-url";
const name="Calle 82 Nails & Beauty Spa",socialImage="/nails-and-spa/nails_and_spa_4.jpeg";
export const siteMetadata:Metadata={metadataBase:new URL(siteUrl)};
export function pageMetadata(path:string,title:string,description:string):Metadata{const copy={title,description};const url=siteUrl+path;return {...copy,alternates:{canonical:url},openGraph:{...copy,url,type:"website",siteName:name,locale:"en_US",images:[{url:socialImage,alt:name}]},twitter:{...copy,card:"summary_large_image",images:[socialImage]}}}
