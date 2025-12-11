"use client"

import { useState } from "react"
import PageContainer from "@/modules/core/layout/page-container"
import { Heading } from "@/modules/core/ui/heading"
import { Separator } from "@/modules/core/ui/separator"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/modules/core/ui/card"
import { Badge } from "@/modules/core/ui/badge"
import { Button } from "@/modules/core/ui/button"
import { Input } from "@/modules/core/ui/input"
import { Icons } from "@/modules/core/components/icons"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/modules/core/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/modules/core/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/core/ui/select"

const breadcrumbItems = [
  { title: "Dashboard", link: "/koopa/dashboard" },
  { title: "Inspecciones", link: "/koopa/dashboard/inspections" },
]

interface Inspection {
  id: string
  type: "price" | "quote" | "sale" | "user"
  action: string
  user: string
  timestamp: string
  details: string
  status: "completed" | "pending" | "failed"
  severity: "info" | "warning" | "critical"
}

const mockInspections: Inspection[] = [
  {
    id: "1",
    type: "price",
    action: "Ajuste de Precio",
    user: "Admin User",
    timestamp: "2024-01-15 14:30:25",
    details: "Producto A: $50 → $48 (-4%)",
    status: "completed",
    severity: "info"
  },
  {
    id: "2",
    type: "quote",
    action: "Cotización Creada",
    user: "Juan Pérez",
    timestamp: "2024-01-15 13:15:10",
    details: "COT-2024-006 para Acme Corp - $15,000",
    status: "completed",
    severity: "info"
  },
  {
    id: "3",
    type: "price",
    action: "Intento de Precio Bajo Costo",
    user: "Maria García",
    timestamp: "2024-01-15 12:45:33",
    details: "Producto B: Intento de establecer $95 (Costo: $100)",
    status: "failed",
    severity: "critical"
  },
  {
    id: "4",
    type: "sale",
    action: "Venta Aprobada",
    user: "Carlos López",
    timestamp: "2024-01-15 11:20:18",
    details: "Venta #1234 - Cliente: TechStart - $25,000",
    status: "completed",
    severity: "info"
  },
  {
    id: "5",
    type: "user",
    action: "Cambio de Permisos",
    user: "Admin User",
    timestamp: "2024-01-15 10:05:42",
    details: "Usuario 'Ana Martínez' promovido a ADMIN",
    status: "completed",
    severity: "warning"
  },
  {
    id: "6",
    type: "quote",
    action: "Cotización Rechazada",
    user: "Pedro Sánchez",
    timestamp: "2024-01-15 09:30:15",
    details: "COT-2024-005 rechazada por cliente",
    status: "completed",
    severity: "warning"
  },
  {
    id: "7",
    type: "price",
    action: "Regla de Precio Aplicada",
    user: "Sistema Automático",
    timestamp: "2024-01-15 08:00:00",
    details: "Regla 'Igualar Competencia' aplicada a 3 productos",
    status: "completed",
    severity: "info"
  },
  {
    id: "8",
    type: "sale",
    action: "Descuento Especial Autorizado",
    user: "Admin User",
    timestamp: "2024-01-14 16:45:22",
    details: "Descuento 15% autorizado para Global Industries",
    status: "completed",
    severity: "warning"
  },
]

const typeConfig = {
  price: { label: "Precio", icon: "dollar", color: "bg-blue-100 text-blue-800" },
  quote: { label: "Cotización", icon: "clipboardList", color: "bg-purple-100 text-purple-800" },
  sale: { label: "Venta", icon: "shoppingCart", color: "bg-green-100 text-green-800" },
  user: { label: "Usuario", icon: "user", color: "bg-orange-100 text-orange-800" }
}

const severityConfig = {
  info: { label: "Información", variant: "default" as const, color: "text-blue-600" },
  warning: { label: "Advertencia", variant: "secondary" as const, color: "text-yellow-600" },
  critical: { label: "Crítico", variant: "destructive" as const, color: "text-red-600" }
}

const statusConfig = {
  completed: { label: "Completado", color: "text-green-600" },
  pending: { label: "Pendiente", color: "text-yellow-600" },
  failed: { label: "Fallido", color: "text-red-600" }
}

