"use client"

import * as React from "react"
import { PageHeader } from "@/components/ds/page-header"
import { Breadcrumbs } from "@/components/ds/breadcrumbs"
import { StatusBadge } from "@/components/ds/status-badge"
import { SearchInput } from "@/components/ds/search-input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useCart } from "@/lib/cart-context"
import { products, categories, getProductsByCategory } from "@/lib/mock-data"
import { unitLabels } from "@/lib/types"
import type { Product } from "@/lib/types"
import { List, LayoutGrid, Plus, Minus, Star, X } from "lucide-react"
import Link from "next/link"

export default function KatalogPage() {
  const [search, setSearch] = React.useState("")
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([])
  const [sortBy, setSortBy] = React.useState("name-asc")
  const [view, setView] = React.useState("list")
  const [quantities, setQuantities] = React.useState<Record<string, number>>({})
  const [favorites, setFavorites] = React.useState<Set<string>>(() => {
    if (typeof window === "undefined") return new Set()
    const stored = localStorage.getItem("rdmat-favorites")
    return stored ? new Set(JSON.parse(stored)) : new Set()
  })
  const [showFavorites, setShowFavorites] = React.useState(false)
  const { addItem } = useCart()

  // Filter products
  let filtered = products.filter((p) => p.isActive)

  if (search) {
    const q = search.toLowerCase()
    filtered = filtered.filter(
      (p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    )
  }

  if (selectedCategories.length > 0) {
    filtered = filtered.filter((p) => selectedCategories.includes(p.categoryId))
  }

  if (showFavorites) {
    filtered = filtered.filter((p) => favorites.has(p.id))
  }

  // Sort
  filtered.sort((a, b) => {
    switch (sortBy) {
      case "name-asc": return a.name.localeCompare(b.name, "de")
      case "name-desc": return b.name.localeCompare(a.name, "de")
      case "price-asc": return a.unitPrice - b.unitPrice
      case "price-desc": return b.unitPrice - a.unitPrice
      default: return 0
    }
  })

  const toggleCategory = (catId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(catId) ? prev.filter((c) => c !== catId) : [...prev, catId]
    )
  }

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(productId)) next.delete(productId)
      else next.add(productId)
      localStorage.setItem("rdmat-favorites", JSON.stringify(Array.from(next)))
      return next
    })
  }

  const getQty = (id: string) => quantities[id] || 1
  const setQty = (id: string, val: number) => setQuantities((p) => ({ ...p, [id]: Math.max(1, val) }))

  const handleAdd = (product: Product) => {
    addItem(product, getQty(product.id))
    setQuantities((p) => ({ ...p, [product.id]: 1 }))
  }

  const stockBadge = (status?: string) => {
    switch (status) {
      case "available": return <StatusBadge status="success" dot>Verfuegbar</StatusBadge>
      case "low": return <StatusBadge status="warning" dot>Wenig Bestand</StatusBadge>
      case "unavailable": return <StatusBadge status="destructive" dot>Nicht verfuegbar</StatusBadge>
      default: return <StatusBadge status="success" dot>Verfuegbar</StatusBadge>
    }
  }

  return (
    <>
      <PageHeader
        title="Produktkatalog"
        description={`${filtered.length} Artikel verfuegbar`}
        breadcrumbs={<Breadcrumbs items={[{ label: "RDMat", href: "/dashboard" }, { label: "Katalog" }]} />}
      />

      <div className="flex flex-col gap-4 lg:flex-row">
        {/* Category Sidebar */}
        <div className="w-full shrink-0 lg:w-56">
          <Card>
            <CardContent className="p-4">
              <h3 className="mb-3 text-sm font-semibold">Kategorien</h3>
              <div className="flex flex-col gap-1.5">
                {categories.map((cat) => {
                  const count = getProductsByCategory(cat.id).length
                  return (
                    <label key={cat.id} className="flex items-center gap-2 text-sm cursor-pointer hover:text-foreground">
                      <Checkbox
                        checked={selectedCategories.includes(cat.id)}
                        onCheckedChange={() => toggleCategory(cat.id)}
                      />
                      <span className="flex-1 truncate">{cat.name}</span>
                      <span className="text-xs text-muted-foreground">{count}</span>
                    </label>
                  )
                })}
              </div>
              <Button
                variant={showFavorites ? "default" : "outline"}
                size="sm"
                className="mt-4 w-full"
                onClick={() => setShowFavorites(!showFavorites)}
              >
                <Star className="mr-1 h-3.5 w-3.5" />
                Meine Favoriten
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Product Area */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <div className="flex-1">
              <SearchInput
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Produkt, SKU oder Beschreibung suchen..."
                className="max-w-sm"
              />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name-asc">Name A-Z</SelectItem>
                <SelectItem value="name-desc">Name Z-A</SelectItem>
                <SelectItem value="price-asc">Preis aufsteigend</SelectItem>
                <SelectItem value="price-desc">Preis absteigend</SelectItem>
              </SelectContent>
            </Select>
            <ToggleGroup type="single" value={view} onValueChange={(v) => v && setView(v)}>
              <ToggleGroupItem value="list" aria-label="Listenansicht">
                <List className="h-4 w-4" />
              </ToggleGroupItem>
              <ToggleGroupItem value="grid" aria-label="Kachelansicht">
                <LayoutGrid className="h-4 w-4" />
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          {/* Active filters */}
          {(selectedCategories.length > 0 || showFavorites) && (
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {selectedCategories.map((catId) => {
                const cat = categories.find((c) => c.id === catId)
                return (
                  <Badge key={catId} variant="secondary" className="gap-1">
                    {cat?.name}
                    <button onClick={() => toggleCategory(catId)} aria-label="Filter entfernen">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )
              })}
              {showFavorites && (
                <Badge variant="secondary" className="gap-1">
                  Favoriten
                  <button onClick={() => setShowFavorites(false)} aria-label="Filter entfernen">
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              <Button variant="ghost" size="sm" onClick={() => { setSelectedCategories([]); setShowFavorites(false) }}>
                Alle Filter entfernen
              </Button>
            </div>
          )}

          {/* Products */}
          {view === "list" ? (
            <div className="rounded-lg border border-border bg-card">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-xs text-muted-foreground">
                      <th className="p-3 font-medium" />
                      <th className="p-3 font-medium">Artikel</th>
                      <th className="p-3 font-medium">Packung</th>
                      <th className="p-3 font-medium">Einheit</th>
                      <th className="p-3 font-medium">Preis</th>
                      <th className="p-3 font-medium">Status</th>
                      <th className="p-3 font-medium">Menge</th>
                      <th className="p-3 font-medium" />
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((product) => (
                      <tr key={product.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                        <td className="p-3">
                          <button onClick={() => toggleFavorite(product.id)} className="text-muted-foreground hover:text-warning" aria-label="Favorit">
                            <Star className={`h-4 w-4 ${favorites.has(product.id) ? "fill-warning text-warning" : ""}`} />
                          </button>
                        </td>
                        <td className="p-3">
                          <Link href={`/katalog/${product.id}`} className="font-medium hover:text-primary">
                            {product.name}
                          </Link>
                          <p className="text-xs text-muted-foreground">{product.sku}</p>
                        </td>
                        <td className="p-3 text-muted-foreground">{product.packSize}</td>
                        <td className="p-3 text-muted-foreground">{unitLabels[product.unit]}</td>
                        <td className="p-3 font-medium">{product.unitPrice.toFixed(2).replace(".", ",")} EUR</td>
                        <td className="p-3">{stockBadge(product.stockStatus)}</td>
                        <td className="p-3">
                          <div className="flex items-center rounded-md border border-border">
                            <button className="flex h-8 w-8 items-center justify-center hover:bg-muted" onClick={() => setQty(product.id, getQty(product.id) - 1)} aria-label="Weniger">
                              <Minus className="h-3 w-3" />
                            </button>
                            <input
                              type="number"
                              min="1"
                              value={getQty(product.id)}
                              onChange={(e) => setQty(product.id, parseInt(e.target.value) || 1)}
                              className="h-8 w-12 border-x border-border bg-transparent text-center text-sm [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                            />
                            <button className="flex h-8 w-8 items-center justify-center hover:bg-muted" onClick={() => setQty(product.id, getQty(product.id) + 1)} aria-label="Mehr">
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </td>
                        <td className="p-3">
                          <Button size="sm" onClick={() => handleAdd(product)} disabled={product.stockStatus === "unavailable"}>
                            <Plus className="mr-1 h-3.5 w-3.5" />
                            Hinzufuegen
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => (
                <Card key={product.id} className="flex flex-col">
                  <CardContent className="flex flex-1 flex-col gap-3 p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md bg-muted text-lg font-bold text-muted-foreground">
                        {product.sku.slice(0, 2)}
                      </div>
                      <button onClick={() => toggleFavorite(product.id)} className="text-muted-foreground hover:text-warning" aria-label="Favorit">
                        <Star className={`h-4 w-4 ${favorites.has(product.id) ? "fill-warning text-warning" : ""}`} />
                      </button>
                    </div>
                    <div className="flex-1">
                      <Link href={`/katalog/${product.id}`} className="font-medium hover:text-primary">
                        {product.name}
                      </Link>
                      <p className="text-xs text-muted-foreground">{product.sku} - {product.packSize}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold">{product.unitPrice.toFixed(2).replace(".", ",")} EUR</span>
                      {stockBadge(product.stockStatus)}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center rounded-md border border-border">
                        <button className="flex h-8 w-8 items-center justify-center hover:bg-muted" onClick={() => setQty(product.id, getQty(product.id) - 1)} aria-label="Weniger">
                          <Minus className="h-3 w-3" />
                        </button>
                        <input
                          type="number"
                          min="1"
                          value={getQty(product.id)}
                          onChange={(e) => setQty(product.id, parseInt(e.target.value) || 1)}
                          className="h-8 w-10 border-x border-border bg-transparent text-center text-sm [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                        />
                        <button className="flex h-8 w-8 items-center justify-center hover:bg-muted" onClick={() => setQty(product.id, getQty(product.id) + 1)} aria-label="Mehr">
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <Button size="sm" className="flex-1" onClick={() => handleAdd(product)} disabled={product.stockStatus === "unavailable"}>
                        <Plus className="mr-1 h-3.5 w-3.5" />
                        Hinzufuegen
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-12 text-center">
              <p className="text-sm text-muted-foreground">Keine Produkte gefunden</p>
              <Button variant="outline" size="sm" className="mt-3" onClick={() => { setSearch(""); setSelectedCategories([]); setShowFavorites(false) }}>
                Filter zuruecksetzen
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
