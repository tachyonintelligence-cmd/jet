import type {Metadata} from "next";import CategoryLanding from "../../components/CategoryLanding";
export const metadata:Metadata={title:'Family Holidays | Jetsetr',description:'Explore family holiday ideas shaped around different ages, interests and a comfortable pace.'};
export default function Page(){return <CategoryLanding eyebrow="TIME WELL SPENT TOGETHER" title="Make room for" emphasis="together." description="Family holidays shaped around different ages, shared discoveries and a comfortable pace — with room for everyone to enjoy the journey." hero="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1800&q=85" items={[
["Kerala, at an easy pace","Backwater cruises, wildlife, gentle hill walks and time together.","https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85"],
["Singapore discoveries","Gardens, interactive attractions and a compact city made for exploring.","https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=85"],
["Dubai for all ages","Aquariums, desert experiences, beaches and big-city attractions.","https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85"],
["Rajasthan story trails","Forts, colourful markets, palace stays and living history.","https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85"],
["Wildlife & nature","A chance to spot wildlife, learn outdoors and slow down together.","https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85"],
["Andaman island days","Calm beaches, clear water and gentle outdoor adventures.","https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=85"]
]}/> }