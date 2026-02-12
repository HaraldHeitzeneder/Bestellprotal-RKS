"use client"

import * as React from "react"
import { use } from "react"
import Link from "next/link"
import { PageHeader } from "@/components/ds/page-header"
import { Breadcrumbs } from "@/components/ds/breadcrumbs"
import { StatusBadge } from "@/components/ds/status-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/lib/cart-context"
import { products, categories, getProductsByCategory } from "@/lib/mock-data"
import { unitLabels } from "@/lib/types"
import { Plus, Minus, Star, ArrowLeft } from "lucide-react"

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [quantity, setQuantity] = React.useState(1)
  const { addItem } = useCart()

  const product = products.find((p) => p.id === id)
  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-muted-foreground">Produkt nicht gefunden</p>
        <Button variant="outline" className="mt-4" asChild>
          <Link href="/katalog">Zurueck zum Katalog</Link>
        </Button>
      </div>
    )
  }

  const category = categories.find((c) => c.id === product.categoryId)
  const related = getProductsByCategory(product.categoryId).filter((p) => p.id !== product.id).slice(0, 4)

  const stockVariant = product.stockStatus === "low" ? "warning" : product.stockStatus === "unavailable" ? "destructive" : "success"
  const stockText = product.stockStatus === "low" ? "Wenig Bestand" : product.stockStatus === "unavailable" ? "Nicht verfuegbar" : "Verfuegbar"

  return (
    <>
      <PageHeader
        title={product.name}
        breadcrumbs={
          <Breadcrumbs items={[
            { label: "RDMat", href: "/dashboard" },
            { label: "Katalog", href: "/katalog" },
            { label: category?.name || "", href: `/katalog?category=${product.categoryId}` },
            { label: product.name },
          ]} />
        }
        actions={
          <Button variant="ghost" size="sm" asChild>
            <Link href="/katalog">
              <ArrowLeft className="mr-1 h-4 w-4" />
              Zurueck
            </Link>
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Image placeholder */}
        <div className="flex items-center justify-center rounded-lg border border-border bg-muted/50 p-12">
          <span className="text-5xl font-bold text-muted-foreground/30">{product.sku.slice(0, 2)}</span>
        </div>

        {/* Product info */}
        <div className="flex flex-col gap-4 lg:col-span-2">
          <Card>
            <CardContent className="flex flex-col gap-4 p-6">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={stockVariant} dot>{stockText}</StatusBadge>
                <span className="text-sm text-muted-foreground">SKU: {product.sku}</span>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>

              <Separator />

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-muted-foreground">Preis pro VPE</p>
                  <p className="text-2xl font-semibold">{product.unitPrice.toFixed(2).replace(".", ",")} EUR</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Verpackungseinheit</p>
                  <p className="text-sm font-medium">{product.packSize} ({unitLabels[product.unit]})</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Lieferant</p>
                  <p className="text-sm font-medium">{product.supplierName}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Lieferanten-Artikelnr.</p>
                  <p className="text-sm font-medium">{product.articleNumberSupplier}</p>
                </div>
              </div>

              <Separator />

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center rounded-md border border-border">
                  <button className="flex h-10 w-10 items-center justify-center hover:bg-muted" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Weniger">
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="h-10 w-14 border-x border-border bg-transparent text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  <button className="flex h-10 w-10 items-center justify-center hover:bg-muted" onClick={() => setQuantity(quantity + 1)} aria-label="Mehr">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <Button size="lg" onClick={() => addItem(product, quantity)} disabled={product.stockStatus === "unavailable"}>
                  <Plus className="mr-2 h-4 w-4" />
                  In den Warenkorb
                </Button>
                <Button variant="outline" size="lg">
                  <Star className="mr-2 h-4 w-4" />
                  Zu Favoriten
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Aehnliche Artikel aus {category?.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <Link key={p.id} href={`/katalog/${p.id}`} className="flex flex-col gap-2 rounded-md border border-border p-3 hover:bg-muted/50">
                  <span className="text-sm font-medium">{p.name}</span>
                  <span className="text-xs text-muted-foreground">{p.sku} - {p.packSize}</span>
                  <span className="text-sm font-semibold">{p.unitPrice.toFixed(2).replace(".", ",")} EUR</span>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}
