"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Bell, Search, ShoppingCart, Menu, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAuth } from "@/lib/auth-context"
import { useCart } from "@/lib/cart-context"
import { CartSheet } from "./cart-sheet"
import { MobileNav } from "./mobile-nav"

const pathTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/katalog": "Produktkatalog",
  "/pakete": "Beladepakete",
  "/bestellungen": "Bestellungen",
  "/bestellungen/neu": "Neue Bestellung",
  "/genehmigungen": "Genehmigungen",
  "/wiederkehrend": "Wiederkehrende Bestellungen",
  "/berichte": "Berichte",
  "/verwaltung": "Verwaltung",
}

export function AppHeader() {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const { totalItems, setCartOpen } = useCart()

  const pageTitle = pathTitles[pathname] || ""

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border bg-background px-4 lg:px-6">
      {/* Mobile menu */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Menue oeffnen</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64 p-0">
          <MobileNav />
        </SheetContent>
      </Sheet>

      {/* Mobile logo */}
      <Link href="/dashboard" className="flex items-center gap-2 md:hidden">
        <Shield className="h-5 w-5 text-primary" />
        <span className="font-heading font-bold">RDMat</span>
      </Link>

      {/* Page title (desktop) */}
      <div className="hidden md:block">
        <h2 className="text-sm font-medium text-foreground">{pageTitle}</h2>
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* Search trigger */}
        <Button variant="ghost" size="icon" className="text-muted-foreground" aria-label="Suche">
          <Search className="h-4 w-4" />
        </Button>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative text-muted-foreground" aria-label="Benachrichtigungen">
          <Bell className="h-4 w-4" />
          <Badge className="absolute -right-0.5 -top-0.5 h-4 min-w-4 rounded-full px-1 text-[10px]">
            3
          </Badge>
        </Button>

        {/* Cart */}
        <Button
          variant="ghost"
          size="icon"
          className="relative text-muted-foreground"
          onClick={() => setCartOpen(true)}
          aria-label="Warenkorb"
        >
          <ShoppingCart className="h-4 w-4" />
          {totalItems > 0 && (
            <Badge className="absolute -right-0.5 -top-0.5 h-4 min-w-4 rounded-full px-1 text-[10px]">
              {totalItems}
            </Badge>
          )}
        </Button>

        {/* User dropdown */}
        {user && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full" aria-label="Benutzermenue">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  {user.name.split(" ").map((n) => n[0]).join("")}
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{user.role}</p>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout} className="text-destructive">
                Abmelden
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      {/* Cart Sheet */}
      <CartSheet />
    </header>
  )
}
