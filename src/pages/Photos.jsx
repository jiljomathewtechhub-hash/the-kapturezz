import React, { useEffect, useMemo, useState, useCallback } from "react";
import { photoCatalog } from "../services/featuredData";
import { useCart } from "../context/CartContext";

/*
  Photos.jsx
  - Responsive grid, accessible lightbox
  - Prices shown in CAD with Intl
  - Accepts query params: ?category=<Name>&index=<n>
*/

export default function Photos({ user = null, photos = null }) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortMode, setSortMode] = useState("newest");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const { addItem } = useCart();

  const dataset = photos && Array.isArray(photos) ? photos : photoCatalog;

  const categories = useMemo(() => {
    const set = new Set(dataset.map((p) => p.category));
    return ["All", ...Array.from(set)];
  }, [dataset]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let arr = dataset.filter((p) => {
      const matchesQuery =
        !q ||
        (p.title && p.title.toLowerCase().includes(q)) ||
        (p.category && p.category.toLowerCase().includes(q));
      const matchesCat =
        activeCategory === "All" || p.category === activeCategory;
      return matchesQuery && matchesCat;
    });

    if (sortMode === "title-asc") arr = arr.slice().sort((a, b) => a.title.localeCompare(b.title));
    else if (sortMode === "title-desc") arr = arr.slice().sort((a, b) => b.title.localeCompare(a.title));
    else arr = arr.slice().sort((a, b) => (b.id || 0) - (a.id || 0));

    return arr;
  }, [query, activeCategory, sortMode, dataset]);

  const openLightboxAt = useCallback((index) => {
    const safeIndex = typeof index === "number" && index >= 0 && index < filtered.length ? index : 0;
    setLightboxIndex(safeIndex);
    setIsLightboxOpen(true);
  }, [filtered.length]);

  const closeLightbox = useCallback(() => {
    setIsLightboxOpen(false);
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filtered.length === 0) return prev;
      return (prev - 1 + filtered.length) % filtered.length;
    });
  }, [filtered.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filtered.length === 0) return prev;
      return (prev + 1) % filtered.length;
    });
  }, [filtered.length]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isLightboxOpen, closeLightbox, showPrev, showNext]);

  useEffect(() => {
    document.body.style.overflow = isLightboxOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isLightboxOpen]);

  useEffect(() => {
    if (isLightboxOpen && (filtered.length === 0 || lightboxIndex === null)) closeLightbox();
    else if (isLightboxOpen && lightboxIndex >= filtered.length) setLightboxIndex(filtered.length - 1);
  }, [filtered.length, isLightboxOpen, lightboxIndex, closeLightbox]);

  // read query params and set category / index
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    const idx = params.get("index");

    if (cat && categories.includes(cat)) {
      setActiveCategory(cat);
      requestAnimationFrame(() => {
        const n = Number.parseInt(idx || "0", 10);
        if (!Number.isNaN(n)) openLightboxAt(n);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categories.join("|")]);

  const priceFormatter = useMemo(
    () => new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }),
    []
  );

  const formatPrice = useCallback((value) => {
    if (typeof value !== "number") return "";
    return priceFormatter.format(value);
  }, [priceFormatter]);

  const handleBuy = useCallback((photo) => {
    addItem(photo, 1);
    alert(`Added to cart: ${photo.title} — ${formatPrice(photo.price)}`);
  }, [addItem, formatPrice]);

  return (
    <section className="photos-section container" aria-labelledby="photos-heading">
      <div className="photos-header">
        <div>
          <h2 id="photos-heading" className="photos-title">Photos</h2>
          <p className="photos-sub">Browse curated nature photos — search, filter, preview and buy.</p>
        </div>

        <div className="photos-controls">
          <label className="visually-hidden" htmlFor="photo-search">Search photos</label>
          <input id="photo-search" className="input-search" placeholder="Search title or category..." value={query} onChange={(e) => setQuery(e.target.value)} />
          <select value={sortMode} onChange={(e) => setSortMode(e.target.value)} aria-label="Sort photos" className="select-sort">
            <option value="newest">Newest</option>
            <option value="title-asc">Title A → Z</option>
            <option value="title-desc">Title Z → A</option>
          </select>
        </div>
      </div>

      <div className="category-tabs" role="tablist" aria-label="Photo categories">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat}
            className={`tab ${activeCategory === cat ? "tab-active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="photo-grid" role="list">
        {filtered.map((p, idx) => (
          <article key={`${p.id}-${idx}`} className="photo-card" role="listitem">
            <button type="button" className="photo-thumb-btn" onClick={() => openLightboxAt(idx)} aria-label={`Open ${p.title}`}>
              <div className="thumb-wrap">
                <img
                  src={p.thumb} srcSet={`${p.thumb} 800w, ${p.src} 1600w`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw"
                  alt={p.alt || p.title} loading="lazy" className="thumb-img"
                />
                <span className="watermark">TheKapturezz.com</span>
              </div>
            </button>

            <div className="photo-meta">
              <div className="meta-left">
                <div className="meta-title">{p.title}</div>
                <div className="meta-cat">{p.category}</div>
              </div>
              <div className="meta-right">
                <div className="price">{formatPrice(p.price)}</div>
                <button
                  type="button"
                  className="buy-btn"
                  onClick={(e) => { e.stopPropagation(); handleBuy(p); }}
                >
                  Buy
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && <div className="card empty">No photos found.</div>}

      {isLightboxOpen && lightboxIndex !== null && filtered[lightboxIndex] && (
        <div className="lightbox" role="dialog" aria-modal="true"
             aria-label={`Preview ${filtered[lightboxIndex].title}`}
             onClick={(e) => { if (e.target === e.currentTarget) closeLightbox(); }}>
          <div className="lightbox-inner">
            <button type="button" className="lightbox-close" onClick={closeLightbox} aria-label="Close preview">✕</button>
            <div className="lightbox-content">
              <button type="button" className="nav prev" onClick={showPrev} aria-label="Previous image">←</button>
              <figure className="lightbox-figure">
                <img src={filtered[lightboxIndex].src} alt={filtered[lightboxIndex].alt || filtered[lightboxIndex].title} className="lightbox-img" />
                <span className="watermark">TheKapturezz.com</span>
                <figcaption className="lightbox-caption">
                  <div>
                    <h3 className="lb-title">{filtered[lightboxIndex].title}</h3>
                    <div className="lb-cat">{filtered[lightboxIndex].category}</div>
                  </div>
                  <div className="lb-actions">
                    <div className="price">{formatPrice(filtered[lightboxIndex].price)}</div>
                    <button type="button" className="buy-btn" onClick={() => handleBuy(filtered[lightboxIndex])}>Buy</button>
                  </div>
                </figcaption>
              </figure>
              <button type="button" className="nav next" onClick={showNext} aria-label="Next image">→</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
