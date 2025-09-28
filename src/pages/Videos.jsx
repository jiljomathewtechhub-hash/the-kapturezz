// src/pages/Videos.jsx
import React, { useState, useRef, useEffect, useMemo } from "react";
import { videoCatalogByCategory } from "../services/featuredData";

/* categories meta for labels/descriptions */
const categories = [
  { id: "mountains", title: "Mountains",  desc: "Breathtaking alpine scenes, ridgelines and glacial valleys." },
  { id: "forests",   title: "Forests",    desc: "Misty woods, sun-dappled trails and wildlife glimpses." },
  { id: "oceans",    title: "Oceans",     desc: "Coastal panoramas, reefs and wide-open horizons." },
  { id: "deserts",   title: "Deserts",    desc: "Vast dune seas, desert sunsets and silent plateaus." },
  { id: "waterfalls",title: "Waterfalls", desc: "Towering cascades, misty plunge pools and river gorges." },
];

export default function Videos() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [expandedIndex, setExpandedIndex] = useState(null);
  const playerRefs = useRef({});

  const videosForActive = useMemo(() => {
    if (activeCategory === "all") return Object.values(videoCatalogByCategory).flat();
    return videoCatalogByCategory[activeCategory] || [];
  }, [activeCategory]);

  // load YouTube IFrame API once
  useEffect(() => {
    if (window.YT) return;
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    document.body.appendChild(s);
  }, []);

  // mount/destroy player for expanded card
  useEffect(() => {
    if (expandedIndex === null) return;
    const cur = videosForActive[expandedIndex];
    if (!cur) return;

    let attempts = 0;
    const mount = () => {
      if (!window.YT || !window.YT.Player) {
        attempts += 1;
        if (attempts > 30) return; // ~6s max
        setTimeout(mount, 200);
        return;
      }

      // destroy any existing player for this id
      if (playerRefs.current[cur.id]?.destroy) {
        try { playerRefs.current[cur.id].destroy(); } catch {}
        playerRefs.current[cur.id] = null;
      }

      playerRefs.current[cur.id] = new window.YT.Player(`yt-in-card-${cur.id}`, {
        height: "100%",
        width: "100%",
        videoId: cur.ytId,
        playerVars: { autoplay: 1, controls: 0, rel: 0, modestbranding: 1 },
        events: {
          onReady: (e) => e.target.playVideo(),
          onStateChange: (e) => {
            if (e.data === window.YT.PlayerState.ENDED) {
              setTimeout(() => setExpandedIndex(null), 800);
            }
          },
        },
      });
    };

    mount();

    return () => {
      const v = videosForActive[expandedIndex];
      if (v && playerRefs.current[v.id]?.destroy) {
        try { playerRefs.current[v.id].destroy(); } catch {}
        playerRefs.current[v.id] = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expandedIndex]);

  function openInCard(i) { setExpandedIndex((prev) => (prev === i ? null : i)); }
  function playCard(i) {
    const v = videosForActive[i]; if (!v) return;
    const p = playerRefs.current[v.id]; if (p?.playVideo) p.playVideo();
  }
  function pauseCard(i) {
    const v = videosForActive[i]; if (!v) return;
    const p = playerRefs.current[v.id]; if (p?.pauseVideo) p.pauseVideo();
  }
  function nextCard(i) { setExpandedIndex((i + 1) % videosForActive.length); }
  function prevCard(i) { setExpandedIndex((i - 1 + videosForActive.length) % videosForActive.length); }
  function requestFullscreenForCard(el) {
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.();
  }

  // ---- NEW: read query params and set category/index so Home links land here ----
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    const idx = Number.parseInt(params.get("index") || "0", 10);

    if (cat && (cat === "all" || Object.keys(videoCatalogByCategory).includes(cat))) {
      setActiveCategory(cat);
      // open the requested item after category applied
      requestAnimationFrame(() => {
        if (!Number.isNaN(idx)) setExpandedIndex(Math.max(0, Math.min(idx, (videoCatalogByCategory[cat] || []).length - 1)));
      });
    }
  }, []);

  return (
    <div className="container py-4">
      <h2 className="text-2xl font-bold mb-2">Nature Videos</h2>
      <p className="text-sm text-muted mb-4">Watch and explore—your journey through nature starts here.</p>

      <div className="card mb-6">
        <div className="flex items-center gap-3 overflow-auto">
          <button
            key="all"
            className={`btn ${activeCategory === "all" ? "btn-primary" : "btn-outline"} category-tab`}
            onClick={() => setActiveCategory("all")}
            aria-pressed={activeCategory === "all"}
            title="All"
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`btn ${activeCategory === cat.id ? "btn-primary" : "btn-outline"} category-tab`}
              onClick={() => setActiveCategory(cat.id)}
              aria-pressed={activeCategory === cat.id}
              title={cat.title}
            >
              {cat.title}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted mt-3">
          {activeCategory === "all"
            ? "Showing all videos. Use the tabs to filter by theme."
            : categories.find((c) => c.id === activeCategory)?.desc}
        </p>
      </div>

      <section className="section-grid">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 video-grid">
          {videosForActive.map((v, i) => {
            const expanded = expandedIndex === i;
            return (
              <article
                key={v.id}
                className={`video-card group bg-white rounded-2xl shadow-lg overflow-hidden transform transition ${expanded ? "scale-105" : "hover:-translate-y-1"}`}
              >
                {!expanded && (
                  <div onClick={() => openInCard(i)} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && openInCard(i)}>
                    <div className="relative">
                      <img src={v.thumbnail} alt={v.title} className="w-full h-40 object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" aria-hidden>
                          <path d="M5 3v18l15-9L5 3z" fill="rgba(255,255,255,0.95)" />
                        </svg>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span style={{ background: "rgba(0,0,0,0.28)", color: "white", padding: "6px 10px", borderRadius: 6, fontWeight: 700 }}>
                          TheKapturezz.com
                        </span>
                      </div>
                    </div>
                    <div className="p-3">
                      <h3 className="font-semibold text-lg">{v.title}</h3>
                      <p className="text-sm text-muted mt-1">{v.desc}</p>
                    </div>
                  </div>
                )}

                {expanded && (
                  <div className="p-0" style={{ height: 360 }}>
                    <div style={{ width: "100%", height: "100%", position: "relative", background: "#000" }}>
                      <div id={`yt-in-card-${v.id}`} style={{ width: "100%", height: "100%" }} />

                      <div className="absolute left-3 top-3 z-10 flex gap-2">
                        <button className="btn btn-sm" onClick={() => prevCard(i)} title="Previous">⟨⟨</button>
                        <button className="btn btn-sm" onClick={() => playCard(i)} title="Play">▶</button>
                        <button className="btn btn-sm" onClick={() => pauseCard(i)} title="Pause">⏸</button>
                        <button className="btn btn-sm" onClick={() => nextCard(i)} title="Next">⟩⟩</button>
                      </div>

                      <div className="absolute right-3 top-3 z-10 flex gap-2">
                        <button className="btn btn-sm" onClick={() => requestFullscreenForCard(document.getElementById(`yt-in-card-${v.id}`))} title="Fullscreen">⤢</button>
                        <button className="btn btn-sm" onClick={() => setExpandedIndex(null)} title="Close">✕</button>
                      </div>

                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span style={{ background: "rgba(0,0,0,0.25)", color: "white", padding: "8px 12px", borderRadius: 8, fontWeight: 800 }}>
                          TheKapturezz.com
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <style>{`
        .video-card { cursor: pointer; }
        .video-card img { transition: transform 220ms ease; }
        .video-card:hover img { transform: scale(1.03); }
        @media (max-width: 640px) { .video-card { border-radius: 12px; } }
      `}</style>
    </div>
  );
}
