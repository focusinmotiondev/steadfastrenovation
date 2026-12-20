"use client";

import { useRouter } from "next/navigation";
import { C, SERVICES } from "../constants";
import { Reveal, SectionLabel, BtnPrimary, IcoArrow, IcoCheck } from "../components";

export default function ServicesPage() {
  const router = useRouter();

  return (
    <div>
      {/* ─── HERO ─── */}
      <section style={{ background: C.bgDark, padding: "160px 0 80px", textAlign: "center" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 36px" }}>
          <Reveal>
            <SectionLabel>What We Do</SectionLabel>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 600, color: "#fff", lineHeight: 1.1, marginBottom: 16 }}>Our Services</h1>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 17, color: "rgba(255,255,255,0.6)", maxWidth: 540, margin: "0 auto" }}>Full-service renovation from concept to completion. Every project is handled in-house by our dedicated team.</p>
          </Reveal>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section style={{ background: C.bg, padding: "80px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 36px" }}>
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <div style={{ display: "grid", gridTemplateColumns: i % 2 === 0 ? "1.1fr 1fr" : "1fr 1.1fr", gap: 48, alignItems: "center", marginBottom: i < SERVICES.length - 1 ? 80 : 0, direction: i % 2 === 0 ? "ltr" : "rtl" }} className="svc-detail-grid">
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

      {/* ─── PROCESS ─── */}
      <section style={{ background: C.white, padding: "96px 0", borderTop: `1px solid ${C.borderLight}` }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 36px" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <SectionLabel>Our Process</SectionLabel>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 600, color: C.text, lineHeight: 1.15 }}>How We Work</h2>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }} className="process-grid">
            {[
              ["01", "Consultation", "We visit your home, discuss your vision, and understand your needs and budget."],
              ["02", "Design & Plan", "Our in-house team creates detailed plans, selects materials, and provides a transparent quote."],
              ["03", "Build", "Our licensed trades execute the renovation with daily communication and zero surprises."],
              ["04", "Walkthrough", "Final inspection with you. We don't consider a job done until you're completely satisfied."],
            ].map(([num, title, desc], i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div style={{ padding: "32px 24px", background: C.bg, borderRadius: 12, border: `1px solid ${C.borderLight}`, height: "100%", position: "relative" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 42, fontWeight: 700, color: C.accent, opacity: 0.2, position: "absolute", top: 16, right: 20 }}>{num}</div>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: C.accent, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 700, color: "#fff" }}>{num}</span>
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 600, color: C.text, marginBottom: 8 }}>{title}</h3>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: C.textMid, lineHeight: 1.7 }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{ background: C.accent, padding: "72px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 36px", textAlign: "center" }}>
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
