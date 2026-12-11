"use client";
import {usePathname} from "next/navigation";

export default function WhatsAppWidget(){
 const pathname=usePathname()||"/";
 const page=pathname.split("/").filter(Boolean).pop()?.replaceAll("-"," ")||"website";
 const message=`Hello Jetsetr! I would like help planning my trip. I was browsing the ${page} section. Could you please assist me?`;
 return <a className="wa-float" href={`https://wa.me/919901056155?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with Jetsetr on WhatsApp (opens in a new tab)">
  <span className="wa-float-label">Chat with us</span>
  <svg className="wa-brand-mark" viewBox="0 0 32 32" width="29" height="29" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.02 3.2A12.55 12.55 0 0 0 5.2 22.1L3.5 28.3l6.35-1.66A12.6 12.6 0 1 0 16.02 3.2Zm0 22.9c-1.94 0-3.84-.52-5.5-1.5l-.4-.24-3.77.99 1.01-3.67-.26-.42a10.3 10.3 0 1 1 8.92 4.84Zm5.65-7.72c-.31-.16-1.83-.9-2.11-1-.28-.1-.49-.16-.7.16-.2.31-.8 1-.98 1.2-.18.21-.36.23-.67.08-.31-.16-1.3-.48-2.48-1.53-.92-.82-1.54-1.83-1.72-2.14-.18-.31-.02-.48.14-.63.14-.14.31-.36.47-.54.16-.18.21-.31.31-.52.1-.2.05-.39-.03-.55-.08-.15-.7-1.68-.96-2.3-.25-.6-.51-.52-.7-.53h-.6c-.2 0-.54.08-.82.39-.28.31-1.07 1.05-1.07 2.56s1.1 2.97 1.25 3.18c.15.2 2.16 3.3 5.23 4.63.73.31 1.3.5 1.74.64.73.23 1.4.2 1.92.12.59-.09 1.83-.75 2.09-1.48.26-.72.26-1.34.18-1.47-.08-.13-.28-.2-.59-.36Z"/></svg>
 </a>;
}
