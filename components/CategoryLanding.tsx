import {SafeImage} from "./SafeImage";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {WhatsAppLink} from "./SiteShell";
import {destinations} from "../data/travel";

type LandingItem = [string, string, string];

const slugify=(value:string)=>value.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");

export default function CategoryLanding({eyebrow,title,emphasis,description,items,hero}:{eyebrow:string,title:string,emphasis:string,description:string,items:LandingItem[],hero:string}){
 const destinationSlugs=new Set(destinations.map(item=>item.slug));
 const destinationHref=(name:string)=>{
  const slug=slugify(name);
  return destinationSlugs.has(slug)?`/destinations/${slug}`:`/contact?destination=${encodeURIComponent(name)}&interest=${encodeURIComponent(title+" holiday")}`;
 };
 return <main>
  <section className="page-hero">
   <div className="page-hero-bg" style={{backgroundImage:`url(${hero})`}}/>
   <div className="page-hero-content">
    <p className="eyebrow eyebrow-light">{eyebrow}</p>
    <h1>{title}<br/><em>{emphasis}</em></h1>
    <p>{description}</p>
   </div>
  </section>
  <section className="page-body wrap category-landing-body">
   <div className="page-intro category-landing-intro">
    <p className="eyebrow">MADE AROUND YOUR KIND OF TRAVEL</p>
    <h2>Choose the journey<br/><em>that speaks to you.</em></h2>
    <p>Explore a few ways to experience this kind of holiday. Choose an idea to start a conversation; routes, dates, prices and availability are confirmed individually.</p>
   </div>
   <div className="category-idea-grid">
    {items.map(([name,desc,img],i)=>{
     const href=destinationHref(name);
     const hasGuide=destinationSlugs.has(slugify(name));
     return <article className="category-idea-card" key={name}>
      <Link className="category-idea-image" href={href} aria-label={`Explore ${name}`}>
       <SafeImage src={img} alt={`${name} travel inspiration`} fill sizes="(max-width:650px) 100vw, (max-width:1000px) 50vw, 33vw"/>
       <span className="category-idea-number">0{i+1}</span>
      </Link>
      <div className="category-idea-copy">
       <small>TRIP IDEA / {String(i+1).padStart(2,"0")}</small>
       <h3>{name}</h3>
       <p>{desc}</p>
       <Link href={href}>{hasGuide?"Explore destination":"Make this your trip"} <ArrowUpRight size={15}/></Link>
      </div>
     </article>;
    })}
   </div>
   <section className="category-landing-cta">
    <div><p className="eyebrow">NOT QUITE WHAT YOU HAD IN MIND?</p><h2>Tell us what you&apos;re<br/><em>imagining.</em></h2></div>
    <div><p>Start with a place, a feeling or a rough idea. We&apos;ll help shape the details around your dates, interests and budget.</p><Link className="button button-dark" href="/contact?interest=Custom%20holiday">Let&apos;s plan it together <ArrowUpRight size={16}/></Link></div>
   </section>
   <div className="category-landing-whatsapp"><WhatsAppLink label="Talk to us about your trip"/></div>
  </section>
 </main>
}
