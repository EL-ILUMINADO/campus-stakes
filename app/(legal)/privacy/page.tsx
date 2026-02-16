import { Card, CardContent } from "@/components/ui/card";
import { Shield } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - The Pot",
  description: "How we collect, use, and protect your personal information",
};

export default function PrivacyPage() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <Shield className="w-10 h-10 text-orange-500" />
          <h1 className="text-4xl md:text-5xl font-bold">Privacy Policy</h1>
        </div>
        <p className="text-zinc-400">Last updated: February 16, 2026</p>
      </div>

      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="pt-6 space-y-6 text-zinc-300">
          <section>
            <h2 className="text-2xl font-bold mb-4">
              1. Information We Collect
            </h2>
            <div className="space-y-3">
              <p>
                <strong>Account Information:</strong>
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Email address</li>
                <li>Name (first and last)</li>
                <li>Account creation date</li>
              </ul>

              <p className="mt-4">
                <strong>Transaction Data:</strong>
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Betting history and amounts</li>
                <li>Wallet balance and transactions</li>
                <li>Deposit and withdrawal records</li>
              </ul>

              <p className="mt-4">
                <strong>Usage Data:</strong>
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>IP address and device information</li>
                <li>Browser type and version</li>
                <li>Pages visited and time spent on the Platform</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">
              2. How We Use Your Information
            </h2>
            <p>We use your information to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Provide and maintain the betting platform</li>
              <li>Process your bets and financial transactions</li>
              <li>Verify your identity and prevent fraud</li>
              <li>Send you important updates about your account</li>
              <li>Improve our services and user experience</li>
              <li>Comply with legal and regulatory requirements</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Data Security</h2>
            <p>
              We implement industry-standard security measures to protect your
              personal information:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Encrypted data transmission (SSL/TLS)</li>
              <li>Secure database storage</li>
              <li>Regular security audits and updates</li>
              <li>Access controls and authentication</li>
              <li>Monitoring for suspicious activity</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Data Sharing</h2>
            <p>
              We do not sell your personal information. We may share your data
              with:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Payment Processors:</strong> To process deposits and
                withdrawals
              </li>
              <li>
                <strong>Authentication Providers:</strong> For secure login
                (Kinde)
              </li>
              <li>
                <strong>Legal Authorities:</strong> When required by law or to
                prevent fraud
              </li>
              <li>
                <strong>Service Providers:</strong> Who help us operate the
                Platform (under strict confidentiality agreements)
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Cookies and Tracking</h2>
            <p>We use cookies and similar technologies to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Keep you logged in</li>
              <li>Remember your preferences</li>
              <li>Analyze platform usage and performance</li>
              <li>Prevent fraud and abuse</li>
            </ul>
            <p className="mt-3">
              You can control cookies through your browser settings, but some
              features may not work properly if cookies are disabled.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Access:</strong> Request a copy of your personal data
              </li>
              <li>
                <strong>Correction:</strong> Update or correct inaccurate
                information
              </li>
              <li>
                <strong>Deletion:</strong> Request deletion of your account and
                data (subject to legal retention requirements)
              </li>
              <li>
                <strong>Portability:</strong> Receive your data in a
                machine-readable format
              </li>
              <li>
                <strong>Objection:</strong> Object to certain data processing
                activities
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Data Retention</h2>
            <p>
              We retain your personal information for as long as your account is
              active or as needed to provide services. After account deletion,
              we may retain certain data for:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                Legal compliance (e.g., tax records, anti-money laundering)
              </li>
              <li>Fraud prevention and security</li>
              <li>Resolving disputes</li>
            </ul>
            <p className="mt-3">
              Transaction records are typically retained for 7 years as required
              by Nigerian law.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">
              8. Children&apos;s Privacy
            </h2>
            <p>
              The Platform is not intended for users under 18 years of age. We
              do not knowingly collect personal information from children. If
              you believe a child has provided us with personal information,
              please contact us immediately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">
              9. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. We will
              notify you of significant changes by email or through a prominent
              notice on the Platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy or how we handle
              your data, please contact us at:
            </p>
            <p className="mt-2">
              Email:{" "}
              <a
                href="mailto:privacy@thepot.ng"
                className="text-orange-500 hover:underline"
              >
                privacy@thepot.ng
              </a>
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
