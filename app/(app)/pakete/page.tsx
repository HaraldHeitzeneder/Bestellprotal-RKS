"use client"

import * as React from "react"
import Link from "next/link"
import { PageHeader } from "@/components/ds/page-header"
import { Breadcrumbs } from "@/components/ds/breadcrumbs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useCart } from "@/lib/cart-context"
import { bundles, getProductById, getBundleTotal } from "@/lib/mock-data"
import { VehicleType, vehicleTypeLabels } from "@/lib/types"
import { PackageOpen, ShoppingCart } from "lucide-react"

const vehicleColors: Record<VehicleType, string> = {
  [VehicleType.RTW]: "border-t-primary",
  [VehicleType.NEF]: "border-t-destructive",
  [VehicleType.KTW]: "border-t-success",
  [VehicleType.ITW]: "border-t-info",
  [VehicleType.ALLGEMEIN]: "border-t-muted-foreground",
}

export default function PaketePage() {
  const [activeTab, setActiveTab] = React.useState("alle")
  const { addItem } = useCart()

  const filtered = activeTab === "alle"
    ? bundles
    : bundles.filter((b) => b.vehicleType === activeTab)

  const addBundleToCart = (bundleId: string) => {
    const bundle = bundles.find((b) => b.id === bundleId)
    if (!bundle) return
    bundle.items.forEach((item) => {
      const product = getProductById(item.productId)
      if (product) addItem(product, item.quantity, undefined, bundle.id, bundle.name)
    })
  }

  return (
    <>
      <PageHeader
        title="Beladepakete"
        description="Vorkonfigurierte Materialpakete fuer die Fahrzeugbeladung"
        breadcrumbs={<Breadcrumbs items={[{ label: "RDMat", href: "/dashboard" }, { label: "Beladepakete" }]} />}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="alle">Alle</TabsTrigger>
          <TabsTrigger value={VehicleType.RTW}>RTW</TabsTrigger>
          <TabsTrigger value={VehicleType.NEF}>NEF</TabsTrigger>
          <TabsTrigger value={VehicleType.KTW}>KTW</TabsTrigger>
          <TabsTrigger value={VehicleType.ALLGEMEIN}>Allgemein</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {filtered.map((bundle) => {
              const total = getBundleTotal(bundle)
              const requiredCount = bundle.items.filter((i) => i.isRequired).length
              const optionalCount = bundle.items.length - requiredCount

              return (
                <Card key={bundle.id} className={`border-t-4 ${vehicleColors[bundle.vehicleType]}`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-base">{bundle.name}</CardTitle>
                        <p className="mt-1 text-sm text-muted-foreground">{bundle.description}</p>
                      </div>
                      <Badge variant="outline">{vehicleTypeLabels[bundle.vehicleType]}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-muted-foreground">{bundle.items.length} Artikel</span>
                      <span className="text-muted-foreground">{requiredCount} Pflicht / {optionalCount} Optional</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold">{total.toFixed(2).replace(".", ",")} EUR</span>
                      <span className="text-xs text-muted-foreground">geschaetzter Gesamtpreis</span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1" asChild>
                        <Link href={`/pakete/${bundle.id}`}>
                          <PackageOpen className="mr-1 h-4 w-4" />
                          Details
                        </Link>
                      </Button>
                      <Button className="flex-1" onClick={() => addBundleToCart(bundle.id)}>
                        <ShoppingCart className="mr-1 h-4 w-4" />
                        In Warenkorb
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>
      </Tabs>
    </>
  )
}
