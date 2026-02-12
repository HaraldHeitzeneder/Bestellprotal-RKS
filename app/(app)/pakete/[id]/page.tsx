"use client"

import * as React from "react"
import { use } from "react"
import Link from "next/link"
import { PageHeader } from "@/components/ds/page-header"
import { Breadcrumbs } from "@/components/ds/breadcrumbs"
import { StatusBadge } from "@/components/ds/status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { useCart } from "@/lib/cart-context"
import { bundles, getProductById } from "@/lib/mock-data"
import { vehicleTypeLabels, unitLabels } from "@/lib/types"
import { ArrowLeft, ShoppingCart, Minus, Plus } from "lucide-react"

export default function BundleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { addItem } = useCart()
  const bundle = bundles.find((b) => b.id === id)

  const [itemStates, setItemStates] = React.useState<Record<string, { enabled: boolean; quantity: number }>>({})

  React.useEffect(() => {
    if (bundle) {
      const initial: Record<string, { enabled: boolean; quantity: number }> = {}
      bundle.items.forEach((item) => {
        initial[item.productId] = { enabled: true, quantity: item.quantity }
      })
      setItemStates(initial)
    }
  }, [bundle])

  if (!bundle) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-muted-foreground">Paket nicht gefunden</p>
        <Button variant="outline" className="mt-4" asChild>
          <Link href="/pakete">Zurueck zu Paketen</Link>
        </Button>
      </div>
    )
  }

  const toggleItem = (productId: string) => {
    setItemStates((prev) => ({
      ...prev,
      [productId]: { ...prev[productId], enabled: !prev[productId]?.enabled },
    }))
  }

  const updateQty = (productId: string, qty: number) => {
    setItemStates((prev) => ({
      ...prev,
      [productId]: { ...prev[productId], quantity: Math.max(1, qty) },
    }))
  }

  const total = bundle.items.reduce((sum, item) => {
    const state = itemStates[item.productId]
    if (!state?.enabled) return sum
    const product = getProductById(item.productId)
    return sum + (product ? product.unitPrice * state.quantity : 0)
  }, 0)

  const handleAddToCart = () => {
    bundle.items.forEach((item) => {
      const state = itemStates[item.productId]
      if (state?.enabled) {
        const product = getProductById(item.productId)
        if (product) addItem(product, state.quantity, undefined, bundle.id, bundle.name)
      }
    })
  }

  return (
    <>
      <PageHeader
        title={bundle.name}
        breadcrumbs={
          <Breadcrumbs items={[
            { label: "RDMat", href: "/dashboard" },
            { label: "Beladepakete", href: "/pakete" },
            { label: bundle.name },
          ]} />
        }
        actions={
          <Button variant="ghost" size="sm" asChild>
            <Link href="/pakete"><ArrowLeft className="mr-1 h-4 w-4" />Zurueck</Link>
          </Button>
        }
      />

      <div className="flex items-center gap-3">
        <Badge variant="outline">{vehicleTypeLabels[bundle.vehicleType]}</Badge>
        <span className="text-sm text-muted-foreground">{bundle.description}</span>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Enthaltene Artikel ({bundle.items.length})</CardTitle>
          <div className="text-right">
            <p className="text-lg font-semibold">{total.toFixed(2).replace(".", ",")} EUR</p>
            <p className="text-xs text-muted-foreground">Gesamtpreis</p>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted-foreground">
                  <th className="pb-2 pr-4 font-medium">Aktiv</th>
                  <th className="pb-2 pr-4 font-medium">Artikel</th>
                  <th className="pb-2 pr-4 font-medium">Typ</th>
                  <th className="pb-2 pr-4 font-medium text-right">Menge</th>
                  <th className="pb-2 pr-4 font-medium text-right">Preis</th>
                  <th className="pb-2 font-medium text-right">Gesamt</th>
                </tr>
              </thead>
              <tbody>
                {bundle.items.map((item) => {
                  const product = getProductById(item.productId)
                  const state = itemStates[item.productId]
                  if (!product || !state) return null
                  return (
                    <tr key={item.productId} className={`border-b border-border last:border-0 ${!state.enabled ? "opacity-40" : ""}`}>
                      <td className="py-2.5 pr-4">
                        <Switch
                          checked={state.enabled}
                          onCheckedChange={() => toggleItem(item.productId)}
                          disabled={item.isRequired}
                        />
                      </td>
                      <td className="py-2.5 pr-4">
                        <p className="font-medium">{product.name}</p>
                        <p className="text-xs text-muted-foreground">{product.sku}</p>
                      </td>
                      <td className="py-2.5 pr-4">
                        <StatusBadge status={item.isRequired ? "default" : "muted"} dot={false}>
                          {item.isRequired ? "Pflicht" : "Optional"}
                        </StatusBadge>
                      </td>
                      <td className="py-2.5 pr-4 text-right">
                        <div className="inline-flex items-center rounded-md border border-border">
                          <button className="flex h-7 w-7 items-center justify-center hover:bg-muted" onClick={() => updateQty(item.productId, state.quantity - 1)}><Minus className="h-3 w-3" /></button>
                          <span className="flex h-7 w-8 items-center justify-center text-xs">{state.quantity}</span>
                          <button className="flex h-7 w-7 items-center justify-center hover:bg-muted" onClick={() => updateQty(item.productId, state.quantity + 1)}><Plus className="h-3 w-3" /></button>
                        </div>
                      </td>
                      <td className="py-2.5 pr-4 text-right">{product.unitPrice.toFixed(2).replace(".", ",")} EUR</td>
                      <td className="py-2.5 text-right font-medium">{state.enabled ? (product.unitPrice * state.quantity).toFixed(2).replace(".", ",") : "0,00"} EUR</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex justify-end">
            <Button size="lg" onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-4 w-4" />
              Angepasstes Paket in Warenkorb
            </Button>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
