import TemplateCard from "@/components/TemplateCard";
import { TEMPLATES } from "@/lib/templates";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center px-4 py-16 gap-20">
      {/* Hero */}
      <section className="flex flex-col items-center gap-6 text-center max-w-2xl">
        <div
          className="text-xs font-medium px-3 py-1 rounded-full border"
          style={{ borderColor: "var(--border)", color: "var(--accent)" }}
        >
          Stellar · Soroban Smart Contracts
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold leading-tight" style={{ color: "var(--text)" }}>
          Scaffold your Soroban project{" "}
          <span style={{ color: "var(--accent)" }}>in seconds</span>
        </h1>
        <p className="text-lg" style={{ color: "var(--muted)" }}>
          Pick a template, configure your project, and download a production-ready Soroban smart contract — no CLI required.
        </p>
        <div
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg border text-sm font-mono"
          style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--muted)" }}
        >
          <span style={{ color: "var(--muted)" }}>Or use the CLI:</span>
          <code style={{ color: "var(--green)" }}>npx create-soroban-app</code>
        </div>
      </section>

      {/* Template cards */}
      <section className="w-full max-w-5xl flex flex-col gap-6">
        <h2 className="text-xl font-semibold text-center" style={{ color: "var(--text)" }}>
          Choose a template
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {TEMPLATES.map((t) => (
            <TemplateCard key={t.id} template={t} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="w-full max-w-3xl flex flex-col gap-8">
        <h2 className="text-xl font-semibold text-center" style={{ color: "var(--text)" }}>
          How it works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { step: "1", title: "Pick a template", desc: "Choose from Basic Token, Escrow, or Multisig.", icon: "🎯" },
            { step: "2", title: "Configure", desc: "Set your project name, network, and author info.", icon: "⚙️" },
            { step: "3", title: "Download", desc: "Get a ready-to-build zip with all files substituted.", icon: "⬇️" },
          ].map(({ step, title, desc, icon }) => (
            <div
              key={step}
              className="flex flex-col items-center gap-3 text-center p-6 rounded-xl border"
              style={{ background: "var(--surface)", borderColor: "var(--border)" }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold"
                style={{ background: "rgba(88,166,255,0.15)", color: "var(--accent)" }}
              >
                {step}
              </div>
              <span className="text-2xl">{icon}</span>
              <h3 className="font-semibold" style={{ color: "var(--text)" }}>{title}</h3>
              <p className="text-sm" style={{ color: "var(--muted)" }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer links */}
      <footer className="text-xs flex gap-6" style={{ color: "var(--muted)" }}>
        <a href="https://github.com/Stellar-Soroban-Sdk/create-soroban-app" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
          CLI repo
        </a>
        <a href="https://github.com/Stellar-Soroban-Sdk/create-soroban-app-contracts" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
          Contracts repo
        </a>
        <a href="https://developers.stellar.org/docs/smart-contracts" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
          Soroban docs
        </a>
      </footer>
    </main>
  );
}
