"use client";
import {useId,useMemo,useState} from "react";
import {useRouter} from "next/navigation";
import {Search,ArrowUpRight} from "lucide-react";
import {destinations} from "../data/travel";

export default function QuickDestinationSearch(){
 const [q,setQ]=useState("");
 const [open,setOpen]=useState(true);
 const router=useRouter();
 const listId=useId();
 const term=q.trim().toLowerCase();
 const expanded=Boolean(term)&&open;
 const matches=useMemo(()=>term?destinations.filter(x=>x.name.toLowerCase().includes(term)||x.country.toLowerCase().includes(term)).slice(0,6):[],[term]);

 function go(value=q){
  const v=value.trim();
  if(!v) return;
  const exact=destinations.find(x=>x.name.toLowerCase()===v.toLowerCase());
  if(exact){router.push(`/destinations/${exact.slug}`);return}
  const partial=destinations.filter(x=>x.name.toLowerCase().includes(v.toLowerCase()));
  if(partial.length) router.push(`/destinations?search=${encodeURIComponent(v)}`);
  else router.push(`/contact?destination=${encodeURIComponent(v)}&interest=Custom%20trip#trip-planner`);
 }

 return <form className="quick-search" role="search" onSubmit={e=>{e.preventDefault();go()}}>
  <label><Search size={18} aria-hidden="true"/>
   <input role="combobox" aria-autocomplete="list" value={q} onChange={e=>{setQ(e.target.value);setOpen(true)}} onKeyDown={e=>{if(e.key==="Escape")setOpen(false)}} placeholder="Where would you like to go?" aria-label="Search for a destination" aria-controls={listId} aria-expanded={expanded} autoComplete="off"/>
  </label>
  <button type="submit" disabled={!term}>Explore <ArrowUpRight size={15} aria-hidden="true"/></button>
  {expanded&&<div className="quick-suggestions" id={listId} role={matches.length?"listbox":undefined} aria-label={matches.length?"Matching destinations":undefined}>
   {matches.length?matches.map(m=><button type="button" role="option" aria-selected="false" key={m.slug} onClick={()=>go(m.name)}>{m.name}<ArrowUpRight size={13} aria-hidden="true"/></button>)
   :<div className="quick-no-results"><span>Not listed? We can still plan it.</span><button type="button" onClick={()=>go(q)}>Plan a trip to “{q.trim()}” <ArrowUpRight size={13} aria-hidden="true"/></button></div>}
  </div>}
 </form>;
}
