"use client";

import { useState } from "react";
import { C, PROJECTS } from "../constants";
import { Reveal, SectionLabel } from "../components";

const CATS = ["All", ...Array.from(new Set(PROJECTS.map(p => p.category)))];

export default function ProjectsPage() {
  const [cat, setCat] = useState("All");
  const filtered = cat === "All" ? PROJECTS : PROJECTS.filter(p => p.category === cat);

  return (
    <div>
      {/* ─── HERO ─── */}
      <section style={{ background: C.bgDark, padding: "160px 0 80px", textAlign: "center" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 48px" }}>
          <Reveal>
            <SectionLabel>Portfolio</SectionLabel>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 600, color: "#fff", lineHeight: 1.08, marginBottom: 16 }}>Our Work</h1>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 17, color: "rgba(255,255,255,0.5)", maxWidth: 480, margin: "0 auto" }}>Real projects, real results. Browse our recent renovations across the Greater Toronto Area.</p>
          </Reveal>
        </div>
      </section>

      {/* ─── FILTERS + GRID ─── */}
      <section style={{ background: C.bg, padding: "64px 0 96px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 48px" }}>
          {/* Filter pills */}
          <Reveal>
            <div style={{ display: "flex", gap: 8, marginBottom: 48, flexWrap: "wrap" }}>
              {CATS.map(c => (
                <button key={c} onClick={() => setCat(c)}
                  style={{ padding: "10px 20px", borderRadius: 100, border: `1px solid ${cat === c ? C.accent : C.border}`, background: cat === c ? C.accent : "transparent", color: cat === c ? "#fff" : C.textMid, fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 500, cursor: "pointer", transition: "all 0.3s" }}>
                  {c}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }} className="project-grid">
            {filtered.map((p, i) => (
              <Reveal key={p.title + i} delay={i * 0.04}>
                <div style={{ position: "relative", overflow: "hidden", borderRadius: 12, cursor: "pointer", height: 340 }}
                  onMouseEnter={e => { e.currentTarget.querySelector("img").style.transform = "scale(1.05)"; e.currentTarget.querySelector(".overlay").style.opacity = 1; }}
                  onMouseLeave={e => { e.currentTarget.querySelector("img").style.transform = "scale(1)"; e.currentTarget.querySelector(".overlay").style.opacity = 0; }}>
                  <img src={p.img} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 40%, rgba(0,0,0,0.7))" }} />
                  {/* Hover overlay */}
                  <div className="overlay" style={{ position: "absolute", inset: 0, background: "rgba(26,26,26,0.5)", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0, transition: "opacity 0.4s" }}>
                    <div style={{ width: 48, height: 48, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2"><path d="M15 3h6v6M14 10l6.1-6.1M9 21H3v-6M10 14l-6.1 6.1"/></svg>
                    </div>
                  </div>
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px 22px" }}>
                    <span style={{ fontFamily: "var(--font-body)", fontSize: 10, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", color: C.accent }}>{p.category}</span>
                    <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 600, color: "#fff", marginTop: 4 }}>{p.title}</h3>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>{p.sub}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
