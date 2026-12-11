import {SafeImage} from "./SafeImage";
import {AttractionPhoto} from "./AttractionPhoto";
import Link from "next/link";
import { ArrowUpRight, MapPin, CheckCircle2 } from "lucide-react";
import { WhatsAppLink } from "./SiteShell";
import { WishlistButton } from "./WishlistButton";
import { destinations, holidayTypes, cruises, destinationPlaces } from "../data/travel";

type RelatedItem={slug:string;name:string;description:string;image:string;region?:string;kind?:string;category?:string};
type RecordData={name:string;description:string;image:string;country?:string;region?:string;category?:string;tagline?:string;brand?:string;kind?:string;slug:string};

const destinationStories:Record<string,{eyebrow:string;intro:string;moments:{title:string;copy:string;image:string}[];tripNotes:string[]}> = {
 rajasthan:{eyebrow:"FORTS · DESERTS · LIVING HERITAGE",intro:"Think rose-coloured city walls, grand courtyards, desert horizons and evenings that linger. Rajasthan rewards a journey that leaves room for both its famous landmarks and the quieter moments between them.",moments:[
 {title:"Jaipur, the Pink City",copy:"Explore the old city's palaces, observatories, markets and distinctive architecture.",image:"https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=85"},
 {title:"Udaipur by the lakes",copy:"A slower pace around lakefront palaces, old lanes and sunset views.",image:"https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=85"},
 {title:"Desert country",copy:"Look beyond the cities towards dunes, desert towns and wide-open landscapes.",image:"https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85"}],
 tripNotes:["Combine heritage cities with time to slow down between stops","Choose a route based on the season, trip length and pace you prefer","Ask about private transfers, stays and guided experiences"]},
 kashmir:{eyebrow:"MOUNTAINS · LAKES · VALLEYS",intro:"A journey through mountain valleys, still lakes and changing landscapes. Kashmir can be shaped around gentle sightseeing, scenic drives or time outdoors.",moments:[],tripNotes:["Allow time for scenic transfers","Choose the right season for the experiences you want","Build flexibility into mountain travel"]},
 kerala:{eyebrow:"BACKWATERS · HILL COUNTRY · COAST",intro:"Move from quiet backwaters to tea-covered hills and the warmth of Kerala's coast. A varied route can balance nature, culture and rest.",moments:[],tripNotes:["Balance backwaters with hill-country stays","Keep transfer times in mind when choosing regions","Choose experiences around your preferred pace"]},
 bali:{eyebrow:"TEMPLES · RICE TERRACES · ISLAND LIFE",intro:"Bali offers a rich mix of temple landscapes, green inland scenery, beaches and creative local culture. The best route depends on whether you want energy, quiet or a little of both.",moments:[],tripNotes:["Pair inland scenery with time by the coast","Consider traffic and transfer times when planning day trips","Leave space for local experiences beyond the main sights"]}
};

