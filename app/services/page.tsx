import type {Metadata} from "next";import CategoryLanding from "../../components/CategoryLanding";
const items=[
["Custom itinerary planning","A trip shaped around your interests, pace, dates and budget.","https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=85"],
["Flights & transport","Assistance with flight-related arrangements and ground transportation.","https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=85"],
["Hotels & resorts","Explore accommodation options to suit your travel style.","https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=85"],
["Visa information","Guidance on e-visa and visa-on-arrival destinations; requirements must be verified for each traveller.","https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=85"],
["Cruise planning","Explore ocean, river and expedition cruise possibilities.","https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1000&q=85"],
["Airport transfers","Explore airport pickup and onward transport arrangements for your itinerary.","https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=85"],
["Local transportation","Discuss local transport options for moving between destinations and experiences.","https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1000&q=85"],
["Sightseeing & guided tours","Explore sightseeing and guided tour options suited to your interests.","https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=85"],
["Group travel arrangements","Coordinate travel ideas and logistics for family, friends and private groups.","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85"],
["Honeymoon planning","Plan a special journey around your preferred pace, destination and budget.","https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=85"],
["Destination wedding travel","Discuss travel arrangements for wedding guests and celebration groups.","https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85"],
["Tours & experiences","Sightseeing, excursions, safaris and experiences that bring a destination to life.","https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1000&q=85"]];
export const metadata:Metadata={title:'Travel Services | Jetsetr Bengaluru',description:'Explore travel planning, flights, accommodation, transfers, visa information, cruises and tours arranged or assisted by Jetsetr.'};
export default function Services(){return <CategoryLanding eyebrow="HOW WE CAN HELP" title="Travel services" emphasis="made simpler." description="Jetsetr can help coordinate the moving parts of a journey, from itinerary ideas and accommodation to flights, transfers, cruises and experiences. Specific arrangements are confirmed individually." items={items as [string,string,string][]} hero="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=85"/>}
