export default function ZapmailPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">
        Buy Secondary Domains & Mailboxes
      </span>
      <h1 className="mt-2 text-3xl font-extrabold text-white tracking-tight">
        Zapmail Domains & Emails
      </h1>
      <p className="mt-4 text-slate-400 leading-relaxed">
        Zapmail provides ready-to-use secondary email infrastructure with pre-warmed domains
        and mailboxes optimised for cold outreach deliverability.
      </p>
      <div className="mt-10 space-y-8">
        <section>
          <h2 className="text-lg font-bold text-white mb-3">Step 1 — Create a Zapmail account</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Visit <span className="text-blue-400 font-medium">zapmail.app</span> and sign up.
            Choose a plan that matches the number of sending domains you need.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-white mb-3">Step 2 — Order domains and mailboxes</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Zapmail handles domain registration, DNS configuration (SPF, DKIM, DMARC), and
            mailbox creation automatically. You will receive credentials within minutes.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-white mb-3">Step 3 — Import credentials into 360airo</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Export the CSV of SMTP credentials from Zapmail. Then go to{" "}
            <span className="text-blue-400">
              Channel Setup → Email account setup → Configure SMTP/IMAP Accounts (Bulk Upload Emails via CSV)
            </span>{" "}
            and upload the file to connect all accounts at once.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-white mb-3">Step 4 — Verify sending</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Send a test email from each new mailbox using{" "}
            <span className="text-blue-400">Campaign Settings → Send Test Email</span> in
            360airo to confirm deliverability before launching campaigns.
          </p>
        </section>
        <div className="p-4 rounded-xl border border-blue-500/20 bg-blue-500/5">
          <p className="text-blue-400 text-xs font-semibold uppercase tracking-wide mb-1">
            ℹ️ Note
          </p>
          <p className="text-slate-400 text-sm">
            Zapmail domains come pre-configured with forwarding to your primary inbox so you
            never miss a reply from prospects.
          </p>
        </div>
      </div>
    </div>
  );
}
