import { ProjectConfig } from "@/types";
import { TEMPLATE_FILES } from "./templates";

function toPascalCase(str: string): string {
  return str
    .split(/[-_]/)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("");
}

function toSnakeCase(str: string): string {
  return str.replace(/-/g, "_");
}

function substitute(content: string, config: ProjectConfig): string {
  const contractName = toSnakeCase(config.projectName);
  const contractNamePascal = toPascalCase(config.projectName);
  return content
    .replace(/\{\{project_name\}\}/g, config.projectName)
    .replace(/\{\{contract_name\}\}/g, contractName)
    .replace(/\{\{contract_name_pascal\}\}/g, contractNamePascal)
    .replace(/\{\{author_name\}\}/g, config.authorName)
    .replace(/\{\{author_email\}\}/g, config.authorEmail)
    .replace(/\{\{network\}\}/g, config.network);
}

export function generateProject(config: ProjectConfig): Map<string, string> {
  const files = TEMPLATE_FILES[config.template];
  const result = new Map<string, string>();
  for (const [path, content] of Object.entries(files)) {
    result.set(`${config.projectName}/${path}`, substitute(content, config));
  }
  return result;
}
