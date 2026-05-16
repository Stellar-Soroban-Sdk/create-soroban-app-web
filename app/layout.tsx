import type { Metadata } from "next";
import FreighterConnect from "@/components/FreighterConnect";
import "highlight.js/styles/github-dark.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "create-soroban-app | Soroban Project Generator",
  description: "Scaffold your Soroban smart contract project in seconds — no CLI required.",
  openGraph: {
    title: "create-soroban-app",
    description: "Scaffold your Soroban smart contract project in seconds.",
    url: "https://create-soroban-app.vercel.app",
    siteName: "create-soroban-app",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "create-soroban-app",
    description: "Scaffold your Soroban smart contract project in seconds.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen" style={{ background: "var(--bg)", color: "var(--text)" }}>
        <nav
          className="border-b px-6 py-3 flex items-center justify-between"
          style={{ borderColor: "var(--border)", background: "var(--surface)" }}
        >
          <a href="/" className="flex items-center gap-2 font-semibold text-sm" style={{ color: "var(--text)" }}>
            <span className="text-lg">⬡</span>
            <span>create-soroban-app</span>
          </a>
          <div className="flex items-center gap-4 text-sm" style={{ color: "var(--muted)" }}>
            <a
              href="https://github.com/Stellar-Soroban-Sdk/create-soroban-app-web"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://developers.stellar.org/docs/smart-contracts"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Docs
            </a>
            <FreighterConnect />
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
