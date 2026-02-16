import { Wallet, Trophy, HandCoins } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: <Wallet className="text-green-400" size={32} />,
      title: "Top Up",
      desc: "Fund your wallet instantly using Bank Transfer or USSD.",
    },
    {
      icon: <Trophy className="text-yellow-400" size={32} />,
      title: "Predict & Win",
      desc: "Back your university team. If they win, you win.",
    },
    {
      icon: <HandCoins className="text-purple-400" size={32} />,
      title: "Cash Out",
      desc: "Withdraw your winnings directly to your bank account.",
    },
  ];

  return (
    <section className="px-6 py-16 bg-zinc-900/30 border-y border-zinc-800/50">
      <div className="text-center mb-10">
        <h2 className="text-2xl font-space-grotesk font-bold text-white mb-2">
          How It Works
        </h2>
        <p className="text-zinc-400 text-sm">Simple. Fast. Secure.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {steps.map((step, i) => (
          <div
            key={i}
            className="flex items-start gap-4 p-4 rounded-2xl bg-zinc-900 border border-zinc-800/50 hover:border-green-500/20 transition-colors"
          >
            <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 shrink-0">
              {step.icon}
            </div>
            <div>
              <h3 className="text-lg font-bold text-zinc-100 mb-1">
                {step.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
