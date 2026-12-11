import WishlistPage from "../../components/WishlistButton";
import type {Metadata} from "next";
export const metadata:Metadata={title:"My Wishlist | Jetsetr",description:"Your saved travel ideas and destinations.",robots:{index:false,follow:true}};
export default function Wishlist(){return <WishlistPage/>}
