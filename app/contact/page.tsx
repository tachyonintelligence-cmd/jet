"use client";
import {useEffect,useMemo,useRef,useState} from "react";
import {ArrowUpRight,Check,Copy,MessageCircle,Mail,Phone,MapPin,Instagram,ChevronLeft,ShieldCheck} from "lucide-react";

const WHATSAPP_NUMBER="919901056155";
const categories=["Domestic Holiday","International Holiday","Cruise","Luxury Holiday","Family Holiday","Honeymoon","Group Tour","Custom Trip","Visa Assistance","Other"];
const holidayStyles=["Flexible","Relaxed","Adventure","Culture & heritage","Beach & island","Spiritual","Family-friendly","Luxury","Budget-conscious","Group travel"];
const budgets=["Open to suggestions","Under ₹50,000","₹50,000–₹1 lakh","₹1–2 lakh","₹2–5 lakh","₹5 lakh+","Prefer to discuss"];
const adultOptions=["1","2","3","4","5","6","7","8","9+"];
const childOptions=["0","1","2","3","4","5+"];
const standardDurations=["Weekend / 2–3 nights","4–6 nights","7–10 nights","11–14 nights","15+ nights"];
const cruiseDurations=["3–5 nights","6–8 nights","9–12 nights","13+ nights"];

type FormState={name:string;email:string;phone:string;destination:string;category:string;depart:string;returnDate:string;adults:string;children:string;budget:string;holiday:string;cruiseLine:string;port:string;duration:string;notes:string};
type Errors=Partial<Record<keyof FormState,string>>;

const initial:FormState={name:"",email:"",phone:"",destination:"",category:"Custom Trip",depart:"",returnDate:"",adults:"2",children:"0",budget:"Open to suggestions",holiday:"Flexible",cruiseLine:"",port:"",duration:"",notes:""};

/** Remove control characters and collapse whitespace so user input cannot corrupt the message. */
const clean=(value:string)=>value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,"").replace(/[ \t]+/g," ").trim();

