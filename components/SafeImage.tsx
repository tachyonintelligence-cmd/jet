"use client";
import Image, {type ImageProps} from "next/image";
import {useState} from "react";

/**
 * next/image wrapper for destination and editorial photography.
 * Many images are hosted on third-party CDNs that the site does not control, so
 * optimisation is bypassed (the host list is open-ended) and a branded fallback
 * is shown if a remote photo fails to load, instead of a broken-image icon.
 */
export function SafeImage({alt,src,onError,...rest}:ImageProps){
 const [failed,setFailed]=useState(false);
 if(failed||!src) return <span className="image-fallback" role="img" aria-label={alt||"Photograph unavailable"}><span>JETSETR</span></span>;
 const local=typeof src==="string"&&src.startsWith("/");
 return <Image {...rest} src={src} alt={alt} unoptimized={!local} onError={e=>{setFailed(true);onError?.(e)}}/>;
}
