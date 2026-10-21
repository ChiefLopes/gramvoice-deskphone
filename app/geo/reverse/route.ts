import { NextResponse } from "next/server";
import { reverse } from "@/lib/geo";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const lat = Number(sp.get("lat"));
  const lng = Number(sp.get("lng"));
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    return NextResponse.json({ address: null }, { status: 400 });
  }
  try {
    return NextResponse.json({ address: await reverse(lat, lng) });
  } catch {
    return NextResponse.json({ address: null });
  }
}
