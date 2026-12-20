"use client";

import { useState } from "react";
import { C } from "../constants";
import { SERVICE_OPTIONS, AREA_OPTIONS, BUDGET_OPTIONS, TIMELINE_OPTIONS, HOW_FOUND_OPTIONS } from "../lib/crm";
import { Reveal, SectionLabel, IcoArrow, IcoPhone, IcoMail, IcoPin, IcoCheck } from "../components";

function TogglePill({ label, active, onClick }) {
  return (
    <button onClick={onClick} style={{ padding: "8px 18px", borderRadius: 6, border: `1px solid ${active ? C.accent : C.border}`, background: active ? C.accent : "transparent", color: active ? "#fff" : C.textMid, fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 500, cursor: "pointer", transition: "all 0.2s", whiteSpace: "nowrap" }}>{label}</button>
  );
}

const inputStyle = { width: "100%", padding: "14px 16px", borderRadius: 8, border: `1px solid ${C.border}`, fontFamily: "var(--font-body)", fontSize: 14, color: C.text, background: C.white, outline: "none", transition: "border-color 0.2s", boxSizing: "border-box" };
const labelStyle = { fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 500, color: C.text, marginBottom: 6, display: "block" };

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", location: "", howFound: "", preferredContact: [], services: [], areas: [], budget: "", timeline: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const toggle = (k, v) => setForm(p => ({ ...p, [k]: p[k].includes(v) ? p[k].filter(x => x !== v) : [...p[k], v] }));

  async function submit(e) {
    e.preventDefault();
    if (!form.name || !form.phone) { setErr("Name and phone are required."); return; }
    setSending(true); setErr("");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (!r.ok) throw new Error("API error");
      setSent(true);
    } catch {
      // fallback direct save
      try {
        const { saveLead } = await import("../lib/crm");
        await saveLead(form);
        setSent(true);
      } catch (e2) { setErr("Something went wrong. Please call us directly."); }
    }
    setSending(false);
  }

  if (sent) return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: C.bg, padding: "120px 36px" }}>
      <Reveal>
        <div style={{ textAlign: "center", maxWidth: 480 }}>
          <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#22c55e", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}><IcoCheck size={36} /></div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 600, color: C.text, marginBottom: 12 }}>Thank you!</h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 16, color: C.textMid, lineHeight: 1.7 }}>We've received your request. A member of our team will reach out within 24 hours to discuss your project.</p>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: C.textLight, marginTop: 16 }}>For urgent inquiries, call us at <a href="tel:+14168345484" style={{ color: C.accent, textDecoration: "none", fontWeight: 600 }}>(416) 834-5484</a></p>
        </div>
      </Reveal>
    </div>
  );

  return (
    <div>
      {/* ─── HERO ─── */}
      <section style={{ background: C.bgDark, padding: "160px 0 80px", textAlign: "center" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 36px" }}>
          <Reveal>
            <SectionLabel>Get in Touch</SectionLabel>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 600, color: "#fff", lineHeight: 1.1, marginBottom: 16 }}>Let's Talk About<br />Your Project</h1>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 17, color: "rgba(255,255,255,0.6)", maxWidth: 540, margin: "0 auto" }}>Fill out the form below and we'll get back to you within 24 hours. Free consultation, no obligations.</p>
          </Reveal>
        </div>
      </section>

      {/* ─── FORM SECTION ─── */}
      <section style={{ background: C.bg, padding: "80px 0 96px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 36px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 48, alignItems: "start" }} className="contact-grid">
            {/* Left info column */}
            <Reveal>
              <div style={{ position: "sticky", top: 100 }}>
                <div style={{ background: C.bgDark, borderRadius: 16, padding: 28, marginBottom: 20, color: "#fff" }}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 600, marginBottom: 16 }}>What happens next?</h3>
                  {["We review your project details", "Free phone consultation within 24 hrs", "In-home visit & detailed quote", "Project starts on your schedule"].map((step, i) => (
                    <div key={i} style={{ display: "flex", gap: 12, alignItems: "start", marginBottom: 14 }}>
                      <div style={{ width: 24, height: 24, borderRadius: "50%", background: C.accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                        <span style={{ fontFamily: "var(--font-display)", fontSize: 11, fontWeight: 700, color: "#fff" }}>{i + 1}</span>
                      </div>
                      <span style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "rgba(255,255,255,0.75)", lineHeight: 1.5 }}>{step}</span>
                    </div>
                  ))}
                </div>
                <div style={{ background: C.white, borderRadius: 16, padding: 24, border: `1px solid ${C.borderLight}` }}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, color: C.text, marginBottom: 16 }}>Or reach us directly</h3>
                  <a href="tel:+14168345484" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, textDecoration: "none", color: C.textMid, fontFamily: "var(--font-body)", fontSize: 14 }}><IcoPhone size={16} />(416) 834-5484</a>
                  <a href="mailto:steadfastrenovation@gmail.com" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, textDecoration: "none", color: C.textMid, fontFamily: "var(--font-body)", fontSize: 14 }}><IcoMail size={16} />steadfastrenovation@gmail.com</a>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, color: C.textMid, fontFamily: "var(--font-body)", fontSize: 14 }}><IcoPin size={16} />Serving the GTA & surrounding areas</div>
                </div>
              </div>
            </Reveal>

            {/* Right form */}
            <Reveal delay={0.1}>
              <form onSubmit={submit} style={{ background: C.white, borderRadius: 16, padding: "36px 32px", border: `1px solid ${C.borderLight}` }}>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 600, color: C.text, marginBottom: 4 }}>Request a Quote</h2>
                <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: C.textLight, marginBottom: 28 }}>All fields with * are required</p>

                {/* Row: Name / Phone */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                  <div><label style={labelStyle}>Full Name *</label><input style={inputStyle} value={form.name} onChange={e => set("name", e.target.value)} placeholder="John Smith" required /></div>
                  <div><label style={labelStyle}>Phone *</label><input style={inputStyle} type="tel" value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="(416) 000-0000" required /></div>
                </div>

                {/* Row: Email / Location */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                  <div><label style={labelStyle}>Email</label><input style={inputStyle} type="email" value={form.email} onChange={e => set("email", e.target.value)} placeholder="john@email.com" /></div>
                  <div><label style={labelStyle}>Location</label><input style={inputStyle} value={form.location} onChange={e => set("location", e.target.value)} placeholder="City or neighbourhood" /></div>
                </div>

                {/* How found */}
                <div style={{ marginBottom: 20 }}>
                  <label style={labelStyle}>How did you find us?</label>
                  <select style={{ ...inputStyle, cursor: "pointer", appearance: "auto" }} value={form.howFound} onChange={e => set("howFound", e.target.value)}>
                    <option value="">Select...</option>
                    {HOW_FOUND_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>

                {/* Preferred contact */}
                <div style={{ marginBottom: 20 }}>
                  <label style={labelStyle}>Preferred Contact Method</label>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {["Phone Call", "Text", "Email"].map(m => <TogglePill key={m} label={m} active={form.preferredContact.includes(m)} onClick={() => toggle("preferredContact", m)} />)}
                  </div>
                </div>

                {/* Services */}
                <div style={{ marginBottom: 20 }}>
                  <label style={labelStyle}>Services Needed</label>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {SERVICE_OPTIONS.map(s => <TogglePill key={s} label={s} active={form.services.includes(s)} onClick={() => toggle("services", s)} />)}
                  </div>
                </div>

                {/* Areas */}
                <div style={{ marginBottom: 20 }}>
                  <label style={labelStyle}>Areas of Your Home</label>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {AREA_OPTIONS.map(a => <TogglePill key={a} label={a} active={form.areas.includes(a)} onClick={() => toggle("areas", a)} />)}
                  </div>
                </div>

                {/* Row: Budget / Timeline */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
                  <div>
                    <label style={labelStyle}>Budget Range</label>
                    <select style={{ ...inputStyle, cursor: "pointer", appearance: "auto" }} value={form.budget} onChange={e => set("budget", e.target.value)}>
                      <option value="">Select...</option>
                      {BUDGET_OPTIONS.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Timeline</label>
                    <select style={{ ...inputStyle, cursor: "pointer", appearance: "auto" }} value={form.timeline} onChange={e => set("timeline", e.target.value)}>
                      <option value="">Select...</option>
                      {TIMELINE_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div style={{ marginBottom: 24 }}>
                  <label style={labelStyle}>Tell us about your project</label>
                  <textarea style={{ ...inputStyle, minHeight: 120, resize: "vertical" }} value={form.message} onChange={e => set("message", e.target.value)} placeholder="What are you looking to renovate? Any specific goals or ideas?" />
                </div>

                {err && <p style={{ color: "#ef4444", fontFamily: "var(--font-body)", fontSize: 13, marginBottom: 16 }}>{err}</p>}

                <button type="submit" disabled={sending} style={{ width: "100%", padding: "16px 24px", borderRadius: 8, border: "none", background: C.accent, color: "#fff", fontFamily: "var(--font-body)", fontSize: 15, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, transition: "all 0.25s", opacity: sending ? 0.6 : 1 }}
                  onMouseEnter={e => { if (!sending) e.currentTarget.style.background = C.accentDark; }}
                  onMouseLeave={e => e.currentTarget.style.background = C.accent}
                >{sending ? "Sending..." : "Submit Request"} {!sending && <IcoArrow size={15} color="#fff" />}</button>

                <p style={{ fontFamily: "var(--font-body)", fontSize: 12, color: C.textLight, textAlign: "center", marginTop: 14, lineHeight: 1.6 }}>
                  By submitting this form, you agree to our <a href="/terms" style={{ color: C.accent, textDecoration: "none" }}>Terms of Service</a> and <a href="/privacy" style={{ color: C.accent, textDecoration: "none" }}>Privacy Policy</a>.
                </p>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
