"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard, Package, PackageOpen, ShoppingCart, CheckSquare,
  RefreshCw, BarChart3, Settings, ChevronLeft, ChevronRight, LogOut, Shield,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { Role } from "@/lib/types"

interface NavItem {
  label: string
  href: string
  icon: React.ElementType
  roles?: Role[]
  badge?: string
}

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Katalog", href: "/katalog", icon: Package },
  { label: "Beladepakete", href: "/pakete", icon: PackageOpen },
  { label: "Bestellungen", href: "/bestellungen", icon: ShoppingCart },
  { label: "Genehmigungen", href: "/genehmigungen", icon: CheckSquare, roles: [Role.ADMIN, Role.APPROVER], badge: "4" },
  { label: "Wiederkehrend", href: "/wiederkehrend", icon: RefreshCw },
  { label: "Berichte", href: "/berichte", icon: BarChart3, roles: [Role.ADMIN, Role.APPROVER] },
  { label: "Verwaltung", href: "/verwaltung", icon: Settings, roles: [Role.ADMIN] },
]

export function RDMatSidebar() {
  const [collapsed, setCollapsed] = React.useState(false)
  const pathname = usePathname()
  const { user, logout, hasRole } = useAuth()

  const filteredItems = navItems.filter((item) => {
    if (!item.roles) return true
    return hasRole(...item.roles)
  })

  return (
    <aside
      className={cn(
        "hidden md:flex h-screen flex-col bg-sidebar text-sidebar-foreground transition-all duration-300 border-r border-sidebar-border",
        collapsed ? "w-16" : "w-60"
      )}
    >
      {/* Logo */}
      <div className="flex h-14 items-center justify-between border-b border-sidebar-border px-3">
        {!collapsed && (
          <Link href="/dashboard" className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-sidebar-primary" />
            <span className="font-heading text-lg font-bold text-sidebar-foreground">RDMat</span>
          </Link>
        )}
        {collapsed && (
          <Link href="/dashboard" className="mx-auto">
            <Shield className="h-6 w-6 text-sidebar-primary" />
          </Link>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-3" aria-label="Hauptnavigation">
        <ul className="flex flex-col gap-0.5">
          {filteredItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/")

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-primary"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                    collapsed && "justify-center px-0"
                  )}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!collapsed && (
                    <>
                      <span className="flex-1">{item.label}</span>
                      {item.badge && (
                        <span className="rounded-full bg-sidebar-primary/20 px-1.5 py-0.5 text-[10px] font-semibold text-sidebar-primary">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Collapse toggle */}
      <div className="border-t border-sidebar-border px-2 py-2">
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-center text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Sidebar erweitern" : "Sidebar einklappen"}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          {!collapsed && <span className="ml-2 text-xs">Einklappen</span>}
        </Button>
      </div>

      {/* User section */}
      {user && (
        <div className="border-t border-sidebar-border p-3">
          <div className={cn("flex items-center gap-3", collapsed && "justify-center")}>
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sidebar-primary text-xs font-semibold text-sidebar-primary-foreground">
              {user.name.split(" ").map((n) => n[0]).join("")}
            </div>
            {!collapsed && (
              <div className="flex-1 overflow-hidden">
                <p className="truncate text-sm font-medium text-sidebar-foreground">{user.name}</p>
                <p className="truncate text-xs text-sidebar-foreground/60">{user.role}</p>
              </div>
            )}
            {!collapsed && (
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 shrink-0 text-sidebar-foreground/60 hover:text-sidebar-foreground"
                onClick={logout}
                aria-label="Abmelden"
              >
                <LogOut className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
          {!collapsed && (
            <p className="mt-2 text-center text-[10px] text-sidebar-foreground/40">RDMat v1.0</p>
          )}
        </div>
      )}
    </aside>
  )
}
