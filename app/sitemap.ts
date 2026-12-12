import type {MetadataRoute} from "next";
import {siteUrl} from "./data/site-url";
export default function sitemap():MetadataRoute.Sitemap{return ["/","/services"].map(path=>({url:siteUrl+path}));}
