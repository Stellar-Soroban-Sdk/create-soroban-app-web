import JSZip from "jszip";
import { ProjectConfig } from "@/types";
import { generateProject } from "./generator";

export async function downloadZip(config: ProjectConfig): Promise<void> {
  const files = generateProject(config);
  const zip = new JSZip();
  for (const [path, content] of files) {
    zip.file(path, content);
  }
  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${config.projectName}.zip`;
  a.click();
  URL.revokeObjectURL(url);
}

export function getZipStats(config: ProjectConfig): { fileCount: number; estimatedSize: string } {
  const files = generateProject(config);
  const totalBytes = Array.from(files.values()).reduce((acc, c) => acc + c.length, 0);
  const kb = (totalBytes / 1024).toFixed(1);
  return { fileCount: files.size, estimatedSize: `${kb} KB` };
}
