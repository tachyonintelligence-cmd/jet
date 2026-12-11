import type {Metadata} from "next";import CategoryLanding from "../../components/CategoryLanding";
export const metadata:Metadata={title:'Spiritual Journeys & Pilgrimage Travel | Jetsetr',description:'Explore spiritual travel and pilgrimage journey ideas across India.'};
export default function Page(){return <CategoryLanding eyebrow="JOURNEYS WITH MEANING" title="Travel with" emphasis="purpose." description="Thoughtfully planned spiritual and heritage journeys, shaped around the places and traditions that matter to you." hero="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1800&q=85" items={[
["Varanasi","A riverside journey through one of India's most storied spiritual cities.","https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=85"],
["Dwarka & Somnath","Explore sacred heritage and coastal Gujarat in one journey.","https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1200&q=85"],
["Char Dham inspiration","Explore a Himalayan pilgrimage route at a pace suited to you.","https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85"],
["Temple trails of Tamil Nadu","Discover temple architecture, traditions and historic towns.","https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=85"],
["Bodh Gaya","A reflective journey through an important Buddhist heritage setting.","https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1200&q=85"],
["Amritsar","Explore the Golden Temple and the city's rich cultural story.","https://images.unsplash.com/photo-1588096344356-9b6b8b8a9b4d?auto=format&fit=crop&w=1200&q=85"]
]}/> }