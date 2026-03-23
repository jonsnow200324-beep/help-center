export default function MaildosoPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">
        Buy Secondary Domains & Mailboxes
      </span>
      <h1 className="mt-2 text-3xl font-extrabold text-white tracking-tight">
        Maildoso Domains & Emails
      </h1>
      <p className="mt-4 text-slate-400 leading-relaxed">
        Maildoso is a managed service that lets you buy, configure, and warm up secondary
        domains and mailboxes specifically for cold email outreach — all in one place.
      </p>
      <div className="mt-10 space-y-8">
        <section>
          <h2 className="text-lg font-bold text-white mb-3">Step 1 — Sign up on Maildoso</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Go to <span className="text-blue-400 font-medium">maildoso.com</span> and create
            your account. Choose the number of domains and mailboxes you need based on your
            monthly sending volume.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-white mb-3">Step 2 — Purchase your domains</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Select domains that are variations of your primary brand such as get360airo.com
            or try360airo.com. Avoid exact matches of your primary domain.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-white mb-3">Step 3 — Configure DNS records</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Maildoso automatically sets up SPF, DKIM, and DMARC records for you. Verify
            all records are active before sending any emails from the new domains.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-white mb-3">Step 4 — Connect to 360airo</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Once your mailboxes are ready, go to{" "}
            <span className="text-blue-400">Channel Setup → Email account setup</span> in
            360airo and connect them using the SMTP/IMAP credentials provided by Maildoso.
          </p>
        </section>
        <div className="p-4 rounded-xl border border-yellow-500/20 bg-yellow-500/5">
          <p className="text-yellow-400 text-xs font-semibold uppercase tracking-wide mb-1">
            💡 Best Practice
          </p>
          <p className="text-slate-400 text-sm">
            Limit each mailbox to <strong className="text-white">30–50 emails/day</strong> and
            always warm up new domains for at least 2–3 weeks before running campaigns.
          </p>
        </div>
      </div>
    </div>
  );
}
