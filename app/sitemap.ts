import type {MetadataRoute} from "next";
import {SITE} from "@/lib/site";
import {pages} from "@/lib/content";
export default function sitemap():MetadataRoute.Sitemap{const now=new Date();return[{url:SITE.url,lastModified:now,changeFrequency:"weekly",priority:1},{url:`${SITE.url}/notre-camping`,lastModified:now,changeFrequency:"monthly",priority:.8},...pages.map(p=>({url:`${SITE.url}/${p.slug}`,lastModified:now,changeFrequency:"monthly" as const,priority:["hebergements","tarifs","reservation","contact"].includes(p.slug)?.9:.7}))]}