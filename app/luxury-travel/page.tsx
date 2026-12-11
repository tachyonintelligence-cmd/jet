import type {Metadata} from "next";import CategoryLanding from "../../components/CategoryLanding";
export const metadata:Metadata={title:'Luxury Travel | Jetsetr',description:'Explore personalised luxury travel ideas and considered holiday options.'};
export default function Page(){return <CategoryLanding eyebrow="THE DETAILS MAKE THE DIFFERENCE" title="A little more" emphasis="extraordinary." description="Considered stays, private experiences and journeys shaped around the details that matter to you." hero="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1800&q=85" items={[
["Private island stays","Overwater villas, secluded beaches and unhurried days.","https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=85"],
["The Italian coast","Cliffside villages, beautiful hotels and long lunches by the sea.","https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=85"],
["Alpine retreats","Design-led mountain stays and restorative landscapes.","https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=85"],
["Safari in style","A closer connection to the wild with distinctive lodge stays.","https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85"],
["Japan, thoughtfully","Ryokan stays, regional food and culture-led itineraries.","https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85"],
["Private sea journeys","Explore coastlines and islands at a slower pace.","https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1200&q=85"]
]}/> }