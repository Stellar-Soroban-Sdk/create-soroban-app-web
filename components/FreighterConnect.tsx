"use client";
import { useState } from "react";
import { shortenAddress } from "@/lib/stellar";

export default function FreighterConnect() {
  const [address, setAddress] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function connect() {
    setLoading(true);
    setError(null);
    try {
      // @ts-ignore — freighter-api is injected by the browser extension
      const { isConnected } = await window.freighter?.isConnected?.();
      if (!isConnected) {
        setError("Freighter not installed");
        return;
      }
      // @ts-ignore
      const { address: addr } = await window.freighter.getAddress();
      setAddress(addr);
    } catch {
      setError("Connection failed");
    } finally {
      setLoading(false);
    }
  }

  if (address) {
    return (
      <div
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs"
        style={{ borderColor: "var(--border)", color: "var(--green)" }}
      >
        <span className="w-2 h-2 rounded-full inline-block" style={{ background: "var(--green)" }} />
        {shortenAddress(address)}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      <button
        onClick={connect}
        disabled={loading}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs transition-colors hover:border-blue-400"
        style={{ borderColor: "var(--border)", color: "var(--muted)" }}
      >
        {loading ? "Connecting…" : "🔗 Connect Freighter"}
      </button>
      {error && <span className="text-xs" style={{ color: "#f85149" }}>{error}</span>}
    </div>
  );
}
