import type {Metadata} from "next";import CategoryLanding from "../../components/CategoryLanding";
export const metadata:Metadata={title:'Adventure & Nature Holidays | Jetsetr',description:'Explore adventure and nature holiday ideas with personalised trip planning.'};
export default function Page(){return <CategoryLanding eyebrow="OUT THERE IS CALLING" title="Find your" emphasis="wild." description="Nature, trails and outdoor experiences for travellers who want to get a little closer to the world around them." hero="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85" items={[
["Ladakh","High mountain passes, monasteries and extraordinary open landscapes.","https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85"],
["Meghalaya","Waterfall trails, living-root bridges and forest walks.","https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=85"],
["Nepal","Himalayan trails, mountain villages and rewarding treks.","https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=85"],
["Iceland","Glaciers, volcanic scenery and dramatic coastal landscapes.","https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=1200&q=85"],
["New Zealand","Alpine lakes, outdoor routes and wide-open scenery.","https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1200&q=85"],
["Rishikesh","River adventures, forest trails and foothill experiences.","https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85"]
]}/> }