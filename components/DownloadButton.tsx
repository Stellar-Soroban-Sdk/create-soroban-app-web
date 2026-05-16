"use client";
import { useState } from "react";
import { ProjectConfig } from "@/types";
import { downloadZip, getZipStats } from "@/lib/zip";

interface Props {
  config: ProjectConfig;
}

export default function DownloadButton({ config }: Props) {
  const [loading, setLoading] = useState(false);
  const { fileCount, estimatedSize } = getZipStats(config);

  async function handleDownload() {
    setLoading(true);
    try {
      await downloadZip(config);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-xs" style={{ color: "var(--muted)" }}>
        {fileCount} files · {estimatedSize}
      </span>
      <button
        onClick={handleDownload}
        disabled={loading}
        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-opacity"
        style={{ background: "var(--green)", color: "#0d1117", opacity: loading ? 0.7 : 1 }}
      >
        {loading ? "Generating…" : "⬇ Download .zip"}
      </button>
    </div>
  );
}
