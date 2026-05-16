"use client";
import { Network } from "@/types";

interface Props {
  value: Network;
  onChange: (n: Network) => void;
}

const NETWORKS: { id: Network; label: string; color: string }[] = [
  { id: "testnet", label: "Testnet", color: "#58a6ff" },
  { id: "futurenet", label: "Futurenet", color: "#bc8cff" },
  { id: "mainnet", label: "Mainnet", color: "#3fb950" },
];

export default function NetworkSelector({ value, onChange }: Props) {
  return (
    <div className="flex rounded-lg overflow-hidden border" style={{ borderColor: "var(--border)" }}>
      {NETWORKS.map((n) => (
        <button
          key={n.id}
          type="button"
          onClick={() => onChange(n.id)}
          className="flex-1 py-2 text-sm font-medium transition-colors"
          style={{
            background: value === n.id ? n.color : "var(--surface)",
            color: value === n.id ? "#0d1117" : "var(--muted)",
            borderRight: n.id !== "mainnet" ? `1px solid var(--border)` : "none",
          }}
        >
          {n.label}
        </button>
      ))}
    </div>
  );
}
