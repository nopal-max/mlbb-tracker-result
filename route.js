import { NextResponse } from "next/server";

const demoPlayer = {
  username: "ShadowPΛI",
  id: "1738702249",
  zone: "4488",
  level: 68,
  rank: { current: { tierName: "Mythical Glory", majorTier: "Mythic" }, mythicPoints: 90 },
  statistics: {
    overall: { totalMatches: 242, winMatches: 165, winRate: 68.18, kda: 4.32, mvpCount: 39, kills: 1284, deaths: 514, assists: 1932, curWinStreak: 4, maxWinStreak: 11 },
    ranked: { totalMatches: 242, winMatches: 165, winRate: 68.18, kda: 4.32, mvpCount: 39 }
  },
  collection: { totalHeroes: 89, totalSkins: 126, mostUsedHeroes: [{ name: "Ling" }, { name: "Fanny" }, { name: "Hayabusa" }] }
};

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id") || "";
  const zone = searchParams.get("zone") || "";

  if (!/^\d{4,15}$/.test(id) || !/^\d{1,6}$/.test(zone)) {
    return NextResponse.json({ success: false, error: "Invalid Player ID or Zone ID." }, { status: 400 });
  }

  const apiKey = process.env.RANTEY_API_KEY;
  const mode = process.env.MLBB_DATA_MODE || (apiKey ? "live" : "demo");

  if (!apiKey || mode === "demo") {
    return NextResponse.json({
      success: true,
      mode: "demo",
      notice: "Demo profile returned. Add RANTEY_API_KEY on the server to enable live lookups.",
      player: { ...demoPlayer, id, zone }
    });
  }

  try {
    const response = await fetch(`https://api.rantey.com/v1/mlbb/${id}/${zone}`, {
      headers: { "X-Api-Key": apiKey, "Accept": "application/json" },
      cache: "no-store"
    });
    const payload = await response.json();

    if (!response.ok || payload.success === false || !payload.data) {
      return NextResponse.json({
        success: false,
        error: payload.error || payload.message || `Player lookup failed (${response.status}).`
      }, { status: response.status || 502 });
    }

    return NextResponse.json({ success: true, mode: "live", player: payload.data });
  } catch {
    return NextResponse.json({ success: false, error: "Could not reach the player data service. Please try again." }, { status: 502 });
  }
}
