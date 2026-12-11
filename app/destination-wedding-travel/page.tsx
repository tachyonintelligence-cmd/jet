import type {Metadata} from "next";import CategoryLanding from "../../components/CategoryLanding";
export const metadata:Metadata={title:'Destination Wedding Travel | Jetsetr',description:'Explore destination wedding travel ideas for celebrations, guests and group stays.'};
export default function WeddingTravel(){return <CategoryLanding eyebrow="TRAVEL FOR A SPECIAL CELEBRATION" title="Bring everyone" emphasis="together." description="From intimate escapes to celebrations with all your favourite people, explore destinations where the journey becomes part of the occasion." hero="https://images.unsplash.com/photo-1519225421980-888cb4b3b5d4?auto=format&fit=crop&w=1800&q=85" items={[
["Udaipur, India","Lake palaces, heritage architecture and a romantic setting.","https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85"],
["Jaipur, India","Historic courtyards, grand architecture and colourful celebrations.","https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=85"],
["Goa, India","Coastal venues, relaxed guest experiences and sunset celebrations.","https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85"],
["Kerala, India","Waterfront settings, tropical gardens and intimate gatherings.","https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85"],
["Bali, Indonesia","Tropical villas, dramatic coastlines and garden celebrations.","https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85"],
["Phuket, Thailand","Island resorts, sea views and a welcoming base for guests.","https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=85"]
]}/> }