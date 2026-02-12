"use client"

import { use } from "react"
import Link from "next/link"
import { PageHeader } from "@/components/ds/page-header"
import { Breadcrumbs } from "@/components/ds/breadcrumbs"
import { StatusBadge } from "@/components/ds/status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { orders, stations, costCenters, users, approvalSteps } from "@/lib/mock-data"
import { statusLabels, statusToVariant, priorityLabels, priorityToVariant, ApprovalStepStatus } from "@/lib/types"
import { ArrowLeft, CheckCircle2, XCircle, Clock } from "lucide-react"
import { format } from "date-fns"
import { de } from "date-fns/locale"

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const order = orders.find((o) => o.id === id)

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-muted-foreground">Bestellung nicht gefunden</p>
        <Button variant="outline" className="mt-4" asChild>
          <Link href="/bestellungen">Zurueck zu Bestellungen</Link>
        </Button>
      </div>
    )
  }

  const station = stations.find((s) => s.id === order.stationId)
  const cc = costCenters.find((c) => c.id === order.costCenterId)
  const requester = users.find((u) => u.id === order.userId)
  const steps = approvalSteps.filter((s) => s.orderId === order.id)

  return (
    <>
      <PageHeader
        title={`Bestellung ${order.orderNumber}`}
        breadcrumbs={
          <Breadcrumbs items={[
            { label: "RDMat", href: "/dashboard" },
            { label: "Bestellungen", href: "/bestellungen" },
            { label: order.orderNumber },
          ]} />
        }
        actions={
          <Button variant="ghost" size="sm" asChild>
            <Link href="/bestellungen">
              <ArrowLeft className="mr-1 h-4 w-4" />
              Zurueck
            </Link>
          </Button>
        }
      />

      {/* Order header */}
      <Card>
        <CardContent className="p-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-xs text-muted-foreground">Status</p>
              <StatusBadge status={statusToVariant[order.status]} className="mt-1">{statusLabels[order.status]}</StatusBadge>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Prioritaet</p>
              <StatusBadge status={priorityToVariant[order.priority]} dot={false} className="mt-1">{priorityLabels[order.priority]}</StatusBadge>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Besteller</p>
              <p className="mt-1 text-sm font-medium">{requester?.name || "-"}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Erstellt am</p>
              <p className="mt-1 text-sm font-medium">{format(new Date(order.createdAt), "dd.MM.yyyy HH:mm", { locale: de })}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Wache</p>
              <p className="mt-1 text-sm font-medium">{station?.name || "-"}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Kostenstelle</p>
              <p className="mt-1 text-sm font-medium">{cc?.code} {cc?.name}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Gesamtbetrag</p>
              <p className="mt-1 text-lg font-semibold">{order.totalAmount.toFixed(2).replace(".", ",")} EUR</p>
            </div>
            {order.deliveryDate && (
              <div>
                <p className="text-xs text-muted-foreground">Lieferdatum</p>
                <p className="mt-1 text-sm font-medium">{format(new Date(order.deliveryDate), "dd.MM.yyyy", { locale: de })}</p>
              </div>
            )}
          </div>
          {order.notes && (
            <>
              <Separator className="my-4" />
              <div>
                <p className="text-xs text-muted-foreground">Bemerkungen</p>
                <p className="mt-1 text-sm">{order.notes}</p>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Approval flow */}
      {steps.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Genehmigungsverlauf</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {steps.map((step) => (
                <div key={step.id} className="flex items-start gap-3 rounded-md border border-border p-3">
                  {step.status === ApprovalStepStatus.GENEHMIGT && <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />}
                  {step.status === ApprovalStepStatus.ABGELEHNT && <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />}
                  {step.status === ApprovalStepStatus.AUSSTEHEND && <Clock className="mt-0.5 h-5 w-5 shrink-0 text-warning" />}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{step.approverName}</span>
                      <span className="text-xs text-muted-foreground">{step.approverRole}</span>
                    </div>
                    <StatusBadge
                      status={step.status === ApprovalStepStatus.GENEHMIGT ? "success" : step.status === ApprovalStepStatus.ABGELEHNT ? "destructive" : "warning"}
                      className="mt-1"
                    >
                      {step.status === ApprovalStepStatus.GENEHMIGT ? "Genehmigt" : step.status === ApprovalStepStatus.ABGELEHNT ? "Abgelehnt" : "Ausstehend"}
                    </StatusBadge>
                    {step.comment && <p className="mt-2 text-sm text-muted-foreground">{step.comment}</p>}
                    {step.decidedAt && <p className="mt-1 text-xs text-muted-foreground">{format(new Date(step.decidedAt), "dd.MM.yyyy HH:mm", { locale: de })}</p>}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Order items */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Bestellpositionen ({order.items.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted-foreground">
                  <th className="pb-2 pr-4 font-medium">Artikel</th>
                  <th className="pb-2 pr-4 font-medium">SKU</th>
                  <th className="pb-2 pr-4 font-medium text-right">Menge</th>
                  <th className="pb-2 pr-4 font-medium text-right">Einzelpreis</th>
                  <th className="pb-2 font-medium text-right">Gesamt</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item) => (
                  <tr key={item.id} className="border-b border-border last:border-0">
                    <td className="py-2.5 pr-4 font-medium">{item.productName}</td>
                    <td className="py-2.5 pr-4 text-muted-foreground">{item.productSku}</td>
                    <td className="py-2.5 pr-4 text-right">{item.quantity}</td>
                    <td className="py-2.5 pr-4 text-right">{item.unitPrice.toFixed(2).replace(".", ",")} EUR</td>
                    <td className="py-2.5 text-right font-medium">{item.totalPrice.toFixed(2).replace(".", ",")} EUR</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-border">
                  <td colSpan={4} className="py-2.5 pr-4 text-right font-semibold">Gesamtbetrag</td>
                  <td className="py-2.5 text-right text-lg font-semibold">{order.totalAmount.toFixed(2).replace(".", ",")} EUR</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
