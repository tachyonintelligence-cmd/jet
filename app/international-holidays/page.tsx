import type {Metadata} from "next";import CategoryLanding from "../../components/CategoryLanding";
export const metadata:Metadata={title:'International Holidays | Jetsetr',description:'Explore international holiday ideas across Asia, Europe and island destinations.'};
export default function Page(){return <CategoryLanding eyebrow="BEYOND THE EVERYDAY" title="The world is" emphasis="wide open." description="From Asian city breaks and island stays to European culture and far-flung adventures, find a journey that feels like yours." hero="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1800&q=85" items={[
["Japan","Temple lanes, contemporary cities, seasonal landscapes and remarkable food.","https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85"],
["Bali, Indonesia","Rice terraces, coastal hideaways, temples and slow island days.","https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85"],
["Vietnam","Lantern-lit old towns, limestone bays and a vivid food culture.","https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=85"],
["Thailand","A mix of lively cities, northern culture and tropical islands.","https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=85"],
["Switzerland","Alpine rail journeys, lakeside towns and mountain scenery.","https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=85"],
["Singapore","Gardens, architecture, food neighbourhoods and easy city discovery.","https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=85"]
]}/> }