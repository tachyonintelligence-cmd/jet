import type {Metadata} from "next";
import Contact from "../contact/page";
export const metadata:Metadata={alternates:{canonical:"/contact"},title:"Plan Your Trip | Jetsetr",description:"Start planning a personalised trip with Jetsetr."};
export default function PlanYourTrip(){return <Contact/>}
