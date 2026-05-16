"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ProjectConfig, Network, TemplateId } from "@/types";
import NetworkSelector from "./NetworkSelector";

interface Props {
  templateId: TemplateId;
}

function toPascalCase(str: string): string {
  return str.split(/[-_]/).map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join("");
}

function toSnakeCase(str: string): string {
  return str.replace(/-/g, "_");
}

function validateName(v: string): string {
  if (!v) return "Required";
  if (!/^[a-z][a-z0-9-]*$/.test(v)) return "Lowercase letters, numbers, hyphens only (must start with a letter)";
  return "";
}

function validateEmail(v: string): string {
  if (!v) return "Required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Invalid email";
  return "";
}

export default function ConfigForm({ templateId }: Props) {
  const router = useRouter();
  const [config, setConfig] = useState<Omit<ProjectConfig, "template">>({
    projectName: "my-soroban-contract",
    network: "testnet",
    authorName: "",
    authorEmail: "",
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const errors = {
    projectName: validateName(config.projectName),
    authorName: config.authorName ? "" : "Required",
    authorEmail: validateEmail(config.authorEmail),
  };

  const isValid = !Object.values(errors).some(Boolean);

  function field(key: keyof typeof config) {
    return {
      value: config[key] as string,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setConfig((c) => ({ ...c, [key]: e.target.value })),
      onBlur: () => setTouched((t) => ({ ...t, [key]: true })),
    };
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({ projectName: true, authorName: true, authorEmail: true });
    if (!isValid) return;
    const params = new URLSearchParams({
      template: templateId,
      projectName: config.projectName,
      network: config.network,
      authorName: config.authorName,
      authorEmail: config.authorEmail,
    });
    router.push(`/preview?${params}`);
  }

  const contractName = toSnakeCase(config.projectName || "my_soroban_contract");
  const contractNamePascal = toPascalCase(config.projectName || "my-soroban-contract");

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* Project name */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium" style={{ color: "var(--text)" }}>
          Project name
        </label>
        <input
          {...field("projectName")}
          className="rounded-lg px-3 py-2 text-sm border outline-none focus:ring-1"
          style={{
            background: "var(--bg)",
            borderColor: touched.projectName && errors.projectName ? "#f85149" : "var(--border)",
            color: "var(--text)",
          }}
          placeholder="my-soroban-contract"
        />
        {touched.projectName && errors.projectName && (
          <span className="text-xs" style={{ color: "#f85149" }}>{errors.projectName}</span>
        )}
      </div>

      {/* Network */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium" style={{ color: "var(--text)" }}>
          Target network
        </label>
        <NetworkSelector
          value={config.network}
          onChange={(n: Network) => setConfig((c) => ({ ...c, network: n }))}
        />
      </div>

      {/* Author name */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium" style={{ color: "var(--text)" }}>
          Author name
        </label>
        <input
          {...field("authorName")}
          className="rounded-lg px-3 py-2 text-sm border outline-none"
          style={{
            background: "var(--bg)",
            borderColor: touched.authorName && errors.authorName ? "#f85149" : "var(--border)",
            color: "var(--text)",
          }}
          placeholder="Alice"
        />
        {touched.authorName && errors.authorName && (
          <span className="text-xs" style={{ color: "#f85149" }}>{errors.authorName}</span>
        )}
      </div>

      {/* Author email */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium" style={{ color: "var(--text)" }}>
          Author email
        </label>
        <input
          {...field("authorEmail")}
          type="email"
          className="rounded-lg px-3 py-2 text-sm border outline-none"
          style={{
            background: "var(--bg)",
            borderColor: touched.authorEmail && errors.authorEmail ? "#f85149" : "var(--border)",
            color: "var(--text)",
          }}
          placeholder="alice@example.com"
        />
        {touched.authorEmail && errors.authorEmail && (
          <span className="text-xs" style={{ color: "#f85149" }}>{errors.authorEmail}</span>
        )}
      </div>

      {/* Live preview */}
      <div
        className="rounded-lg p-4 text-xs font-mono flex flex-col gap-1 border"
        style={{ background: "var(--bg)", borderColor: "var(--border)", color: "var(--muted)" }}
      >
        <span className="text-xs font-sans font-medium mb-1" style={{ color: "var(--text)" }}>
          Variable preview
        </span>
        <span>
          <span style={{ color: "var(--accent)" }}>{"{{project_name}}"}</span>
          {" → "}
          <span style={{ color: "var(--green)" }}>{config.projectName || "…"}</span>
        </span>
        <span>
          <span style={{ color: "var(--accent)" }}>{"{{contract_name}}"}</span>
          {" → "}
          <span style={{ color: "var(--green)" }}>{contractName}</span>
        </span>
        <span>
          <span style={{ color: "var(--accent)" }}>{"{{contract_name_pascal}}"}</span>
          {" → "}
          <span style={{ color: "var(--green)" }}>{contractNamePascal}</span>
        </span>
        <span>
          <span style={{ color: "var(--accent)" }}>{"{{network}}"}</span>
          {" → "}
          <span style={{ color: "var(--green)" }}>{config.network}</span>
        </span>
      </div>

      <button
        type="submit"
        className="py-2.5 rounded-lg font-medium text-sm transition-opacity"
        style={{ background: "var(--accent)", color: "#0d1117", opacity: isValid ? 1 : 0.6 }}
      >
        Preview Project →
      </button>
    </form>
  );
}
