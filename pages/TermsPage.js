"use client";

import { C } from "../constants";
import { Reveal, SectionLabel } from "../components";

export default function TermsPage() {
  return (
    <div>
      <section style={{ background: C.bg, padding: "140px 0 60px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 36px" }}>
          <Reveal>
            <SectionLabel>Legal</SectionLabel>
            <h1 style={h1Style}>Terms of Service</h1>
            <p style={subStyle}>Last updated: December 20, 2026</p>
          </Reveal>
        </div>
      </section>
      <section style={{ background: C.white, padding: "60px 0 100px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "0 36px" }}>
          <Reveal>
            <div style={contentStyle}>
              <Section title="1. Agreement to Terms">
                <p>By accessing or using the website operated by Steadfast Renovation Inc. ("Steadfast," "we," "us," or "our") at steadfastrenovation.ca (the "Site"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree, please do not use the Site.</p>
              </Section>

              <Section title="2. Company Information">
                <p>Steadfast Renovation Inc. is a home renovation company registered and operating in the Province of Ontario, Canada. Our principal service area includes the Greater Toronto Area and surrounding regions.</p>
                <ul>
                  <li>HST Registration: 771520079RT0001</li>
                  <li>Email: steadfastrenovation@gmail.com</li>
                  <li>Phone: 416-834-5484</li>
                </ul>
              </Section>

              <Section title="3. Services">
                <p>Steadfast provides residential renovation services including, but not limited to, kitchen renovations, bathroom renovations, basement finishing, full home renovations, custom builds, and exterior work. All renovation services are subject to a separate written contract between Steadfast and the client.</p>
                <p>The Site is intended to provide general information about our services and to allow prospective clients to submit inquiries. Submitting an inquiry through the Site does not constitute a binding agreement for renovation services.</p>
              </Section>

              <Section title="4. Quotes and Estimates">
                <p>Any estimates or quotes provided through the Site, by phone, email, or in person are non-binding until a formal written contract is signed by both parties. Final pricing is subject to on-site assessment, project scope, material selections, and other factors.</p>
              </Section>

              <Section title="5. Use of the Site">
                <p>You agree to use the Site only for lawful purposes and in accordance with these Terms. You agree not to:</p>
                <ul>
                  <li>Use the Site in any way that violates any applicable federal, provincial, or local law</li>
                  <li>Attempt to gain unauthorized access to any part of the Site or its related systems</li>
                  <li>Transmit any material that is defamatory, obscene, or otherwise objectionable</li>
                  <li>Use the Site to distribute unsolicited commercial communications</li>
                  <li>Interfere with the proper working of the Site</li>
                </ul>
              </Section>

              <Section title="6. Intellectual Property">
                <p>All content on the Site, including but not limited to text, images, logos, graphics, photographs, and design elements, is the property of Steadfast Renovation Inc. or its licensors and is protected by Canadian and international copyright, trademark, and other intellectual property laws.</p>
                <p>You may not reproduce, distribute, modify, or create derivative works of any content on the Site without our prior written consent.</p>
              </Section>

              <Section title="7. User Submissions">
                <p>When you submit information through our contact form or other means on the Site, you grant Steadfast a non-exclusive right to use that information for the purpose of responding to your inquiry and providing our services. We will handle your personal information in accordance with our Privacy Policy.</p>
              </Section>

              <Section title="8. Third-Party Links">
                <p>The Site may contain links to third-party websites or services. These links are provided for convenience only. Steadfast does not endorse or assume responsibility for the content, privacy policies, or practices of any third-party websites.</p>
              </Section>

              <Section title="9. Disclaimer of Warranties">
                <p>The Site and its content are provided "as is" and "as available" without warranties of any kind, either express or implied. Steadfast does not warrant that the Site will be uninterrupted, error-free, or free of harmful components.</p>
                <p>Project photos and descriptions on the Site are for illustrative purposes. Actual results may vary based on project scope, materials, and site conditions.</p>
              </Section>

              <Section title="10. Limitation of Liability">
                <p>To the fullest extent permitted by Ontario and Canadian law, Steadfast Renovation Inc. shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Site or reliance on any information provided on the Site.</p>
              </Section>

              <Section title="11. Indemnification">
                <p>You agree to indemnify, defend, and hold harmless Steadfast Renovation Inc., its officers, directors, employees, and agents from any claims, liabilities, damages, losses, or expenses arising from your violation of these Terms or your use of the Site.</p>
              </Section>

              <Section title="12. Governing Law">
                <p>These Terms shall be governed by and construed in accordance with the laws of the Province of Ontario and the federal laws of Canada applicable therein, without regard to conflict of law principles. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts of Ontario.</p>
              </Section>

              <Section title="13. Changes to Terms">
                <p>We reserve the right to modify these Terms at any time. Changes will be effective when posted to the Site. Your continued use of the Site after changes are posted constitutes acceptance of the revised Terms.</p>
              </Section>

              <Section title="14. Consumer Protection">
                <p>Nothing in these Terms is intended to limit or exclude any rights you may have under the Ontario Consumer Protection Act, 2002, or any other applicable consumer protection legislation that cannot be waived or limited by contract.</p>
              </Section>

              <Section title="15. Contact">
                <p>If you have questions about these Terms, please contact us:</p>
                <ul>
                  <li>Email: steadfastrenovation@gmail.com</li>
                  <li>Phone: 416-834-5484</li>
                </ul>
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
const contentStyle = { "& ul": { paddingLeft: 24 } };
