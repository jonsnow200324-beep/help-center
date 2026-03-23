export default function ActivateAIWarmupAgentPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">
        Buy Secondary Domains & Mailboxes
      </span>
      <h1 className="mt-2 text-3xl font-extrabold text-white tracking-tight">
        Activate AI Warmup Agent
      </h1>
      <p className="mt-4 text-slate-400 leading-relaxed">
        The AI Warmup Agent automatically sends and receives human-like emails between your
        mailboxes and a network of warm inboxes, building your sender reputation before you
        start cold outreach.
      </p>
      <div className="mt-10 space-y-8">
        <section>
          <h2 className="text-lg font-bold text-white mb-3">Step 1 — Connect your email accounts</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Before activating warmup, make sure your mailboxes are connected in{" "}
            <span className="text-blue-400">Channel Setup → Email account setup</span>.
            The warmup agent works with any connected SMTP account.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-white mb-3">Step 2 — Enable the AI Warmup Agent</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Navigate to <span className="text-blue-400">Email Accounts</span> in your 360airo
            dashboard. Click on the mailbox you want to warm up, then toggle{" "}
            <strong className="text-white">Enable AI Warmup</strong> to ON.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-white mb-3">Step 3 — Set warmup parameters</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Configure how many warmup emails to send per day (start with 5–10), the ramp-up
            schedule, and the reply rate target. The AI agent adjusts automatically over time.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-white mb-3">Step 4 — Monitor your reputation score</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Track your inbox placement and reputation score in the{" "}
            <span className="text-blue-400">Reports</span> section. Wait until your score is{" "}
            <span className="text-green-400 font-semibold">above 85</span> before launching
            cold email campaigns.
          </p>
        </section>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Recommended warmup period", value: "3–4 weeks" },
            { label: "Starting daily volume",     value: "5–10 emails" },
            { label: "Target reputation score",   value: "85+" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-4 rounded-xl border border-slate-800 bg-slate-900 text-center"
            >
              <p className="text-xl font-extrabold text-blue-400">{stat.value}</p>
              <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="p-4 rounded-xl border border-green-500/20 bg-green-500/5">
          <p className="text-green-400 text-xs font-semibold uppercase tracking-wide mb-1">
            ✅ Best Practice
          </p>
          <p className="text-slate-400 text-sm">
            Keep the AI Warmup Agent running{" "}
            <strong className="text-white">even after</strong> you start campaigns. This
            maintains your sender reputation continuously.
          </p>
        </div>
      </div>
    </div>
  );
}
