import { NextRequest, NextResponse } from "next/server";

// Shape of the parts of the Wikimedia Commons API response that this route reads.
// Every field is optional because the API omits fields freely and the response is
// untrusted external data.
interface CommonsMetaValue { value?: string }
interface CommonsImageInfo {
  url?: string;
  thumburl?: string;
  descriptionurl?: string;
  extmetadata?: Record<string, CommonsMetaValue | undefined>;
}
interface CommonsPage { title?: string; imageinfo?: CommonsImageInfo[] }
interface CommonsResponse { query?: { pages?: Record<string, CommonsPage> } }

interface ImageCandidate {
  title: string;
  src: string;
  page: string;
  license: string;
  artist: string;
  description: string;
  relevance: number;
}

const isHttpsUrl = (value: unknown): value is string => typeof value === "string" && /^https:\/\//i.test(value);

// Wikimedia Commons allows commercial reuse under CC0, public-domain, CC BY and
// CC BY-SA. We surface the source/author so attribution licences remain compliant.
const reusable = (license: string) => {
  const value = license.toLowerCase();
  if (/non.?commercial|\bcc\s*by.?nc|no.?derivatives|\bcc\s*by.?nd/.test(value)) return false;
  return /\bcc0\b|public.?domain|\bcc\s*by(?:\s|$|-)|\bcc\s*by.?sa\b|creative commons attribution|creative commons sharealike/.test(value);
};

const clean = (value: unknown) => String(value || "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

export async function GET(request: NextRequest) {
  const place = request.nextUrl.searchParams.get("place")?.trim();
  const destination = request.nextUrl.searchParams.get("destination")?.trim();
  if (!place || !destination || place.length > 120 || destination.length > 120) {
    return NextResponse.json({ error: "A place and destination are required." }, { status: 400 });
  }

  // Exact phrase first, then broader Commons searches to avoid false negatives
  // caused by alternate spellings, local-language names or file naming.
  const queries = [
    `"${place}" "${destination}"`,
    `${place} ${destination} landmark`,
    `${place} ${destination}`,
    `${place} ${destination} tourism`,
  ];

  try {
    for (const query of queries) {
      const url = new URL("https://commons.wikimedia.org/w/api.php");
      url.search = new URLSearchParams({
        action: "query", generator: "search", gsrsearch: query,
        gsrnamespace: "6", gsrlimit: "30", prop: "imageinfo",
        iiprop: "url|extmetadata", iiurlwidth: "1400", format: "json", origin: "*",
      }).toString();
      const response = await fetch(url, {
        headers: { "User-Agent": "JetsetrTravelDiscovery/1.1 (destination attraction photography; contact: travel@jetsetr.in)" },
        next: { revalidate: 60 * 60 * 24 * 30 },
      });
      if (!response.ok) continue;
      const data = (await response.json()) as CommonsResponse | null;
      const pages: CommonsPage[] = Object.values(data?.query?.pages ?? {});
      const candidates: ImageCandidate[] = pages.flatMap((page) => (page.imageinfo ?? []).flatMap((info): ImageCandidate[] => {
        const meta = info.extmetadata ?? {};
        const license = clean(meta.LicenseShortName?.value || meta.License?.value);
        const description = clean(meta.ImageDescription?.value || page.title);
        const title = clean(page.title).replace(/^File:/, "");
        const haystack = `${title} ${description}`.toLowerCase();
        const terms = place.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 2);
        const relevance = terms.reduce((score, term) => score + (haystack.includes(term) ? 3 : 0), 0)
          + (haystack.includes(destination.toLowerCase()) ? 2 : 0);
        const src = info.thumburl || info.url;
        // Skip entries with missing/invalid URLs or a non-reusable licence.
        if (!isHttpsUrl(src) || !isHttpsUrl(info.descriptionurl) || !reusable(license)) return [];
        return [{
          title, src, page: info.descriptionurl,
          license, artist: clean(meta.Artist?.value), description, relevance,
        }];
      }));
      candidates.sort((a, b) => b.relevance - a.relevance);
      const match = candidates[0];
      if (match) {
        return NextResponse.json({ image: match, matchType: query === queries[0] ? "exact-search" : "broadened-search" }, {
          headers: { "Cache-Control": "public, s-maxage=2592000, stale-while-revalidate=604800" },
        });
      }
    }
    // Last-resort visual fallback: a real, freely reusable Unsplash photograph
    // selected by attraction type. This prevents empty cards during a Commons
    // outage or when Commons has no correctly licensed file. It is labelled as
    // illustrative so it is never misrepresented as the named landmark.
    const text = `${place} ${destination}`.toLowerCase();
    const pools = [
      { words: /beach|island|coast|lagoon|sea|waterfall|lake|backwater/, id: "photo-1507525428034-b723cf961d3e", label: "Coastal landscape" },
      { words: /fort|temple|palace|church|mosque|monastery|heritage|old city|historic|museum/, id: "photo-1477587458883-47145ed94245", label: "Heritage architecture" },
      { words: /mountain|valley|peak|pass|gulmarg|sonamarg|hill|glacier|national park|forest|canyon/, id: "photo-1464822759023-fed622ff2c3b", label: "Mountain landscape" },
      { words: /city|market|street|town|capital|village|bazaar/, id: "photo-1493976040374-85c8e12f0c0e", label: "City scene" },
    ];
    const selected = pools.find((pool) => pool.words.test(text)) || { id: "photo-1500530855697-b586d89ba3ee", label: "Travel landscape" };
    const fallback = `https://images.unsplash.com/${selected.id}?auto=format&fit=crop&w=1400&q=85`;
    return NextResponse.json({ image: {
      src: fallback,
      page: "https://unsplash.com/license",
      license: "Unsplash License · illustrative fallback",
      artist: "Unsplash",
      title: selected.label,
      description: `Illustrative ${selected.label.toLowerCase()}; not verified as a photograph of ${place}.`,
    }, matchType: "illustrative-fallback" }, {
      headers: { "Cache-Control": "public, s-maxage=2592000, stale-while-revalidate=604800" },
    });
  } catch {
    return NextResponse.json({ image: null, reason: "The free image source could not be reached." }, { status: 502 });
  }
}