export default function InspectionsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [filterSeverity, setFilterSeverity] = useState<string>("all")

  const filteredInspections = mockInspections.filter(inspection => {
    const matchesSearch =
      inspection.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inspection.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inspection.details.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || inspection.type === filterType
    const matchesSeverity = filterSeverity === "all" || inspection.severity === filterSeverity
    return matchesSearch && matchesType && matchesSeverity
  })

  const stats = {
    total: mockInspections.length,
    today: mockInspections.filter(i => i.timestamp.includes("2024-01-15")).length,
    critical: mockInspections.filter(i => i.severity === "critical").length,
    failed: mockInspections.filter(i => i.status === "failed").length
  }

  const activityByType = Object.entries(
    mockInspections.reduce((acc, inspection) => {
      acc[inspection.type] = (acc[inspection.type] || 0) + 1
      return acc
    }, {} as Record<string, number>)
  ).map(([type, count]) => ({
    type,
    count,
    label: typeConfig[type as keyof typeof typeConfig].label
  }))

  return (
    <PageContainer scrollable={true} breadcrumbItems={breadcrumbItems}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Heading
            title="Inspecciones y Auditoría"
            description="Monitorea todas las actividades y cambios en el sistema"
          />
          <Badge variant="outline" className="text-sm">
            Solo ADMIN
          </Badge>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Eventos</CardTitle>
              <Icons.clipboardList className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground">
                Últimos 7 días
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Eventos Hoy</CardTitle>
              <Icons.barChart className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.today}</div>
              <p className="text-xs text-muted-foreground">
                Actividad del día
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Eventos Críticos</CardTitle>
              <Icons.warning className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.critical}</div>
              <p className="text-xs text-muted-foreground">
                Requieren atención
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Fallos</CardTitle>
              <Icons.close className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.failed}</div>
              <p className="text-xs text-muted-foreground">
                Operaciones fallidas
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all">Todos</TabsTrigger>
            <TabsTrigger value="prices">Precios</TabsTrigger>
            <TabsTrigger value="quotes">Cotizaciones</TabsTrigger>
            <TabsTrigger value="sales">Ventas</TabsTrigger>
            <TabsTrigger value="users">Usuarios</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Actividad por Tipo</CardTitle>
                <CardDescription>Distribución de eventos en el sistema</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-4">
                  {activityByType.map(({ type, count, label }) => {
                    const config = typeConfig[type as keyof typeof typeConfig]
                    const IconComponent = Icons[config.icon as keyof typeof Icons]
                    return (
                      <div key={type} className="flex items-center gap-4 p-4 border rounded-lg">
                        <div className={`p-3 rounded-lg ${config.color}`}>
                          <IconComponent className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold">{count}</p>
                          <p className="text-sm text-muted-foreground">{label}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <div className="flex items-center justify-between gap-4">
              <Input
                placeholder="Buscar en inspecciones..."
                className="max-w-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div className="flex gap-2">
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos los tipos</SelectItem>
                    <SelectItem value="price">Precios</SelectItem>
                    <SelectItem value="quote">Cotizaciones</SelectItem>
                    <SelectItem value="sale">Ventas</SelectItem>
                    <SelectItem value="user">Usuarios</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterSeverity} onValueChange={setFilterSeverity}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Severidad" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    <SelectItem value="info">Información</SelectItem>
                    <SelectItem value="warning">Advertencia</SelectItem>
                    <SelectItem value="critical">Crítico</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Registro de Inspecciones</CardTitle>
                <CardDescription>Historial completo de actividades del sistema</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fecha/Hora</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Acción</TableHead>
                      <TableHead>Usuario</TableHead>
                      <TableHead>Detalles</TableHead>
                      <TableHead>Severidad</TableHead>
                      <TableHead>Estado</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredInspections.map((inspection) => {
                      const typeConf = typeConfig[inspection.type]
                      const IconComponent = Icons[typeConf.icon as keyof typeof Icons]
                      return (
                        <TableRow key={inspection.id}>
                          <TableCell className="text-sm font-mono">
                            {inspection.timestamp}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className={`p-1 rounded ${typeConf.color}`}>
                                <IconComponent className="h-4 w-4" />
                              </div>
                              <span className="text-sm">{typeConf.label}</span>
                            </div>
                          </TableCell>
                          <TableCell className="font-medium">
                            {inspection.action}
                          </TableCell>
                          <TableCell className="text-sm">
                            {inspection.user}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground max-w-md">
                            {inspection.details}
                          </TableCell>
                          <TableCell>
                            <Badge variant={severityConfig[inspection.severity].variant}>
                              {severityConfig[inspection.severity].label}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <span className={`text-sm font-medium ${statusConfig[inspection.status].color}`}>
                              {statusConfig[inspection.status].label}
                            </span>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="prices" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Inspecciones de Precios</CardTitle>
                <CardDescription>Auditoría de cambios y ajustes de precios</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockInspections.filter(i => i.type === "price").map((inspection) => (
                    <div key={inspection.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <Icons.dollar className="h-8 w-8 text-blue-500" />
                        <div>
                          <p className="font-medium">{inspection.action}</p>
                          <p className="text-sm text-muted-foreground">{inspection.details}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Por {inspection.user} - {inspection.timestamp}
                          </p>
                        </div>
                      </div>
                      <Badge variant={severityConfig[inspection.severity].variant}>
                        {severityConfig[inspection.severity].label}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="quotes" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Inspecciones de Cotizaciones</CardTitle>
                <CardDescription>Historial de cotizaciones creadas y modificadas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockInspections.filter(i => i.type === "quote").map((inspection) => (
                    <div key={inspection.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <Icons.clipboardList className="h-8 w-8 text-purple-500" />
                        <div>
                          <p className="font-medium">{inspection.action}</p>
                          <p className="text-sm text-muted-foreground">{inspection.details}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Por {inspection.user} - {inspection.timestamp}
                          </p>
                        </div>
                      </div>
                      <Badge variant={severityConfig[inspection.severity].variant}>
                        {severityConfig[inspection.severity].label}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sales" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Inspecciones de Ventas</CardTitle>
                <CardDescription>Auditoría de ventas y autorizaciones especiales</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockInspections.filter(i => i.type === "sale").map((inspection) => (
                    <div key={inspection.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <Icons.shoppingCart className="h-8 w-8 text-green-500" />
                        <div>
                          <p className="font-medium">{inspection.action}</p>
                          <p className="text-sm text-muted-foreground">{inspection.details}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Por {inspection.user} - {inspection.timestamp}
                          </p>
                        </div>
                      </div>
                      <Badge variant={severityConfig[inspection.severity].variant}>
                        {severityConfig[inspection.severity].label}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Inspecciones de Usuarios</CardTitle>
                <CardDescription>Cambios en permisos y accesos de usuarios</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockInspections.filter(i => i.type === "user").map((inspection) => (
                    <div key={inspection.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <Icons.user className="h-8 w-8 text-orange-500" />
                        <div>
                          <p className="font-medium">{inspection.action}</p>
                          <p className="text-sm text-muted-foreground">{inspection.details}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Por {inspection.user} - {inspection.timestamp}
                          </p>
                        </div>
                      </div>
                      <Badge variant={severityConfig[inspection.severity].variant}>
                        {severityConfig[inspection.severity].label}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </PageContainer>
  )
}
