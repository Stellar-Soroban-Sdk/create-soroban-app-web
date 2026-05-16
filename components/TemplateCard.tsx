"use client";
import { useRouter } from "next/navigation";
import { Template } from "@/types";

interface Props {
  template: Template;
  selected?: boolean;
}

const ICONS: Record<string, string> = {
  "basic-token": "🪙",
  escrow: "🔒",
  multisig: "🔑",
};

const COLORS: Record<string, string> = {
  "basic-token": "#58a6ff",
  escrow: "#3fb950",
  multisig: "#bc8cff",
};

export default function TemplateCard({ template, selected }: Props) {
  const router = useRouter();
  const color = COLORS[template.id];

  return (
    <div
      className="rounded-xl p-6 flex flex-col gap-4 border transition-all cursor-pointer hover:scale-[1.02] hover:shadow-lg"
      style={{
        background: "var(--surface)",
        borderColor: selected ? color : "var(--border)",
        boxShadow: selected ? `0 0 0 1px ${color}` : "none",
      }}
      onClick={() => router.push(`/configure?template=${template.id}`)}
    >
      <div className="flex items-center gap-3">
        <span className="text-3xl">{ICONS[template.id]}</span>
        <h3 className="text-lg font-semibold" style={{ color: "var(--text)" }}>
          {template.name}
        </h3>
      </div>
      <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        {template.description}
      </p>
      <ul className="flex flex-col gap-1">
        {template.features.map((f) => (
          <li key={f} className="text-sm flex items-center gap-2" style={{ color: "var(--muted)" }}>
            <span style={{ color }}>✓</span>
            {f}
          </li>
        ))}
      </ul>
      <button
        className="mt-auto w-full py-2 rounded-lg text-sm font-medium transition-colors"
        style={{ background: color, color: "#0d1117" }}
        onClick={(e) => {
          e.stopPropagation();
          router.push(`/configure?template=${template.id}`);
        }}
      >
        Select →
      </button>
    </div>
  );
}
