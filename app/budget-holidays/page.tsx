import type {Metadata} from "next";import CategoryLanding from "../../components/CategoryLanding";
export const metadata:Metadata={title:'Budget Holidays | Jetsetr',description:'Explore value-conscious holiday ideas across different destinations and travel styles.'};
export default function Page(){return <CategoryLanding eyebrow="MORE DISCOVERY, YOUR WAY" title="Travel well." emphasis="Spend wisely." description="Value-led getaways that focus on what matters most to you, without assuming every great trip needs a luxury budget." hero="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85" items={[
["Goa & the Konkan coast","Beach towns, local food and relaxed coastal stays.","https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85"],
["Nepal","Mountain views, welcoming towns and rewarding short adventures.","https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=85"],
["Vietnam","Beautiful scenery, street food and varied stays at flexible budgets.","https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=85"],
["Thailand","Island time and city discovery with plenty of ways to tailor the spend.","https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=85"],
["Rajasthan","Heritage towns, desert landscapes and memorable local experiences.","https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85"],
["Sri Lanka","Hill country, beaches and cultural stops in one compact journey.","https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=1200&q=85"]
]}/> }