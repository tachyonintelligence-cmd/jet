import type {Metadata} from "next";
import DiscoveryGrid from "../../components/DiscoveryGrid";
import HolidayEnquiryFilters from "../../components/HolidayEnquiryFilters";
import {holidayTypes} from "../../data/travel";
export const metadata:Metadata={title:"Holidays & Custom Trips | Jetsetr",description:"Explore domestic, international, family, honeymoon, luxury, budget and customised holiday ideas with Jetsetr."};
export default function Holidays(){
 const categories=[...new Set(holidayTypes.map(x=>x.category))];
 return <main>
  <section className="page-hero">
   <div className="page-hero-bg" style={{backgroundImage:"url(https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=85)"}}/>
   <div className="page-hero-content">
    <p className="eyebrow eyebrow-light">HOLIDAYS, YOUR WAY</p>
    <h1>Find a holiday<br/><em>that feels like yours.</em></h1>
    <p>Explore domestic and international journeys, compare travel styles and start shaping a trip around your dates, interests and budget.</p>
   </div>
  </section>
  <section className="page-body wrap holidays-body">
   <div className="page-intro"><p className="eyebrow">TRAVEL, YOUR WAY</p><h2>Different journeys.<br/><em>One thoughtful plan.</em></h2><p>Browse holiday ideas by the kind of experience you want. Every listing starts a conversation; final itineraries, prices and availability are confirmed individually.</p></div>
   <DiscoveryGrid items={holidayTypes} kind="packages" filters={categories}/>
   <HolidayEnquiryFilters/>
  </section>
 </main>
}
