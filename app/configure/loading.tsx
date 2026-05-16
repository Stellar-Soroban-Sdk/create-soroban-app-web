export default function Loading() {
  return (
    <main className="flex flex-col items-center px-4 py-12">
      <div className="w-full max-w-lg flex flex-col gap-6 animate-pulse">
        <div className="h-4 w-32 rounded" style={{ background: "var(--border)" }} />
        <div className="h-24 rounded-xl" style={{ background: "var(--surface)" }} />
        <div className="h-64 rounded-xl" style={{ background: "var(--surface)" }} />
      </div>
    </main>
  );
}
