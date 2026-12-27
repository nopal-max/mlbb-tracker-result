 "use client";

import { useMemo, useState } from "react";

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

function Metric({ label, value, tone = "" }) {
  return <div className="metric"><span>{label}</span><strong className={tone}>{value}</strong></div>;
}

export default function Home() {
  const [playerId, setPlayerId] = useState("");
  const [zoneId, setZoneId] = useState("");
  const [player, setPlayer] = useState(demoPlayer);
  const [mode, setMode] = useState("demo");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const stats = player?.statistics?.ranked || player?.statistics?.overall || {};
  const total = Number(stats.totalMatches || 0);
  const wins = Number(stats.winMatches || 0);
  const losses = Math.max(0, total - wins);
  const rate = Number(stats.winRate ?? (total ? wins / total * 100 : 0));
  const rank = player?.rank?.current?.tierName || "Rank unavailable";
  const points = player?.rank?.mythicPoints;

  const insights = useMemo(() => {
    if (!total) return ["No match statistics are available yet."];
    return [
      rate >= 60 ? "Strong win-rate performance." : rate >= 50 ? "Win rate is above an even split." : "There is room to improve consistency.",
      `Average KDA: ${Number(stats.kda || 0).toFixed(2)}.`,
      `${wins} wins from ${total} recorded matches.`
    ];
  }, [rate, total, stats.kda, wins]);

  async function searchPlayer(e) {
    e.preventDefault();
    setError("");
    if (!/^\d{4,15}$/.test(playerId.trim()) || !/^\d{1,6}$/.test(zoneId.trim())) {
      setError("Enter a valid numeric Player ID and Zone ID.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/player?id=${encodeURIComponent(playerId)}&zone=${encodeURIComponent(zoneId)}`);
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Player lookup failed.");
      setPlayer(data.player);
      setMode(data.mode || "live");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function loadDemo() {
    setPlayer(demoPlayer);
    setMode("demo");
    setError("");
  }

  return (
    <main className="shell">
      <nav className="nav">
        <a className="brand" href="#"><span className="brand-mark">M</span> MLBB <b>TRACKER</b></a>
        <span className={`mode-pill ${mode}`}>{mode === "demo" ? "● DEMO MODE" : "● LIVE DATA"}</span>
      </nav>

      <section className="hero">
        <div className="eyebrow"><span /> MOBILE LEGENDS PLAYER ANALYTICS</div>
        <h1>Know your game.<br/><em>Track your progress.</em></h1>
        <p className="sub">Player statistics, rank progression and match performance — all in one dashboard.</p>

        <form className="search-panel" onSubmit={searchPlayer}>
          <label>PLAYER ID<input value={playerId} onChange={e => setPlayerId(e.target.value)} placeholder="Enter Player ID" inputMode="numeric" /></label>
          <label>ZONE ID<input value={zoneId} onChange={e => setZoneId(e.target.value)} placeholder="Server ID" inputMode="numeric" /></label>
          <button disabled={loading}>{loading ? "SEARCHING..." : "SEARCH PLAYER  →"}</button>
        </form>
        <div className="hint">Find your ID: in Mobile Legends, open your profile. The number in brackets is your Zone ID.</div>
        {error && <div className="error">{error}</div>}
      </section>

      <section className="dashboard">
        <div className="section-heading"><div><span className="eyebrow">PLAYER OVERVIEW</span><h2>Performance dashboard</h2></div><button className="ghost" onClick={loadDemo}>Load demo profile ↗</button></div>
        <div className="profile-card">
          <div className="profile-left">
            <div className="avatar">{(player.username || "P").slice(0,1).toUpperCase()}</div>
            <div><h3>{player.username || "Unknown Player"}</h3><p>ID: {player.id || playerId || "DEMO"} <span>•</span> Zone: {player.zone || zoneId || "4488"}</p><small>Level {player.level ?? "—"}</small></div>
          </div>
          <div className="rank-block">
            <div className="rank-icon">✦</div>
            <div><span>CURRENT RANK</span><strong>{rank}</strong><small>{points != null ? `${points} Mythic Points` : "Rank points unavailable"}</small></div>
          </div>
        </div>

        <div className="metrics-grid">
          <Metric label="TOTAL MATCHES" value={total.toLocaleString()} />
          <Metric label="WINS" value={wins.toLocaleString()} tone="green" />
          <Metric label="LOSSES" value={losses.toLocaleString()} tone="red" />
          <Metric label="WIN RATE" value={`${rate.toFixed(2)}%`} tone="purple" />
        </div>

        <div className="lower-grid">
          <div className="panel win-panel">
            <div className="panel-title"><div><span className="eyebrow">MATCH RECORD</span><h3>Win rate</h3></div><strong>{rate.toFixed(1)}%</strong></div>
            <div className="bar"><span style={{width: `${Math.min(100, Math.max(0, rate))}%`}} /></div>
            <div className="bar-legend"><span><i className="dot green-dot"/> Wins <b>{wins}</b></span><span><i className="dot red-dot"/> Losses <b>{losses}</b></span></div>
            <div className="divider"/>
            <div className="small-stats"><Metric label="KDA" value={Number(stats.kda || 0).toFixed(2)}/><Metric label="MVP" value={stats.mvpCount ?? "—"}/><Metric label="WIN STREAK" value={stats.curWinStreak ?? "—"}/></div>
          </div>
          <div className="panel">
            <span className="eyebrow">AI PERFORMANCE NOTES</span><h3>Player insights</h3>
            <div className="insights">{insights.map((item, i) => <div className="insight" key={i}><span>0{i+1}</span>{item}</div>)}</div>
            <p className="disclaimer">Insights are calculated from available statistics. They are not a prediction of future match results.</p>
          </div>
        </div>

        <div className="panel extra-panel">
          <div className="panel-title"><div><span className="eyebrow">ACCOUNT COLLECTION</span><h3>Heroes & skins</h3></div></div>
          <div className="collection-grid">
            <Metric label="HEROES OWNED" value={player.collection?.totalHeroes ?? "—"}/>
            <Metric label="SKINS OWNED" value={player.collection?.totalSkins ?? "—"}/>
            <div className="metric hero-list"><span>MOST USED HEROES</span><strong>{(player.collection?.mostUsedHeroes || []).slice(0,3).map(h => h.name).join(" · ") || "Not available"}</strong></div>
          </div>
        </div>
      </section>

      <footer><span>MLBB TRACKER AI</span><span>Independent fan-made statistics tool · Not affiliated with Moonton.</span></footer>
    </main>
  );
}