const momentVisuals:Record<string,{character:string;place:string;further:string}>={
 "jagannath-puri":{character:"https://commons.wikimedia.org/wiki/Special:FilePath/Jagannath_temple_Puri.jpg",place:"https://commons.wikimedia.org/wiki/Special:FilePath/Evening_view_of_puri_see_beach.jpg",further:"https://commons.wikimedia.org/wiki/Special:FilePath/Jagannath_Temple_in_Puri_district.jpg"},
 cuba:{character:"https://commons.wikimedia.org/wiki/Special:FilePath/Cuba%20Havana.jpg",place:"https://commons.wikimedia.org/wiki/Special:FilePath/Cuba.%20La%20Havane%20%284%29.jpg",further:"https://commons.wikimedia.org/wiki/Special:FilePath/Cuba%20Havana%20Capitol.jpg"},
 goa:{character:"https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85",place:"https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85",further:"https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=85"},
 kashmir:{character:"https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=85",place:"https://images.unsplash.com/photo-1504214208698-ea1916a2195a?auto=format&fit=crop&w=1200&q=85",further:"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85"},
 kerala:{character:"https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85",place:"https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=1200&q=85",further:"https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=85"},
 rajasthan:{character:"https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=85",place:"https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=85",further:"https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85"}
};
const categoryVisuals:Record<string,{place:string;further:string}>={
 "Beaches & islands":{place:"https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85",further:"https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=85"},
 "Mountains":{place:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",further:"https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85"},
 "Heritage & culture":{place:"https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85",further:"https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=85"},
 "City & culture":{place:"https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85",further:"https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=85"},
 "Nature & culture":{place:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=85",further:"https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=85"},
 "Desert & culture":{place:"https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=85",further:"https://images.unsplash.com/photo-1467019972079-a273e1bc9173?auto=format&fit=crop&w=1200&q=85"}
};
const defaultMoments=(item:RecordData)=>{
 const custom=momentVisuals[item.slug];
 const category=categoryVisuals[item.category||""]||{place:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",further:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85"};
 return [
  {title:"Discover the character",copy:`Get to know ${item.name} through its defining landscapes, architecture and local culture.`,image:custom?.character||item.image},
  {title:"Find your place",copy:`Explore the places and experiences in ${item.name} that best match the kind of trip you want.`,image:custom?.place||category.place},
  {title:"Go a little further",copy:`Look beyond the first stop to nearby scenery, heritage and local experiences worth adding to your route.`,image:custom?.further||category.further}
 ];
};

export default function DetailPage({item,kind}:{item:RecordData;kind:"destination"|"package"|"cruise"}){
 const label=kind==="destination"?"DESTINATION GUIDE":kind==="cruise"?"CRUISE GUIDE":"HOLIDAY IDEA";
 const story=kind==="destination"?destinationStories[item.slug]:undefined;
 const moments=defaultMoments(item);
 const heroImage=item.image||moments[0]?.image;
 const planningTitle=kind==="destination"?"A destination, your way":kind==="cruise"?"Find the right sailing":"Shape the holiday around you";
 const planningCopy=kind==="destination"?`Tell us when you hope to travel, who is coming along and what you would most like to experience in ${item.name}. We can then explore a route and pace that fits your plans.`:kind==="cruise"?`Share your preferred region, travel window, departure port and cabin preferences. Sailing schedules, routes and cabins need to be checked for your dates.`:`Tell us who is travelling, what kind of experience you have in mind and the budget you would like to work with. We can shape the details around you.`;
 const detailPoints=kind==="destination"?[
  ["Places & pace","Choose the regions and experiences that matter most, then allow realistic time between stops."],
  ["When to travel","Timing depends on the activities, weather and local conditions you want to plan around. Check current conditions before confirming."],
  ["Getting around","Consider transfer times and the balance between guided experiences and time to explore independently."]
 ]:kind==="cruise"?[
  ["Route & departure","Compare the regions, ports and sailing dates that are actually operating for your preferred travel window."],
  ["Cabin & travellers","Think about cabin type, party size, accessibility needs and whether you are travelling with children."],
  ["What's included","Check fare inclusions, taxes, shore excursions, drinks, gratuities and cancellation terms before booking."]
 ]:[
  ["Travel style","Choose the pace and experiences that suit your group, from relaxed stays to activity-led days."],
  ["Dates & duration","Share fixed dates or a flexible travel window so the itinerary can be planned realistically."],
  ["Budget & inclusions","Set a comfortable budget and clarify the accommodation, transport and experiences you want included."]
 ];
 const faqs=kind==="destination"?[
  ["Can Jetsetr plan a personalised trip here?","Yes. Share your preferred dates, departure city, group size, budget and interests through the trip enquiry form. The team can then discuss suitable arrangements."],
  ["What if my exact destination is not listed?","You can still send an enquiry. Use the trip form to tell the team where you would like to go."],
  ["Are prices and availability shown on this page?","No. This page is travel inspiration. Specific routes, stays, prices and availability are confirmed individually."]
 ]:kind==="cruise"?[
  ["Can you check current sailing dates and prices?","Send your preferred cruise line or ship, travel month, departure port and number of travellers. Current schedules and prices must be checked for those details."],
  ["Can I ask about cabin options?","Yes. Include your preferred cabin type and any accessibility or family requirements in your enquiry."],
  ["Does featuring a cruise brand mean Jetsetr is its official partner?","No. A brand or ship appearing here is for discovery and inspiration only; it does not imply a current partnership or live availability."]
 ]:[
  ["Can this holiday be customised?","The idea is a starting point. Share your dates, group size, interests and budget so the trip can be discussed around your requirements."],
  ["Do you offer different budgets?","Jetsetr works with different travel budgets. Specific options and inclusions are confirmed after understanding your plans."],
  ["Are the displayed ideas fixed packages?","No. Listings are inspiration, not a promise of fixed pricing, availability or a specific itinerary."]
 ];
 const relatedSource=kind==="destination"?destinations:kind==="cruise"?cruises:holidayTypes;
 const relatedPool:RelatedItem[]=(relatedSource as RelatedItem[]).filter(x=>x.slug!==item.slug);
 const related=relatedPool.filter(x=>kind==="destination"
   ?(x.region===item.region||x.category===item.category)
   :kind==="cruise"?(x.kind===item.kind||(x as RelatedItem&{brand?:string}).brand===item.brand)
   :(x.category===item.category)
 ).slice(0,3);
 const relatedItems=related.length?related:relatedPool.slice(0,3);
 const basePath=kind==="destination"?"/destinations":kind==="cruise"?"/cruises":"/packages";
 const relatedLabel=kind==="destination"?"DESTINATIONS TO EXPLORE":kind==="cruise"?"MORE CRUISE IDEAS":"MORE WAYS TO TRAVEL";
 return <main className="detail-page">
  <section className="detail-hero">
   {heroImage?<SafeImage src={heroImage} alt={`${item.name} destination landscape`} fill priority sizes="100vw" className="detail-hero-image"/>:<div className="detail-hero-no-photo"><span>JETSETR DESTINATION GUIDE</span><b>{item.name}</b><small>Photography coming soon.</small></div>}
   <div className="detail-hero-shade"/>
   <div className="detail-hero-copy wrap">
    <nav className="detail-breadcrumb" aria-label="Breadcrumb"><Link href={basePath}>{kind==="destination"?"Destinations":kind==="cruise"?"Cruises":"Holidays"}</Link><span aria-hidden="true">/</span><span aria-current="page">{item.name}</span></nav>
    <p className="eyebrow eyebrow-light">{label} <span className="detail-dot">•</span> {item.country||item.region||"Explore"}</p>
    <h1>{item.name}<em>{story?"A world of its own":"Worth discovering."}</em></h1>
    <p className="detail-lede">{item.description}</p>
    <div className="detail-hero-actions"><WishlistButton item={{name:item.name,href:kind==="destination"?`/destinations/${item.slug}`:kind==="cruise"?`/cruises/${item.slug}`:`/packages/${item.slug}`,image:heroImage||"",description:item.description,kind:label}}/><Link className="button button-light" href={`/contact?destination=${encodeURIComponent(item.name)}&interest=${encodeURIComponent(kind==="cruise"?"Cruise":kind==="package"?"Custom Trip":"Custom Trip")}`}>Plan a {item.name} trip <ArrowUpRight size={16}/></Link><span><MapPin size={14}/>{item.region||item.country||"Explore"}</span></div>
   </div>
   <span className="detail-image-caption">A JOURNEY, SHAPED AROUND YOU</span>
  </section>

  {kind==="destination"&&<section className="destination-facts wrap" aria-label="Destination overview">
   <div><span>COUNTRY</span><strong>{item.country||"Explore"}</strong></div>
   <div><span>REGION</span><strong>{item.region||"Discover"}</strong></div>
   <div><span>TRAVEL STYLE</span><strong>{item.category||"A journey of your own"}</strong></div>
   <div><span>PLANNING WITH</span><strong>Jetsetr</strong></div>
  </section>}

  <section className="detail-intro-band wrap">
   <div className="detail-intro-kicker"><span>01</span><span>THE FEEL OF THE PLACE</span></div>
   <div className="detail-intro-copy"><p className="eyebrow">{story?.eyebrow||item.category||"DISCOVER SOMETHING DIFFERENT"}</p><h2>{kind==="destination"?"A little context. Five places to begin.":"A trip that starts with you."}</h2><p>{story?.intro||item.description}</p></div>
  </section>

  {moments.length>0&&<section className="detail-moments">
   <div className="wrap">
    <div className="detail-section-head"><div><p className="eyebrow">A FEW WAYS TO EXPERIENCE IT</p><h2>Make room for <em>moments.</em></h2></div><p>Start with an idea. We&apos;ll help you shape the details around your travel style.</p></div>
    <div className="detail-moment-grid">
     {moments.map((m,i)=><article className={`detail-moment-card detail-moment-${i+1}`} key={m.title}><div className="detail-moment-image"><SafeImage src={m.image} alt={`${item.name}: ${m.title}`} fill sizes="(max-width:700px) 100vw, 33vw"/></div><div className="detail-moment-copy"><span>0{i+1}</span><h3>{m.title}</h3><p>{m.copy}</p></div></article>)}
    </div>
   </div>
  </section>}

  {kind==="destination"&&<section className="destination-editorial destination-places wrap">
   <div className="destination-editorial-heading">
    <p className="eyebrow">THE FIVE TO START WITH</p>
    <h2>Five places to explore in <em>{item.name}.</em></h2>
    <p>Use these as a starting point. The best combination depends on your travel dates, interests and how much time you have.</p>
   </div>
   <div className="destination-places-grid">{(destinationPlaces[item.slug]||[]).map((place,index)=><article className="destination-place-card" key={place.name}><div className="destination-place-photo"><AttractionPhoto place={place.name} destination={item.name}/></div><div className="destination-place-card-copy"><span className="destination-place-number">0{index+1} · {item.name}</span><h3>{place.name}</h3><p>{place.description}</p></div></article>)}</div>
  </section>}

  <section className="detail-planning wrap">
   <div className="detail-planning-title"><p className="eyebrow">A THOUGHTFUL WAY TO PLAN</p><h2>{planningTitle.split(" ").slice(0,-1).join(" ")}<br/><em>{planningTitle.split(" ").slice(-1).join("")}.</em></h2><p>{planningCopy}</p></div>
   <div className="detail-planning-list">{detailPoints.map(([title,copy],i)=><article key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{copy}</p></div><CheckCircle2 size={19}/></article>)}</div>
  </section>

  <section className="detail-faq wrap">
   <div><p className="eyebrow">GOOD TO KNOW</p><h2>Questions, <em>answered.</em></h2></div>
   <div className="detail-faq-list">{faqs.map(([question,answer])=><details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div>
  </section>

  <section className="detail-related wrap">
   <div className="detail-section-head"><div><p className="eyebrow">{relatedLabel}</p><h2>Keep exploring <em>ideas.</em></h2></div><Link className="under-link" href={basePath}>View all <ArrowUpRight size={16}/></Link></div>
   <div className="detail-related-grid">{relatedItems.map(r=><Link className="detail-related-card" href={`${basePath}/${r.slug}`} key={r.slug}><div>{r.image?<SafeImage src={r.image} alt={`${item.name}: ${r.name}`} fill sizes="(max-width:700px) 100vw, 33vw"/>:<span className="related-photo-pending">{r.name}<small>Photo coming soon</small></span>}</div><span>{r.region||r.kind||r.category}</span><h3>{r.name}</h3><p>{r.description}</p><b>Explore idea <ArrowUpRight size={14}/></b></Link>)}</div>
  </section>

  <section className="detail-cta">
   <div className="wrap detail-cta-inner"><div><p className="eyebrow eyebrow-light">YOUR NEXT SOMEWHERE</p><h2>Shall we make<br/><em>{item.name} happen?</em></h2></div><div className="detail-cta-action"><p>Tell us who&apos;s travelling, when you&apos;d like to go and what you&apos;d love to experience. We&apos;ll take it from there.</p><Link className="button button-light" href={`/contact?destination=${encodeURIComponent(item.name)}&interest=${encodeURIComponent(kind==="cruise"?"Cruise":"Custom Trip")}`}>Start planning <ArrowUpRight size={16}/></Link><WhatsAppLink label="Or chat with us" className="detail-plain-link"/></div></div>
  </section>
  <div className="wrap detail-foot"><p>Travel inspiration only. Specific itineraries, services, prices and availability are confirmed individually.</p><Link href={basePath}>← Explore more {kind==="destination"?"destinations":kind==="cruise"?"cruises":"holidays"}</Link></div>
 </main>
}
