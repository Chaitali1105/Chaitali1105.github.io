import type {MetadataRoute} from "next";
import {projects} from "@/data/portfolio";
export const dynamic = "force-static";
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL||"https://chaitali1105.github.io";return [{url:base},...projects.map(p=>({url:base+"/projects/"+p.slug+"/"}))]}
