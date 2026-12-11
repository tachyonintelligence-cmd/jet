import type { MetadataRoute } from "next";
import {destinations,holidayTypes,cruises} from "../data/travel";
const fixed=["","/destinations","/holidays","/cruises","/experiences","/services","/visa-assistance","/visa-assistance/e-visa","/visa-assistance/visa-on-arrival","/visa-assistance/sticker-visa","/about","/contact","/group-travel","/group-tours","/honeymoon-holidays","/destination-wedding-travel","/custom-trips","/family-holidays","/luxury-travel","/budget-holidays","/spiritual-journeys","/adventure-travel","/india-holidays","/international-holidays"];
const dynamic=[...destinations.map(x=>`/destinations/${x.slug}`),...holidayTypes.map(x=>`/packages/${x.slug}`),...cruises.map(x=>`/cruises/${x.slug}`)];
export default function sitemap():MetadataRoute.Sitemap{return [...fixed,...dynamic].map(path=>({url:`https://www.jetsetr.in${path}`,lastModified:new Date(),changeFrequency:"monthly",priority:path===""?1:path.split("/").length>2?.55:.7}))}
