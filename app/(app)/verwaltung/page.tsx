"use client"

import { PageHeader } from "@/components/ds/page-header"
import { Breadcrumbs } from "@/components/ds/breadcrumbs"
import { StatusBadge } from "@/components/ds/status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { users, stations, costCenters } from "@/lib/mock-data"
import { Settings, Wifi, WifiOff } from "lucide-react"

export default function VerwaltungPage() {
  return (
    <>
      <PageHeader
        title="Verwaltung"
        description="Systemeinstellungen und Konfiguration"
        breadcrumbs={<Breadcrumbs items={[{ label: "RDMat", href: "/dashboard" }, { label: "Verwaltung" }]} />}
      />

      <Tabs defaultValue="benutzer">
        <TabsList>
          <TabsTrigger value="benutzer">Benutzer</TabsTrigger>
          <TabsTrigger value="genehmigung">Genehmigungsregeln</TabsTrigger>
          <TabsTrigger value="kostenstellen">Kostenstellen</TabsTrigger>
          <TabsTrigger value="wachen">Wachen</TabsTrigger>
          <TabsTrigger value="bc">BC-Integration</TabsTrigger>
        </TabsList>

        <TabsContent value="benutzer" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-xs text-muted-foreground">
                      <th className="p-3 font-medium">Name</th>
                      <th className="p-3 font-medium">E-Mail</th>
                      <th className="p-3 font-medium">Rolle</th>
                      <th className="p-3 font-medium">Wache</th>
                      <th className="p-3 font-medium">Aktionen</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => {
                      const station = stations.find((s) => s.id === user.stationId)
                      return (
                        <tr key={user.id} className="border-b border-border last:border-0">
                          <td className="p-3 font-medium">{user.name}</td>
                          <td className="p-3 text-muted-foreground">{user.email}</td>
                          <td className="p-3">
                            <StatusBadge status={user.role === "ADMIN" ? "destructive" : user.role === "APPROVER" ? "warning" : "muted"} dot={false}>
                              {user.role}
                            </StatusBadge>
                          </td>
                          <td className="p-3 text-muted-foreground">{station?.name || "-"}</td>
                          <td className="p-3"><Button variant="ghost" size="sm">Bearbeiten</Button></td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="genehmigung" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Genehmigungsschwellen</CardTitle></CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-xs text-muted-foreground">
                      <th className="p-3 font-medium">Schwellenwert</th>
                      <th className="p-3 font-medium">Genehmiger</th>
                      <th className="p-3 font-medium">Beschreibung</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border">
                      <td className="p-3 font-medium">{'< 200 EUR'}</td>
                      <td className="p-3">Wachleiter</td>
                      <td className="p-3 text-muted-foreground">Schnellgenehmigung moeglich</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="p-3 font-medium">200 - 500 EUR</td>
                      <td className="p-3">Wachleiter</td>
                      <td className="p-3 text-muted-foreground">Standard-Genehmigung</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="p-3 font-medium">{'> 500 EUR'}</td>
                      <td className="p-3">Leiter Rettungsdienst</td>
                      <td className="p-3 text-muted-foreground">Zusaetzliche Genehmigung erforderlich</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="kostenstellen" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-xs text-muted-foreground">
                      <th className="p-3 font-medium">Code</th>
                      <th className="p-3 font-medium">Bezeichnung</th>
                      <th className="p-3 font-medium text-right">Budget</th>
                      <th className="p-3 font-medium text-right">Verbraucht</th>
                      <th className="p-3 font-medium text-right">Auslastung</th>
                    </tr>
                  </thead>
                  <tbody>
                    {costCenters.map((cc) => {
                      const pct = Math.round((cc.budgetUsed / cc.budgetTotal) * 100)
                      return (
                        <tr key={cc.id} className="border-b border-border last:border-0">
                          <td className="p-3 font-medium">{cc.code}</td>
                          <td className="p-3">{cc.name}</td>
                          <td className="p-3 text-right">{cc.budgetTotal.toLocaleString("de-DE")} EUR</td>
                          <td className="p-3 text-right">{cc.budgetUsed.toLocaleString("de-DE")} EUR</td>
                          <td className="p-3 text-right">
                            <span className={pct > 90 ? "text-destructive" : pct > 70 ? "text-warning" : "text-success"}>{pct}%</span>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="wachen" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-xs text-muted-foreground">
                      <th className="p-3 font-medium">Code</th>
                      <th className="p-3 font-medium">Name</th>
                      <th className="p-3 font-medium">Adresse</th>
                      <th className="p-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stations.map((s) => (
                      <tr key={s.id} className="border-b border-border last:border-0">
                        <td className="p-3 font-medium">{s.code}</td>
                        <td className="p-3">{s.name}</td>
                        <td className="p-3 text-muted-foreground">{s.address}</td>
                        <td className="p-3">
                          <StatusBadge status={s.isActive ? "success" : "muted"} dot>{s.isActive ? "Aktiv" : "Inaktiv"}</StatusBadge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bc" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Settings className="h-5 w-5" />
                Business Central Integration
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-center gap-3 rounded-md border border-border p-4">
                <WifiOff className="h-6 w-6 text-muted-foreground" />
                <div className="flex-1">
                  <p className="font-medium">Verbindungsstatus</p>
                  <p className="text-sm text-muted-foreground">Keine Verbindung zu Business Central konfiguriert</p>
                </div>
                <StatusBadge status="destructive" dot>Nicht verbunden</StatusBadge>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium">BC Tenant ID</label>
                  <input className="rounded-md border border-border bg-transparent px-3 py-2 text-sm" placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium">Environment</label>
                  <input className="rounded-md border border-border bg-transparent px-3 py-2 text-sm" placeholder="Production" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium">NVXAPI Mapping Group</label>
                  <input className="rounded-md border border-border bg-transparent px-3 py-2 text-sm" placeholder="RDMAT_ORDERS" />
                </div>
              </div>
              <div className="flex gap-2">
                <Button>Verbindung testen</Button>
                <Button variant="outline">Jetzt synchronisieren</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  )
}
