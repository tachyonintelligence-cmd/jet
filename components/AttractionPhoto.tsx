"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

type ImageResult = { src: string; page?: string; license?: string; artist?: string; title?: string; description?: string };

// Always paint a real travel photograph immediately. The Commons lookup then
// replaces it with a place-specific, reusable image whenever one is available.
// Different IDs + a stable place hash keep cards from all showing one repeated image.
const photoPools = [
  { test: /beach|island|coast|lagoon|sea|waterfall|lake|backwater|reef|bay|harbour|harbor/, ids: ["photo-1507525428034-b723cf961d3e", "photo-1514282401047-d79a71a590e8", "photo-1500375592092-40eb2168fd21", "photo-1473116763249-2faaef81ccda"] },
  { test: /fort|temple|palace|church|mosque|monastery|heritage|old city|historic|museum|ruins|castle|shrine/, ids: ["photo-1477587458883-47145ed94245", "photo-1548013146-72479768bada", "photo-1564507592333-c60657eea523", "photo-1518709268805-4e9042af9f23"] },
  { test: /mountain|valley|peak|pass|gulmarg|sonamarg|hill|glacier|national park|forest|canyon|alpine|snow/, ids: ["photo-1464822759023-fed622ff2c3b", "photo-1506905925346-21bda4d32df4", "photo-1464278533981-50106e6176b1", "photo-1472396961693-142e6e269027"] },
  { test: /city|market|street|town|capital|village|bazaar|square|district/, ids: ["photo-1493976040374-85c8e12f0c0e", "photo-1519608487953-e999c86e7455", "photo-1511818966892-d7d671e672a2", "photo-1519501025264-65ba15a82390"] },
];
const generalIds = ["photo-1500530855697-b586d89ba3ee", "photo-1470770841072-f978cf4d019e", "photo-1470252649378-9c29740c9fa8", "photo-1501785888041-af3ef285b470"];
const stableHash = (value: string) => Array.from(value).reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 7);
const unsplashUrl = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`;

export function AttractionPhoto({ place, destination }: { place: string; destination: string }) {
  const key = `${place}-${destination}`;
  const fallback = useMemo(() => {
    const text = key.toLowerCase();
    const pool = photoPools.find((item) => item.test.test(text))?.ids || generalIds;
    return unsplashUrl(pool[stableHash(key) % pool.length]);
  }, [key]);
  const [result, setResult] = useState<ImageResult | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setResult(null);
    setFailed(false);
    fetch(`/api/attraction-image?place=${encodeURIComponent(place)}&destination=${encodeURIComponent(destination)}`, { signal: controller.signal })
      .then((response) => { if (!response.ok) throw new Error("Image lookup failed"); return response.json(); })
      .then((data) => {
        // Keep the unique immediate image rather than replacing it with a generic
        // category fallback. Only use Commons matches tied to a source page.
        if (data.image?.src && data.image?.page && data.matchType !== "illustrative-fallback") setResult(data.image);
      })
      .catch((error) => { if (error.name !== "AbortError") setFailed(true); });
    return () => controller.abort();
  }, [place, destination]);

  const src = result?.src || fallback;
  return <>
    <Image src={src} alt={`${place}, ${destination}`} fill unoptimized sizes="(max-width:700px) 100vw, (max-width:1100px) 50vw, 33vw" onError={() => { if (result) setResult(null); else setFailed(true); }} />
    {result?.page ? <span className="attraction-image-credit"><a href={result.page} target="_blank" rel="noreferrer">{result.license || "Wikimedia Commons"}{result.artist ? ` · ${result.artist}` : ""}</a></span> : <span className="attraction-image-credit"><a href={`https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=${encodeURIComponent(`${place} ${destination}`)}`} target="_blank" rel="noreferrer">{failed ? "Travel photo · find landmark image" : "Travel photo · landmark search"}</a></span>}
  </>;
}
