import type {Metadata} from "next";import CategoryLanding from "../../components/CategoryLanding";
export const metadata:Metadata={title:'India Holidays | Jetsetr',description:'Discover domestic holiday ideas across India with personalised travel planning.'};
export default function Page(){return <CategoryLanding eyebrow="A WORLD WITHIN A COUNTRY" title="Rediscover" emphasis="India." description="From Himalayan landscapes and tropical coastlines to heritage cities, forests and island escapes, explore closer to home." hero="https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1800&q=85" items={[
["Kashmir","Mountain valleys, Dal Lake and quiet escapes in the Himalayas.","https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=85"],
["Kerala","Backwaters, green landscapes, hill country and slow travel.","https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85"],
["Rajasthan","Fort cities, desert landscapes, heritage stays and vibrant markets.","https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85"],
["Andaman Islands","Clear water, tropical beaches and marine experiences.","https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=85"],
["Meghalaya","Living-root bridges, misty hills, waterfalls and forest trails.","https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=85"],
["Ladakh","High-altitude lakes, mountain passes and monastery towns.","https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85"]
]}/> }