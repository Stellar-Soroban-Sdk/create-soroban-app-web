"use client";
import { useState } from "react";

interface Props {
  files: Map<string, string>;
  selectedFile: string | null;
  onSelect: (path: string) => void;
}

interface TreeNode {
  name: string;
  path: string;
  children: Map<string, TreeNode>;
  isFile: boolean;
}

function buildTree(files: Map<string, string>): TreeNode {
  const root: TreeNode = { name: "", path: "", children: new Map(), isFile: false };
  for (const path of files.keys()) {
    const parts = path.split("/");
    let node = root;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const isFile = i === parts.length - 1;
      if (!node.children.has(part)) {
        node.children.set(part, {
          name: part,
          path: parts.slice(0, i + 1).join("/"),
          children: new Map(),
          isFile,
        });
      }
      node = node.children.get(part)!;
    }
  }
  return root;
}

function getFileIcon(name: string): string {
  if (name.endsWith(".rs")) return "🦀";
  if (name.endsWith(".toml")) return "⚙️";
  if (name.endsWith(".md")) return "📄";
  if (name.endsWith(".gitignore")) return "🙈";
  return "📄";
}

function TreeNodeView({
  node,
  selectedFile,
  onSelect,
  depth,
}: {
  node: TreeNode;
  selectedFile: string | null;
  onSelect: (path: string) => void;
  depth: number;
}) {
  const [open, setOpen] = useState(true);

  if (node.isFile) {
    const isSelected = selectedFile === node.path;
    return (
      <button
        onClick={() => onSelect(node.path)}
        className="w-full text-left flex items-center gap-1.5 py-0.5 px-2 rounded text-sm transition-colors"
        style={{
          paddingLeft: `${depth * 12 + 8}px`,
          background: isSelected ? "rgba(88,166,255,0.15)" : "transparent",
          color: isSelected ? "var(--accent)" : "var(--muted)",
        }}
      >
        <span className="text-xs">{getFileIcon(node.name)}</span>
        <span>{node.name}</span>
      </button>
    );
  }

  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left flex items-center gap-1.5 py-0.5 px-2 rounded text-sm transition-colors hover:text-white"
        style={{ paddingLeft: `${depth * 12 + 8}px`, color: "var(--text)" }}
      >
        <span className="text-xs">{open ? "▾" : "▸"}</span>
        <span className="text-xs">📁</span>
        <span className="font-medium">{node.name}</span>
      </button>
      {open && (
        <div>
          {Array.from(node.children.values()).map((child) => (
            <TreeNodeView
              key={child.path}
              node={child}
              selectedFile={selectedFile}
              onSelect={onSelect}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function FileTree({ files, selectedFile, onSelect }: Props) {
  const tree = buildTree(files);
  return (
    <div className="flex flex-col gap-0.5 py-2">
      {Array.from(tree.children.values()).map((node) => (
        <TreeNodeView key={node.path} node={node} selectedFile={selectedFile} onSelect={onSelect} depth={0} />
      ))}
    </div>
  );
}
