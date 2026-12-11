import type {Metadata} from "next";import CategoryLanding from "../../components/CategoryLanding";
export const metadata:Metadata={title:'Honeymoon Holidays | Jetsetr',description:'Plan a personalised honeymoon with destination and travel options shaped around you.'};
export default function Honeymoon(){return <CategoryLanding eyebrow="A JOURNEY FOR TWO" title="Begin somewhere" emphasis="beautiful." description="A honeymoon should feel like the two of you. Explore island hideaways, mountain scenery, culture-rich escapes and romantic city stays." hero="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1800&q=85" items={[
["Maldives","Overwater stays, clear lagoons and days that move at your pace.","https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=85"],
["Bali","Tropical gardens, private pool villas and sunset coastlines.","https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85"],
["Seychelles","Granite coves, turquoise water and secluded island scenery.","https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=85"],
["Amalfi Coast, Italy","Sea-view villages, beautiful food and slow coastal drives.","https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=85"],
["Kashmir","Lake stays, mountain views and quiet moments in the valley.","https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=85"],
["Japan","Onsen towns, garden walks and memorable city-and-country pairings.","https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85"]
]}/> }