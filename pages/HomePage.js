"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { C, SERVICES, PROJECTS, CREW_SHOTS } from "../constants";
import { Reveal, SectionLabel, BtnPrimary, BtnOutline, IcoArrow, IcoCheck, IcoPin } from "../components";

export default function HomePage() {
  const router = useRouter();
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { requestAnimationFrame(() => setLoaded(true)); }, []);

  const heroImages = [
    "/images/kitchen-white-crystal-pendant.png",
    "/images/staircase-geometric-tile.png",
    "/images/bathroom-marble-shower.png",
    "/images/basement-entertainment-fireplace.png",
  ];

  return (
    <div>
      {/* ─── HERO ─── */}
      <section style={{ background: C.bgDark, minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "140px 48px 80px", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="hero-grid">
          {/* Left text */}
          <div style={{ opacity: loaded ? 1 : 0, transform: loaded ? "none" : "translateY(32px)", transition: "all 1s cubic-bezier(0.22, 1, 0.36, 1) 0.2s" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 100, border: "1px solid rgba(201,169,110,0.3)", marginBottom: 32 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.accent }} />
              <span style={{ fontFamily: "var(--font-body)", fontSize: 12, fontWeight: 500, letterSpacing: 1.5, textTransform: "uppercase", color: C.accent }}>Licensed &amp; Insured</span>
            </div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px, 5.5vw, 72px)", fontWeight: 600, color: "#fff", lineHeight: 1.05, marginBottom: 24, letterSpacing: "-0.02em" }}>
              We build homes<br />people love
            </h1>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 17, color: "rgba(255,255,255,0.55)", lineHeight: 1.7, maxWidth: 440, marginBottom: 40 }}>
              Full-service renovations across the Greater Toronto Area. Kitchens, bathrooms, basements, and complete home transformations.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 56 }}>
              <BtnPrimary onClick={() => router.push("/contact")}>Get a Free Quote <IcoArrow size={16} color="#fff" /></BtnPrimary>
              <BtnOutline onClick={() => router.push("/projects")} style={{ color: "rgba(255,255,255,0.8)", borderColor: "rgba(255,255,255,0.2)" }}>View Our Work</BtnOutline>
            </div>
            {/* Stats row */}
            <div style={{ display: "flex", gap: 48 }} className="hero-stats">
              {[["15+", "Years"], ["100+", "Projects"], ["4.9/5", "Rating"]].map(([val, label]) => (
                <div key={label}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 700, color: C.accent }}>{val}</div>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "rgba(255,255,255,0.4)", letterSpacing: 0.5, marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Right photo grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, opacity: loaded ? 1 : 0, transform: loaded ? "none" : "translateY(48px)", transition: "all 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.4s" }} className="hero-photos">
            {heroImages.map((src, i) => (
              <div key={i} style={{ borderRadius: 12, overflow: "hidden", height: i === 0 || i === 3 ? 280 : 220, transform: i % 2 === 1 ? "translateY(32px)" : "none" }}>
                <img src={src} alt="Steadfast Renovation project" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT STRIP ─── */}
      <section style={{ background: C.bg, padding: "96px 0" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 48px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="intro-grid">
            <Reveal>
              <div style={{ position: "relative" }}>
                <img src="/images/foyer-columns.png" alt="Steadfast full home renovation" style={{ width: "100%", borderRadius: 12, display: "block" }} />
                <div style={{ position: "absolute", bottom: -20, right: -20, background: C.accent, borderRadius: 12, padding: "24px 28px", boxShadow: "0 16px 48px rgba(0,0,0,0.12)" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 700, color: "#fff" }}>100+</div>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "rgba(255,255,255,0.8)", letterSpacing: 0.5 }}>Homes Renovated</div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <SectionLabel>Who We Are</SectionLabel>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 600, color: C.text, lineHeight: 1.12, marginBottom: 20 }}>Built from the ground up, one home at a time</h2>
              <p style={{ fontFamily: "var(--font-body)", fontSize: 16, color: C.textMid, lineHeight: 1.8, marginBottom: 24 }}>
                Steadfast Renovation started with one man, a toolbelt, and a relentless work ethic. Since 2010, what began as a solo operation has grown into a full team of dedicated professionals who share the same obsession with quality. We've renovated hundreds of homes across Ontario and built a reputation that speaks for itself.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 32 }}>
                {["In-house design team", "Licensed trades", "Transparent pricing", "On-time delivery", "One point of contact", "Full permit handling"].map((f, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}><IcoCheck size={14} /><span style={{ fontFamily: "var(--font-body)", fontSize: 14, color: C.textMid }}>{f}</span></div>
                ))}
              </div>
              <button onClick={() => router.push("/about")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, color: C.accent, display: "flex", alignItems: "center", gap: 6, padding: 0 }}>
                Learn more about us <IcoArrow size={15} color={C.accent} />
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section style={{ background: C.white, padding: "96px 0", borderTop: `1px solid ${C.borderLight}` }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 48px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 48, flexWrap: "wrap", gap: 16 }}>
            <Reveal>
              <SectionLabel>Our Services</SectionLabel>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 600, color: C.text, lineHeight: 1.12 }}>What We Do</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <button onClick={() => router.push("/services")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, color: C.accent, display: "flex", alignItems: "center", gap: 6, padding: 0, transition: "gap 0.3s" }}
                onMouseEnter={e => e.currentTarget.style.gap = "10px"} onMouseLeave={e => e.currentTarget.style.gap = "6px"}>All services <IcoArrow size={15} color={C.accent} /></button>
            </Reveal>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }} className="svc-grid">
            {SERVICES.slice(0, 6).map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div style={{ position: "relative", overflow: "hidden", borderRadius: 12, cursor: "pointer", height: 320 }}
                  onClick={() => router.push("/services")}
                  onMouseEnter={e => { e.currentTarget.querySelector("img").style.transform = "scale(1.06)"; }}
                  onMouseLeave={e => { e.currentTarget.querySelector("img").style.transform = "scale(1)"; }}>
                  <img src={s.img} alt={s.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 40%, rgba(0,0,0,0.75))" }} />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: 24 }}>
                    <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 600, color: "#fff", letterSpacing: 0.5 }}>{s.title}</h3>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.5, marginTop: 4 }}>{s.desc.substring(0, 80)}...</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED PROJECTS (BENTO GRID) ─── */}
      <section style={{ background: C.bgDark, padding: "96px 0" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 48px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 48, flexWrap: "wrap", gap: 16 }}>
            <Reveal>
              <SectionLabel>Portfolio</SectionLabel>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 600, color: "#fff", lineHeight: 1.12 }}>Recent Work</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <button onClick={() => router.push("/projects")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, color: C.accent, display: "flex", alignItems: "center", gap: 6, padding: 0, transition: "gap 0.3s" }}
                onMouseEnter={e => e.currentTarget.style.gap = "10px"} onMouseLeave={e => e.currentTarget.style.gap = "6px"}>View all <IcoArrow size={15} color={C.accent} /></button>
            </Reveal>
          </div>
          {/* Bento layout */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gridTemplateRows: "280px 280px", gap: 12 }} className="bento-grid">
            {PROJECTS.slice(0, 6).map((p, i) => {
              const spans = { 0: "span 2", 1: "span 1", 2: "span 1", 3: "span 1", 4: "span 1", 5: "span 2" };
              const rowSpans = { 0: "span 2" };
              return (
                <Reveal key={i} delay={i * 0.06} style={{ gridColumn: spans[i] || "span 1", gridRow: rowSpans[i] || "span 1" }}>
                  <div style={{ position: "relative", overflow: "hidden", borderRadius: 12, cursor: "pointer", height: "100%" }}
                    onClick={() => router.push("/projects")}
                    onMouseEnter={e => e.currentTarget.querySelector("img").style.transform = "scale(1.05)"}
                    onMouseLeave={e => e.currentTarget.querySelector("img").style.transform = "scale(1)"}>
                    <img src={p.img} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)" }} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 50%, rgba(0,0,0,0.6))" }} />
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px 22px" }}>
                      <span style={{ fontFamily: "var(--font-body)", fontSize: 10, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", color: C.accent }}>{p.category}</span>
                      <p style={{ fontFamily: "var(--font-display)", fontSize: i === 0 ? 22 : 16, fontWeight: 600, color: "#fff", marginTop: 4 }}>{p.title}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── PROCESS ─── */}
      <section style={{ background: C.bg, padding: "96px 0" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 48px" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <SectionLabel>How It Works</SectionLabel>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 600, color: C.text, lineHeight: 1.12 }}>Our Process</h2>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }} className="process-grid">
            {[
              { num: "01", title: "Consultation", desc: "We visit your home, discuss your vision, and understand your budget and timeline." },
              { num: "02", title: "Design & Planning", desc: "Our design team creates detailed plans, selects materials, and handles all permits." },
              { num: "03", title: "Build", desc: "Our in-house crew gets to work. One point of contact keeps you updated daily." },
              { num: "04", title: "Handover", desc: "Final walkthrough, touch-ups, and keys. We don't leave until you're happy." },
            ].map((step, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div style={{ padding: "32px 24px", borderRadius: 12, background: C.white, border: `1px solid ${C.borderLight}`, height: "100%" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 700, color: C.accent, marginBottom: 16 }}>{step.num}</div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 600, color: C.text, marginBottom: 8 }}>{step.title}</h3>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: C.textMid, lineHeight: 1.7 }}>{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CREW IN ACTION ─── */}
      <section style={{ background: C.white, padding: "80px 0", borderTop: `1px solid ${C.borderLight}` }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 48px" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <SectionLabel>Behind the Scenes</SectionLabel>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 600, color: C.text, lineHeight: 1.12 }}>Our Team at Work</h2>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }} className="crew-grid">
            {CREW_SHOTS.map((c, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div style={{ borderRadius: 10, overflow: "hidden", height: 220 }}>
                  <img src={c.img} alt={c.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICE AREA ─── */}
      <section style={{ background: C.bg, padding: "80px 0", borderTop: `1px solid ${C.borderLight}` }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 48px", textAlign: "center" }}>
          <Reveal>
            <SectionLabel>Service Area</SectionLabel>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 600, color: C.text, marginBottom: 14 }}>Serving Ontario</h2>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 16, color: C.textMid, maxWidth: 480, margin: "0 auto 36px" }}>Greater Toronto Area, Hamilton, Niagara, and surrounding regions.</p>
            <div style={{ display: "flex", justifyContent: "center", gap: 40, flexWrap: "wrap" }}>
              {["Toronto", "Mississauga", "Oakville", "Burlington", "Hamilton", "Vaughan", "Markham", "Brampton"].map((city, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}><IcoPin size={14} /><span style={{ fontFamily: "var(--font-body)", fontSize: 14, color: C.textMid }}>{city}</span></div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{ background: C.bgDark, padding: "96px 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.08 }}>
          <img src="/images/staircase-grand-curved.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ position: "relative", maxWidth: 1400, margin: "0 auto", padding: "0 48px", textAlign: "center" }}>
          <Reveal>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 600, color: "#fff", lineHeight: 1.1, marginBottom: 16 }}>Ready to start your renovation?</h2>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 16, color: "rgba(255,255,255,0.5)", marginBottom: 36 }}>Book a free consultation. No pressure, no obligations.</p>
            <BtnPrimary onClick={() => router.push("/contact")}>Get a Free Quote <IcoArrow size={16} color="#fff" /></BtnPrimary>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
