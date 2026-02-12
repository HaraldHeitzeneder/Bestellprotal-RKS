"use client"

import { PageHeader } from "@/components/ds/page-header"
import { Breadcrumbs } from "@/components/ds/breadcrumbs"
import { StatCard } from "@/components/ds/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { orders, costCenters, categories, products, stations } from "@/lib/mock-data"
import { BarChart3, Download, TrendingUp, ShoppingCart } from "lucide-react"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line,
} from "recharts"

export default function BerichtePage() {
  const totalSpend = orders.reduce((s, o) => s + o.totalAmount, 0)
  const avgOrderValue = totalSpend / orders.length

  // Category spend
  const categorySpend = new Map<string, number>()
  orders.forEach((o) => {
    o.items.forEach((item) => {
      const product = products.find((p) => p.id === item.productId)
      if (product) {
        const cat = categories.find((c) => c.id === product.categoryId)
        const catName = cat?.name || "Sonstige"
        categorySpend.set(catName, (categorySpend.get(catName) || 0) + item.totalPrice)
      }
    })
  })

  const pieData = Array.from(categorySpend.entries())
    .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6)

  const COLORS = ["hsl(224,76%,40%)", "hsl(160,65%,38%)", "hsl(38,92%,50%)", "hsl(0,84%,60%)", "hsl(212,63%,43%)", "hsl(270,50%,50%)"]

  // Monthly trend
  const trendData = [
    { month: "Sep", orders: 8, spend: 1850 },
    { month: "Okt", orders: 12, spend: 2400 },
    { month: "Nov", orders: 10, spend: 2100 },
    { month: "Dez", orders: 14, spend: 3200 },
    { month: "Jan", orders: 11, spend: 2600 },
    { month: "Feb", orders: 9, spend: 1900 },
  ]

  // Cost center data
  const ccData = costCenters.map((cc) => ({
    name: cc.code,
    budget: cc.budgetTotal,
    used: cc.budgetUsed,
    remaining: cc.budgetTotal - cc.budgetUsed,
    pct: Math.round((cc.budgetUsed / cc.budgetTotal) * 100),
  }))

  return (
    <>
      <PageHeader
        title="Berichte"
        description="Auswertungen und Statistiken"
        breadcrumbs={<Breadcrumbs items={[{ label: "RDMat", href: "/dashboard" }, { label: "Berichte" }]} />}
      />

      <Tabs defaultValue="uebersicht">
        <TabsList>
          <TabsTrigger value="uebersicht">Uebersicht</TabsTrigger>
          <TabsTrigger value="kostenstellen">Kostenstellen</TabsTrigger>
          <TabsTrigger value="artikel">Artikel</TabsTrigger>
          <TabsTrigger value="wachen">Wachen</TabsTrigger>
        </TabsList>

        <TabsContent value="uebersicht" className="mt-4 flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Gesamtausgaben" value={`${totalSpend.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} EUR`} trend="up" icon={<TrendingUp />} />
            <StatCard label="Bestellungen" value={orders.length} trend="neutral" icon={<ShoppingCart />} />
            <StatCard label="Oe Bestellwert" value={`${avgOrderValue.toFixed(0)} EUR`} trend="up" icon={<BarChart3 />} />
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader><CardTitle className="text-base">Ausgaben nach Kategorie</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value" label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}>
                      {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip formatter={(value: number) => `${value.toFixed(2)} EUR`} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-base">Monatlicher Trend</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value: number) => `${value} EUR`} />
                    <Line type="monotone" dataKey="spend" stroke="hsl(224,76%,40%)" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="kostenstellen" className="mt-4 flex flex-col gap-4">
          <div className="flex justify-end">
            <Button variant="outline" size="sm"><Download className="mr-1 h-4 w-4" />CSV exportieren</Button>
          </div>
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-xs text-muted-foreground">
                      <th className="p-3 font-medium">Kostenstelle</th>
                      <th className="p-3 font-medium text-right">Budget</th>
                      <th className="p-3 font-medium text-right">Ausgaben</th>
                      <th className="p-3 font-medium text-right">Verbleibend</th>
                      <th className="p-3 font-medium text-right">Auslastung</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ccData.map((cc) => (
                      <tr key={cc.name} className="border-b border-border last:border-0">
                        <td className="p-3 font-medium">{cc.name}</td>
                        <td className="p-3 text-right">{cc.budget.toLocaleString("de-DE")} EUR</td>
                        <td className="p-3 text-right">{cc.used.toLocaleString("de-DE")} EUR</td>
                        <td className="p-3 text-right">{cc.remaining.toLocaleString("de-DE")} EUR</td>
                        <td className="p-3 text-right">
                          <span className={cc.pct > 90 ? "text-destructive" : cc.pct > 70 ? "text-warning" : "text-success"}>
                            {cc.pct}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="artikel" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-xs text-muted-foreground">
                      <th className="p-3 font-medium">Artikel</th>
                      <th className="p-3 font-medium">SKU</th>
                      <th className="p-3 font-medium text-right">Bestellte Menge</th>
                      <th className="p-3 font-medium text-right">Ausgaben</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.slice(0, 20).map((p) => {
                      const totalQty = orders.reduce((sum, o) => sum + o.items.filter((i) => i.productId === p.id).reduce((s, i) => s + i.quantity, 0), 0)
                      const totalSpent = orders.reduce((sum, o) => sum + o.items.filter((i) => i.productId === p.id).reduce((s, i) => s + i.totalPrice, 0), 0)
                      if (totalQty === 0) return null
                      return (
                        <tr key={p.id} className="border-b border-border last:border-0">
                          <td className="p-3 font-medium">{p.name}</td>
                          <td className="p-3 text-muted-foreground">{p.sku}</td>
                          <td className="p-3 text-right">{totalQty}</td>
                          <td className="p-3 text-right font-medium">{totalSpent.toFixed(2).replace(".", ",")} EUR</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="wachen" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Ausgaben pro Wache</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={stations.map((s) => ({
                  name: s.code,
                  spend: orders.filter((o) => o.stationId === s.id).reduce((sum, o) => sum + o.totalAmount, 0),
                }))}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip formatter={(value: number) => `${value.toFixed(2)} EUR`} />
                  <Bar dataKey="spend" fill="hsl(224,76%,40%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  )
}
