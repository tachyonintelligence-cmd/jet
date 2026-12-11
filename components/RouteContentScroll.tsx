"use client";
import {usePathname} from "next/navigation";
import {useEffect} from "react";

/**
 * Only long-form discovery sections should be brought into view after route
 * navigation. Destination pages intentionally keep their hero/title at the top
 * so the selected destination remains visible and the visitor controls scrolling.
 */
const AUTO_SCROLL_ROUTES = [
 "/holidays",
 "/domestic-holidays",
 "/international-holidays",
 "/luxury-travel",
 "/budget-holidays",
 "/family-holidays",
 "/honeymoon-holidays",
 "/group-tours",
 "/adventure-travel",
 "/spiritual-journeys",
 "/custom-trips",
 "/destination-wedding-travel",
 "/india-holidays",
 "/holiday-packages",
 "/group-travel",
 "/cruises",
 "/experiences",
 "/services",
];

function shouldAutoScroll(pathname:string){
 return AUTO_SCROLL_ROUTES.some(route=>pathname===route||pathname.startsWith(`${route}/`));
}

export function RouteContentScroll(){
 const pathname=usePathname();
 useEffect(()=>{
  if(!pathname || pathname==="/" || !shouldAutoScroll(pathname)) return;
  if(window.location.hash) return;

  let frame=0;
  frame=requestAnimationFrame(()=>{
   const selectors=[
    ".page-intro",
    ".detail-intro-band",
    ".visa-detail-overview",
    ".contact-main",
    "main > section:not(.page-hero):not(.detail-hero):not(.visa-detail-hero)"
   ];
   let target:HTMLElement|null=null;
   for(const selector of selectors){
    target=document.querySelector<HTMLElement>(selector);
    if(target) break;
   }
   if(!target) return;
   const header=document.querySelector<HTMLElement>(".header");
   const headerHeight=header?.getBoundingClientRect().height||0;
   const top=target.getBoundingClientRect().top+window.scrollY-headerHeight-20;
   // Instant positioning avoids a second animation competing with Next navigation.
   window.scrollTo({top:Math.max(0,top),behavior:"auto"});
  });

  return()=>cancelAnimationFrame(frame);
 },[pathname]);
 return null;
}
