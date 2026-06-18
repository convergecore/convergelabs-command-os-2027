import type { AuditEntry, Campaign, ChartPoint, Lead, Order, Sku, SystemEvent } from "@/lib/types";

export const leads: Lead[] = [
  { id: "LD-1048", name: "Marta Silva", handle: "@martasilva.pt", lastMessage: "Consegue entregar antes de sexta?", waitingMinutes: 18, temperature: 94, reason: "Intenção alta, urgência de entrega e produto escolhido", queue: "Agir agora", owner: "Inês", suggestedReply: "Olá Marta! Sim, confirmando hoje conseguimos expedir amanhã via CTT. Quer avançar com a Corrente Cuban 8mm?" },
  { id: "LD-1044", name: "Diogo Costa", handle: "@diogocostaa", lastMessage: "Qual é o tamanho da pulseira?", waitingMinutes: 31, temperature: 88, reason: "Pergunta de produto específica após ver preço", queue: "Agir agora", owner: "Rui", suggestedReply: "A Pulseira Cuban tem 19 cm e fecho ajustável. Posso reservar uma para si enquanto confirma a medida?" },
  { id: "LD-1039", name: "Sofia Matos", handle: "@sofiamatos", lastMessage: "Aceitam pagamento à cobrança?", waitingMinutes: 47, temperature: 86, reason: "Objeção final de pagamento, histórico de resposta rápida", queue: "Agir agora", owner: "Inês", suggestedReply: "Sim, Sofia. Enviamos à cobrança pelos CTT para Portugal Continental. Basta confirmar nome, morada e contacto." },
  { id: "LD-1035", name: "Tomás Rocha", handle: "@tomas.rch", lastMessage: "Mostra como fica ao pescoço?", waitingMinutes: 64, temperature: 79, reason: "Interesse visual forte, ainda sem escolha de variante", queue: "Em curso", owner: "Rui", suggestedReply: "Claro! Vou enviar uma referência da corrente no pescoço e as duas espessuras para comparar." },
  { id: "LD-1028", name: "Carolina Luz", handle: "@carolinaluz", lastMessage: "Vou pensar e digo qualquer coisa", waitingMinutes: 1260, temperature: 68, reason: "Produto e preço vistos; follow-up devido há 3 horas", queue: "Follow-up", owner: "Inês", suggestedReply: "Carolina, deixo só o aviso: restam 4 unidades desta referência. Quer que guarde uma até ao fim do dia?" },
  { id: "LD-1022", name: "Pedro Vale", handle: "@pedrovale_", lastMessage: "Tem garantia?", waitingMinutes: 75, temperature: 73, reason: "Dúvida de confiança, produto definido", queue: "Em curso", owner: "Rui", suggestedReply: "Temos garantia contra defeitos de fabrico e apoio pós-venda. Posso explicar também os cuidados para manter o acabamento." },
];

export const orders: Order[] = [
  { id: "RH-4821", customer: "Marta Silva", city: "Braga", total: 79.9, stage: "Validar", risk: 82, addressValid: false, tracking: "CTT-MOCK-4821", eta: "18 Jun" },
  { id: "RH-4818", customer: "André Lopes", city: "Amadora", total: 49.9, stage: "Etiquetar", risk: 66, addressValid: true, tracking: "CTT-MOCK-4818", eta: "19 Jun" },
  { id: "RH-4814", customer: "Sara Reis", city: "Vila Real", total: 119.8, stage: "Postado", risk: 71, addressValid: true, tracking: "CTT-MOCK-4814", eta: "17 Jun" },
  { id: "RH-4809", customer: "João Pinto", city: "Setúbal", total: 64.9, stage: "Embalar", risk: 34, addressValid: true, tracking: "CTT-MOCK-4809", eta: "20 Jun" },
  { id: "RH-4803", customer: "Beatriz Ramos", city: "Porto", total: 89.9, stage: "Novo", risk: 43, addressValid: true, tracking: "CTT-MOCK-4803", eta: "20 Jun" },
  { id: "RH-4798", customer: "Miguel Nunes", city: "Lisboa", total: 39.9, stage: "Entregue", risk: 8, addressValid: true, tracking: "CTT-MOCK-4798", eta: "Entregue" },
  { id: "RH-4791", customer: "Ana Faria", city: "Leiria", total: 69.9, stage: "Postado", risk: 22, addressValid: true, tracking: "CTT-MOCK-4791", eta: "18 Jun" },
  { id: "RH-4786", customer: "Luís Duarte", city: "Sintra", total: 99.8, stage: "Validar", risk: 77, addressValid: false, tracking: "CTT-MOCK-4786", eta: "19 Jun" },
];

