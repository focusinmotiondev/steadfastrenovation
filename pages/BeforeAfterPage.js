"use client";

import { useRouter } from "next/navigation";
import { C, BEFORE_AFTER } from "../constants";
import { Reveal, SectionLabel, CompareSlider, IcoArrow } from "../components";

export default function BeforeAfterPage() {
  const router = useRouter();
  const featured = BEFORE_AFTER.find(b => b.featured) || BEFORE_AFTER[0];
  const rest = BEFORE_AFTER.filter(b => b !== featured);

  return (
    <div>
      {/* ─── HERO ─── */}
      <section style={{ background: C.bgDark, padding: "160px 0 80px", textAlign: "center" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 48px" }}>
          <Reveal>
            <SectionLabel>Transformations</SectionLabel>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 600, color: "#fff", lineHeight: 1.08, marginBottom: 16 }}>Before & After</h1>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 17, color: "rgba(255,255,255,0.5)", maxWidth: 540, margin: "0 auto" }}>Drag the slider to see the transformation. Real results from real Ontario homes.</p>
          </Reveal>
        </div>
      </section>

      {/* ─── FEATURED ─── */}
      <section style={{ background: C.bgDark, padding: "0 0 80px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 48px" }}>
          <Reveal>
            <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.4)" }}>
              <CompareSlider before={featured.before} after={featured.after} height={500} />
            </div>
            <div style={{ textAlign: "center", marginTop: 20 }}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 600, color: "#fff" }}>{featured.title}</p>
            </div>
            {/* Video if available */}
            {featured.video && (
              <div style={{ marginTop: 32, borderRadius: 12, overflow: "hidden" }}>
                <video src={featured.video} autoPlay loop muted playsInline style={{ width: "100%", display: "block", borderRadius: 12 }} />
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* ─── GRID ─── */}
      {rest.length > 0 && (
        <section style={{ background: C.bg, padding: "80px 0 96px" }}>
          <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 48px" }}>
            <Reveal>
              <div style={{ textAlign: "center", marginBottom: 48 }}>
                <SectionLabel>More Transformations</SectionLabel>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 600, color: C.text, lineHeight: 1.15 }}>See the Difference</h2>
              </div>
            </Reveal>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }} className="ba-grid">
              {rest.map((ba, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <div style={{ borderRadius: 10, overflow: "hidden", border: `1px solid ${C.borderLight}` }}>
                    <CompareSlider before={ba.before} after={ba.after} height={320} />
                    <div style={{ padding: "16px 20px", background: C.white }}>
                      <p style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, color: C.text }}>{ba.title}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── CTA ─── */}
      <section style={{ background: C.accent, padding: "72px 0" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 48px", textAlign: "center" }}>
          <Reveal>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3vw, 38px)", fontWeight: 600, color: "#fff", marginBottom: 10 }}>Your home could be next</h2>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "rgba(255,255,255,0.7)", marginBottom: 28, maxWidth: 500, margin: "0 auto 28px" }}>Every great transformation starts with a conversation.</p>
            <button onClick={() => router.push("/contact")} style={{ background: "#fff", color: C.text, border: "none", padding: "16px 36px", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, cursor: "pointer", borderRadius: 6, display: "inline-flex", alignItems: "center", gap: 10, transition: "all 0.25s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.15)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
            >Start Your Project <IcoArrow size={15} color={C.text} /></button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
