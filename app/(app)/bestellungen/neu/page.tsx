"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { PageHeader } from "@/components/ds/page-header"
import { Breadcrumbs } from "@/components/ds/breadcrumbs"
import { Stepper } from "@/components/ds/stepper"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { useCart } from "@/lib/cart-context"
import { stations, getCostCentersByStation } from "@/lib/mock-data"
import { Priority, unitLabels } from "@/lib/types"
import { Minus, Plus, Trash2, CheckCircle2 } from "lucide-react"

const steps = [
  { label: "Warenkorb" },
  { label: "Lieferdetails" },
  { label: "Kostenzuordnung" },
  { label: "Prioritaet" },
  { label: "Zusammenfassung" },
]

export default function NeueBestellungPage() {
  const [step, setStep] = React.useState(0)
  const [stationId, setStationId] = React.useState("")
  const [costCenterId, setCostCenterId] = React.useState("")
  const [deliveryNotes, setDeliveryNotes] = React.useState("")
  const [priority, setPriority] = React.useState<Priority>(Priority.STANDARD)
  const [orderNotes, setOrderNotes] = React.useState("")
  const [submitted, setSubmitted] = React.useState(false)
  const { items, removeItem, updateQuantity, totalAmount, clearCart } = useCart()
  const router = useRouter()

  const costCentersForStation = stationId ? getCostCentersByStation(stationId) : []
  const selectedStation = stations.find((s) => s.id === stationId)
  const selectedCC = costCentersForStation.find((c) => c.id === costCenterId)

  const handleSubmit = () => {
    setSubmitted(true)
    clearCart()
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <CheckCircle2 className="mb-4 h-16 w-16 text-success" />
        <h2 className="text-2xl font-semibold">Bestellung eingereicht</h2>
        <p className="mt-2 text-muted-foreground">Ihre Bestellung wurde zur Genehmigung weitergeleitet.</p>
        <p className="mt-1 text-sm text-muted-foreground">Bestellnummer: <span className="font-medium text-foreground">B-2026-0016</span></p>
        <div className="mt-6 flex gap-3">
          <Button asChild>
            <Link href="/bestellungen">Zu meinen Bestellungen</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/katalog">Weiter einkaufen</Link>
          </Button>
        </div>
      </div>
    )
  }

  if (items.length === 0 && step === 0) {
    return (
      <>
        <PageHeader
          title="Neue Bestellung"
          breadcrumbs={<Breadcrumbs items={[{ label: "RDMat", href: "/dashboard" }, { label: "Bestellungen", href: "/bestellungen" }, { label: "Neue Bestellung" }]} />}
        />
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-16 text-center">
          <p className="text-muted-foreground">Ihr Warenkorb ist leer</p>
          <Button className="mt-4" asChild>
            <Link href="/katalog">Zum Katalog</Link>
          </Button>
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeader
        title="Neue Bestellung"
        breadcrumbs={<Breadcrumbs items={[{ label: "RDMat", href: "/dashboard" }, { label: "Bestellungen", href: "/bestellungen" }, { label: "Neue Bestellung" }]} />}
      />

      <Stepper steps={steps} activeStep={step} className="mb-2" />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {/* Step 0: Cart review */}
          {step === 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Warenkorb pruefen</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border text-left text-xs text-muted-foreground">
                        <th className="pb-2 pr-4 font-medium">Artikel</th>
                        <th className="pb-2 pr-4 font-medium text-right">Menge</th>
                        <th className="pb-2 pr-4 font-medium text-right">Preis</th>
                        <th className="pb-2 pr-4 font-medium text-right">Gesamt</th>
                        <th className="pb-2 font-medium" />
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item) => (
                        <tr key={item.product.id} className="border-b border-border last:border-0">
                          <td className="py-2.5 pr-4">
                            <p className="font-medium">{item.product.name}</p>
                            <p className="text-xs text-muted-foreground">{item.product.sku}</p>
                          </td>
                          <td className="py-2.5 pr-4 text-right">
                            <div className="inline-flex items-center rounded-md border border-border">
                              <button className="flex h-7 w-7 items-center justify-center hover:bg-muted" onClick={() => updateQuantity(item.product.id, item.quantity - 1)}><Minus className="h-3 w-3" /></button>
                              <span className="flex h-7 w-8 items-center justify-center text-xs">{item.quantity}</span>
                              <button className="flex h-7 w-7 items-center justify-center hover:bg-muted" onClick={() => updateQuantity(item.product.id, item.quantity + 1)}><Plus className="h-3 w-3" /></button>
                            </div>
                          </td>
                          <td className="py-2.5 pr-4 text-right">{item.product.unitPrice.toFixed(2).replace(".", ",")} EUR</td>
                          <td className="py-2.5 pr-4 text-right font-medium">{(item.product.unitPrice * item.quantity).toFixed(2).replace(".", ",")} EUR</td>
                          <td className="py-2.5">
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive" onClick={() => removeItem(item.product.id)}>
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 1: Delivery details */}
          {step === 1 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Lieferdetails</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <Label>Rettungswache</Label>
                  <Select value={stationId} onValueChange={(v) => { setStationId(v); setCostCenterId("") }}>
                    <SelectTrigger><SelectValue placeholder="Wache waehlen..." /></SelectTrigger>
                    <SelectContent>
                      {stations.filter((s) => s.isActive).map((s) => (
                        <SelectItem key={s.id} value={s.id}>{s.code} - {s.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Lieferhinweise</Label>
                  <Textarea value={deliveryNotes} onChange={(e) => setDeliveryNotes(e.target.value)} placeholder="Optionale Hinweise zur Lieferung..." rows={3} />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Cost center */}
          {step === 2 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Kostenzuordnung</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <Label>Kostenstelle</Label>
                  <Select value={costCenterId} onValueChange={setCostCenterId}>
                    <SelectTrigger><SelectValue placeholder="Kostenstelle waehlen..." /></SelectTrigger>
                    <SelectContent>
                      {costCentersForStation.map((cc) => (
                        <SelectItem key={cc.id} value={cc.id}>{cc.code} - {cc.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {selectedCC && (
                  <div className="rounded-md border border-border p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span>Budget verfuegbar</span>
                      <span className="font-medium">{(selectedCC.budgetTotal - selectedCC.budgetUsed).toLocaleString("de-DE")} EUR von {selectedCC.budgetTotal.toLocaleString("de-DE")} EUR</span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-muted">
                      <div
                        className={`h-2 rounded-full ${(selectedCC.budgetUsed / selectedCC.budgetTotal) > 0.9 ? "bg-destructive" : (selectedCC.budgetUsed / selectedCC.budgetTotal) > 0.7 ? "bg-warning" : "bg-success"}`}
                        style={{ width: `${(selectedCC.budgetUsed / selectedCC.budgetTotal) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Step 3: Priority */}
          {step === 3 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Prioritaet und Bemerkungen</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <RadioGroup value={priority} onValueChange={(v) => setPriority(v as Priority)}>
                  <div className="flex items-center gap-3 rounded-md border border-border p-3">
                    <RadioGroupItem value={Priority.STANDARD} id="std" />
                    <Label htmlFor="std" className="flex-1 cursor-pointer">
                      <p className="font-medium">Standard</p>
                      <p className="text-xs text-muted-foreground">Lieferung in 3-5 Werktagen</p>
                    </Label>
                  </div>
                  <div className="flex items-center gap-3 rounded-md border border-border p-3">
                    <RadioGroupItem value={Priority.PRIORITAET} id="prio" />
                    <Label htmlFor="prio" className="flex-1 cursor-pointer">
                      <p className="font-medium">Prioritaet</p>
                      <p className="text-xs text-muted-foreground">Lieferung in 1-2 Werktagen</p>
                    </Label>
                  </div>
                  <div className="flex items-center gap-3 rounded-md border border-border p-3">
                    <RadioGroupItem value={Priority.DRINGEND} id="urg" />
                    <Label htmlFor="urg" className="flex-1 cursor-pointer">
                      <p className="font-medium">Dringend</p>
                      <p className="text-xs text-muted-foreground">Gleicher / naechster Tag</p>
                    </Label>
                  </div>
                  <div className="flex items-center gap-3 rounded-md border border-border p-3">
                    <RadioGroupItem value={Priority.NOTFALL} id="emg" />
                    <Label htmlFor="emg" className="flex-1 cursor-pointer">
                      <p className="font-medium">Notfall</p>
                      <p className="text-xs text-destructive">Sofortige Bearbeitung - automatische Eskalation</p>
                    </Label>
                  </div>
                </RadioGroup>
                <div className="flex flex-col gap-2">
                  <Label>Bemerkungen zur Bestellung</Label>
                  <Textarea value={orderNotes} onChange={(e) => setOrderNotes(e.target.value)} placeholder="Optionale Bemerkungen..." rows={3} />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 4: Summary */}
          {step === 4 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Zusammenfassung</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div><p className="text-xs text-muted-foreground">Wache</p><p className="text-sm font-medium">{selectedStation?.name || "-"}</p></div>
                  <div><p className="text-xs text-muted-foreground">Kostenstelle</p><p className="text-sm font-medium">{selectedCC?.code} {selectedCC?.name || "-"}</p></div>
                  <div><p className="text-xs text-muted-foreground">Prioritaet</p><p className="text-sm font-medium">{priority}</p></div>
                  <div><p className="text-xs text-muted-foreground">Positionen</p><p className="text-sm font-medium">{items.length} Artikel</p></div>
                </div>
                <div className="overflow-x-auto rounded-md border border-border">
                  <table className="w-full text-sm">
                    <tbody>
                      {items.map((item) => (
                        <tr key={item.product.id} className="border-b border-border last:border-0">
                          <td className="p-2.5">{item.product.name}</td>
                          <td className="p-2.5 text-right text-muted-foreground">{item.quantity}x</td>
                          <td className="p-2.5 text-right font-medium">{(item.product.unitPrice * item.quantity).toFixed(2).replace(".", ",")} EUR</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar summary */}
        <div className="lg:sticky lg:top-20">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Bestelluebersicht</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{items.length} Artikel</span>
                <span className="font-semibold">{totalAmount.toFixed(2).replace(".", ",")} EUR</span>
              </div>
              <div className="flex gap-2">
                {step > 0 && (
                  <Button variant="outline" className="flex-1" onClick={() => setStep(step - 1)}>
                    Zurueck
                  </Button>
                )}
                {step < 4 ? (
                  <Button className="flex-1" onClick={() => setStep(step + 1)}
                    disabled={(step === 1 && !stationId) || (step === 2 && !costCenterId)}
                  >
                    Weiter
                  </Button>
                ) : (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button className="flex-1">Bestellung absenden</Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Bestellung einreichen?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Die Bestellung wird zur Genehmigung eingereicht. Nach Genehmigung wird sie an den Lieferanten weitergeleitet.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Abbrechen</AlertDialogCancel>
                        <AlertDialogAction onClick={handleSubmit}>Bestellung absenden</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
