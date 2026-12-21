"use client";

import { useRouter } from "next/navigation";
import { C, SERVICES } from "../constants";
import { Reveal, SectionLabel, IcoArrow, IcoCheck } from "../components";

export default function ServicesPage() {
  const router = useRouter();

  return (
    <div>
      {/* ─── HERO ─── */}
      <section style={{ background: C.bgDark, padding: "160px 0 80px", textAlign: "center" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 48px" }}>
          <Reveal>
            <SectionLabel>What We Do</SectionLabel>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 600, color: "#fff", lineHeight: 1.08, marginBottom: 16 }}>Our Services</h1>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 17, color: "rgba(255,255,255,0.5)", maxWidth: 540, margin: "0 auto" }}>Full-service renovation from concept to completion. Every project is handled in-house by our dedicated team.</p>
          </Reveal>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section style={{ background: C.bg, padding: "80px 0" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 48px" }}>
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <div style={{ display: "grid", gridTemplateColumns: i % 2 === 0 ? "1.1fr 1fr" : "1fr 1.1fr", gap: 56, alignItems: "center", marginBottom: i < SERVICES.length - 1 ? 80 : 0, direction: i % 2 === 0 ? "ltr" : "rtl" }} className="svc-detail-grid">
                <div style={{ direction: "ltr" }}>
                  <div style={{ overflow: "hidden", borderRadius: 12, height: 420 }}>
                    <img src={s.img} alt={s.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  </div>
                </div>
                <div style={{ direction: "ltr" }}>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 600, color: C.text, marginBottom: 14 }}>{s.title}</h2>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: C.textMid, lineHeight: 1.75, marginBottom: 24 }}>{s.desc}</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 28 }}>
                    {s.features.map((f, j) => (
                      <div key={j} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <IcoCheck size={15} />
                        <span style={{ fontFamily: "var(--font-body)", fontSize: 14, color: C.textMid }}>{f}</span>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => router.push("/contact")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, color: C.accent, display: "flex", alignItems: "center", gap: 6, padding: 0, transition: "gap 0.3s" }}
                    onMouseEnter={e => e.currentTarget.style.gap = "10px"} onMouseLeave={e => e.currentTarget.style.gap = "6px"}>
                    Get a quote <IcoArrow size={15} color={C.accent} />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{ background: C.accent, padding: "72px 0" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 48px", textAlign: "center" }}>
          <Reveal>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3vw, 38px)", fontWeight: 600, color: "#fff", marginBottom: 10 }}>Have a project in mind?</h2>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "rgba(255,255,255,0.7)", marginBottom: 28, maxWidth: 500, margin: "0 auto 28px" }}>Book a free in-home consultation. No pressure, no hidden fees.</p>
            <button onClick={() => router.push("/contact")} style={{ background: "#fff", color: C.text, border: "none", padding: "16px 36px", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, cursor: "pointer", borderRadius: 6, display: "inline-flex", alignItems: "center", gap: 10, transition: "all 0.25s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.15)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
            >Get Started <IcoArrow size={15} color={C.text} /></button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
