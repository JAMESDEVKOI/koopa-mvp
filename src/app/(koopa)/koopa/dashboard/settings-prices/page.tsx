"use client"

import { useState } from "react"
import PageContainer from "@/modules/core/layout/page-container"
import { Heading } from "@/modules/core/ui/heading"
import { Separator } from "@/modules/core/ui/separator"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/modules/core/ui/card"
import { Badge } from "@/modules/core/ui/badge"
import { Button } from "@/modules/core/ui/button"
import { Input } from "@/modules/core/ui/input"
import { Label } from "@/modules/core/ui/label"
import { Icons } from "@/modules/core/components/icons"
import { Switch } from "@/modules/core/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/core/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/modules/core/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/modules/core/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/modules/core/ui/tabs"

const breadcrumbItems = [
  { title: "Dashboard", link: "/koopa/dashboard" },
  { title: "Ajustes de Precios", link: "/koopa/dashboard/settings-prices" },
]

interface PricingRule {
  id: string
  name: string
  type: "percentage" | "fixed" | "competitive"
  condition: string
  action: string
  value: number
  enabled: boolean
  priority: number
  lastApplied?: string
}

const mockPricingRules: PricingRule[] = [
  {
    id: "1",
    name: "Descuento por Volumen",
    type: "percentage",
    condition: "Cantidad > 100 unidades",
    action: "Reducir precio",
    value: 10,
    enabled: true,
    priority: 1,
    lastApplied: "2024-01-15"
  },
  {
    id: "2",
    name: "Igualar Competencia",
    type: "competitive",
    condition: "Precio > Promedio Mercado + 5%",
    action: "Igualar al promedio",
    value: 0,
    enabled: true,
    priority: 2,
    lastApplied: "2024-01-14"
  },
  {
    id: "3",
    name: "Precio Mínimo",
    type: "fixed",
    condition: "Precio < Costo + 20%",
    action: "Establecer precio mínimo",
    value: 20,
    enabled: true,
    priority: 3,
    lastApplied: "2024-01-10"
  },
  {
    id: "4",
    name: "Promoción Temporada",
    type: "percentage",
    condition: "Producto = Categoría Especial",
    action: "Reducir precio",
    value: 15,
    enabled: false,
    priority: 4
  },
]

interface PriceAdjustment {
  id: string
  product: string
  currentPrice: number
  suggestedPrice: number
  change: number
  reason: string
  impact: "high" | "medium" | "low"
  status: "pending" | "applied" | "rejected"
}

const mockAdjustments: PriceAdjustment[] = [
  {
    id: "1",
    product: "Producto A",
    currentPrice: 50,
    suggestedPrice: 48,
    change: -4,
    reason: "Competencia bajó precios",
    impact: "high",
    status: "pending"
  },
  {
    id: "2",
    product: "Producto B",
    currentPrice: 120,
    suggestedPrice: 115,
    change: -4.17,
    reason: "Precio superior al mercado",
    impact: "medium",
    status: "pending"
  },
  {
    id: "3",
    product: "Producto C",
    currentPrice: 35,
    suggestedPrice: 38,
    change: 8.57,
    reason: "Precio inferior - Oportunidad",
    impact: "low",
    status: "pending"
  },
]

