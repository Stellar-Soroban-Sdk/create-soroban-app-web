"use client";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { ProjectConfig, TemplateId } from "@/types";
import { generateProject } from "@/lib/generator";
import FileTree from "@/components/FileTree";
import CodePreview from "@/components/CodePreview";
import DownloadButton from "@/components/DownloadButton";

function PreviewContent() {
  const params = useSearchParams();

  const config: ProjectConfig = {
    template: (params.get("template") ?? "basic-token") as TemplateId,
    projectName: params.get("projectName") ?? "my-soroban-contract",
    network: (params.get("network") ?? "testnet") as ProjectConfig["network"],
    authorName: params.get("authorName") ?? "",
    authorEmail: params.get("authorEmail") ?? "",
  };

  const files = useMemo(() => generateProject(config), [
    config.template,
    config.projectName,
    config.network,
    config.authorName,
    config.authorEmail,
  ]);

  const firstFile = files.keys().next().value as string;
  const [selectedFile, setSelectedFile] = useState<string>(firstFile);

  const configureParams = new URLSearchParams({ template: config.template });

  return (
    <main className="flex flex-col h-[calc(100vh-49px)]">
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-4 py-2.5 border-b shrink-0"
        style={{ borderColor: "var(--border)", background: "var(--surface)" }}
      >
        <a
          href={`/configure?${configureParams}`}
          className="text-sm flex items-center gap-1 transition-colors hover:text-white"
          style={{ color: "var(--muted)" }}
        >
          ← Back to configure
        </a>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium" style={{ color: "var(--text)" }}>
            {config.projectName}
          </span>
          <DownloadButton config={config} />
        </div>
      </div>

      {/* Split pane */}
      <div className="flex flex-col sm:flex-row flex-1 overflow-hidden">
        {/* File tree */}
        <div
          className="w-full sm:w-56 shrink-0 border-r border-b sm:border-b-0 overflow-y-auto"
          style={{ borderColor: "var(--border)", background: "var(--surface)" }}
        >
          <FileTree files={files} selectedFile={selectedFile} onSelect={setSelectedFile} />
        </div>

        {/* Code preview */}
        <div className="flex-1 overflow-hidden" style={{ background: "var(--bg)" }}>
          {selectedFile && files.has(selectedFile) ? (
            <CodePreview content={files.get(selectedFile)!} filePath={selectedFile} />
          ) : (
            <div className="flex items-center justify-center h-full text-sm" style={{ color: "var(--muted)" }}>
              Select a file to preview
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default function PreviewPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-screen text-sm" style={{ color: "var(--muted)" }}>
        Loading…
      </div>
    }>
      <PreviewContent />
    </Suspense>
  );
}
