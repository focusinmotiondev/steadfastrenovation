"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { C, PROJECTS } from "../constants";
import { Reveal, SectionLabel, IcoArrow, IcoPin } from "../components";

const FILTERS = ["All", "Kitchen", "Bathroom", "Basement", "Full Home"];

export default function ProjectsPage() {
  const router = useRouter();
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? PROJECTS : PROJECTS.filter(p => p.sub.toLowerCase().includes(active.toLowerCase()));

  return (
    <div>
      {/* ─── HERO ─── */}
      <section style={{ background: C.bgDark, padding: "160px 0 80px", textAlign: "center" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 36px" }}>
          <Reveal>
            <SectionLabel>Portfolio</SectionLabel>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 600, color: "#fff", lineHeight: 1.1, marginBottom: 16 }}>Our Projects</h1>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 17, color: "rgba(255,255,255,0.6)", maxWidth: 540, margin: "0 auto" }}>A showcase of renovations across the Greater Toronto Area and beyond.</p>
          </Reveal>
        </div>
      </section>

      {/* ─── FILTERS + GRID ─── */}
      <section style={{ background: C.bg, padding: "56px 0 96px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 36px" }}>
          {/* Filter pills */}
          <Reveal>
            <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 48, flexWrap: "wrap" }}>
              {FILTERS.map(f => (
                <button key={f} onClick={() => setActive(f)} style={{ padding: "10px 22px", borderRadius: 6, border: `1px solid ${active === f ? C.accent : C.border}`, background: active === f ? C.accent : "transparent", color: active === f ? "#fff" : C.textMid, fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 500, cursor: "pointer", transition: "all 0.25s" }}>{f}</button>
              ))}
            </div>
          </Reveal>

          {/* Projects grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="proj-grid">
            {filtered.map((p, i) => (
              <Reveal key={p.title + i} delay={i * 0.06}>
                <div style={{ position: "relative", overflow: "hidden", borderRadius: 10, cursor: "pointer", height: 340 }}
                  onMouseEnter={e => { e.currentTarget.querySelector("img").style.transform = "scale(1.05)"; e.currentTarget.querySelector(".proj-info").style.opacity = "1"; e.currentTarget.querySelector(".proj-info").style.transform = "translateY(0)"; }}
                  onMouseLeave={e => { e.currentTarget.querySelector("img").style.transform = "scale(1)"; e.currentTarget.querySelector(".proj-info").style.opacity = "0.9"; e.currentTarget.querySelector(".proj-info").style.transform = "translateY(4px)"; }}>
                  <img src={p.img} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 40%, rgba(0,0,0,0.65))" }} />
                  <div className="proj-info" style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "24px", opacity: 0.9, transform: "translateY(4px)", transition: "all 0.4s ease" }}>
                    <p style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 600, color: "#fff", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>{p.title}</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <IcoPin size={12} />
                      <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(255,255,255,0.7)" }}>{p.sub}</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: 48 }}>
              <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: C.textLight }}>No projects found for this filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{ background: C.accent, padding: "72px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 36px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
          <Reveal><h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3vw, 38px)", fontWeight: 600, color: "#fff", lineHeight: 1.2 }}>Want your home to look like this?</h2><p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "rgba(255,255,255,0.7)", marginTop: 8 }}>Let's discuss your project. Free consultation, no obligations.</p></Reveal>
          <Reveal delay={0.1}>
            <button onClick={() => router.push("/contact")} style={{ background: "#fff", color: C.text, border: "none", padding: "16px 36px", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, cursor: "pointer", borderRadius: 6, display: "flex", alignItems: "center", gap: 10, transition: "all 0.25s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.15)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
            >Get a Free Quote <IcoArrow size={15} color={C.text} /></button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