function validate(f:FormState,today:string):Errors{
 const e:Errors={};
 if(clean(f.name).length<2) e.name="Please enter your full name.";
 const digits=f.phone.replace(/\D/g,"");
 if(!/^[+0-9()\-\s]+$/.test(f.phone)||digits.length<8||digits.length>15) e.phone="Enter a valid phone or WhatsApp number (8–15 digits, include the country code).";
 if(f.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email="Enter a valid email address or leave this blank.";
 if(f.depart&&today&&f.depart<today) e.depart="Departure date cannot be in the past.";
 if(f.depart&&f.returnDate&&f.returnDate<f.depart) e.returnDate="Return date must be on or after your departure date.";
 return e;
}

function formatDate(value:string){
 if(!value) return "Flexible";
 const d=new Date(`${value}T00:00:00`);
 return Number.isNaN(d.getTime())?value:d.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
}

function buildMessage(f:FormState){
 const isCruise=f.category==="Cruise";
 const lines=[
  "Hello Jetsetr! I would like help planning a trip.","",
  `Name: ${clean(f.name)}`,
  `Email: ${clean(f.email)||"Not provided"}`,
  `Phone / WhatsApp: ${clean(f.phone)}`,
  `Travel category: ${f.category}`,
  `Destination: ${clean(f.destination)||"Open to suggestions"}`,
  `Departure: ${formatDate(f.depart)}`,
  `Return: ${formatDate(f.returnDate)}`,
  `Adults: ${f.adults}`,
  `Children: ${f.children}`,
  `Holiday style: ${f.holiday}`,
  `Approximate budget: ${f.budget}`
 ];
 if(isCruise) lines.push(`Preferred cruise line: ${clean(f.cruiseLine)||"Open to suggestions"}`,`Departure port: ${clean(f.port)||"Open to suggestions"}`,`Preferred cruise duration: ${f.duration||"Open to suggestions"}`);
 else lines.push(`Preferred trip duration: ${f.duration||"Flexible"}`);
 lines.push(`Additional requirements: ${f.notes.trim().replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,"")||"Not specified"}`);
 return lines.join("\n");
}

export default function Contact(){
 const [form,setForm]=useState<FormState>(initial);
 const [errors,setErrors]=useState<Errors>({});
 const [today,setToday]=useState("");
 const [message,setMessage]=useState<string|null>(null);
 const [copied,setCopied]=useState(false);
 const reviewRef=useRef<HTMLDivElement>(null);
 const sentAt=useMemo(()=>message===null?null:new Date(),[message]);
 const statusStamp=sentAt?sentAt.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}):"";
 const statusTime=sentAt?sentAt.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}).replace(/\s?[AP]M/i,""):"";
 const set=<K extends keyof FormState>(key:K,value:FormState[K])=>setForm(f=>({...f,[key]:value}));

 useEffect(()=>{
  const now=new Date();
  setToday(`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`);
  const p=new URLSearchParams(window.location.search);
  const interest=p.get("interest")||"";
  const v=interest.toLowerCase();
  const patch:Partial<FormState>={};
  const destination=p.get("destination");if(destination) patch.destination=destination.slice(0,200);
  const port=p.get("port");if(port) patch.port=port.slice(0,80);
  const duration=p.get("duration");if(duration) patch.duration=duration;
  const line=p.get("cruiseLine");if(line) patch.cruiseLine=line.slice(0,80);
  const budget=p.get("budget");if(budget&&budgets.includes(budget)) patch.budget=budget;
  if(interest){
   patch.category=v.includes("cruise")?"Cruise":v.includes("luxury")?"Luxury Holiday":v.includes("family")?"Family Holiday":v.includes("honeymoon")?"Honeymoon":v.includes("visa")?"Visa Assistance":v.includes("group")?"Group Tour":"Custom Trip";
   const style=holidayStyles.find(x=>x.toLowerCase()===v);
   if(style) patch.holiday=style;
   else if(v.includes("budget")) patch.holiday="Budget-conscious";
   else if(v.includes("luxury")) patch.holiday="Luxury";
   else if(v.includes("family")) patch.holiday="Family-friendly";
   if(interest&&!patch.destination&&!/^(custom trip|cruise|visa information)$/i.test(interest)&&!patch.category?.includes("Cruise")) patch.notes=`I am interested in: ${interest.slice(0,120)}`;
  }
  if(Object.keys(patch).length) setForm(f=>({...f,...patch}));
 },[]);

 const isCruise=form.category==="Cruise";
 const durationOptions=isCruise?cruiseDurations:standardDurations;
 // A duration carried in from another page may not exist in this category's list.
 const durationValue=useMemo(()=>durationOptions.includes(form.duration)?form.duration:"",[durationOptions,form.duration]);

 function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();
  const found=validate(form,today);
  setErrors(found);
  if(Object.keys(found).length){
   const first=Object.keys(found)[0];
   document.getElementById(`field-${first}`)?.focus();
   return;
  }
  setMessage(buildMessage(form));
  setCopied(false);
  requestAnimationFrame(()=>reviewRef.current?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"}));
 }

 async function copy(){
  if(message===null) return;
  try{await navigator.clipboard.writeText(message);setCopied(true);window.setTimeout(()=>setCopied(false),2500)}catch{setCopied(false)}
 }

 const waHref=message===null?"#":`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message.slice(0,1600))}`;
 const emailHref=message===null?"#":`mailto:travel@jetsetr.in?subject=${encodeURIComponent("New trip enquiry from "+(clean(form.name)||"Jetsetr website"))}&body=${encodeURIComponent(message)}`;
 const err=(key:keyof FormState)=>errors[key]?<small className="field-error" id={`error-${key}`} role="alert">{errors[key]}</small>:null;
 const aria=(key:keyof FormState)=>({id:`field-${key}`,"aria-invalid":errors[key]?true:undefined,"aria-describedby":errors[key]?`error-${key}`:undefined});

 return <main>
  <section className="page-hero"><div className="page-hero-bg" style={{backgroundImage:"url(https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=85)"}}/><div className="page-hero-content"><p className="eyebrow eyebrow-light">LET’S START SOMEWHERE</p><h1>Tell us what<br/><em>you imagine.</em></h1><p>A few details are all we need to start a conversation about your next journey.</p></div></section>
  <section className="page-body wrap"><div className="contact-panel">
   <div className="contact-intro"><p className="eyebrow">PLAN YOUR TRIP</p><h2>Every great trip<br/>starts with a hello.</h2><p>Share what you know. When you continue, you will see the message we have written from your details. Review it, change anything you like, then open WhatsApp and press Send.</p><div className="contact-details"><a href="https://wa.me/919901056155" target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp · +91 99010 56155</a><a href="tel:+919901056155"><Phone size={16}/> +91 99010 56155</a><a href="tel:+919620222139"><Phone size={16}/> +91 96202 22139</a><a href="mailto:travel@jetsetr.in"><Mail size={16}/> travel@jetsetr.in</a><a href="https://www.instagram.com/jetsetr.travel/" target="_blank" rel="noreferrer"><Instagram size={16}/> @jetsetr.travel</a><a href="https://wa.me/c/919901056155" target="_blank" rel="noreferrer">Browse WhatsApp catalogue <ArrowUpRight size={14}/></a><a href="https://linktr.ee/jetsetr" target="_blank" rel="noreferrer">All Jetsetr links <ArrowUpRight size={14}/></a><a href="https://maps.app.goo.gl/skJziYEZMT23p9X89" target="_blank" rel="noreferrer"><MapPin size={16}/> Get directions · Bengaluru <ArrowUpRight size={14}/></a></div><div className="contact-map-card"><div className="contact-map-heading"><div><b>Find Jetsetr</b><span>Bengaluru, Karnataka</span></div><a href="https://maps.app.goo.gl/skJziYEZMT23p9X89" target="_blank" rel="noreferrer">Directions <ArrowUpRight size={14}/></a></div><div className="contact-map-frame"><iframe title="Map showing Jetsetr in Bengaluru" src="https://www.google.com/maps?q=Jetsetr%20Bengaluru%20Karnataka&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/></div><a className="contact-map-directions" href="https://maps.app.goo.gl/skJziYEZMT23p9X89" target="_blank" rel="noreferrer"><MapPin size={16}/> Open directions in Google Maps <ArrowUpRight size={14}/></a></div><div className="hours-note"><b>Listed business hours</b><span>Monday–Friday · 10 AM–6 PM</span><span>Saturday · 1 AM–1 PM (listed; please verify)</span><span>Sunday · Closed</span></div></div>
   <div className="contact-form-column">
   {message===null?<form id="trip-planner" className="contact-form" onSubmit={submit} noValidate>
    <div className="form-heading"><span>YOUR TRIP, YOUR WAY</span><small>Fields marked <abbr title="required" aria-label="required">*</abbr> are required</small></div>
    <div className="form-grid">
     <label><span>Full name <abbr title="required">*</abbr></span><input {...aria("name")} required minLength={2} maxLength={80} value={form.name} onChange={e=>set("name",e.target.value)} placeholder="Your name" autoComplete="name"/>{err("name")}</label>
     <label><span>Email address</span><input {...aria("email")} type="email" maxLength={120} value={form.email} onChange={e=>set("email",e.target.value)} placeholder="you@example.com" autoComplete="email"/>{err("email")}</label>
     <label><span>Phone / WhatsApp number <abbr title="required">*</abbr></span><input {...aria("phone")} type="tel" inputMode="tel" required maxLength={22} value={form.phone} onChange={e=>set("phone",e.target.value)} placeholder="+91 98765 43210" autoComplete="tel"/>{err("phone")}</label>
     <label><span>Travel category <abbr title="required">*</abbr></span><select required value={form.category} onChange={e=>set("category",e.target.value)}>{categories.map(x=><option key={x}>{x}</option>)}</select></label>
     <label className="form-wide"><span>Destination</span><input value={form.destination} maxLength={200} onChange={e=>set("destination",e.target.value)} placeholder="A place or ‘surprise me’"/></label>
     <label><span>Departure date</span><input {...aria("depart")} type="date" min={today||undefined} value={form.depart} onChange={e=>set("depart",e.target.value)}/>{err("depart")}</label>
     <label><span>Return date</span><input {...aria("returnDate")} type="date" min={form.depart||today||undefined} value={form.returnDate} onChange={e=>set("returnDate",e.target.value)}/>{err("returnDate")}</label>
     <label><span>Adults</span><select value={form.adults} onChange={e=>set("adults",e.target.value)}>{adultOptions.map(x=><option key={x}>{x}</option>)}</select></label>
     <label><span>Children</span><select value={form.children} onChange={e=>set("children",e.target.value)}>{childOptions.map(x=><option key={x}>{x}</option>)}</select></label>
     <label><span>Holiday style</span><select value={form.holiday} onChange={e=>set("holiday",e.target.value)}>{holidayStyles.map(x=><option key={x}>{x}</option>)}</select></label>
     <label><span>Approximate budget</span><select value={form.budget} onChange={e=>set("budget",e.target.value)}>{budgets.map(x=><option key={x}>{x}</option>)}</select></label>
     {!isCruise&&<label><span>Preferred trip duration</span><select value={durationValue} onChange={e=>set("duration",e.target.value)}><option value="">Flexible</option>{standardDurations.map(x=><option key={x}>{x}</option>)}</select></label>}
     {isCruise&&<>
      <label><span>Cruise line preference</span><input value={form.cruiseLine} maxLength={80} onChange={e=>set("cruiseLine",e.target.value)} placeholder="Any preferred cruise line?"/></label>
      <label><span>Departure port</span><input value={form.port} maxLength={80} onChange={e=>set("port",e.target.value)} placeholder="Preferred port"/></label>
      <label className="form-wide"><span>Preferred cruise duration</span><select value={durationValue} onChange={e=>set("duration",e.target.value)}><option value="">Open to suggestions</option>{cruiseDurations.map(x=><option key={x}>{x}</option>)}</select></label>
     </>}
     <label className="form-wide"><span>Anything else we should know?</span><textarea rows={4} maxLength={800} value={form.notes} onChange={e=>set("notes",e.target.value)} placeholder="Interests, preferred pace, special requests..."/><small className="field-hint">{form.notes.length}/800</small></label>
    </div>
    {Object.keys(errors).length>0&&<p className="form-error" role="alert">Please check the highlighted fields and try again.</p>}
    <button className="button button-dark form-submit" type="submit">Review your message <ArrowUpRight size={17} aria-hidden="true"/></button>
    <p className="form-disclaimer">This form does not send your details to Jetsetr by itself. It prepares a message that you review, edit and send yourself in WhatsApp. Nothing is sent until you press Send there.</p>
   </form>
   :<div id="trip-planner" className="contact-form contact-review" ref={reviewRef} tabIndex={-1}>
    <div className="form-heading"><span>YOUR WHATSAPP MESSAGE</span><small><ShieldCheck size={13}/> Review before sending</small></div>
    <p className="review-lead">Here’s how your enquiry will appear in WhatsApp. Your details are shown as a message from you to Jetsetr.</p>
    <div className="wa-phone-stage">
     <div className="wa-phone-frame" role="img" aria-label="Preview of how your message will look in WhatsApp on an iPhone">
      <div className="wa-phone-screen">
       <div className="wa-status-bar"><span className="wa-status-time">{statusTime}</span><span className="wa-dynamic-island" aria-hidden="true"/><span className="wa-status-icons" aria-hidden="true">
        <svg width="18" height="12" viewBox="0 0 18 12" fill="#111"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke="#111" strokeWidth="1.9" strokeLinecap="round"><path d="M1.2 4.3a10 10 0 0 1 14.6 0"/><path d="M3.9 7.1a6.2 6.2 0 0 1 9.2 0"/><circle cx="8.5" cy="10" r="1.1" fill="#111" stroke="none"/></svg>
        <svg width="27" height="13" viewBox="0 0 27 13" fill="none"><rect x="0.6" y="0.6" width="22.8" height="11.8" rx="3.6" stroke="#111" strokeOpacity=".4"/><rect x="2.2" y="2.2" width="19.6" height="8.6" rx="2.2" fill="#111"/><path d="M25 4.4v4.2c.9-.3 1.6-1.2 1.6-2.1s-.7-1.8-1.6-2.1z" fill="#111" fillOpacity=".45"/></svg>
       </span></div>
       <div className="wa-chat-top">
        <svg className="wa-back" width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="#111" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 2 2 10l8 8"/></svg>
        <div className="wa-chat-avatar" aria-hidden="true">J</div>
        <div className="wa-chat-person"><b>Jetsetr</b><span>Online</span></div>
        <div className="wa-chat-actions" aria-hidden="true">
         <svg width="26" height="20" viewBox="0 0 26 20" fill="none" stroke="#111" strokeWidth="1.8" strokeLinejoin="round"><rect x="1.5" y="3" width="15.5" height="14" rx="3.5"/><path d="m17 8.6 6.2-3.8c.5-.3 1.3 0 1.3.7v9c0 .7-.8 1-1.3.7L17 11.4"/></svg>
         <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d="M6.6 3.5 9 3c.5-.1 1 .2 1.2.7l1.2 3c.2.5 0 1-.4 1.3L9.5 9.2a12 12 0 0 0 5.3 5.3l1.2-1.5c.3-.4.8-.6 1.3-.4l3 1.2c.5.2.8.7.7 1.2l-.5 2.4c-.1.7-.7 1.1-1.4 1.1C10.9 18.5 5.5 13.1 5.5 4.9c0-.7.4-1.300 1.100-1.400z"/></svg>
        </div>
       </div>
       <div className="wa-chat-body">
        <div className="wa-chat-date">Today</div>
        <div className="wa-encryption-note"><svg width="9" height="11" viewBox="0 0 9 11" fill="#111" aria-hidden="true"><path d="M2 4.5V3.2a2.5 2.5 0 0 1 5 0v1.3h.2c.5 0 .8.3.8.8v4.200c0 .5-.3.8-.8.8H1.800C1.300 10.300 1 10 1 9.500V5.300c0-.5.3-.8.8-.8zm1.200 0h2.600V3.200a1.300 1.300 0 0 0-2.600 0z"/></svg> Messages and calls are end-to-end encrypted. No one outside of this chat, not even WhatsApp, can read or listen to them.</div>
        <div className="wa-outgoing-bubble"><p>{message}</p><span className="wa-message-meta">{statusStamp}<svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="#8d9a91" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-label="Delivered"><path d="m1 5.300 2.800 2.800L9.300 1.500"/><path d="m6.300 7.600.6.6L14 1.500"/></svg></span></div>
       </div>
       <div className="wa-composer" aria-hidden="true">
        <div className="wa-composer-field"><span>Type a message</span><svg width="20" height="18" viewBox="0 0 20 18" fill="none" stroke="#8a8a8a" strokeWidth="1.5" strokeLinejoin="round"><path d="M2.500 4.500h3L7 2.200h6L14.500 4.500h3c.8 0 1.500.7 1.500 1.500v8.500c0 .8-.7 1.500-1.500 1.500h-15C1.700 16 1 15.300 1 14.500V6c0-.8.7-1.500 1.500-1.500z" transform="translate(-.5 .3)"/><circle cx="10" cy="10" r="3.300"/></svg></div>
        <div className="wa-mic"><svg width="14" height="20" viewBox="0 0 14 20" fill="#fff"><rect x="4" y="0" width="6" height="12" rx="3"/><path d="M1 9.500a6 6 0 0 0 12 0M7 15.500V19" stroke="#fff" strokeWidth="1.600" strokeLinecap="round" fill="none"/></svg></div>
       </div>
       <div className="wa-home-bar" aria-hidden="true"/>
      </div>
     </div>
    </div>
    <div className="review-actions">
     <a className="button button-dark" href={waHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true"/> Continue to WhatsApp</a>
     <a className="button button-outline" href={emailHref}><Mail size={17} aria-hidden="true"/> Send via Email</a>
     <button type="button" className="button button-outline" onClick={copy}>{copied?<Check size={16} aria-hidden="true"/>:<Copy size={16} aria-hidden="true"/>} {copied?"Copied":"Copy message"}</button>
     <button type="button" className="button button-outline" onClick={()=>setMessage(null)}><ChevronLeft size={16} aria-hidden="true"/> Edit my details</button>
    </div>
    <p className="form-disclaimer" role="status">Nothing is sent automatically. WhatsApp opens with this message, and you remain in control of pressing Send.</p>
   </div>}
   </div>
  </div></section>
 </main>;
}
