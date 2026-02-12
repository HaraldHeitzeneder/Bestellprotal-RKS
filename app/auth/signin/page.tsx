"use client"

import * as React from "react"
import { Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { useAuth } from "@/lib/auth-context"
import { users } from "@/lib/mock-data"

export default function SignInPage() {
  const [selectedUserId, setSelectedUserId] = React.useState("")
  const { login } = useAuth()

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
            <Shield className="h-7 w-7 text-primary-foreground" />
          </div>
          <CardTitle className="text-xl font-heading">RDMat</CardTitle>
          <CardDescription>
            Rettungsdienst-Materialbestellportal
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button className="w-full" size="lg" onClick={() => selectedUserId && login(selectedUserId)}>
            <svg className="mr-2 h-5 w-5" viewBox="0 0 21 21" fill="none" aria-hidden="true">
              <rect x="1" y="1" width="9" height="9" fill="currentColor" opacity="0.8" />
              <rect x="11" y="1" width="9" height="9" fill="currentColor" opacity="0.6" />
              <rect x="1" y="11" width="9" height="9" fill="currentColor" opacity="0.6" />
              <rect x="11" y="11" width="9" height="9" fill="currentColor" opacity="0.4" />
            </svg>
            Mit Microsoft anmelden
          </Button>

          <div className="relative">
            <Separator />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-xs text-muted-foreground">
              Demo-Zugang
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <Select value={selectedUserId} onValueChange={setSelectedUserId}>
              <SelectTrigger>
                <SelectValue placeholder="Demo-Benutzer waehlen..." />
              </SelectTrigger>
              <SelectContent>
                {users.map((user) => (
                  <SelectItem key={user.id} value={user.id}>
                    <div className="flex flex-col">
                      <span className="font-medium">{user.name}</span>
                      <span className="text-xs text-muted-foreground">{user.role}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              className="w-full"
              disabled={!selectedUserId}
              onClick={() => login(selectedUserId)}
            >
              Als Demo-Benutzer anmelden
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