export const skus: Sku[] = [
  { sku: "RH-CUB-08", name: "Corrente Cuban 8mm", category: "Correntes", stock: 42, minimum: 12, daysOfStock: 18, unitCost: 18.4, price: 59.9, unitsSold: 87, revenue: 5211, profit: 3145, decision: "Escalar" },
  { sku: "RH-TEN-05", name: "Corrente Tennis 5mm", category: "Correntes", stock: 7, minimum: 10, daysOfStock: 4, unitCost: 24.5, price: 79.9, unitsSold: 54, revenue: 4315, profit: 2386, decision: "Manter" },
  { sku: "RH-PUL-CB", name: "Pulseira Cuban", category: "Pulseiras", stock: 31, minimum: 10, daysOfStock: 23, unitCost: 11.2, price: 39.9, unitsSold: 62, revenue: 2474, profit: 1520, decision: "Escalar" },
  { sku: "RH-PEN-CR", name: "Pendente Crown", category: "Pendentes", stock: 0, minimum: 8, daysOfStock: 0, unitCost: 8.1, price: 29.9, unitsSold: 49, revenue: 1465, profit: 902, decision: "Pausar" },
  { sku: "RH-ANE-SG", name: "Anel Signet", category: "Anéis", stock: 26, minimum: 9, daysOfStock: 54, unitCost: 9.3, price: 34.9, unitsSold: 17, revenue: 593, profit: 338, decision: "Manter" },
  { sku: "RH-PUL-TN", name: "Pulseira Tennis", category: "Pulseiras", stock: 5, minimum: 9, daysOfStock: 6, unitCost: 19.8, price: 64.9, unitsSold: 39, revenue: 2531, profit: 1432, decision: "Manter" },
  { sku: "RH-ROP-05", name: "Corrente Rope 5mm", category: "Correntes", stock: 68, minimum: 12, daysOfStock: 96, unitCost: 12.2, price: 44.9, unitsSold: 14, revenue: 629, profit: 376, decision: "Pausar" },
  { sku: "RH-PEN-XS", name: "Pendente Cross", category: "Pendentes", stock: 37, minimum: 8, daysOfStock: 61, unitCost: 10.7, price: 37.9, unitsSold: 21, revenue: 796, profit: 473, decision: "Manter" },
];

export const campaigns: Campaign[] = [
  { id: "CMP-81", name: "Cuban · Always On", status: "Ativa", spend: 1180, conversations: 472, orders: 61, revenue: 6420, attributedProfit: 2585 },
  { id: "CMP-77", name: "Tennis · Drop PT", status: "Observação", spend: 940, conversations: 301, orders: 32, revenue: 3480, attributedProfit: 1138 },
  { id: "CMP-73", name: "Retarget · DM 14D", status: "Ativa", spend: 520, conversations: 166, orders: 27, revenue: 2510, attributedProfit: 1214 },
  { id: "CMP-69", name: "Creators · Urban PT", status: "Observação", spend: 1380, conversations: 590, orders: 36, revenue: 3290, attributedProfit: 420, falsePositive: true },
  { id: "CMP-64", name: "Rope · Broad", status: "Pausada", spend: 610, conversations: 219, orders: 11, revenue: 884, attributedProfit: -142 },
];

