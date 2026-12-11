import type {Metadata} from "next";import IndiaHolidays from "../india-holidays/page";
export const metadata:Metadata={alternates:{canonical:"/india-holidays"},title:'Domestic Holidays in India | Jetsetr',description:'Explore domestic holiday ideas across India, from mountains and islands to culture and spiritual journeys.'};
export default function DomesticHolidays(){return <IndiaHolidays/>}
