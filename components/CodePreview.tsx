"use client";
import { useEffect, useRef } from "react";

interface Props {
  content: string;
  filePath: string;
}

function detectLanguage(path: string): string {
  if (path.endsWith(".rs")) return "rust";
  if (path.endsWith(".toml")) return "toml";
  if (path.endsWith(".md")) return "markdown";
  if (path.endsWith(".json")) return "json";
  if (path.endsWith(".ts") || path.endsWith(".tsx")) return "typescript";
  if (path.endsWith(".js")) return "javascript";
  if (path.endsWith(".sh")) return "bash";
  return "plaintext";
}

export default function CodePreview({ content, filePath }: Props) {
  const ref = useRef<HTMLElement>(null);
  const lang = detectLanguage(filePath);

  useEffect(() => {
    if (!ref.current) return;
    import("highlight.js").then((hljs) => {
      const mod = hljs.default;
      if (ref.current) {
        ref.current.textContent = content;
        ref.current.className = `language-${lang}`;
        mod.highlightElement(ref.current);
      }
    });
  }, [content, lang]);

  return (
    <div className="h-full flex flex-col">
      <div
        className="flex items-center gap-2 px-4 py-2 border-b text-xs"
        style={{ borderColor: "var(--border)", color: "var(--muted)" }}
      >
        <span>{filePath}</span>
        <span className="ml-auto">{lang}</span>
      </div>
      <div className="flex-1 overflow-auto p-4">
        <pre className="text-sm leading-relaxed m-0">
          <code ref={ref} />
        </pre>
      </div>
    </div>
  );
}
