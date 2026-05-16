import { redirect } from "next/navigation";
import { TemplateId } from "@/types";
import { getTemplate } from "@/lib/templates";
import ConfigForm from "@/components/ConfigForm";

interface Props {
  searchParams: { template?: string };
}

const TEMPLATE_COLORS: Record<string, string> = {
  "basic-token": "#58a6ff",
  escrow: "#3fb950",
  multisig: "#bc8cff",
};

export default function ConfigurePage({ searchParams }: Props) {
  const templateId = searchParams.template as TemplateId;
  if (!templateId || !["basic-token", "escrow", "multisig"].includes(templateId)) {
    redirect("/");
  }
  const template = getTemplate(templateId);
  const color = TEMPLATE_COLORS[templateId];

  return (
    <main className="flex flex-col items-center px-4 py-12 gap-8">
      <div className="w-full max-w-lg flex flex-col gap-8">
        {/* Back */}
        <a href="/" className="text-sm flex items-center gap-1 transition-colors hover:text-white" style={{ color: "var(--muted)" }}>
          ← Back to templates
        </a>

        {/* Template header */}
        <div
          className="rounded-xl p-5 border flex flex-col gap-2"
          style={{ background: "var(--surface)", borderColor: color }}
        >
          <h1 className="text-xl font-bold" style={{ color: "var(--text)" }}>
            Configure: {template.name}
          </h1>
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            {template.description}
          </p>
        </div>

        {/* Form */}
        <div
          className="rounded-xl p-6 border"
          style={{ background: "var(--surface)", borderColor: "var(--border)" }}
        >
          <ConfigForm templateId={templateId} />
        </div>
      </div>
    </main>
  );
}