export default function SettingsPricesPage() {
  const [rules, setRules] = useState<PricingRule[]>(mockPricingRules)
  const [adjustments, setAdjustments] = useState<PriceAdjustment[]>(mockAdjustments)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingRule, setEditingRule] = useState<PricingRule | null>(null)

  const toggleRule = (id: string) => {
    setRules(rules.map(rule =>
      rule.id === id ? { ...rule, enabled: !rule.enabled } : rule
    ))
  }

  const deleteRule = (id: string) => {
    setRules(rules.filter(rule => rule.id !== id))
  }

  const handleEditRule = (rule: PricingRule) => {
    setEditingRule(rule)
    setIsDialogOpen(true)
  }

  const handleCreateRule = () => {
    setEditingRule(null)
    setIsDialogOpen(true)
  }

  const applyAdjustment = (id: string) => {
    setAdjustments(adjustments.map(adj =>
      adj.id === id ? { ...adj, status: "applied" as const } : adj
    ))
  }

  const rejectAdjustment = (id: string) => {
    setAdjustments(adjustments.map(adj =>
      adj.id === id ? { ...adj, status: "rejected" as const } : adj
    ))
  }

  const impactConfig = {
    high: { color: "text-red-600", bg: "bg-red-100", label: "Alto Impacto" },
    medium: { color: "text-yellow-600", bg: "bg-yellow-100", label: "Impacto Medio" },
    low: { color: "text-green-600", bg: "bg-green-100", label: "Bajo Impacto" }
  }

  return (
    <PageContainer scrollable={true} breadcrumbItems={breadcrumbItems}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Heading
            title="Ajustes de Precios Automáticos"
            description="Configura reglas y automatiza ajustes de precios"
          />
          <Badge variant="outline" className="text-sm">
            Solo ADMIN
          </Badge>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Reglas Activas</CardTitle>
              <Icons.settings2 className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {rules.filter(r => r.enabled).length}
              </div>
              <p className="text-xs text-muted-foreground">
                De {rules.length} reglas totales
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Ajustes Pendientes</CardTitle>
              <Icons.clipboardList className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {adjustments.filter(a => a.status === "pending").length}
              </div>
              <p className="text-xs text-muted-foreground">
                Requieren aprobación
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Ajustes Aplicados</CardTitle>
              <Icons.trendingUp className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {adjustments.filter(a => a.status === "applied").length}
              </div>
              <p className="text-xs text-muted-foreground">
                En los últimos 7 días
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Impacto Estimado</CardTitle>
              <Icons.dollar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+$2,500</div>
              <p className="text-xs text-muted-foreground">
                Si se aplican ajustes
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="rules" className="space-y-4">
          <TabsList>
            <TabsTrigger value="rules">Reglas de Precio</TabsTrigger>
            <TabsTrigger value="adjustments">Ajustes Sugeridos</TabsTrigger>
            <TabsTrigger value="config">Configuración</TabsTrigger>
          </TabsList>

          <TabsContent value="rules" className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-muted-foreground">
                {rules.filter(r => r.enabled).length} de {rules.length} reglas activas
              </p>
              <Button onClick={handleCreateRule}>
                <Icons.add className="mr-2 h-4 w-4" />
                Nueva Regla
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Reglas de Precio Configuradas</CardTitle>
                <CardDescription>
                  Las reglas se aplican automáticamente según su prioridad
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Prioridad</TableHead>
                      <TableHead>Nombre</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Condición</TableHead>
                      <TableHead>Acción</TableHead>
                      <TableHead>Última Aplicación</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rules.map((rule) => (
                      <TableRow key={rule.id}>
                        <TableCell>
                          <Badge variant="outline">#{rule.priority}</Badge>
                        </TableCell>
                        <TableCell className="font-medium">{rule.name}</TableCell>
                        <TableCell className="capitalize">{rule.type}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {rule.condition}
                        </TableCell>
                        <TableCell className="text-sm">
                          {rule.action} {rule.value > 0 && `${rule.value}%`}
                        </TableCell>
                        <TableCell className="text-sm">
                          {rule.lastApplied ? new Date(rule.lastApplied).toLocaleDateString() : 'Nunca'}
                        </TableCell>
                        <TableCell>
                          <Switch
                            checked={rule.enabled}
                            onCheckedChange={() => toggleRule(rule.id)}
                          />
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEditRule(rule)}
                            >
                              <Icons.settings className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => deleteRule(rule.id)}
                            >
                              <Icons.trash className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="adjustments" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Ajustes Sugeridos</CardTitle>
                <CardDescription>
                  Ajustes automáticos basados en reglas y análisis de mercado
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {adjustments.filter(a => a.status === "pending").map((adjustment) => (
                    <Card key={adjustment.id}>
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-4 mb-2">
                              <h3 className="font-semibold text-lg">{adjustment.product}</h3>
                              <Badge className={impactConfig[adjustment.impact].bg}>
                                <span className={impactConfig[adjustment.impact].color}>
                                  {impactConfig[adjustment.impact].label}
                                </span>
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">
                              {adjustment.reason}
                            </p>
                            <div className="grid grid-cols-3 gap-4">
                              <div>
                                <p className="text-sm text-muted-foreground">Precio Actual</p>
                                <p className="text-xl font-bold">${adjustment.currentPrice}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Precio Sugerido</p>
                                <p className="text-xl font-bold text-blue-600">
                                  ${adjustment.suggestedPrice}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Cambio</p>
                                <p className={`text-xl font-bold ${adjustment.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                  {adjustment.change > 0 ? '+' : ''}{adjustment.change.toFixed(2)}%
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col gap-2 ml-4">
                            <Button
                              variant="default"
                              onClick={() => applyAdjustment(adjustment.id)}
                            >
                              <Icons.check className="mr-2 h-4 w-4" />
                              Aplicar
                            </Button>
                            <Button
                              variant="outline"
                              onClick={() => rejectAdjustment(adjustment.id)}
                            >
                              <Icons.close className="mr-2 h-4 w-4" />
                              Rechazar
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  {adjustments.filter(a => a.status === "pending").length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      <Icons.check className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No hay ajustes pendientes</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="config" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Configuración General</CardTitle>
                <CardDescription>
                  Configuración del sistema de ajustes automáticos
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Ajustes Automáticos</p>
                    <p className="text-sm text-muted-foreground">
                      Permitir que el sistema aplique ajustes automáticamente
                    </p>
                  </div>
                  <Switch defaultChecked={false} />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Notificaciones</p>
                    <p className="text-sm text-muted-foreground">
                      Recibir alertas cuando se sugieran ajustes
                    </p>
                  </div>
                  <Switch defaultChecked={true} />
                </div>
                <Separator />
                <div className="space-y-2">
                  <Label>Frecuencia de Análisis</Label>
                  <Select defaultValue="daily">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hourly">Cada Hora</SelectItem>
                      <SelectItem value="daily">Diario</SelectItem>
                      <SelectItem value="weekly">Semanal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Separator />
                <div className="space-y-2">
                  <Label>Margen Mínimo de Beneficio (%)</Label>
                  <Input type="number" defaultValue="20" />
                  <p className="text-xs text-muted-foreground">
                    Los precios nunca bajarán por debajo de este margen sobre el costo
                  </p>
                </div>
                <Separator />
                <div className="space-y-2">
                  <Label>Variación Máxima Permitida (%)</Label>
                  <Input type="number" defaultValue="10" />
                  <p className="text-xs text-muted-foreground">
                    Máxima variación de precio permitida en un solo ajuste
                  </p>
                </div>
                <Separator />
                <div className="flex justify-end gap-2">
                  <Button variant="outline">Restaurar Valores</Button>
                  <Button>Guardar Configuración</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingRule ? "Editar Regla" : "Nueva Regla de Precio"}
            </DialogTitle>
            <DialogDescription>
              {editingRule ? "Modifica la regla de ajuste de precio" : "Crea una nueva regla para ajustar precios automáticamente"}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="ruleName">Nombre de la Regla</Label>
              <Input
                id="ruleName"
                defaultValue={editingRule?.name}
                placeholder="Ej: Descuento por Volumen"
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="ruleType">Tipo</Label>
                <Select defaultValue={editingRule?.type || "percentage"}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">Porcentaje</SelectItem>
                    <SelectItem value="fixed">Fijo</SelectItem>
                    <SelectItem value="competitive">Competitivo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="priority">Prioridad</Label>
                <Input
                  id="priority"
                  type="number"
                  defaultValue={editingRule?.priority || rules.length + 1}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="condition">Condición</Label>
              <Input
                id="condition"
                defaultValue={editingRule?.condition}
                placeholder="Ej: Cantidad > 100 unidades"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="action">Acción</Label>
              <Input
                id="action"
                defaultValue={editingRule?.action}
                placeholder="Ej: Reducir precio"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="value">Valor (%)</Label>
              <Input
                id="value"
                type="number"
                defaultValue={editingRule?.value || 0}
                placeholder="0"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="enabled" defaultChecked={editingRule?.enabled !== false} />
              <Label htmlFor="enabled">Activar regla inmediatamente</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={() => setIsDialogOpen(false)}>
              {editingRule ? "Actualizar" : "Crear"} Regla
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  )
}
