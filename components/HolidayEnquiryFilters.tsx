import Link from "next/link";
import {ArrowUpRight} from "lucide-react";

export default function HolidayEnquiryFilters(){
 return <section className="holiday-plan-cta" aria-labelledby="holiday-plan-title">
  <p className="eyebrow">YOUR NEXT JOURNEY STARTS HERE</p>
  <h2 id="holiday-plan-title">Have a place in mind?<br/><em>Let’s plan it together.</em></h2>
  <p>Tell us where you would like to go, when you hope to travel and what matters most. We’ll help you explore the possibilities.</p>
  <Link className="button button-dark" href="/contact#trip-planner">Plan your trip <ArrowUpRight size={16}/></Link>
 </section>;
}
