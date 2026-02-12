"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard, Package, PackageOpen, ShoppingCart, CheckSquare,
  RefreshCw, BarChart3, Settings, Shield,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"
import { Role } from "@/lib/types"

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Katalog", href: "/katalog", icon: Package },
  { label: "Beladepakete", href: "/pakete", icon: PackageOpen },
  { label: "Bestellungen", href: "/bestellungen", icon: ShoppingCart },
  { label: "Genehmigungen", href: "/genehmigungen", icon: CheckSquare, roles: [Role.ADMIN, Role.APPROVER] as Role[] },
  { label: "Wiederkehrend", href: "/wiederkehrend", icon: RefreshCw },
  { label: "Berichte", href: "/berichte", icon: BarChart3, roles: [Role.ADMIN, Role.APPROVER] as Role[] },
  { label: "Verwaltung", href: "/verwaltung", icon: Settings, roles: [Role.ADMIN] as Role[] },
]

export function MobileNav() {
  const pathname = usePathname()
  const { hasRole } = useAuth()

  const filteredItems = navItems.filter((item) => {
    if (!item.roles) return true
    return hasRole(...item.roles)
  })

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-14 items-center gap-2 border-b border-sidebar-border px-4">
        <Shield className="h-6 w-6 text-sidebar-primary" />
        <span className="font-heading text-lg font-bold">RDMat</span>
      </div>
      <nav className="flex-1 overflow-y-auto px-2 py-3">
        <ul className="flex flex-col gap-0.5">
          {filteredItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-primary"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
