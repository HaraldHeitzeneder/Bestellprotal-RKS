"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import type { User } from "./types"
import { Role } from "./types"
import { users } from "./mock-data"

interface AuthContextValue {
  user: User | null
  login: (userId: string) => void
  logout: () => void
  isAuthenticated: boolean
  hasRole: (...roles: Role[]) => boolean
}

const AuthContext = React.createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null)
  const [initialized, setInitialized] = React.useState(false)
  const router = useRouter()

  React.useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("rdmat-user") : null
    if (stored) {
      const found = users.find((u) => u.id === stored)
      if (found) setUser(found)
    }
    setInitialized(true)
  }, [])

  const login = React.useCallback(
    (userId: string) => {
      const found = users.find((u) => u.id === userId)
      if (found) {
        setUser(found)
        localStorage.setItem("rdmat-user", userId)
        router.push("/dashboard")
      }
    },
    [router]
  )

  const logout = React.useCallback(() => {
    setUser(null)
    localStorage.removeItem("rdmat-user")
    router.push("/auth/signin")
  }, [router])

  const hasRole = React.useCallback(
    (...roles: Role[]) => {
      if (!user) return false
      return roles.includes(user.role)
    },
    [user]
  )

  if (!initialized) {
    return null
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, hasRole }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = React.useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
