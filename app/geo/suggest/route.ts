import { NextResponse } from "next/server";
import { mapsProvider, suggest } from "@/lib/geo";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get("q") ?? "").trim().slice(0, 120);
  if (q.length < 3) return NextResponse.json({ provider: mapsProvider(), suggestions: [] });
  try {
    return NextResponse.json({ provider: mapsProvider(), suggestions: await suggest(q) });
  } catch {
    // A lookup failure must never block the form; the caller falls back to free text.
    return NextResponse.json({ provider: mapsProvider(), suggestions: [], error: true });
  }
}
