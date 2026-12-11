import type {Metadata} from "next";import CategoryLanding from "../../components/CategoryLanding";
export const metadata:Metadata={title:'Group Tours & Travel | Jetsetr',description:'Explore private group travel ideas and request a personalised group itinerary.'};
export default function GroupTours(){return <CategoryLanding eyebrow="TRAVEL TOGETHER" title="Shared places." emphasis="Shared stories." description="Group travel ideas for friends, families, communities and private groups — with a pace and plan that works for everyone." hero="https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1800&q=85" items={[
["Rajasthan together","Heritage cities, desert experiences and colourful local culture.","https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85"],
["Goa by the coast","Beach days, shared tables and relaxed group experiences.","https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85"],
["Vietnam discovery","A group journey through food, history and dramatic scenery.","https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=85"],
["Thailand escape","Island time and lively city experiences for friends.","https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=85"],
["Kerala slow travel","Backwaters, hill country and nature-led group stays.","https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85"],
["Europe highlights","A multi-city journey with shared experiences and time to explore.","https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1200&q=85"]
]}/> }