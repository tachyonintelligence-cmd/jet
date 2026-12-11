import Link from "next/link";
import {ArrowUpRight, Star} from "lucide-react";

const googleReviews = [
  {
    quote: "Right from booking till your airport drop all’s so well taken care professionally, no details are lest unattended.",
    topic: "End-to-end travel support",
  },
  {
    quote: "Holiday plans are tailor made to suit and the whole cycle from start-to-end is professionally managed.",
    topic: "Thoughtful custom planning",
  },
  {
    quote: "The attention to detail in every aspect of the trip, from hotel bookings and transportation arrangements to sightseeing tours and dining recommendations, is truly commendable.",
    topic: "Attention to detail",
  },
  {
    quote: "I have been using Jetsetr for all my international travel since 2013, and the experience has been outstanding every single time.",
    topic: "Long-term trust",
  },
  {
    quote: "His attention to detail, prompt responses, and genuine commitment to ensuring everything goes smoothly have made a real difference.",
    topic: "Responsive service",
  },
  {
    quote: "I trust them to make sure my family and I are always safe in any new country we have been to.",
    topic: "Confidence while travelling",
  },
];

function ReviewCard({quote, topic}: {quote: string; topic: string}) {
  return <details className="google-review-card">
    <summary>
      <span className="google-review-top"><span className="google-g">G</span><span className="google-stars" aria-label="5 out of 5 stars">{Array.from({length:5},(_,i)=><Star key={i} size={13} fill="currentColor"/>)}</span></span>
      <span className="google-review-topic">{topic}</span>
      <span className="google-review-quote">“{quote}”</span>
      <span className="google-review-expand">Read review <span>＋</span></span>
    </summary>
    <div className="google-review-full"><p>“{quote}”</p><a href="https://maps.app.goo.gl/Updwmgchhxbu8A6V6?g_st=ic" target="_blank" rel="noopener noreferrer">View on Google <ArrowUpRight size={13}/></a></div>
  </details>;
}

export default function GoogleReviewsMarquee(){
  return <section className="google-reviews-section" aria-labelledby="google-reviews-heading">
    <div className="wrap google-reviews-heading">
      <div><p className="eyebrow">KIND WORDS, REAL JOURNEYS</p><h2 id="google-reviews-heading">The best part of travel<br/><em>is the stories after.</em></h2></div>
      <div className="google-rating-summary"><span className="google-g">G</span><strong>5.0</strong><span className="google-stars" aria-label="5 out of 5 stars">{Array.from({length:5},(_,i)=><Star key={i} size={15} fill="currentColor"/>)}</span><small>19 Google reviews</small><a href="https://maps.app.goo.gl/Updwmgchhxbu8A6V6?g_st=ic" target="_blank" rel="noopener noreferrer">See all reviews <ArrowUpRight size={14}/></a></div>
    </div>
    <div className="google-reviews-window">
      <div className="google-reviews-track">
        {[0,1].map(copy=><div className="google-reviews-group" key={copy} aria-hidden={copy===1} inert={copy===1}>
          {googleReviews.map((review,i)=><ReviewCard key={`${copy}-${i}`} {...review}/>) }
        </div>)}
      </div>
    </div>
    <div className="wrap google-reviews-foot"><span>Selected excerpts from customer reviews on Google</span><Link href="/contact#trip-planner">Ready to plan your own? <ArrowUpRight size={14}/></Link></div>
  </section>;
}
