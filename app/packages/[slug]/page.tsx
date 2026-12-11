import type {Metadata} from "next";
import { holidayTypes } from "../../../data/travel";
import DetailPage from "../../../components/DetailPage";
import { notFound } from "next/navigation";
export function generateStaticParams(){return holidayTypes.map(item=>({slug:item.slug}))}
export default async function Detail({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const item=holidayTypes.find(x=>x.slug===slug);if(!item)notFound();return <DetailPage item={item} kind="package"/>}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params;
 const item=holidayTypes.find(x=>x.slug===slug);
 if(!item) return {title:"Not found | Jetsetr",robots:{index:false}};
 const path=`/packages/${item.slug}`;
 const image=item.image?[{url:item.image,alt:item.name}]:undefined;
 return {
  title:`${item.name} | Jetsetr`,
  description:item.description,
  alternates:{canonical:path},
  openGraph:{type:"website",siteName:"Jetsetr",title:`${item.name} | Jetsetr`,description:item.description,url:path,...(image?{images:image}:{})},
  twitter:{card:image?"summary_large_image":"summary",title:`${item.name} | Jetsetr`,description:item.description}
 };
}
