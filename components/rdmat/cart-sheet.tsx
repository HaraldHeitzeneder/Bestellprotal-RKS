"use client"

import Link from "next/link"
import { Minus, Plus, Trash2, ShoppingCart } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useCart } from "@/lib/cart-context"
import { unitLabels } from "@/lib/types"

export function CartSheet() {
  const { items, removeItem, updateQuantity, totalAmount, totalItems, isCartOpen, setCartOpen } = useCart()

  return (
    <Sheet open={isCartOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="flex w-full flex-col sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Warenkorb ({totalItems})
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
            <ShoppingCart className="h-12 w-12 text-muted-foreground/40" />
            <p className="text-sm text-muted-foreground">Ihr Warenkorb ist leer</p>
            <Button variant="outline" size="sm" onClick={() => setCartOpen(false)} asChild>
              <Link href="/katalog">Zum Katalog</Link>
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 -mx-6 px-6">
              <div className="flex flex-col gap-4 py-2">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-muted text-xs text-muted-foreground">
                      {item.product.sku.slice(0, 2)}
                    </div>
                    <div className="flex flex-1 flex-col gap-1">
                      <p className="text-sm font-medium leading-tight">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.product.sku} - {item.product.packSize}
                      </p>
                      {item.bundleName && (
                        <p className="text-xs text-primary">{item.bundleName}</p>
                      )}
                      <div className="flex items-center gap-2">
                        <div className="flex items-center rounded-md border border-border">
                          <button
                            className="flex h-7 w-7 items-center justify-center text-muted-foreground hover:text-foreground"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            aria-label="Menge verringern"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="flex h-7 w-8 items-center justify-center text-xs font-medium">
                            {item.quantity}
                          </span>
                          <button
                            className="flex h-7 w-7 items-center justify-center text-muted-foreground hover:text-foreground"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            aria-label="Menge erhoehen"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {unitLabels[item.product.unit]}
                        </span>
                        <span className="ml-auto text-sm font-medium">
                          {(item.product.unitPrice * item.quantity).toFixed(2).replace(".", ",")} EUR
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-muted-foreground hover:text-destructive"
                          onClick={() => removeItem(item.product.id)}
                          aria-label="Entfernen"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <Separator />

            <div className="flex flex-col gap-3 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Gesamt</span>
                <span className="text-lg font-semibold">{totalAmount.toFixed(2).replace(".", ",")} EUR</span>
              </div>
              <Button
                className="w-full"
                onClick={() => setCartOpen(false)}
                asChild
              >
                <Link href="/bestellungen/neu">Zur Bestellung</Link>
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setCartOpen(false)}
                asChild
              >
                <Link href="/katalog">Weiter einkaufen</Link>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
