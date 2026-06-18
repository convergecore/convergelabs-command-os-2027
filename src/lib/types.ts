export type NavId = "pulse" | "sell" | "ship" | "stock" | "growth" | "intel" | "admin";

export type Tone = "success" | "warning" | "danger" | "info" | "neutral" | "accent";

export type LeadQueue = "Agir agora" | "Em curso" | "Follow-up";

export interface Lead {
  id: string;
  name: string;
  handle: string;
  lastMessage: string;
  waitingMinutes: number;
  temperature: number;
  reason: string;
  queue: LeadQueue;
  owner: string;
  suggestedReply: string;
}

export type CttStage = "Novo" | "Validar" | "Embalar" | "Etiquetar" | "Postado" | "Entregue";

export interface Order {
  id: string;
  customer: string;
  city: string;
  total: number;
  stage: CttStage;
  risk: number;
  addressValid: boolean;
  tracking: string;
  eta: string;
}

export type StockDecision = "Escalar" | "Manter" | "Pausar";

export interface Sku {
  sku: string;
  name: string;
  category: string;
  stock: number;
  minimum: number;
  daysOfStock: number;
  unitCost: number;
  price: number;
  unitsSold: number;
  revenue: number;
  profit: number;
  decision: StockDecision;
}

export interface Campaign {
  id: string;
  name: string;
  status: "Ativa" | "Observação" | "Pausada";
  spend: number;
  conversations: number;
  orders: number;
  revenue: number;
  attributedProfit: number;
  falsePositive?: boolean;
}

export interface AuditEntry {
  id: string;
  at: string;
  actor: string;
  role: string;
  action: string;
  result: "Sucesso" | "Negado" | "Aviso";
}

export interface SystemEvent {
  id: string;
  at: string;
  source: string;
  event: string;
  severity: "Info" | "Aviso" | "Crítico";
}

export interface ChartPoint {
  label: string;
  revenue?: number;
  profit?: number;
  base?: number;
  conservative?: number;
  optimistic?: number;
  value?: number;
}
