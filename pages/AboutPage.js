"use client";

import { useRouter } from "next/navigation";
import { C, TESTIMONIALS } from "../constants";
import { Reveal, SectionLabel, BtnPrimary, IcoArrow, IcoCheck, IcoStar, IcoQuote } from "../components";

export default function AboutPage() {
  const router = useRouter();

  return (
    <div>
      {/* ─── HERO ─── */}
      <section style={{ background: C.bgDark, padding: "160px 0 80px", textAlign: "center" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 36px" }}>
          <Reveal>
            <SectionLabel>About Us</SectionLabel>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 600, color: "#fff", lineHeight: 1.1, marginBottom: 16 }}>Built on Trust,<br />Delivered with Pride</h1>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 17, color: "rgba(255,255,255,0.6)", maxWidth: 580, margin: "0 auto" }}>Since 2010, Steadfast Renovation has been transforming Ontario homes with craftsmanship, transparency, and care.</p>
          </Reveal>
        </div>
      </section>

      {/* ─── STORY ─── */}
      <section style={{ background: C.bg, padding: "96px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 36px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="about-grid">
            <Reveal>
              <div style={{ overflow: "hidden", borderRadius: 12, height: 480 }}>
                <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80" alt="Construction" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <SectionLabel>Our Story</SectionLabel>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 3.5vw, 40px)", fontWeight: 600, color: C.text, lineHeight: 1.15, marginBottom: 20 }}>One man, one mission. Build it right.</h2>
              <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: C.textMid, lineHeight: 1.8, marginBottom: 16 }}>
                What started as a solo operation in 2010 has grown into a trusted renovation company serving the Greater Toronto Area. Our founder's philosophy is simple: treat every home like it's your own.
              </p>
              <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: C.textMid, lineHeight: 1.8, marginBottom: 24 }}>
                That means no cutting corners, no inflated quotes, and no disappearing halfway through a job. We show up, we communicate, and we deliver results that speak for themselves. Over a hundred families have put their trust in us, and we've earned every single project.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {["Fully licensed & insured", "WSIB covered", "Transparent pricing", "In-house team only"].map((f, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <IcoCheck size={15} />
                    <span style={{ fontFamily: "var(--font-body)", fontSize: 14, color: C.textMid }}>{f}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section style={{ background: C.bgDark, padding: "72px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 36px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, textAlign: "center" }} className="stats-row">
            {[
              ["2010", "Founded"],
              ["100+", "Projects"],
              ["24hrs", "Response Time"],
              ["1 Team", "Start to Finish"],
            ].map(([val, label], i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div style={{ padding: "32px 16px" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 44, fontWeight: 700, color: C.accent }}>{val}</div>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "rgba(255,255,255,0.5)", marginTop: 6, letterSpacing: 1, textTransform: "uppercase" }}>{label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section style={{ background: C.white, padding: "96px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 36px" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <SectionLabel>Why Steadfast</SectionLabel>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 600, color: C.text, lineHeight: 1.15 }}>Why People Trust Us</h2>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="trust-grid">
            {[
              ["One Point of Contact", "You deal with one person from start to finish. No runaround, no miscommunication. Your project manager knows every detail because they've been there every step."],
              ["Transparent Pricing", "We provide detailed, itemized quotes before any work begins. If something changes, you hear about it first. No surprise invoices, no hidden labour costs."],
              ["Quality Guarantee", "We use premium materials and licensed trades on every project. If something isn't right, we come back and fix it. Period. Your satisfaction is our reputation."],
            ].map(([title, desc], i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div style={{ background: C.bg, borderRadius: 16, padding: "32px 28px", border: `1px solid ${C.borderLight}`, height: "100%" }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: `${C.accent}15`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
                    <IcoCheck size={20} />
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 600, color: C.text, marginBottom: 10 }}>{title}</h3>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: C.textMid, lineHeight: 1.75 }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section style={{ background: C.bg, padding: "96px 0", borderTop: `1px solid ${C.borderLight}` }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 36px" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <SectionLabel>Testimonials</SectionLabel>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 600, color: C.text, lineHeight: 1.15 }}>Hear from Our Clients</h2>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="trust-grid">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div style={{ background: C.white, borderRadius: 16, padding: 28, border: `1px solid ${C.borderLight}`, height: "100%", display: "flex", flexDirection: "column" }}>
                  <IcoQuote size={32} />
                  <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: C.textMid, lineHeight: 1.75, margin: "16px 0 20px", flex: 1 }}>{t.text}</p>
                  <div style={{ display: "flex", gap: 3, marginBottom: 12 }}>{[...Array(t.rating)].map((_, j) => <IcoStar key={j} />)}</div>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: 15, fontWeight: 600, color: C.text }}>{t.name}</p>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: 13, color: C.textLight }}>{t.location} &bull; {t.project}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{ background: C.bgDark, padding: "96px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 36px", textAlign: "center" }}>
          <Reveal>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 4vw, 50px)", fontWeight: 600, color: "#fff", lineHeight: 1.1, marginBottom: 16 }}>Ready to get started?</h2>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 16, color: "rgba(255,255,255,0.6)", maxWidth: 460, margin: "0 auto 36px" }}>Book a free consultation and let's talk about bringing your vision to life.</p>
            <BtnPrimary onClick={() => router.push("/contact")}>Book Your Consultation <IcoArrow size={16} color="#fff" /></BtnPrimary>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
