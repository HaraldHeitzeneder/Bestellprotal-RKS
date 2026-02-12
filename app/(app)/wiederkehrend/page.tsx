"use client"

import { PageHeader } from "@/components/ds/page-header"
import { Breadcrumbs } from "@/components/ds/breadcrumbs"
import { StatusBadge } from "@/components/ds/status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { recurringOrders, stations, costCenters, getProductById } from "@/lib/mock-data"
import { frequencyLabels } from "@/lib/types"
import { Plus, RefreshCw } from "lucide-react"
import { format } from "date-fns"
import { de } from "date-fns/locale"

export default function WiederkehrendPage() {
  return (
    <>
      <PageHeader
        title="Wiederkehrende Bestellungen"
        description="Automatisch wiederkehrende Bestellungen verwalten"
        breadcrumbs={<Breadcrumbs items={[{ label: "RDMat", href: "/dashboard" }, { label: "Wiederkehrend" }]} />}
        actions={
          <Button>
            <Plus className="mr-1 h-4 w-4" />
            Neue wiederkehrende Bestellung
          </Button>
        }
      />

      <div className="grid gap-4">
        {recurringOrders.map((rec) => {
          const station = stations.find((s) => s.id === rec.stationId)
          const cc = costCenters.find((c) => c.id === rec.costCenterId)
          const total = rec.templateItems.reduce((sum, item) => {
            const product = getProductById(item.productId)
            return sum + (product ? product.unitPrice * item.quantity : 0)
          }, 0)

          return (
            <Card key={rec.id}>
              <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <RefreshCw className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">{rec.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {station?.name} - {cc?.code} {cc?.name}
                    </p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <StatusBadge status="default" dot={false}>{frequencyLabels[rec.frequency]}</StatusBadge>
                      <span className="text-xs text-muted-foreground">{rec.templateItems.length} Artikel</span>
                      <span className="text-xs text-muted-foreground">ca. {total.toFixed(2).replace(".", ",")} EUR</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right text-sm">
                    <p className="text-xs text-muted-foreground">Naechste Lieferung</p>
                    <p className="font-medium">{format(new Date(rec.nextRunDate), "dd.MM.yyyy", { locale: de })}</p>
                  </div>
                  <Switch checked={rec.isActive} aria-label={rec.isActive ? "Pausieren" : "Aktivieren"} />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </>
  )
}
