import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { profile } from "@/data/portfolio";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://chaitali1105.github.io";
export const metadata: Metadata = {metadataBase:new URL(siteUrl), title:{default:"Chaitali Mhetras | Software Developer",template:"%s | Chaitali Mhetras"},description:"Chaitali Mhetras — Java, Spring Boot, full-stack software engineering, AI, Web3, projects and research.",keywords:["Chaitali Mhetras","Java Developer","Spring Boot","Software Developer","BookMyCampus","Manas Mitra","HashPapers"],openGraph:{title:"Chaitali Mhetras | Developer Portfolio",description:profile.summary,type:"website",url:siteUrl},twitter:{card:"summary",title:"Chaitali Mhetras | Software Developer",description:profile.summary},icons:{icon:"/favicon.ico"}};
export default function RootLayout({children}:{children:React.ReactNode}) {
 const person={"@context":"https://schema.org","@type":"Person",name:profile.name,url:siteUrl,jobTitle:"Software Developer",alumniOf:{"@type":"EducationalOrganization",name:profile.college},sameAs:Object.entries(profile.links).filter(([k])=>["github","linkedin","leetcode","hackerrank"].includes(k)).map(([,v])=>v)};
 return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"try{document.documentElement.dataset.theme=localStorage.getItem('cm-theme')||'dark'}catch(e){}"}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person)}}/></head><body>{children}{process.env.NEXT_PUBLIC_VERCEL_METRICS==="true"&&<><Analytics/><SpeedInsights/></>}</body></html>;
}
