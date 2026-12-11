"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {Heart} from "lucide-react";
import {SafeImage} from "./SafeImage";

export type SavedTrip={name:string;href:string;image:string;description:string;kind:string};
const KEY="jetsetr-wishlist-v1";

function readList():SavedTrip[]{
 try{
  const raw=JSON.parse(localStorage.getItem(KEY)||"[]");
  if(!Array.isArray(raw)) return [];
  return raw.filter((x):x is SavedTrip=>x&&typeof x.href==="string"&&typeof x.name==="string"&&x.href.startsWith("/"));
 }catch{return []}
}
function writeList(list:SavedTrip[]){
 try{localStorage.setItem(KEY,JSON.stringify(list));window.dispatchEvent(new Event("jetsetr-wishlist-change"))}catch{}
}

export function WishlistButton({item}:{item:SavedTrip}){
 const [saved,setSaved]=useState(false);
 useEffect(()=>{
  const sync=()=>setSaved(readList().some(x=>x.href===item.href));
  sync();
  window.addEventListener("storage",sync);window.addEventListener("jetsetr-wishlist-change",sync);
  return()=>{window.removeEventListener("storage",sync);window.removeEventListener("jetsetr-wishlist-change",sync)};
 },[item.href]);
 function toggle(e:React.MouseEvent){
  e.preventDefault();e.stopPropagation();
  const list=readList();
  writeList(saved?list.filter(x=>x.href!==item.href):[...list.filter(x=>x.href!==item.href),item]);
 }
 return <button type="button" className={`wishlist-heart ${saved?"is-saved":""}`} onClick={toggle} aria-label={saved?`Remove ${item.name} from wishlist`:`Add ${item.name} to wishlist`} aria-pressed={saved}><Heart size={18} fill={saved?"currentColor":"none"} aria-hidden="true"/></button>;
}

export default function WishlistPage(){
 const [items,setItems]=useState<SavedTrip[]>([]);
 const [ready,setReady]=useState(false);
 useEffect(()=>{
  const read=()=>{setItems(readList());setReady(true)};
  read();
  window.addEventListener("storage",read);window.addEventListener("jetsetr-wishlist-change",read);
  return()=>{window.removeEventListener("storage",read);window.removeEventListener("jetsetr-wishlist-change",read)};
 },[]);
 function remove(href:string){writeList(readList().filter(x=>x.href!==href))}
 return <main className="wishlist-page">
  <section className="wishlist-heading"><p className="eyebrow">YOUR TRAVEL SHORTLIST</p><h1>Places to <em>come back to.</em></h1><p>Save the destinations and trip ideas that catch your eye. Your wishlist is stored in this browser on this device only.</p></section>
  {!ready?<div className="wishlist-empty" aria-busy="true"><p>Loading your wishlist…</p></div>
  :items.length?<>
   <div className="wishlist-grid">{items.map(item=><article className="wishlist-card" key={item.href}>
    <Link href={item.href} className="wishlist-card-image" aria-label={`View ${item.name}`}>{item.image&&<SafeImage src={item.image} alt="" fill sizes="(max-width:760px) 100vw, 33vw"/>}</Link>
    <div className="wishlist-card-copy"><small>{item.kind}</small><h2><Link href={item.href}>{item.name}</Link></h2><p>{item.description}</p>
     <div><Link href={item.href}>Explore idea ↗</Link><button type="button" onClick={()=>remove(item.href)} aria-label={`Remove ${item.name} from wishlist`}>Remove</button></div></div>
   </article>)}</div>
   <div className="wishlist-enquire"><Link className="button button-dark" href={`/contact?destination=${encodeURIComponent(items.map(i=>i.name).join(", "))}&interest=Custom%20trip#trip-planner`}>Enquire about my saved places ↗</Link></div>
  </>
  :<div className="wishlist-empty"><span className="wishlist-empty-icon"><Heart size={27} aria-hidden="true"/></span><h2>Your wishlist is waiting.</h2><p>As you explore, tap the heart on a destination or trip idea to keep it here.</p><Link className="button button-dark" href="/destinations">Explore destinations ↗</Link></div>}
 </main>;
}
