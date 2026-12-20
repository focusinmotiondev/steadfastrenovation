"use client";

import { C } from "../constants";
import { Reveal, SectionLabel } from "../components";

export default function AccessibilityPage() {
  return (
    <div>
      <section style={{ background: C.bg, padding: "140px 0 60px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 36px" }}>
          <Reveal>
            <SectionLabel>Legal</SectionLabel>
            <h1 style={h1Style}>Accessibility</h1>
            <p style={subStyle}>Last updated: December 20, 2026</p>
          </Reveal>
        </div>
      </section>
      <section style={{ background: C.white, padding: "60px 0 100px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "0 36px" }}>
          <Reveal>
            <div>
              <Section title="Our Commitment">
                <p>Steadfast Renovation Inc. is committed to providing an accessible website and services in compliance with the Accessibility for Ontarians with Disabilities Act, 2005 (AODA) and the Integrated Accessibility Standards Regulation (Ontario Regulation 191/11).</p>
                <p>We strive to ensure that our website meets or exceeds the requirements of the Web Content Accessibility Guidelines (WCAG) 2.0 Level AA.</p>
              </Section>

              <Section title="Accessible Customer Service">
                <p>We are committed to providing accessible customer service to people with disabilities. This means we will provide services in a manner that respects the dignity and independence of people with disabilities.</p>
                <p>We welcome and accommodate people who use assistive devices. We will also communicate with people with disabilities in ways that take into account their disability.</p>
              </Section>

              <Section title="Website Accessibility Features">
                <p>We have implemented the following measures to ensure our website is accessible:</p>
                <ul>
                  <li>Semantic HTML structure for screen reader compatibility</li>
                  <li>Keyboard-navigable menus and interactive elements</li>
                  <li>Sufficient color contrast ratios for text and backgrounds</li>
                  <li>Descriptive alt text for images</li>
                  <li>Responsive design that adapts to different screen sizes and devices</li>
                  <li>Clear, readable fonts and typography</li>
                  <li>Focus indicators for interactive elements</li>
                </ul>
              </Section>

              <Section title="Alternative Formats">
                <p>If you require information from our website in an alternative format (such as large print, audio, or braille), please contact us and we will work with you to provide the information in a format that meets your needs.</p>
              </Section>

              <Section title="Feedback Process">
                <p>We welcome your feedback on the accessibility of our website and services. If you experience any accessibility barriers or have suggestions for improvement, please contact us:</p>
                <ul>
                  <li>Email: steadfastrenovation@gmail.com</li>
                  <li>Phone: 416-834-5484</li>
                </ul>
                <p style={{ marginTop: 12 }}>We will respond to accessibility feedback within five (5) business days and will work to resolve any issues as quickly as possible.</p>
              </Section>

              <Section title="Training">
                <p>Steadfast Renovation Inc. provides training to employees, volunteers, and other staff members on Ontario's accessibility laws and on the Ontario Human Rights Code as it relates to people with disabilities.</p>
              </Section>

              <Section title="Modifications to This Statement">
                <p>We may update this Accessibility Statement from time to time. Any changes will be posted on this page with an updated date. If significant changes are made, we will provide notice through our website.</p>
              </Section>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 36 }}>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 600, color: C.text, marginBottom: 14 }}>{title}</h2>
      <div style={{ fontFamily: "var(--font-body)", fontSize: 15, color: C.textMid, lineHeight: 1.85 }}>{children}</div>
    </div>
  );
}

const h1Style = { fontFamily: "var(--font-display)", fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 600, color: C.text, marginBottom: 10 };
const subStyle = { fontFamily: "var(--font-body)", fontSize: 15, color: C.textLight };
