import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center px-4">
      <span className="text-6xl">⬡</span>
      <h1 className="text-2xl font-bold" style={{ color: "var(--text)" }}>
        404 — Page not found
      </h1>
      <p className="text-sm" style={{ color: "var(--muted)" }}>
        This page doesn&apos;t exist. Head back to pick a template.
      </p>
      <Link
        href="/"
        className="px-4 py-2 rounded-lg text-sm font-medium"
        style={{ background: "var(--accent)", color: "#0d1117" }}
      >
        ← Back to home
      </Link>
    </main>
  );
}
