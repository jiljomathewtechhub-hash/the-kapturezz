// src/pages/Home.jsx
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import WeatherWidget from "../widgets/WeatherWidget";
import {
  getFeaturedPhotosByCategory,
  getFeaturedVideosByCategory,
} from "../services/featuredData";

// Tiny, reusable 5-star component (filled SVGs, accessible)
function Stars({ count = 5, size = 16, label = "Rated 5 out of 5" }) {
  return (
    <div
      className="testi-stars"
      role="img"
      aria-label={label}
      style={{ display: "inline-flex", gap: 4, alignItems: "center" }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          aria-hidden="true"
          style={{
            flex: "0 0 auto",
            filter: "drop-shadow(0 1px 0 rgba(0,0,0,.05))",
          }}
        >
          <path
            d="M12 3.5l2.62 5.31 5.86.85-4.24 4.13 1 5.81L12 17.9l-5.24 2.76 1-5.81L3.5 9.66l5.86-.85L12 3.5z"
            fill="currentColor"
          />
        </svg>
      ))}
    </div>
  );
}

export default function Home() {
  const featuredPhotos = useMemo(() => getFeaturedPhotosByCategory(), []);
  const featuredVideos = useMemo(() => getFeaturedVideosByCategory(), []);

  // Build slides from your featured content
  const slides = useMemo(() => {
    const photoSlides =
      featuredPhotos.slice(0, 3).map((p) => ({
        kind: "photo",
        title: p.title,
        subtitle: `Photo • ${p.category}`,
        image: p.src,
        ctaText: "View Gallery",
        link: `/photos?category=${encodeURIComponent(p.category)}&index=0`,
      })) || [];

    const videoSlides =
      featuredVideos.slice(0, 3).map((v) => ({
        kind: "video",
        title: v.title,
        subtitle: `Video • ${v.category}`,
        image: v.thumbnail,
        ctaText: "Watch Clips",
        link: `/videos?category=${encodeURIComponent(v.category)}&index=0`,
      })) || [];

    const mixed = [];
    const maxLen = Math.max(photoSlides.length, videoSlides.length);
    for (let i = 0; i < maxLen; i++) {
      if (photoSlides[i]) mixed.push(photoSlides[i]);
      if (videoSlides[i]) mixed.push(videoSlides[i]);
    }
    return mixed.length
      ? mixed
      : [
          {
            kind: "photo",
            title: "Sunrise over alpine ridge",
            subtitle: "Photo • Mountains",
            image: "/hero-nature.jpg",
            ctaText: "Explore Photos",
            link: "/photos",
          },
        ];
  }, [featuredPhotos, featuredVideos]);

  // small scroll-reveal
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && e.target.classList.add("reveal--visible"));
      },
      { threshold: 0.14 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Spotlight rotation
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!slides.length) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 4200);
    return () => clearInterval(id);
  }, [slides.length]);

  const active = slides[index];

  return (
    <div className="home">
      {/* HERO */}
      <section className="home-hero">
        <div className="home-hero__bg" aria-hidden="true" />
        <div className="home-hero__inner container">
          <div className="home-hero__text reveal">
            <h1 className="home-hero__title">The Kapturezz</h1>
            <p className="home-hero__sub">
              Curated landscapes, wildlife and cinematic nature videos — shot in high
              resolution and crafted for print.
            </p>
            <div className="home-hero__ctas">
              <Link to="/photos" className="btn-cta">Explore Photos</Link>
              <Link to="/videos" className="btn-cta btn-cta--ghost">Watch Videos</Link>
            </div>
            <div className="home-hero__meta">
              <span>Archival-grade prints</span><span>•</span>
              <span>Royalty-free clips</span><span>•</span>
              <span>Worldwide delivery</span>
            </div>
          </div>

          {/* Spotlight + Offer card */}
          <div className="home-hero__card reveal" style={{ position: "relative" }}>
            <div
              className="home-hero__card-media"
              style={{
                backgroundImage: `url(${active.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                transition: "background-image .35s ease",
              }}
              role="img"
              aria-label={active.title}
            />
            {/* gradient overlay + text */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0.10), rgba(0,0,0,0.08) 40%, rgba(0,0,0,0) 60%)",
                pointerEvents: "none",
                borderRadius: "16px",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 14,
                right: 14,
                bottom: 12,
                display: "grid",
                gap: 6,
                pointerEvents: "auto",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    color: "#fff",
                    background: "rgba(0,0,0,.38)",
                    padding: "4px 8px",
                    borderRadius: 999,
                  }}
                >
                  {active.subtitle}
                </span>
              </div>

              <strong style={{ color: "#1f2937" }} />

              {/* caption bar (existing style) */}
              <div className="home-hero__card-caption" style={{ borderRadius: 10, background: "rgba(255,255,255,.92)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <div style={{ fontWeight: 800, color: "#334155" }}>{active.title}</div>
                  <Link
                    to={active.link}
                    className="btn-cta btn-cta--ghost"
                    style={{ padding: "8px 10px", borderRadius: 10 }}
                    aria-label={active.ctaText}
                  >
                    {active.ctaText}
                  </Link>
                </div>
              </div>
            </div>

            {/* Offer ribbon (only on photo slides) */}
            {active.kind === "photo" && (
              <div
                style={{
                  position: "absolute",
                  top: 12,
                  left: 12,
                  zIndex: 3,
                  background: "linear-gradient(90deg, var(--accent), var(--accent-dark))",
                  color: "white",
                  fontWeight: 800,
                  fontSize: 12,
                  padding: "6px 10px",
                  borderRadius: 999,
                  boxShadow: "0 8px 18px rgba(47,107,59,.20)",
                }}
              >
                20% OFF prints — code <span style={{ letterSpacing: .5 }}>NATURE20</span>
              </div>
            )}

            {/* progress dots */}
            <div
              style={{
                position: "absolute",
                right: 14,
                top: 14,
                display: "flex",
                gap: 6,
                background: "rgba(255,255,255,.9)",
                padding: "6px 8px",
                borderRadius: 999,
                border: "1px solid rgba(43,42,39,.08)",
              }}
              aria-label="Spotlight progress"
            >
              {slides.map((_, i) => (
                <span
                  key={i}
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: 999,
                    background: i === index ? "var(--accent)" : "rgba(43,42,39,.25)",
                    transition: "background .2s ease",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED STRIP — one from each category */}
      <section className="container home-featured">
        <header className="home-sec-head">
          <h2>Featured from each category</h2>
          <p>Quick taste of what’s inside — first photo and first video per category.</p>
        </header>

        {/* Photos row */}
        <div className="feature-row marquee reveal" data-speed="normal">
          <div className="marquee__track">
            {featuredPhotos.map((item) => (
              <Link
                key={`fp_${item.category}`}
                className="feature-card"
                to={`/photos?category=${encodeURIComponent(item.category)}&index=0`}
                title={`${item.title} — ${item.category}`}
              >
                <div className="feature-thumb">
                  <img src={item.src} alt={item.title} loading="lazy" />
                  <span className="feature-pill">Photo • {item.category}</span>
                </div>
                <div className="feature-meta">
                  <strong className="feature-title">{item.title}</strong>
                  <span className="feature-price">{item.price}</span>
                </div>
              </Link>
            ))}
            {featuredPhotos.map((item, i) => (
              <Link
                key={`fp_dup_${i}`}
                className="feature-card"
                to={`/photos?category=${encodeURIComponent(item.category)}&index=0`}
                title={`${item.title} — ${item.category}`}
              >
                <div className="feature-thumb">
                  <img src={item.src} alt={item.title} loading="lazy" />
                  <span className="feature-pill">Photo • {item.category}</span>
                </div>
                <div className="feature-meta">
                  <strong className="feature-title">{item.title}</strong>
                  <span className="feature-price">{item.price}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Videos row (thumbnails; click-through to Videos page) */}
        <div className="feature-row marquee reveal" data-speed="slow">
          <div className="marquee__track">
            {featuredVideos.map((v) => (
              <Link
                key={`fv_${v.category}`}
                className="feature-card feature-card--video"
                to={`/videos?category=${encodeURIComponent(v.category)}&index=0`}
                title={`${v.title} — ${v.category}`}
              >
                <div className="feature-thumb">
                  <img src={v.thumbnail} alt={v.title} loading="lazy" />
                  <span className="feature-pill">Video • {v.category}</span>
                </div>
                <div className="feature-meta">
                  <strong className="feature-title">{v.title}</strong>
                  <span className="feature-price">HD/4K</span>
                </div>
              </Link>
            ))}
            {featuredVideos.map((v, i) => (
              <Link
                key={`fv_dup_${i}`}
                className="feature-card feature-card--video"
                to={`/videos?category=${encodeURIComponent(v.category)}&index=0`}
                title={`${v.title} — ${v.category}`}
              >
                <div className="feature-thumb">
                  <img src={v.thumbnail} alt={v.title} loading="lazy" />
                  <span className="feature-pill">Video • {v.category}</span>
                </div>
                <div className="feature-meta">
                  <strong className="feature-title">{v.title}</strong>
                  <span className="feature-price">HD/4K</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK CARDS */}
      <section className="container home-cards reveal">
        <article className="card">
          <h3 className="home-card__title">Featured Gallery</h3>
          <p className="home-card__sub">Handpicked nature shots from recent trips.</p>
          <Link to="/photos" className="btn-link">Browse Photos →</Link>
        </article>
        <article className="card">
          <h3 className="home-card__title">Shop Prints</h3>
          <p className="home-card__sub">High quality prints & merch (sign in to purchase).</p>
          <Link to="/signIn" className="btn-link">Sign in to Buy →</Link>
        </article>
        <article className="card">
          <h3 className="home-card__title">Live Weather</h3>
          <WeatherWidget />
        </article>
      </section>

      {/* TESTIMONIALS */}
      <section className="home-testimonials">
        <div className="container">
          <header className="home-sec-head reveal">
            <h2>Loved by photographers & buyers</h2>
            <p>Real remarks from recent customers about the website and prints.</p>
          </header>
          <div className="testi-grid">
            <figure className="testi-card reveal">
              {/* 5 stars */}
              <Stars />
              <blockquote>
                “Print quality is stunning — colors look true-to-life and the paper feels premium.
                Delivery to Toronto was quick.”
              </blockquote>
              <figcaption>
                <span className="testi-name">Alyssa P.</span>
                <span className="testi-meta">Gallery Buyer • Canada</span>
              </figcaption>
            </figure>

            <figure className="testi-card reveal">
              <Stars />
              <blockquote>
                “Navigation is clean and the categories make sense. Found exactly what I needed in
                minutes. Love the video previews!”
              </blockquote>
              <figcaption>
                <span className="testi-name">Marco R.</span>
                <span className="testi-meta">Content Creator • Spain</span>
              </figcaption>
            </figure>

            <figure className="testi-card reveal">
              <Stars />
              <blockquote>
                “Customer support answered my framing questions right away. The print arrived
                well-packed with zero bends.”
              </blockquote>
              <figcaption>
                <span className="testi-name">Priya S.</span>
                <span className="testi-meta">Home Decor • India</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}
