"use client";

import { C } from "../constants";
import { Reveal, SectionLabel } from "../components";

export default function PrivacyPage() {
  return (
    <div>
      <section style={{ background: C.bg, padding: "140px 0 60px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 36px" }}>
          <Reveal>
            <SectionLabel>Legal</SectionLabel>
            <h1 style={h1Style}>Privacy Policy</h1>
            <p style={subStyle}>Last updated: December 20, 2026</p>
          </Reveal>
        </div>
      </section>
      <section style={{ background: C.white, padding: "60px 0 100px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "0 36px" }}>
          <Reveal>
            <div>
              <Section title="1. Introduction">
                <p>Steadfast Renovation Inc. ("Steadfast," "we," "us," or "our") is committed to protecting the privacy of individuals who visit our website at steadfastrenovation.ca (the "Site") and who use our services. This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information in compliance with the Personal Information Protection and Electronic Documents Act (PIPEDA) and applicable Ontario privacy legislation.</p>
              </Section>

              <Section title="2. Information We Collect">
                <p><strong>Information you provide directly:</strong></p>
                <ul>
                  <li>Name, email address, phone number, and mailing address</li>
                  <li>Project location and details about your renovation needs</li>
                  <li>Budget range and timeline preferences</li>
                  <li>How you found us (referral source)</li>
                  <li>Preferred method of contact</li>
                  <li>Any additional information you include in your inquiry message</li>
                </ul>
                <p style={{ marginTop: 16 }}><strong>Information collected automatically:</strong></p>
                <ul>
                  <li>Browser type and version</li>
                  <li>Operating system</li>
                  <li>Pages visited on the Site and time spent</li>
                  <li>Referring website address</li>
                  <li>IP address (anonymized where possible)</li>
                </ul>
              </Section>

              <Section title="3. How We Use Your Information">
                <p>We use the personal information we collect for the following purposes:</p>
                <ul>
                  <li>To respond to your inquiries and communicate about potential projects</li>
                  <li>To provide renovation estimates and project proposals</li>
                  <li>To deliver and manage our renovation services</li>
                  <li>To send project updates and relevant communications</li>
                  <li>To process invoices and payments</li>
                  <li>To improve our website and services</li>
                  <li>To comply with legal obligations</li>
                </ul>
              </Section>

              <Section title="4. Consent">
                <p>By submitting your information through our contact form, you consent to the collection and use of your personal information as described in this Privacy Policy. You may withdraw your consent at any time by contacting us, subject to legal or contractual restrictions.</p>
              </Section>

              <Section title="5. Disclosure of Information">
                <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:</p>
                <ul>
                  <li><strong>Service providers:</strong> We use trusted third-party services (such as email and SMS providers) to facilitate communications. These providers are contractually obligated to protect your information.</li>
                  <li><strong>Legal requirements:</strong> We may disclose your information if required by law, regulation, or legal process.</li>
                  <li><strong>Business transfers:</strong> In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of the transaction.</li>
                </ul>
              </Section>

              <Section title="6. Data Storage and Security">
                <p>Your personal information is stored securely using industry-standard measures, including encryption in transit and at rest. We use Supabase, a secure cloud database platform, to store inquiry data. Our hosting provider (Vercel) maintains SOC 2 compliance.</p>
                <p>While we take reasonable measures to protect your information, no method of transmission over the Internet or electronic storage is 100% secure. We cannot guarantee absolute security.</p>
              </Section>

              <Section title="7. Data Retention">
                <p>We retain your personal information only as long as necessary to fulfill the purposes outlined in this Privacy Policy, or as required by law. Project-related records may be retained for a minimum of seven (7) years for tax and legal compliance purposes.</p>
              </Section>

              <Section title="8. Your Rights Under PIPEDA">
                <p>Under PIPEDA, you have the right to:</p>
                <ul>
                  <li>Access the personal information we hold about you</li>
                  <li>Request correction of inaccurate or incomplete information</li>
                  <li>Withdraw your consent (subject to legal or contractual restrictions)</li>
                  <li>File a complaint with the Office of the Privacy Commissioner of Canada</li>
                </ul>
                <p style={{ marginTop: 12 }}>To exercise any of these rights, please contact us using the information provided below.</p>
              </Section>

              <Section title="9. Cookies and Tracking">
                <p>The Site may use cookies and similar technologies to improve your browsing experience and analyze Site usage. You can control cookie settings through your browser preferences. Disabling cookies may affect certain features of the Site.</p>
                <p>We do not use cookies for advertising or cross-site tracking purposes.</p>
              </Section>

              <Section title="10. Third-Party Services">
                <p>Our Site uses the following third-party services:</p>
                <ul>
                  <li><strong>Vercel:</strong> Website hosting and delivery</li>
                  <li><strong>Supabase:</strong> Secure database storage for inquiries</li>
                  <li><strong>Twilio:</strong> SMS notifications for inquiry alerts</li>
                  <li><strong>Resend:</strong> Email delivery for auto-reply confirmations</li>
                </ul>
                <p style={{ marginTop: 12 }}>Each of these services has its own privacy policy governing the handling of data processed through their platforms.</p>
              </Section>

              <Section title="11. Children's Privacy">
                <p>Our Site and services are not directed at individuals under the age of 18. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us and we will take steps to delete it.</p>
              </Section>

              <Section title="12. Changes to This Policy">
                <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated "Last updated" date. We encourage you to review this policy periodically.</p>
              </Section>

              <Section title="13. Contact Us">
                <p>If you have questions about this Privacy Policy or wish to exercise your privacy rights, please contact:</p>
                <p style={{ marginTop: 12 }}><strong>Steadfast Renovation Inc.</strong></p>
                <ul>
                  <li>Email: steadfastrenovation@gmail.com</li>
                  <li>Phone: 416-834-5484</li>
                </ul>
                <p style={{ marginTop: 12 }}>You may also file a complaint with the Office of the Privacy Commissioner of Canada at <a href="https://www.priv.gc.ca" target="_blank" rel="noopener noreferrer" style={{ color: C.accent }}>www.priv.gc.ca</a>.</p>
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
