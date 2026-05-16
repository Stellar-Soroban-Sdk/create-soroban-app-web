export type Network = "testnet" | "futurenet" | "mainnet";

export type TemplateId = "basic-token" | "escrow" | "multisig";

export interface Template {
  id: TemplateId;
  name: string;
  description: string;
  features: string[];
}

export interface ProjectConfig {
  template: TemplateId;
  projectName: string;
  network: Network;
  authorName: string;
  authorEmail: string;
}
