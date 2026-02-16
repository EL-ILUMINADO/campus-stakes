import { Card, CardContent } from "@/components/ui/card";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service - The Pot",
  description: "Terms and conditions for using The Pot betting platform",
};

export default function TermsPage() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold">Terms of Service</h1>
        <p className="text-zinc-400">Last updated: February 16, 2026</p>
      </div>

      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="pt-6 space-y-6 text-zinc-300">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using The Pot (&quot;the Platform&quot;), you
              accept and agree to be bound by these Terms of Service. If you do
              not agree to these terms, please do not use the Platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">
              2. Pari-Mutuel Betting System
            </h2>
            <div className="space-y-3">
              <p>
                The Pot operates on a{" "}
                <strong>pari-mutuel betting system</strong>. This means:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>
                  All stakes for a match are pooled together into a single pot
                </li>
                <li>
                  Winners share the pot proportionally based on their stakes
                </li>
                <li>The Platform does not act as a bookmaker or set odds</li>
                <li>
                  Your potential winnings depend on the total amount bet and the
                  distribution between teams
                </li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Platform Fee</h2>
            <p>
              The Platform charges a <strong>5% fee</strong> on the total pot
              before distributing winnings. This fee is used to maintain and
              improve the Platform. In the event of a refund scenario (where all
              bets are on the winning team), the platform fee is waived.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Refund Policy</h2>
            <div className="space-y-3">
              <p>
                <strong>Standard Refund Scenario:</strong> If everyone bets on
                the winning team and there are no losing bets, all users will
                receive a full refund of their stakes (platform fee waived).
              </p>
              <p>
                <strong>Match Cancellation:</strong> If a match is cancelled
                before completion, all bets will be refunded in full.
              </p>
              <p>
                <strong>No Partial Refunds:</strong> Once a match has been
                settled, payouts are final and cannot be reversed.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">
              5. Account Responsibilities
            </h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>You must be 18 years or older to use the Platform</li>
              <li>
                You are responsible for maintaining the security of your account
              </li>
              <li>You must provide accurate and truthful information</li>
              <li>One account per person - multiple accounts are prohibited</li>
              <li>You are responsible for all activity on your account</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">
              6. Prohibited Activities
            </h2>
            <p>The following activities are strictly prohibited:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Match-fixing or collusion with other users</li>
              <li>Using bots or automated systems to place bets</li>
              <li>Exploiting bugs or vulnerabilities in the Platform</li>
              <li>Creating multiple accounts to manipulate betting pools</li>
              <li>Money laundering or fraudulent financial activity</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">
              7. Account Suspension and Banning
            </h2>
            <div className="space-y-3">
              <p>
                The Platform reserves the right to suspend or ban accounts for
                violations of these Terms:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>
                  <strong>Suspended Accounts:</strong> Can only withdraw
                  existing balance. Cannot deposit or place bets.
                </li>
                <li>
                  <strong>Banned Accounts:</strong> Cannot deposit, withdraw, or
                  place bets. All access is revoked.
                </li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Wallet and Payments</h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>All transactions are in Nigerian Naira (₦)</li>
              <li>Minimum bet amount is ₦500</li>
              <li>Withdrawals may take up to 48 hours to process</li>
              <li>
                The Platform is not responsible for third-party payment
                processor delays
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">
              9. Limitation of Liability
            </h2>
            <p>
              The Platform is provided &quot;as is&quot; without warranties of
              any kind. We are not liable for:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Loss of funds due to user error or negligence</li>
              <li>Technical issues or downtime</li>
              <li>Disputes between users</li>
              <li>Changes in match schedules or results</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. Continued
              use of the Platform after changes constitutes acceptance of the
              new Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">11. Contact</h2>
            <p>
              For questions about these Terms, please contact us at{" "}
              <a
                href="mailto:support@thepot.ng"
                className="text-orange-500 hover:underline"
              >
                support@thepot.ng
              </a>
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
