import { NextResponse } from "next/server"
import { orders, products, costCenters, categories } from "@/lib/mock-data"
import { OrderStatus } from "@/lib/types"
import type { DashboardStats } from "@/lib/types"

export async function GET() {
  const pendingOrders = orders.filter(
    (o) => o.status === OrderStatus.GENEHMIGUNG_AUSSTEHEND || o.status === OrderStatus.IN_BEARBEITUNG
  )

  const deliveredOrders = orders.filter((o) => o.status === OrderStatus.GELIEFERT)
  const approvedOrders = orders.filter((o) => o.status === OrderStatus.GENEHMIGT)
  const allFinished = [...deliveredOrders, ...approvedOrders]

  const monthlySpend = allFinished.reduce((sum, o) => sum + o.totalAmount, 0)

  // Top products by quantity ordered
  const productQty = new Map<string, { quantity: number; spend: number }>()
  for (const order of orders) {
    for (const item of order.items) {
      const existing = productQty.get(item.productId) || { quantity: 0, spend: 0 }
      productQty.set(item.productId, {
        quantity: existing.quantity + item.quantity,
        spend: existing.spend + item.totalPrice,
      })
    }
  }

  const topProducts = Array.from(productQty.entries())
    .map(([productId, data]) => ({
      productId,
      productName: products.find((p) => p.id === productId)?.name || "Unbekannt",
      quantity: data.quantity,
      spend: data.spend,
    }))
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 10)

  // Spend by category
  const categorySpend = new Map<string, number>()
  for (const order of orders) {
    for (const item of order.items) {
      const product = products.find((p) => p.id === item.productId)
      if (product) {
        const cat = categories.find((c) => c.id === product.categoryId)
        const catName = cat?.name || "Sonstige"
        categorySpend.set(catName, (categorySpend.get(catName) || 0) + item.totalPrice)
      }
    }
  }

  const spendByCategory = Array.from(categorySpend.entries())
    .map(([category, amount]) => ({ category, amount: Math.round(amount * 100) / 100 }))
    .sort((a, b) => b.amount - a.amount)

  // Spend by cost center
  const ccSpend = new Map<string, number>()
  for (const order of orders) {
    const cc = costCenters.find((c) => c.id === order.costCenterId)
    const ccName = cc?.name || "Unbekannt"
    ccSpend.set(ccName, (ccSpend.get(ccName) || 0) + order.totalAmount)
  }

  const spendByCostCenter = Array.from(ccSpend.entries())
    .map(([costCenter, amount]) => ({ costCenter, amount: Math.round(amount * 100) / 100 }))
    .sort((a, b) => b.amount - a.amount)

  // Order trend (last 6 months)
  const months = ["Sep 2025", "Okt 2025", "Nov 2025", "Dez 2025", "Jan 2026", "Feb 2026"]
  const orderTrend = months.map((month) => ({
    month,
    orders: Math.floor(Math.random() * 10) + 5,
    spend: Math.floor(Math.random() * 3000) + 1000,
  }))

  const stats: DashboardStats = {
    openOrders: pendingOrders.length,
    monthlySpend: Math.round(monthlySpend * 100) / 100,
    monthlySpendTrend: 8.2,
    pendingApprovals: orders.filter((o) => o.status === OrderStatus.GENEHMIGUNG_AUSSTEHEND).length,
    deliveriesThisWeek: 3,
    topProducts,
    spendByCategory,
    spendByCostCenter,
    orderTrend,
  }

  return NextResponse.json(stats)
}
