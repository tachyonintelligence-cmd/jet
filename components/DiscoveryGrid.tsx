"use client";
import {useEffect,useMemo,useRef,useState} from "react";
import {createPortal} from "react-dom";
import {SafeImage} from "./SafeImage";
import {WishlistButton} from "./WishlistButton";
import Link from "next/link";
import {ArrowUpRight,SlidersHorizontal,ChevronDown,Check, X, RotateCcw, MapPinned, MessageCircle, Sparkles} from "lucide-react";

type Item={name:string;slug:string;category:string;description:string;image:string;region?:string;country?:string;tagline?:string;brand?:string;kind?:string};
type Props={items:Item[];kind:"destinations"|"packages"|"cruises";filters:string[]};

export default function DiscoveryGrid({items,kind,filters}:Props){
 const [query,setQuery]=useState("");
 const [selected,setSelected]=useState<string[]>([]);
 const [line,setLine]=useState<string[]>([]);
 const [region,setRegion]=useState<string[]>([]);
 const [selectedCruises,setSelectedCruises]=useState<string[]>([]);
 const [sort,setSort]=useState("Featured");
 const [open,setOpen]=useState(false);
 const [sortOpen,setSortOpen]=useState(false);
 const panelRef=useRef<HTMLDivElement>(null);
 const sheetRef=useRef<HTMLDivElement>(null);
 const [mobile,setMobile]=useState(false);
 const [mounted,setMounted]=useState(false);
 useEffect(()=>{
  setMounted(true);
  const mq=window.matchMedia("(max-width:700px)");
  const sync=()=>setMobile(mq.matches);
  sync();mq.addEventListener("change",sync);
  return()=>mq.removeEventListener("change",sync);
 },[]);

 useEffect(()=>{const q=new URLSearchParams(window.location.search).get("search");if(q)setQuery(q)},[]);
 useEffect(()=>{
  const close=(event:Event)=>{const t=event.target as Node;if(panelRef.current&&!panelRef.current.contains(t)&&!(sheetRef.current&&sheetRef.current.contains(t)))setOpen(false)};
  const key=(event:KeyboardEvent)=>{if(event.key==="Escape")setOpen(false)};
  document.addEventListener("mousedown",close);document.addEventListener("keydown",key);
  return()=>{document.removeEventListener("mousedown",close);document.removeEventListener("keydown",key)};
 },[]);

 const unique=(values:(string|undefined)[])=>[...new Set(values.filter((v):v is string=>Boolean(v)))].sort((a,b)=>a.localeCompare(b));
 const regions=unique(items.map(x=>x.region));
 const lines=unique(items.map(x=>x.brand));
 const types=kind==="packages"?filters:unique(items.map(x=>kind==="destinations"?x.category:x.kind));
 const activeCount=selected.length+line.length+region.length;
 const toggle=(value:string,setter:(v:string[])=>void,current:string[])=>setter(current.includes(value)?current.filter(x=>x!==value):[...current,value]);

 const filtered=useMemo(()=>{
  let list=items.filter(x=>{
   const haystack=[x.name,x.category,x.description,x.region,x.country,x.brand,x.kind].filter(Boolean).join(" ").toLowerCase();
   return haystack.includes(query.trim().toLowerCase())
    &&(!selected.length||selected.includes(kind==="destinations"?x.category:kind==="cruises"?x.kind||"":x.category))
    &&(!line.length||line.includes(x.brand||""))
    &&(!region.length||region.includes(x.region||""));
  });
  if(sort==="A–Z")list=[...list].sort((a,b)=>a.name.localeCompare(b.name));
  if(sort==="Z–A")list=[...list].sort((a,b)=>b.name.localeCompare(a.name));
  return list;
 },[items,query,selected,line,region,sort,kind]);

 const holidayRoutes:Record<string,string>={
  "domestic-holidays":"/domestic-holidays",
  "international-holidays":"/international-holidays",
  "luxury-holidays":"/luxury-travel",
  "budget-getaways":"/budget-holidays",
  "family-holidays":"/family-holidays",
  "honeymoon-holidays":"/honeymoon-holidays",
  "group-tours":"/group-tours",
  "adventure-holidays":"/adventure-travel",
  "cultural-holidays":"/experiences",
  "spiritual-journeys":"/spiritual-journeys",
  "customised-holidays":"/custom-trips",
  "destination-wedding-travel":"/destination-wedding-travel"
 };
 const href=(x:Item)=>kind==="destinations"?`/destinations/${x.slug}`:kind==="cruises"?`/cruises/${x.slug}`:holidayRoutes[x.slug]||`/packages/${x.slug}`;
 const clear=()=>{setQuery("");setSelected([]);setLine([]);setRegion([]);setSelectedCruises([]);setSort("Featured")};
 const toggleCruise=(slug:string)=>setSelectedCruises(current=>current.includes(slug)?current.filter(x=>x!==slug):[...current,slug]);
 const chosenCruises=items.filter(x=>selectedCruises.includes(x.slug));
 const cruiseChoices=chosenCruises.map(x=>x.name);
 const cruiseFilters=[...selected,...line,...region];
 const cruiseSummary=cruiseChoices.length?cruiseChoices.join(", "):cruiseFilters.join(", ");
 const cruiseCtaTitle=cruiseSummary?`Shall we make ${cruiseChoices.length===1?cruiseChoices[0]:cruiseFilters.length===1?cruiseFilters[0]: "your selected cruise"} happen?`:"Have a cruise in mind?";
 const cruiseParams=new URLSearchParams({interest:"Cruise"});
 if(cruiseChoices.length)cruiseParams.set("cruise",cruiseChoices.join(", "));
 if(selected.length)cruiseParams.set("cruiseStyle",selected.join(", "));
 if(line.length)cruiseParams.set("cruiseLine",line.join(", "));
 if(region.length)cruiseParams.set("region",region.join(", "));
 const label=kind==="destinations"?"destination":kind==="cruises"?"cruise":"holiday";

 const panel=<><div ref={sheetRef} className="discovery-filter-panel" role="dialog" aria-label="Filter travel ideas" style={mobile?{zIndex:2000}:undefined}>
     <div className="filter-panel-head"><div><span className="filter-kicker">REFINE YOUR SEARCH</span><h3>Find your kind of {label}</h3></div><button type="button" onClick={()=>setOpen(false)} aria-label="Close filters"><X size={18}/></button></div>
     <div className="filter-panel-body">
      <section className="filter-group"><div className="filter-group-title"><span>{kind==="destinations"?"Travel interest":kind==="cruises"?"Cruise style":"Holiday style"}</span><small>{selected.length?`${selected.length} selected`:"Choose any"}</small></div><div className="filter-option-grid">{types.map(v=><label key={v} className={`filter-check ${selected.includes(v)?"checked":""}`}><input type="checkbox" checked={selected.includes(v)} onChange={()=>toggle(v,setSelected,selected)}/><span className="fake-check">{selected.includes(v)&&<Check size={12}/>}</span>{v}</label>)}</div></section>
      {regions.length>0&&<section className="filter-group"><div className="filter-group-title"><span>Region</span><small>{region.length?`${region.length} selected`:"Any region"}</small></div><div className="filter-option-grid">{regions.map(v=><label key={v} className={`filter-check ${region.includes(v)?"checked":""}`}><input type="checkbox" checked={region.includes(v)} onChange={()=>toggle(v,setRegion,region)}/><span className="fake-check">{region.includes(v)&&<Check size={12}/>}</span>{v}</label>)}</div></section>}
      {lines.length>0&&<section className="filter-group"><div className="filter-group-title"><span>Cruise line</span><small>{line.length?`${line.length} selected`:"Any cruise line"}</small></div><div className="filter-option-grid">{lines.map(v=><label key={v} className={`filter-check ${line.includes(v)?"checked":""}`}><input type="checkbox" checked={line.includes(v)} onChange={()=>toggle(v,setLine,line)}/><span className="fake-check">{line.includes(v)&&<Check size={12}/>}</span>{v}</label>)}</div></section>}
     </div>
     <div className="filter-panel-foot"><button type="button" className="filter-clear" onClick={clear}><RotateCcw size={14}/> Clear all</button><button type="button" className="filter-apply" onClick={()=>setOpen(false)}>Show {filtered.length} {filtered.length===1?"result":"results"} <ArrowUpRight size={15}/></button></div>
    </div></>;

 return <div className="discovery-tool">
  <div className="discovery-toolbar">
   <div className="discovery-filter-wrap" ref={panelRef}>
    <button type="button" className={`discovery-filter-trigger ${open||activeCount?"is-active":""}`} onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-haspopup="dialog">
     <SlidersHorizontal size={17}/><span>Filters</span>{activeCount>0&&<b>{activeCount}</b>}<ChevronDown size={15} className={open?"rotated":""}/>
    </button>
    {open&&!mobile&&panel}
    {open&&mobile&&mounted&&createPortal(<><div className="filter-backdrop" onClick={()=>setOpen(false)} aria-hidden="true"/>{panel}</>,document.body)}
   </div>
   <div className="discovery-sort-wrap">
    <span className="discovery-sort-caption">Sort by</span>
    <button type="button" className={`discovery-sort-trigger ${sortOpen?"is-open":""}`} aria-haspopup="listbox" aria-expanded={sortOpen} onClick={()=>setSortOpen(v=>!v)}>
     <span>{sort}</span><ChevronDown size={15}/>
    </button>
    {sortOpen&&<div className="discovery-sort-menu" role="listbox" aria-label="Sort travel ideas">
     {[{value:"Featured",hint:"Curated order"},{value:"A–Z",hint:"Name: A to Z"},{value:"Z–A",hint:"Name: Z to A"}].map(option=><button type="button" role="option" aria-selected={sort===option.value} className={`discovery-sort-option ${sort===option.value?"selected":""}`} key={option.value} onClick={()=>{setSort(option.value);setSortOpen(false)}}>
      <span><b>{option.value}</b><small>{option.hint}</small></span>{sort===option.value&&<Check size={16}/>}
     </button>)}
    </div>}
   </div>
  </div>
  <div className="discovery-active-row">{activeCount>0?<><span>{activeCount} filters applied</span><button onClick={clear}>Clear filters <X size={13}/></button></>:<span>Explore by style, region or cruise line</span>}</div>
  <p className="discovery-count">Showing <b>{filtered.length}</b> of {items.length} {filtered.length===1?"idea":"ideas"}</p>
  {filtered.length?<div className="discovery-cards">{filtered.map(x=><article className="discovery-card" key={x.slug}><Link href={href(x)} className={`discovery-card-image ${x.image?"has-photo":"photo-pending"}`}>{x.image?<SafeImage src={x.image} alt={x.name} fill sizes="(max-width:680px) 100vw, (max-width:1000px) 50vw, 33vw"/>:<div className="photo-pending-mark"><span>JETSETR FIELD NOTE</span><b>{x.name}</b><small>Photograph coming soon</small></div>}<span>{x.region||x.kind||x.category}</span></Link><WishlistButton item={{name:x.name,href:href(x),image:x.image,description:x.description,kind:label}}/><div className="discovery-card-copy"><small>{x.country||x.brand||x.category}</small><h3><Link href={href(x)}>{x.name}</Link></h3><p>{x.description}</p><Link className="discovery-card-link" href={href(x)}>Explore {label} idea<ArrowUpRight size={15}/></Link>{kind==="cruises"&&<button type="button" className={`cruise-card-select ${selectedCruises.includes(x.slug)?"is-selected":""}`} onClick={()=>toggleCruise(x.slug)}>{selectedCruises.includes(x.slug)?"Selected ✓":"Add to my cruise ideas"}</button>}</div></article>)}</div>:kind==="destinations"&&query.trim()?<div className="destination-no-results">
    <div className="destination-no-results-art"><div className="no-results-orbit orbit-one"/><div className="no-results-orbit orbit-two"/><span><MapPinned size={38} strokeWidth={1.35}/></span><i><X size={15}/></i></div>
    <div className="destination-no-results-copy"><p className="eyebrow">A PLACE OF YOUR OWN</p><h3>No listed destinations match <em>“{query.trim()}”</em></h3><p>That doesn’t mean we can’t take you there. Tell us the place you have in mind and our team can help shape a trip around it.</p>
     <div className="no-results-check"><strong><Sparkles size={15}/> What you can do next</strong><ul><li>Check the spelling or try a nearby city or region.</li><li>Clear your search to explore all listed destinations.</li><li>Ask us to plan a trip to your unlisted destination.</li></ul></div>
     <div className="no-results-actions"><Link className="button button-dark" href={`/contact?destination=${encodeURIComponent(query.trim())}&interest=Custom%20trip`}>Plan a trip to {query.trim()} <ArrowUpRight size={16}/></Link><button className="no-results-clear" onClick={clear}>Clear your search</button></div>
     <div className="no-results-help"><span>Need a little inspiration?</span><Link href="/destinations">Explore all destinations <ArrowUpRight size={14}/></Link><Link href="/contact"><MessageCircle size={14}/> Talk to our travel team</Link></div>
    </div></div>:<div className="discovery-empty"><h3>No matches just yet</h3><p>Try another search or clear the selected filters.</p><button onClick={clear}>Clear search and filters</button></div>}
  {kind==="cruises"&&<section className="cruise-planning-cta">
   <p className="eyebrow">{cruiseSummary?"A JOURNEY TAKING SHAPE":"YOUR NEXT JOURNEY STARTS HERE"}</p>
   <h2>{cruiseCtaTitle}</h2>
   <p>{cruiseSummary?`You've picked ${cruiseSummary}. Tell us a little more and our team can help explore suitable sailing options.`:"Have a place, a ship or simply a feeling in mind? Let's explore the possibilities and plan a cruise around you."}</p>
   <Link className="button button-dark" href={`/contact?${cruiseParams.toString()}`}>{cruiseSummary?"Let's make it happen":"Let's plan it together"} <ArrowUpRight size={16}/></Link>
   {cruiseChoices.length>0&&<button type="button" className="cruise-selection-reset" onClick={()=>setSelectedCruises([])}>Clear selected cruise ideas</button>}
  </section>}
 </div>
}
