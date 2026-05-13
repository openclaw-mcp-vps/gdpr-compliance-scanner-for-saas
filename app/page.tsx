export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          GDPR Compliance
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Scan Your SaaS for{' '}
          <span className="text-[#58a6ff]">GDPR Violations</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-10 max-w-xl mx-auto">
          Automatically audit data handling, privacy policies, and consent flows. Get AI-powered violation reports with severity scores and step-by-step remediation checklists.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start Scanning — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required for trial. Cancel anytime.</p>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: '🔍', title: 'Deep API Audit', desc: 'Connects to your SaaS APIs to inspect data flows and storage practices.' },
            { icon: '⚠️', title: 'Violation Scoring', desc: 'Each issue is ranked by severity so you fix the riskiest gaps first.' },
            { icon: '✅', title: 'Remediation Steps', desc: 'Actionable checklists generated per violation to guide your dev team.' },
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited GDPR scans',
              'AI-powered violation analysis',
              'Severity scoring per issue',
              'Remediation checklists',
              'PDF & CSV report export',
              'Email alerts on new violations',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Which SaaS platforms are supported?',
              a: 'We support all major SaaS platforms with public APIs including Stripe, HubSpot, Intercom, Mailchimp, and more. Custom API integrations are available on request.',
            },
            {
              q: 'How accurate is the GDPR analysis?',
              a: 'Our AI is trained on the full GDPR regulation text and official guidance. Reports are reviewed against 99 GDPR articles and cover data minimization, consent, retention, and cross-border transfer rules.',
            },
            {
              q: 'Is my data safe during a scan?',
              a: 'Scans are read-only and we never store your customer data. Only metadata about data flows and policy text is analyzed. All processing is encrypted in transit and at rest.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} GDPR Compliance Scanner. Built for EU-serving SaaS teams.
      </footer>
    </main>
  )
}