export const auditEntries: AuditEntry[] = [
  { id: "AUD-901", at: "Hoje, 14:32", actor: "Inês Martins", role: "SDR", action: "Lead LD-1048 movido para Agir agora", result: "Sucesso" },
  { id: "AUD-900", at: "Hoje, 14:18", actor: "Rui Gomes", role: "SDR", action: "Pedido RH-4818 criado", result: "Sucesso" },
  { id: "AUD-899", at: "Hoje, 13:56", actor: "Gonçalo Melo", role: "Partner", action: "Tentativa de exportar margem por SKU", result: "Sucesso" },
  { id: "AUD-898", at: "Hoje, 13:41", actor: "Inês Martins", role: "SDR", action: "Acesso a Admin", result: "Negado" },
  { id: "AUD-897", at: "Hoje, 12:22", actor: "Sistema", role: "System", action: "Health check visual concluído", result: "Aviso" },
];

export const systemEvents: SystemEvent[] = [
  { id: "EV-312", at: "14:35:08", source: "mock.ctt", event: "Tracking RH-4814 sinalizado com atraso", severity: "Aviso" },
  { id: "EV-311", at: "14:33:42", source: "mock.stock", event: "RH-PEN-CR atingiu zero unidades", severity: "Crítico" },
  { id: "EV-310", at: "14:30:11", source: "mock.instagram", event: "6 novas conversas simuladas", severity: "Info" },
  { id: "EV-309", at: "14:20:05", source: "mock.metrics", event: "Snapshot financeiro recalculado", severity: "Info" },
];

export const revenueSeries: ChartPoint[] = [
  { label: "Seg", revenue: 4210, profit: 1740 }, { label: "Ter", revenue: 4680, profit: 1910 },
  { label: "Qua", revenue: 4390, profit: 1680 }, { label: "Qui", revenue: 5320, profit: 2210 },
  { label: "Sex", revenue: 6140, profit: 2670 }, { label: "Sáb", revenue: 5720, profit: 2390 },
  { label: "Dom", revenue: 3880, profit: 1480 }, { label: "Seg+", revenue: 5470, profit: 2270 },
  { label: "Ter+", revenue: 5890, profit: 2410 }, { label: "Hoje", revenue: 6240, profit: 2684 },
];

export const funnelSeries: ChartPoint[] = [
  { label: "DMs", value: 1248 }, { label: "Qualificados", value: 742 }, { label: "Oferta", value: 489 },
  { label: "Dados", value: 326 }, { label: "Pedidos", value: 241 }, { label: "Entregues", value: 198 },
];

export const forecastSeries: ChartPoint[] = [
  { label: "Hoje", conservative: 24600, base: 24600, optimistic: 24600 },
  { label: "+5d", conservative: 27400, base: 28600, optimistic: 30100 },
  { label: "+10d", conservative: 29800, base: 32600, optimistic: 35400 },
  { label: "+15d", conservative: 32200, base: 36900, optimistic: 42100 },
  { label: "+20d", conservative: 34800, base: 41400, optimistic: 48700 },
  { label: "+25d", conservative: 37100, base: 45500, optimistic: 55200 },
  { label: "+30d", conservative: 39800, base: 49700, optimistic: 62100 },
];

export const heatmap = [
  [1, 2, 2, 3, 4, 5, 3, 2], [1, 2, 3, 5, 7, 8, 5, 3], [2, 3, 4, 6, 8, 7, 4, 3],
  [1, 3, 5, 7, 8, 6, 4, 2], [2, 4, 6, 8, 7, 5, 3, 2], [1, 2, 4, 6, 7, 5, 3, 1],
  [1, 2, 3, 5, 6, 4, 2, 1],
];

export const mockUsers = [
  { name: "Gonçalo Melo", email: "partner.demo@convergelabs.local", role: "Partner", status: "Ativo" },
  { name: "Inês Martins", email: "ines.demo@convergelabs.local", role: "SDR", status: "Ativo" },
  { name: "Rui Gomes", email: "rui.demo@convergelabs.local", role: "SDR", status: "Ativo" },
];
