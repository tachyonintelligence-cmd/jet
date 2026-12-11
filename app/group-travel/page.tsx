import type {Metadata} from "next";import CategoryLanding from "../../components/CategoryLanding";
const items=[
["Family journeys","Trips shaped around different ages, interests and pace.","https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85"],
["Friends & private groups","Bring people together for a shared experience.","https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1000&q=85"],
["Group discovery","Explore routes and experiences suitable for a group enquiry.","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85"]];
export const metadata:Metadata={title:'Family & Group Travel | Jetsetr',description:'Plan family getaways and group travel shaped around your shared interests and pace.'};
export default function GroupTravel(){return <CategoryLanding eyebrow="TRAVEL TOGETHER" title="Family & group" emphasis="journeys." description="From family holidays to group travel, start with the people travelling and build the plan around the experience you want to share." items={items as [string,string,string][]} hero="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=85"/>}
