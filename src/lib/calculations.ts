import { campaigns, leads, orders, skus } from "@/lib/mock-data";

export const totalRevenue = skus.reduce((sum, sku) => sum + sku.revenue, 0);
export const totalProfit = skus.reduce((sum, sku) => sum + sku.profit, 0);
export const totalStockValue = skus.reduce((sum, sku) => sum + sku.stock * sku.unitCost, 0);
export const idleCapital = skus.filter((sku) => sku.daysOfStock > 60).reduce((sum, sku) => sum + sku.stock * sku.unitCost, 0);
export const criticalSkus = skus.filter((sku) => sku.stock <= sku.minimum);
export const hotLeads = leads.filter((lead) => lead.temperature >= 80);
export const riskyOrders = orders.filter((order) => order.risk >= 65);

export const dmConversion = (orders.length / 48) * 100;
export const deliveredOrders = orders.filter((order) => order.stage === "Entregue").length;

export const growthTotals = campaigns.reduce(
  (acc, campaign) => ({
    spend: acc.spend + campaign.spend,
    conversations: acc.conversations + campaign.conversations,
    orders: acc.orders + campaign.orders,
    revenue: acc.revenue + campaign.revenue,
    profit: acc.profit + campaign.attributedProfit,
  }),
  { spend: 0, conversations: 0, orders: 0, revenue: 0, profit: 0 },
);

export const costPerConversation = growthTotals.spend / growthTotals.conversations;
export const costPerOrder = growthTotals.spend / growthTotals.orders;
export const realRoas = growthTotals.revenue / growthTotals.spend;

export const scaleChecks = [
  { label: "Margem líquida acima da meta", ok: totalProfit / totalRevenue > 0.42 },
  { label: "Stock suporta 14 dias", ok: skus.filter((sku) => sku.decision === "Escalar").every((sku) => sku.daysOfStock >= 14) },
  { label: "SLA SDR abaixo de 45 min", ok: leads.filter((lead) => lead.queue === "Agir agora").every((lead) => lead.waitingMinutes < 50) },
  { label: "CTT sem risco crítico", ok: !orders.some((order) => order.risk >= 90) },
  { label: "Custo por pedido aceitável", ok: costPerOrder < 24 },
];

export const scaleDecision = scaleChecks.every((check) => check.ok) ? "ESCALAR" : scaleChecks.filter((check) => check.ok).length >= 3 ? "MANTER" : "PAUSAR";
