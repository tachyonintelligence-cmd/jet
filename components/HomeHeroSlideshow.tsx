"use client";
import {useEffect,useState} from "react";

// Five India destinations followed by one international destination, then repeat.
const slides=[
 {name:"Kashmir, India",src:"https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=2200&q=85"},
 {name:"Kerala, India",src:"https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=2200&q=85"},
 {name:"Rajasthan, India",src:"https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=2200&q=85"},
 {name:"Jaipur, India",src:"https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=2200&q=85"},
 {name:"Himalayan landscape, India",src:"https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=2200&q=85"},
 {name:"Bali, Indonesia",src:"https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=2200&q=85"}
];

export default function HomeHeroSlideshow(){
 const [active,setActive]=useState(0);
 // Only slides that are, or are about to become, visible are mounted, so the
 // hero does not download six 2200px photographs up front.
 const [reached,setReached]=useState(1);
 useEffect(()=>{
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // Warm the next photograph before the cross-fade begins to avoid a blank or
  // abrupt frame when a slower connection is still fetching the image.
  const preload=(index:number)=>{const image=new window.Image();image.src=slides[index].src};
  preload(1);
  const timer=window.setInterval(()=>{
   if(document.hidden) return;
   setActive(current=>{
    const next=(current+1)%slides.length;
    preload((next+1)%slides.length);
    setReached(r=>Math.max(r,Math.min(next+2,slides.length)));
    return next;
   });
  },7000);
  return()=>window.clearInterval(timer);
 },[]);
 return <div className="hero-bg hero-slideshow" role="img" aria-label={`Travel photography: ${slides[active].name}`}>
  {slides.map((slide,index)=>(index<reached||index===active)&&<div key={slide.src} className={`hero-slide ${active===index?"is-active":""}`} style={{backgroundImage:`url("${slide.src}")`}} aria-hidden="true"/>)}
 </div>;
}
