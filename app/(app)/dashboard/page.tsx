"use client"

import { PageHeader } from "@/components/ds/page-header"
import { StatCard } from "@/components/ds/stat-card"
import { Breadcrumbs } from "@/components/ds/breadcrumbs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/ds/status-badge"
import { useAuth } from "@/lib/auth-context"
import { orders, costCenters, stations, products } from "@/lib/mock-data"
import { OrderStatus, statusLabels, statusToVariant, Role, priorityLabels, priorityToVariant } from "@/lib/types"
import { ShoppingCart, TrendingUp, Clock, Truck, Package, RefreshCw, Zap } from "lucide-react"
import Link from "next/link"
import { useCart } from "@/lib/cart-context"
import { bundles, getProductById } from "@/lib/mock-data"

export default function DashboardPage() {
  const { user, hasRole } = useAuth()
  const { addItem } = useCart()

  const pendingOrders = orders.filter((o) => o.status === OrderStatus.GENEHMIGUNG_AUSSTEHEND || o.status === OrderStatus.IN_BEARBEITUNG)
  const pendingApprovals = orders.filter((o) => o.status === OrderStatus.GENEHMIGUNG_AUSSTEHEND)
  const deliveredOrders = orders.filter((o) => o.status === OrderStatus.GELIEFERT)
  const monthlySpend = [...deliveredOrders, ...orders.filter((o) => o.status === OrderStatus.GENEHMIGT)].reduce((s, o) => s + o.totalAmount, 0)

  const recentOrders = [...orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5)

  // Top products
  const productQty = new Map<string, number>()
  orders.forEach((o) => o.items.forEach((i) => productQty.set(i.productId, (productQty.get(i.productId) || 0) + i.quantity)))
  const topProducts = Array.from(productQty.entries()).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([id, qty]) => {
    const p = products.find((pr) => pr.id === id)
    return { name: p?.name || "Unbekannt", quantity: qty }
  })

  const handleRTWReorder = () => {
    const rtwBundle = bundles.find((b) => b.id === "bun-1")
    if (rtwBundle) {
      rtwBundle.items.forEach((item) => {
        const product = getProductById(item.productId)
        if (product) addItem(product, item.quantity, undefined, rtwBundle.id, rtwBundle.name)
      })
    }
  }

  return (
    <>
      <PageHeader
        title={`Willkommen, ${user?.name.split(" ")[0]}`}
        description="Hier ist die Uebersicht Ihres Bestellportals."
        breadcrumbs={<Breadcrumbs items={[{ label: "RDMat", href: "/dashboard" }, { label: "Dashboard" }]} />}
      />

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Offene Bestellungen" value={pendingOrders.length} trend="neutral" description="In Bearbeitung" icon={<ShoppingCart />} />
        <StatCard label="Monatliche Ausgaben" value={`${monthlySpend.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} EUR`} trend="up" description="+8,2% zum Vormonat" icon={<TrendingUp />} />
        {hasRole(Role.ADMIN, Role.APPROVER) && (
          <StatCard label="Ausstehende Genehmigungen" value={pendingApprovals.length} trend={pendingApprovals.length > 3 ? "down" : "neutral"} description="Warten auf Freigabe" icon={<Clock />} />
        )}
        <StatCard label="Lieferungen diese Woche" value={3} trend="up" description="2 bereits zugestellt" icon={<Truck />} />
      </div>

      {/* Recent orders + Top products */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Letzte Bestellungen</CardTitle>
            <Button variant="outline" size="sm" asChild>
              <Link href="/bestellungen">Alle anzeigen</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs text-muted-foreground">
                    <th className="pb-2 pr-4 font-medium">Bestellnr.</th>
                    <th className="pb-2 pr-4 font-medium">Wache</th>
                    <th className="pb-2 pr-4 font-medium">Betrag</th>
                    <th className="pb-2 pr-4 font-medium">Prioritaet</th>
                    <th className="pb-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => {
                    const station = stations.find((s) => s.id === order.stationId)
                    return (
                      <tr key={order.id} className="border-b border-border last:border-0">
                        <td className="py-2.5 pr-4">
                          <Link href={`/bestellungen/${order.id}`} className="font-medium text-primary hover:underline">
                            {order.orderNumber}
                          </Link>
                        </td>
                        <td className="py-2.5 pr-4 text-muted-foreground">{station?.name || "-"}</td>
                        <td className="py-2.5 pr-4">{order.totalAmount.toFixed(2).replace(".", ",")} EUR</td>
                        <td className="py-2.5 pr-4">
                          <StatusBadge status={priorityToVariant[order.priority]} dot={false}>
                            {priorityLabels[order.priority]}
                          </StatusBadge>
                        </td>
                        <td className="py-2.5">
                          <StatusBadge status={statusToVariant[order.status]}>
                            {statusLabels[order.status]}
                          </StatusBadge>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Top Artikel diesen Monat</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {topProducts.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                    {i + 1}
                  </span>
                  <span className="flex-1 truncate text-sm">{item.name}</span>
                  <span className="text-sm font-medium text-muted-foreground">{item.quantity}x</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Budget utilization */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Budgetauslastung nach Kostenstelle</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3">
            {costCenters.slice(0, 6).map((cc) => {
              const pct = Math.round((cc.budgetUsed / cc.budgetTotal) * 100)
              const barColor = pct > 90 ? "bg-destructive" : pct > 70 ? "bg-warning" : "bg-success"
              return (
                <div key={cc.id} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{cc.code} {cc.name}</span>
                    <span className="text-muted-foreground">{cc.budgetUsed.toLocaleString("de-DE")} / {cc.budgetTotal.toLocaleString("de-DE")} EUR ({pct}%)</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted">
                    <div className={`h-2 rounded-full ${barColor} transition-all`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Schnellaktionen</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-3">
            <Button variant="outline" className="h-auto flex-col gap-2 p-4" asChild>
              <Link href="/katalog">
                <Package className="h-6 w-6 text-primary" />
                <span className="text-sm font-medium">Schnellbestellung</span>
                <span className="text-xs text-muted-foreground">Katalog oeffnen</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto flex-col gap-2 p-4" onClick={handleRTWReorder}>
              <RefreshCw className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">RTW nachbestellen</span>
              <span className="text-xs text-muted-foreground">Grundpaket in Warenkorb</span>
            </Button>
            <Button variant="outline" className="h-auto flex-col gap-2 p-4" asChild>
              <Link href="/bestellungen">
                <Zap className="h-6 w-6 text-primary" />
                <span className="text-sm font-medium">Letzte Bestellung</span>
                <span className="text-xs text-muted-foreground">Wiederholen</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Approval mini-table for admins */}
      {hasRole(Role.ADMIN, Role.APPROVER) && pendingApprovals.length > 0 && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Genehmigungen erforderlich</CardTitle>
            <Button variant="outline" size="sm" asChild>
              <Link href="/genehmigungen">Alle anzeigen</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-2">
              {pendingApprovals.slice(0, 3).map((order) => {
                const station = stations.find((s) => s.id === order.stationId)
                return (
                  <div key={order.id} className="flex items-center gap-3 rounded-md border border-border p-3">
                    <div className="flex-1">
                      <Link href={`/bestellungen/${order.id}`} className="font-medium text-primary hover:underline">
                        {order.orderNumber}
                      </Link>
                      <p className="text-xs text-muted-foreground">{station?.name} - {order.totalAmount.toFixed(2).replace(".", ",")} EUR</p>
                    </div>
                    <StatusBadge status={priorityToVariant[order.priority]} dot={false}>{priorityLabels[order.priority]}</StatusBadge>
                    <Button size="sm" variant="outline">Pruefen</Button>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}
