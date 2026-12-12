import type {MetadataRoute} from "next";
import {siteUrl} from "./data/site-url";
export default function sitemap():MetadataRoute.Sitemap{return ["/","/services","/contact","/faq","/location","/gallery","/salon-information","/policies"].map(path=>({url:siteUrl+path}));}
