"use client"

import * as React from "react"
import Link from "next/link"
import { PageHeader } from "@/components/ds/page-header"
import { Breadcrumbs } from "@/components/ds/breadcrumbs"
import { StatusBadge } from "@/components/ds/status-badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { orders, stations, costCenters } from "@/lib/mock-data"
import { OrderStatus, statusLabels, statusToVariant, priorityLabels, priorityToVariant } from "@/lib/types"
import { Plus } from "lucide-react"
import { format } from "date-fns"
import { de } from "date-fns/locale"

const tabs = [
  { value: "alle", label: "Alle" },
  { value: OrderStatus.ENTWURF, label: "Entwuerfe" },
  { value: OrderStatus.GENEHMIGUNG_AUSSTEHEND, label: "Ausstehend" },
  { value: OrderStatus.GENEHMIGT, label: "Genehmigt" },
  { value: OrderStatus.ABGELEHNT, label: "Abgelehnt" },
  { value: OrderStatus.GELIEFERT, label: "Geliefert" },
]

export default function BestellungenPage() {
  const [activeTab, setActiveTab] = React.useState("alle")

  const filtered = activeTab === "alle"
    ? orders
    : orders.filter((o) => o.status === activeTab)

  const sorted = [...filtered].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  return (
    <>
      <PageHeader
        title="Bestellungen"
        description={`${orders.length} Bestellungen insgesamt`}
        breadcrumbs={<Breadcrumbs items={[{ label: "RDMat", href: "/dashboard" }, { label: "Bestellungen" }]} />}
        actions={
          <Button asChild>
            <Link href="/bestellungen/neu">
              <Plus className="mr-1 h-4 w-4" />
              Neue Bestellung
            </Link>
          </Button>
        }
      />

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>{tab.label}</TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <div className="rounded-lg border border-border bg-card">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs text-muted-foreground">
                    <th className="p-3 font-medium">Bestellnr.</th>
                    <th className="p-3 font-medium">Datum</th>
                    <th className="p-3 font-medium">Wache</th>
                    <th className="p-3 font-medium">Kostenstelle</th>
                    <th className="p-3 font-medium">Positionen</th>
                    <th className="p-3 font-medium">Betrag</th>
                    <th className="p-3 font-medium">Prioritaet</th>
                    <th className="p-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((order) => {
                    const station = stations.find((s) => s.id === order.stationId)
                    const cc = costCenters.find((c) => c.id === order.costCenterId)
                    return (
                      <tr key={order.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                        <td className="p-3">
                          <Link href={`/bestellungen/${order.id}`} className="font-medium text-primary hover:underline">
                            {order.orderNumber}
                          </Link>
                        </td>
                        <td className="p-3 text-muted-foreground">
                          {format(new Date(order.createdAt), "dd.MM.yyyy", { locale: de })}
                        </td>
                        <td className="p-3 text-muted-foreground">{station?.name || "-"}</td>
                        <td className="p-3 text-muted-foreground">{cc?.code || "-"}</td>
                        <td className="p-3 text-muted-foreground">{order.items.length}</td>
                        <td className="p-3 font-medium">{order.totalAmount.toFixed(2).replace(".", ",")} EUR</td>
                        <td className="p-3">
                          <StatusBadge status={priorityToVariant[order.priority]} dot={false}>
                            {priorityLabels[order.priority]}
                          </StatusBadge>
                        </td>
                        <td className="p-3">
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
            {sorted.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <p className="text-sm text-muted-foreground">Keine Bestellungen in dieser Kategorie</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </>
  )
}
