"use client"

import * as React from "react"
import Link from "next/link"
import { PageHeader } from "@/components/ds/page-header"
import { Breadcrumbs } from "@/components/ds/breadcrumbs"
import { StatCard } from "@/components/ds/stat-card"
import { StatusBadge } from "@/components/ds/status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet"
import { Textarea } from "@/components/ui/textarea"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { orders, stations, users as allUsers } from "@/lib/mock-data"
import { OrderStatus, statusLabels, statusToVariant, priorityLabels, priorityToVariant } from "@/lib/types"
import { CheckCircle2, XCircle, Clock, Eye } from "lucide-react"
import { format } from "date-fns"
import { de } from "date-fns/locale"

export default function GenehmigungenPage() {
  const [selectedOrderId, setSelectedOrderId] = React.useState<string | null>(null)
  const [comment, setComment] = React.useState("")

  const pendingOrders = orders.filter((o) => o.status === OrderStatus.GENEHMIGUNG_AUSSTEHEND)
  const approvedToday = orders.filter((o) => o.status === OrderStatus.GENEHMIGT).length
  const rejectedToday = orders.filter((o) => o.status === OrderStatus.ABGELEHNT).length

  const selectedOrder = pendingOrders.find((o) => o.id === selectedOrderId)
  const selectedStation = selectedOrder ? stations.find((s) => s.id === selectedOrder.stationId) : null
  const selectedRequester = selectedOrder ? allUsers.find((u) => u.id === selectedOrder.userId) : null

  return (
    <>
      <PageHeader
        title="Genehmigungen"
        description="Bestellungen zur Freigabe"
        breadcrumbs={<Breadcrumbs items={[{ label: "RDMat", href: "/dashboard" }, { label: "Genehmigungen" }]} />}
      />

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Ausstehend" value={pendingOrders.length} trend="neutral" icon={<Clock />} />
        <StatCard label="Heute genehmigt" value={approvedToday} trend="up" icon={<CheckCircle2 />} />
        <StatCard label="Heute abgelehnt" value={rejectedToday} trend="neutral" icon={<XCircle />} />
        <StatCard label="Oe Bearbeitungszeit" value="2,4 Std." trend="up" description="Schneller als letzte Woche" icon={<Clock />} />
      </div>

      {/* Pending orders table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Ausstehende Genehmigungen ({pendingOrders.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {pendingOrders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle2 className="mb-2 h-10 w-10 text-success" />
              <p className="text-sm text-muted-foreground">Alle Bestellungen sind genehmigt</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs text-muted-foreground">
                    <th className="pb-2 pr-4 font-medium">Bestellnr.</th>
                    <th className="pb-2 pr-4 font-medium">Besteller</th>
                    <th className="pb-2 pr-4 font-medium">Wache</th>
                    <th className="pb-2 pr-4 font-medium">Positionen</th>
                    <th className="pb-2 pr-4 font-medium">Betrag</th>
                    <th className="pb-2 pr-4 font-medium">Prioritaet</th>
                    <th className="pb-2 pr-4 font-medium">Eingereicht</th>
                    <th className="pb-2 font-medium">Aktionen</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingOrders.map((order) => {
                    const station = stations.find((s) => s.id === order.stationId)
                    const requester = allUsers.find((u) => u.id === order.userId)
                    const isQuick = order.totalAmount < 200
                    return (
                      <tr key={order.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                        <td className="py-2.5 pr-4">
                          <Link href={`/bestellungen/${order.id}`} className="font-medium text-primary hover:underline">
                            {order.orderNumber}
                          </Link>
                        </td>
                        <td className="py-2.5 pr-4 text-muted-foreground">{requester?.name || "-"}</td>
                        <td className="py-2.5 pr-4 text-muted-foreground">{station?.name || "-"}</td>
                        <td className="py-2.5 pr-4 text-muted-foreground">{order.items.length}</td>
                        <td className="py-2.5 pr-4 font-medium">{order.totalAmount.toFixed(2).replace(".", ",")} EUR</td>
                        <td className="py-2.5 pr-4">
                          <StatusBadge status={priorityToVariant[order.priority]} dot={false}>
                            {priorityLabels[order.priority]}
                          </StatusBadge>
                        </td>
                        <td className="py-2.5 pr-4 text-muted-foreground">
                          {order.submittedAt ? format(new Date(order.submittedAt), "dd.MM. HH:mm", { locale: de }) : "-"}
                        </td>
                        <td className="py-2.5">
                          <div className="flex items-center gap-1">
                            <Button size="sm" variant="ghost" onClick={() => setSelectedOrderId(order.id)}>
                              <Eye className="mr-1 h-3.5 w-3.5" />
                              Pruefen
                            </Button>
                            {isQuick && (
                              <Button size="sm" variant="outline" className="text-success border-success/30 hover:bg-success/10">
                                Genehmigen
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Detail Sheet */}
      <Sheet open={!!selectedOrderId} onOpenChange={(open) => !open && setSelectedOrderId(null)}>
        <SheetContent className="flex w-full flex-col sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>Bestellung {selectedOrder?.orderNumber}</SheetTitle>
          </SheetHeader>
          {selectedOrder && (
            <div className="flex flex-1 flex-col gap-4 overflow-y-auto py-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-xs text-muted-foreground">Besteller</span><p className="font-medium">{selectedRequester?.name}</p></div>
                <div><span className="text-xs text-muted-foreground">Wache</span><p className="font-medium">{selectedStation?.name}</p></div>
                <div><span className="text-xs text-muted-foreground">Betrag</span><p className="font-medium">{selectedOrder.totalAmount.toFixed(2).replace(".", ",")} EUR</p></div>
                <div><span className="text-xs text-muted-foreground">Prioritaet</span><StatusBadge status={priorityToVariant[selectedOrder.priority]} dot={false}>{priorityLabels[selectedOrder.priority]}</StatusBadge></div>
              </div>
              {selectedOrder.notes && <p className="text-sm text-muted-foreground">{selectedOrder.notes}</p>}
              <div className="rounded-md border border-border">
                <table className="w-full text-sm">
                  <tbody>
                    {selectedOrder.items.map((item) => (
                      <tr key={item.id} className="border-b border-border last:border-0">
                        <td className="p-2.5">{item.productName}</td>
                        <td className="p-2.5 text-right text-muted-foreground">{item.quantity}x</td>
                        <td className="p-2.5 text-right font-medium">{item.totalPrice.toFixed(2).replace(".", ",")} EUR</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Kommentar</label>
                <Textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Optionaler Kommentar..." rows={3} />
              </div>
            </div>
          )}
          <SheetFooter className="flex-row gap-2">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="flex-1">
                  <XCircle className="mr-1 h-4 w-4" />
                  Ablehnen
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Bestellung ablehnen?</AlertDialogTitle>
                  <AlertDialogDescription>Die Bestellung wird abgelehnt und der Besteller benachrichtigt.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Abbrechen</AlertDialogCancel>
                  <AlertDialogAction onClick={() => setSelectedOrderId(null)}>Ablehnen</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <Button className="flex-1" onClick={() => setSelectedOrderId(null)}>
              <CheckCircle2 className="mr-1 h-4 w-4" />
              Genehmigen
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}
