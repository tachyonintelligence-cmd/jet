import type {Metadata,Viewport} from "next";
import {Montserrat,Playfair_Display} from "next/font/google";
import "./globals.css";
import {Header,Footer} from "../components/SiteShell";
import {ScrollMotion} from "../components/ScrollMotion";
import {BrandIntro} from "../components/BrandIntro";
import {RouteContentScroll} from "../components/RouteContentScroll";
import WhatsAppWidget from "../components/WhatsAppWidget";

const sans=Montserrat({subsets:["latin"],weight:["400","500","600","700"],display:"swap",variable:"--font-sans"});
const serif=Playfair_Display({subsets:["latin"],weight:["400","500","600"],style:["normal","italic"],display:"swap",variable:"--font-serif"});

const SITE="https://www.jetsetr.in";

export const viewport:Viewport={width:"device-width",initialScale:1,themeColor:"#f7f6f1"};

export const metadata:Metadata={
 metadataBase:new URL(SITE),
 title:"Jetsetr | Custom Trips, Cruises & Hidden Gems",
 description:"Explore India and the world with Jetsetr. Thoughtfully planned custom trips, cruises, family holidays, luxury escapes and budget getaways, arranged from Bengaluru.",
 alternates:{canonical:"./"},
 applicationName:"Jetsetr",
 icons:{icon:"/images/jetsetr-logo.png",apple:"/images/jetsetr-logo.png"},
 openGraph:{type:"website",siteName:"Jetsetr",locale:"en_IN",title:"Jetsetr | Travel, thoughtfully.",description:"Custom trips, cruises and hidden gems across India and the world.",images:[{url:"/images/jetsetr-logo.png",alt:"Jetsetr logo"}]},
 twitter:{card:"summary",title:"Jetsetr | Travel, thoughtfully.",description:"Custom trips, cruises and hidden gems across India and the world."}
};

const structuredData={"@context":"https://schema.org","@type":"TravelAgency","name":"Jetsetr","url":SITE,"logo":`${SITE}/images/jetsetr-logo.png`,"email":"travel@jetsetr.in","telephone":"+919901056155","address":{"@type":"PostalAddress","addressLocality":"Bengaluru","addressRegion":"Karnataka","addressCountry":"IN"},"sameAs":["https://www.instagram.com/jetsetr.travel/","https://linktr.ee/jetsetr"]};

export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
  <head><script dangerouslySetInnerHTML={{__html:`try{if(!sessionStorage.getItem("jetsetr-intro-seen"))document.documentElement.classList.add("intro-pending")}catch(e){}`}}/></head>
  <body>
   <a className="skip-link" href="#main-content">Skip to content</a>
   <BrandIntro/>
   <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData)}}/>
   <ScrollMotion/><RouteContentScroll/><Header/>
   <div id="main-content" tabIndex={-1}>{children}</div>
   <Footer/><WhatsAppWidget/>
  </body>
 </html>
}
