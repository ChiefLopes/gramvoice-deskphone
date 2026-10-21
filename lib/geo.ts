// Address lookup shared by the /geo route handlers. Uses Google Places when
// GOOGLE_MAPS_API_KEY is set (server-side only, never sent to the browser);
// otherwise falls back to OpenStreetMap data through Photon, which needs no key
// but knows far fewer Nigerian street addresses. Both are limited to Nigeria.

export interface Suggestion {
  id: string;
  text: string;
  main: string;
  secondary?: string;
}

interface GooglePrediction {
  placeId: string;
  text?: { text: string };
  structuredFormat?: { mainText?: { text: string }; secondaryText?: { text: string } };
}

const NG_BBOX = "2.6,4.2,14.7,13.9"; // minLon,minLat,maxLon,maxLat

export const mapsProvider = () => (process.env.GOOGLE_MAPS_API_KEY ? "google" : "osm");

async function getJSON(url: string, init?: RequestInit) {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(5000), cache: "no-store" });
  if (!res.ok) throw new Error(`upstream ${res.status}`);
  return res.json();
}

function photonText(p: Record<string, string | undefined>) {
  const street = [p.housenumber, p.street].filter(Boolean).join(" ");
  const main = p.name && p.name !== street ? p.name : street || p.district || p.city || p.state || "";
  const rest = [p.name && street && p.name !== street ? street : "", p.district, p.city, p.state].filter(
    (x, i, a): x is string => !!x && x !== main && a.indexOf(x) === i
  );
  return { main, secondary: rest.join(", ") || undefined };
}

export async function suggest(q: string): Promise<Suggestion[]> {
  if (mapsProvider() === "google") {
    const data = await getJSON("https://places.googleapis.com/v1/places:autocomplete", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Goog-Api-Key": process.env.GOOGLE_MAPS_API_KEY as string },
      body: JSON.stringify({ input: q, includedRegionCodes: ["ng"], languageCode: "en" }),
    });
    return (data.suggestions ?? [])
      .map((s: { placePrediction?: GooglePrediction }) => s.placePrediction)
      .filter((p: GooglePrediction | undefined): p is GooglePrediction => !!p)
      .slice(0, 6)
      .map((p: GooglePrediction) => ({
        id: p.placeId,
        text: p.text?.text ?? "",
        main: p.structuredFormat?.mainText?.text ?? p.text?.text ?? "",
        secondary: p.structuredFormat?.secondaryText?.text,
      }));
  }
  const data = await getJSON(
    `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=8&lang=en&bbox=${NG_BBOX}`
  );
  const seen = new Set<string>();
  const out: Suggestion[] = [];
  for (const f of data.features ?? []) {
    const p = f.properties ?? {};
    if (p.countrycode && p.countrycode !== "NG") continue;
    const { main, secondary } = photonText(p);
    if (!main) continue;
    const text = secondary ? `${main}, ${secondary}` : main;
    if (seen.has(text)) continue;
    seen.add(text);
    out.push({ id: String(p.osm_id ?? text), text, main, secondary });
    if (out.length === 6) break;
  }
  return out;
}

export async function reverse(lat: number, lng: number): Promise<string | null> {
  if (mapsProvider() === "google") {
    const data = await getJSON(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&region=ng&key=${process.env.GOOGLE_MAPS_API_KEY}`
    );
    return data.results?.[0]?.formatted_address ?? null;
  }
  const data = await getJSON(`https://photon.komoot.io/reverse?lat=${lat}&lon=${lng}&lang=en`);
  const p = data.features?.[0]?.properties;
  if (!p) return null;
  const { main, secondary } = photonText(p);
  return main ? (secondary ? `${main}, ${secondary}` : main) : null;
}
