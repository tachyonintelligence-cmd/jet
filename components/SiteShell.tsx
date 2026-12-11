"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {usePathname} from "next/navigation";
import { Menu, X, ArrowUpRight, Instagram, ChevronRight, Search, Heart } from "lucide-react";
import { destinations } from "../data/travel";

const regions: Record<string,string[]> = destinations.reduce((acc,item)=>{(acc[item.region]??=[]).push(item.name);return acc;},{} as Record<string,string[]>);
const slugify=(name:string)=>name.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const links = [["Holidays","/holidays"],["Cruises","/cruises"],["Experiences","/experiences"],["Services","/services"],["About Us","/about"]];
export function Header(){
 const [open,setOpen]=useState(false);
 const [destOpen,setDestOpen]=useState(false);
 const [region,setRegion]=useState("");
 const [query,setQuery]=useState("");
 const headerRef=useRef<HTMLElement>(null);
 const pathname=usePathname()??"";
 useEffect(()=>{setOpen(false);setDestOpen(false);setQuery("")},[pathname]);
 useEffect(()=>{
  // Keep --header-h equal to the real header height so the mobile panel always sits right under it.
  const el=headerRef.current;if(!el)return;
  const set=()=>document.documentElement.style.setProperty("--header-h",`${el.getBoundingClientRect().height}px`);
  set();const ro=new ResizeObserver(set);ro.observe(el);window.addEventListener("orientationchange",set);
  return()=>{ro.disconnect();window.removeEventListener("orientationchange",set)};
 },[]);
 useEffect(()=>{
  const outside=(event:PointerEvent)=>{if(window.matchMedia("(max-width:900px)").matches)return;if(headerRef.current&&!headerRef.current.contains(event.target as Node))setDestOpen(false)};
  const escape=(event:KeyboardEvent)=>{if(event.key==="Escape")setDestOpen(false)};
  document.addEventListener("pointerdown",outside as EventListener);document.addEventListener("keydown",escape);
  return()=>{document.removeEventListener("pointerdown",outside as EventListener);document.removeEventListener("keydown",escape)};
 },[]);
 const allPlaces=useMemo(()=>Object.entries(regions).flatMap(([r,places])=>places.map(name=>({name,region:r}))),[]);
 const matches=allPlaces.filter(p=>p.name.toLowerCase().includes(query.trim().toLowerCase()));
 const visible = query.trim()
  ? matches
  : region
    ? allPlaces.filter(p => p.region === region)
    : [];
 return <header ref={headerRef} className="header">
  <Link href="/" className="brand" aria-label="Jetsetr home"><Image className="brand-symbol" src="/images/jetsetr-logo.png" alt="" width={43} height={43} priority/><span className="brand-name">Jetsetr</span><span className="brand-divider"/><span className="brand-tag">TRAVEL, THOUGHTFULLY.</span></Link>
  <button type="button" className="menu-toggle" onClick={()=>{const anyOpen=open||destOpen;setOpen(!anyOpen);setDestOpen(false)}} aria-label={open||destOpen?"Close menu":"Open menu"} aria-expanded={open||destOpen} aria-controls="site-nav">{open||destOpen?<X/>:<Menu/>}</button>
  <nav id="site-nav" aria-label="Primary" className={open?"nav nav-open":"nav"}>
   <button type="button" className={`nav-destination ${destOpen?"active":""}`} onClick={()=>{
  setOpen(false);
  setDestOpen(v=>!v);
}} aria-expanded={destOpen} aria-controls="destination-mega" aria-haspopup="true">Destinations <ChevronRight size={14}/></button>
   {links.map(([label,url])=><Link key={url} href={url} aria-current={pathname===url||pathname.startsWith(url+"/")?"page":undefined} onClick={()=>{setOpen(false);setDestOpen(false)}}>{label}</Link>)}
   <Link className="nav-wishlist" href="/wishlist" onClick={()=>{setOpen(false);setDestOpen(false)}}><Heart size={15}/> Wishlist</Link>
   <Link className="nav-cta" href="/contact#trip-planner" onClick={()=>{setOpen(false);setDestOpen(false)}}>Plan your trip <ArrowUpRight size={15}/></Link>
  </nav>
  {destOpen&&<div id="destination-mega" className="destination-mega" role="region" aria-label="Destination menu">
    <div className="mega-top"><div><span className="mega-kicker">FIND YOUR NEXT SOMEWHERE</span><h3>Explore destinations</h3></div><label className="mega-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search a destination..." aria-label="Search destinations"/>{query&&<button type="button" onClick={()=>setQuery("")} aria-label="Clear search">×</button>}</label></div>
    <div className="mega-content">
      {!query&&<div className="mega-regions">{Object.keys(regions).map(r=><button type="button" key={r} className={region===r?"selected":""} aria-pressed={region===r} onClick={() => setRegion(current => current === r ? "" : r)}>{r}<ChevronRight size={17}/></button>)}</div>}
      <div className="mega-results"><div className="mega-results-grid">{visible.map(p=><Link key={p.name} href={`/destinations/${slugify(p.name)}`} onClick={()=>{setDestOpen(false);setOpen(false)}}>{p.name}<ArrowUpRight size={13}/></Link>)}</div>{visible.length === 0 && (query.trim() || region) && (   <p className="mega-empty">No destinations found. Try another spelling.</p> )}<Link className="mega-view-all" href="/destinations" onClick={()=>setDestOpen(false)}>View all destinations <ArrowUpRight size={14}/></Link></div>
    </div>
  </div>}
 </header>
}
export function Footer(){return <footer className="footer"><div className="footer-main"><div><Link href="/" className="footer-brand"><Image src="/images/jetsetr-logo.png" alt="" width={40} height={40}/>Jetsetr</Link><p>Explore India & the world with us.<br/>Custom trips. Cruises. Hidden gems.</p></div><div><b>EXPLORE</b><Link href="/destinations">Destinations</Link><Link href="/cruises">Cruises</Link><Link href="/experiences">Experiences</Link><Link href="/services">Travel services</Link><Link href="/visa-assistance">Visa information</Link><Link href="/holidays">Holidays & trip ideas</Link><Link href="/wishlist">Wishlist</Link></div><div><b>Jetsetr</b><Link href="/about">Our story</Link><Link href="/contact#trip-planner">Plan your trip</Link><Link href="/group-travel">Family & group travel</Link><Link href="/visa-assistance">Visa assistance</Link><a href="https://www.instagram.com/jetsetr.travel/" target="_blank" rel="noreferrer">Instagram <Instagram size={14}/></a></div><div><b>GET IN TOUCH</b><Link href="/contact">Contact</Link><a href="https://wa.me/919901056155" target="_blank" rel="noreferrer">WhatsApp +91 99010 56155</a><a href="mailto:travel@jetsetr.in">travel@jetsetr.in</a><a href="https://maps.app.goo.gl/skJziYEZMT23p9X89" target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">↗</span></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Jetsetr. All rights reserved.</span><span>MADE FOR THE WAY YOU WANT TO SEE THE WORLD.</span></div></footer>}
export function WhatsAppLink({label="Start planning",className="button button-dark"}:{label?:string,className?:string}){return <a className={className} href={`https://wa.me/919901056155?text=${encodeURIComponent("Hello Jetsetr, I'd like to plan a trip.")}`} target="_blank" rel="noreferrer">{label} <ArrowUpRight size={16}/></a>}
