"use client";

import Script from "next/script";

// Calls a function exposed by the game engine (public/taxquest-engine.js).
const call = (name) => () => window[name]?.();

export default function TaxQuest() {
  return (
    <>
      <div className="top">
        <h1 className="logo" onClick={call("home")}>🧾 TaxQuest</h1>
        <div style={{ display: "flex", gap: 6 }}>
          <button className="pill" style={{ cursor: "pointer", background: "none" }} onClick={call("fsT")} aria-label="Fullscreen">⛶</button>
          <button className="pill" id="lng" style={{ cursor: "pointer", background: "none" }} onClick={call("setLang")} aria-label="Language" suppressHydrationWarning>EN</button>
          <button className="pill" id="snd" style={{ cursor: "pointer", background: "none" }} onClick={call("mute")} suppressHydrationWarning>🔊</button>
          <div className="pill" id="xp" suppressHydrationWarning />
        </div>
      </div>

      {/* The engine renders every screen into this node, so React keeps it empty. */}
      <div id="app" suppressHydrationWarning />

      <Script src="/taxquest-engine.js" strategy="afterInteractive" onReady={() => window.__tqBoot?.()} />
    </>
  );
}
