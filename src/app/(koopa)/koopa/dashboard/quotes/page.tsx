"use client"

import { useState } from "react"
import PageContainer from "@/modules/core/layout/page-container"
import { Heading } from "@/modules/core/ui/heading"
import { Separator } from "@/modules/core/ui/separator"
import { Button } from "@/modules/core/ui/button"
import { Input } from "@/modules/core/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/modules/core/ui/card"
import { Badge } from "@/modules/core/ui/badge"
import { Icons } from "@/modules/core/components/icons"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/modules/core/ui/dialog"
import { Label } from "@/modules/core/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/core/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/modules/core/ui/tabs"

const breadcrumbItems = [
  { title: "Dashboard", link: "/koopa/dashboard" },
  { title: "Cotizaciones", link: "/koopa/dashboard/quotes" },
]

type QuoteStatus = "por_revisar" | "revisada" | "pendiente_aceptacion" | "aceptada" | "rechazada"

type ValidationStatus = "success" | "warning" | "error" | "pending"

interface Validation {
  name: string
  status: ValidationStatus
  message: string
  details?: any
}

interface PriceComparison {
  source: string
  price: number
  url?: string
}

interface Quote {
  id: string
  quoteNumber: string

  // Datos del vehículo
  vehicle: {
    brand: string
    model: string
    year: number
    plate: string
    mileage: number
    color: string
  }

  // Datos del propietario
  owner: {
    name: string
    dni: string
    phone: string
    email: string
  }

  // Estados
  status: QuoteStatus

  // Validaciones
  validations: {
    sunarp: Validation
    reniec: Validation
    blacklist: Validation
    vehicleHistory: Validation
  }

  // Análisis de mercado
  marketAnalysis: {
    demand: "Alta" | "Media" | "Baja"
    comparisons: PriceComparison[]
  }

  // Precios
  pricing: {
    publicationPrice: number
    idealClosingPrice: number
    minClosingPrice: number
    immediateOffer: number
    commission: number
  }

  // Historial
  history: {
    date: string
    action: string
    user: string
    details?: string
  }[]

  // Metadatos
  createdAt: string
  updatedAt: string
  reviewedBy?: string
  isNoStock?: boolean
  requiresRecontact?: boolean
}

const mockQuotes: Quote[] = [
  {
    id: "1",
    quoteNumber: "COT-2025-001",
    vehicle: {
      brand: "Toyota",
      model: "Yaris",
      year: 2020,
      plate: "ABC-123",
      mileage: 45000,
      color: "Blanco"
    },
    owner: {
      name: "Juan Pérez",
      dni: "12345678",
      phone: "+51 987654321",
      email: "juan.perez@email.com"
    },
    status: "por_revisar",
    validations: {
      sunarp: {
        name: "SUNARP",
        status: "pending",
        message: "Validación en proceso",
        details: null
      },
      reniec: {
        name: "RENIEC",
        status: "pending",
        message: "Validación en proceso"
      },
      blacklist: {
        name: "Lista Negra",
        status: "pending",
        message: "Verificación en proceso"
      },
      vehicleHistory: {
        name: "Historial Vehicular",
        status: "pending",
        message: "Consultando historial"
      }
    },
    marketAnalysis: {
      demand: "Alta",
      comparisons: []
    },
    pricing: {
      publicationPrice: 0,
      idealClosingPrice: 0,
      minClosingPrice: 0,
      immediateOffer: 0,
      commission: 8
    },
    history: [
      {
        date: "2025-01-15 10:30",
        action: "Cotización creada",
        user: "Sistema",
        details: "Solicitud ingresada por el propietario"
      },
      {
        date: "2025-01-15 10:31",
        action: "Validaciones internas iniciadas",
        user: "Sistema"
      }
    ],
    createdAt: "2025-01-15",
    updatedAt: "2025-01-15"
  },
  {
    id: "2",
    quoteNumber: "COT-2025-002",
    vehicle: {
      brand: "Hyundai",
      model: "Accent",
      year: 2019,
      plate: "XYZ-789",
      mileage: 62000,
      color: "Gris"
    },
    owner: {
      name: "María García",
      dni: "87654321",
      phone: "+51 912345678",
      email: "maria.garcia@email.com"
    },
    status: "revisada",
    validations: {
      sunarp: {
        name: "SUNARP",
        status: "success",
        message: "Vehículo sin observaciones",
        details: {
          infractions: 0,
          liens: false,
          insurance: false
        }
      },
      reniec: {
        name: "RENIEC",
        status: "success",
        message: "Propietario verificado"
      },
      blacklist: {
        name: "Lista Negra",
        status: "success",
        message: "Sin registros negativos"
      },
      vehicleHistory: {
        name: "Historial Vehicular",
        status: "success",
        message: "Historial limpio"
      }
    },
    marketAnalysis: {
      demand: "Alta",
      comparisons: [
        { source: "Neoauto", price: 38500, url: "https://neoauto.com" },
        { source: "Autocosmos", price: 39200, url: "https://autocosmos.com.pe" },
        { source: "Autoland Seminuevos", price: 38800, url: "https://autoland.pe" }
      ]
    },
    pricing: {
      publicationPrice: 42000,
      idealClosingPrice: 38640,
      minClosingPrice: 36400,
      immediateOffer: 35000,
      commission: 8
    },
    history: [
      {
        date: "2025-01-14 09:00",
        action: "Cotización creada",
        user: "Sistema"
      },
      {
        date: "2025-01-14 09:01",
        action: "Validaciones internas iniciadas",
        user: "Sistema"
      },
      {
        date: "2025-01-14 09:05",
        action: "Validación SUNARP completada",
        user: "Sistema",
        details: "Sin infracciones ni gravámenes"
      },
      {
        date: "2025-01-14 09:06",
        action: "Validación RENIEC completada",
        user: "Sistema"
      },
      {
        date: "2025-01-14 09:06",
        action: "Validación Lista Negra completada",
        user: "Sistema"
      },
      {
        date: "2025-01-14 09:08",
        action: "Historial Vehicular completado",
        user: "Sistema"
      },
      {
        date: "2025-01-14 09:10",
        action: "Análisis de mercado completado",
        user: "Sistema",
        details: "Demanda: Alta | Precio promedio mercado: $38,833"
      },
      {
        date: "2025-01-14 09:15",
        action: "Validaciones completadas",
        user: "Sistema"
      },
      {
        date: "2025-01-14 14:30",
        action: "Cotización revisada - OK",
        user: "Admin Carlos"
      }
    ],
    createdAt: "2025-01-14",
    updatedAt: "2025-01-14",
    reviewedBy: "Admin Carlos"
  },
  {
    id: "3",
    quoteNumber: "COT-2025-003",
    vehicle: {
      brand: "Nissan",
      model: "Versa",
      year: 2021,
      plate: "DEF-456",
      mileage: 28000,
      color: "Negro"
    },
    owner: {
      name: "Carlos Rodríguez",
      dni: "45678912",
      phone: "+51 998877665",
      email: "carlos.r@email.com"
    },
    status: "rechazada",
    validations: {
      sunarp: {
        name: "SUNARP",
        status: "error",
        message: "Vehículo con infracciones graves",
        details: {
          infractions: 5,
          totalDebt: 2500,
          liens: false,
          insurance: false
        }
      },
      reniec: {
        name: "RENIEC",
        status: "success",
        message: "Propietario verificado"
      },
      blacklist: {
        name: "Lista Negra",
        status: "success",
        message: "Sin registros negativos"
      },
      vehicleHistory: {
        name: "Historial Vehicular",
        status: "warning",
        message: "Accidente registrado en 2022"
      }
    },
    marketAnalysis: {
      demand: "Media",
      comparisons: [
        { source: "Neoauto", price: 45000 },
        { source: "Autocosmos", price: 44500 }
      ]
    },
    pricing: {
      publicationPrice: 0,
      idealClosingPrice: 0,
      minClosingPrice: 0,
      immediateOffer: 0,
      commission: 8
    },
    history: [
      {
        date: "2025-01-13 11:20",
        action: "Cotización creada",
        user: "Sistema"
      },
      {
        date: "2025-01-13 11:21",
        action: "Validaciones internas iniciadas",
        user: "Sistema"
      },
      {
        date: "2025-01-13 11:25",
        action: "Validación SUNARP completada",
        user: "Sistema",
        details: "Infracciones detectadas: 5 | Deuda: $2,500"
      },
      {
        date: "2025-01-13 11:30",
        action: "Cotización rechazada",
        user: "Sistema",
        details: "Rechazo automático por infracciones graves"
      }
    ],
    createdAt: "2025-01-13",
    updatedAt: "2025-01-13"
  },
  {
    id: "4",
    quoteNumber: "COT-2025-004",
    vehicle: {
      brand: "Kia",
      model: "Rio",
      year: 2018,
      plate: "GHI-789",
      mileage: 78000,
      color: "Rojo"
    },
    owner: {
      name: "Ana Martínez",
      dni: "78945612",
      phone: "+51 965432178",
      email: "ana.martinez@email.com"
    },
    status: "pendiente_aceptacion",
    validations: {
      sunarp: {
        name: "SUNARP",
        status: "success",
        message: "Vehículo sin observaciones",
        details: {
          infractions: 0,
          liens: false,
          insurance: false
        }
      },
      reniec: {
        name: "RENIEC",
        status: "success",
        message: "Propietario verificado"
      },
      blacklist: {
        name: "Lista Negra",
        status: "success",
        message: "Sin registros negativos"
      },
      vehicleHistory: {
        name: "Historial Vehicular",
        status: "success",
        message: "Historial limpio"
      }
    },
    marketAnalysis: {
      demand: "Media",
      comparisons: [
        { source: "Neoauto", price: 28500 },
        { source: "Autocosmos", price: 29000 },
        { source: "Autoland Seminuevos", price: 28200 }
      ]
    },
    pricing: {
      publicationPrice: 31000,
      idealClosingPrice: 28520,
      minClosingPrice: 26600,
      immediateOffer: 25500,
      commission: 8
    },
    history: [
      {
        date: "2025-01-12 15:00",
        action: "Cotización creada",
        user: "Sistema"
      },
      {
        date: "2025-01-12 15:01",
        action: "Validaciones internas iniciadas",
        user: "Sistema"
      },
      {
        date: "2025-01-12 15:10",
        action: "Todas las validaciones completadas",
        user: "Sistema"
      },
      {
        date: "2025-01-12 15:15",
        action: "Análisis de mercado completado",
        user: "Sistema"
      },
      {
        date: "2025-01-12 16:30",
        action: "Cotización revisada - OK",
        user: "Admin María"
      },
      {
        date: "2025-01-12 16:35",
        action: "Cotización enviada al propietario",
        user: "Admin María",
        details: "Esperando respuesta del cliente"
      }
    ],
    createdAt: "2025-01-12",
    updatedAt: "2025-01-12",
    reviewedBy: "Admin María"
  }
]

const statusConfig = {
  por_revisar: { label: "Cotización por revisar", variant: "secondary" as const, color: "bg-yellow-500" },
  revisada: { label: "Cotización revisada", variant: "default" as const, color: "bg-blue-500" },
  pendiente_aceptacion: { label: "Pendiente de aceptación", variant: "outline" as const, color: "bg-purple-500" },
  aceptada: { label: "Aceptada", variant: "default" as const, color: "bg-green-500" },
  rechazada: { label: "Rechazada", variant: "destructive" as const, color: "bg-red-500" }
}

const validationStatusConfig = {
  success: { icon: Icons.check, color: "text-green-500", label: "Exitoso" },
  warning: { icon: Icons.warning, color: "text-yellow-500", label: "Advertencia" },
  error: { icon: Icons.close, color: "text-red-500", label: "Error" },
  pending: { icon: Icons.spinner, color: "text-gray-500", label: "Pendiente" }
}

export default function QuotesPage() {
  const [quotes, setQuotes] = useState<Quote[]>(mockQuotes)
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredQuotes = quotes.filter(quote =>
    quote.owner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    quote.quoteNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    quote.vehicle.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
    quote.vehicle.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
    quote.vehicle.plate.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleViewQuote = (quote: Quote) => {
    setSelectedQuote(quote)
    setIsDialogOpen(true)
  }

  const handleAcceptQuote = (id: string) => {
    setQuotes(quotes.map(q =>
      q.id === id
        ? {
            ...q,
            status: "aceptada",
            history: [
              ...q.history,
              {
                date: new Date().toLocaleString(),
                action: "Cotización aceptada",
                user: "Admin",
                details: "Propietario aceptó la oferta"
              }
            ]
          }
        : q
    ))
  }

  const handleRejectQuote = (id: string) => {
    setQuotes(quotes.map(q =>
      q.id === id
        ? {
            ...q,
            status: "rechazada",
            history: [
              ...q.history,
              {
                date: new Date().toLocaleString(),
                action: "Cotización rechazada",
                user: "Admin",
                details: "Rechazada por el administrador"
              }
            ]
          }
        : q
    ))
  }

  const handleMarkAsReviewed = (id: string) => {
    setQuotes(quotes.map(q =>
      q.id === id
        ? {
            ...q,
            status: "revisada",
            reviewedBy: "Admin",
            history: [
              ...q.history,
              {
                date: new Date().toLocaleString(),
                action: "Cotización revisada - OK",
                user: "Admin",
                details: "Revisión manual completada"
              }
            ]
          }
        : q
    ))
  }

  const handleRetryValidation = (id: string) => {
    // Simular reintento de validación
    console.log(`Reintentando validación para cotización ${id}`)
  }

  const stats = {
    total: quotes.length,
    porRevisar: quotes.filter(q => q.status === "por_revisar").length,
    revisada: quotes.filter(q => q.status === "revisada").length,
    pendienteAceptacion: quotes.filter(q => q.status === "pendiente_aceptacion").length,
    aceptada: quotes.filter(q => q.status === "aceptada").length,
    rechazada: quotes.filter(q => q.status === "rechazada").length
  }

  return (
    <PageContainer scrollable={true} breadcrumbItems={breadcrumbItems}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Heading
            title="Cotizaciones"
            description="Gestiona el proceso completo de cotizaciones de vehículos"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-5">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Por Revisar</CardTitle>
              <Icons.clipboardList className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.porRevisar}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revisadas</CardTitle>
              <Icons.check className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.revisada}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pend. Aceptación</CardTitle>
              <Icons.clipboardList className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pendienteAceptacion}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Aceptadas</CardTitle>
              <Icons.check className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.aceptada}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rechazadas</CardTitle>
              <Icons.close className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.rechazada}</div>
            </CardContent>
          </Card>
        </div>

        <Separator />

        <div className="flex items-center justify-between">
          <Input
            placeholder="Buscar por propietario, placa, vehículo o número de cotización..."
            className="max-w-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="grid gap-4">
          {filteredQuotes.map((quote) => (
            <Card key={quote.id} className="hover:bg-accent/50 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div>
                      <CardTitle className="text-lg">{quote.quoteNumber}</CardTitle>
                      <CardDescription>
                        {quote.vehicle.brand} {quote.vehicle.model} {quote.vehicle.year} - {quote.vehicle.plate}
                      </CardDescription>
                      <p className="text-sm text-muted-foreground mt-1">
                        Propietario: {quote.owner.name}
                      </p>
                    </div>
                    <Badge variant={statusConfig[quote.status].variant}>
                      {statusConfig[quote.status].label}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleViewQuote(quote)}>
                      <Icons.page className="h-4 w-4 mr-2" />
                      Ver Detalle
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Validaciones</p>
                    <div className="flex gap-2 mt-1">
                      {Object.values(quote.validations).map((validation, index) => {
                        const StatusIcon = validationStatusConfig[validation.status].icon
                        return (
                          <div key={index} className="flex items-center">
                            <StatusIcon className={`h-4 w-4 ${validationStatusConfig[validation.status].color}`} />
                          </div>
                        )
                      })}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Demanda</p>
                    <Badge
                      variant={
                        quote.marketAnalysis.demand === "Alta" ? "default" :
                        quote.marketAnalysis.demand === "Media" ? "secondary" : "outline"
                      }
                    >
                      {quote.marketAnalysis.demand}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Precio Publicación</p>
                    <p className="text-sm font-semibold">
                      {quote.pricing.publicationPrice > 0 ? `$${quote.pricing.publicationPrice.toLocaleString()}` : "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Oferta Inmediata</p>
                    <p className="text-sm font-semibold">
                      {quote.pricing.immediateOffer > 0 ? `$${quote.pricing.immediateOffer.toLocaleString()}` : "-"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Dialog de detalle de cotización */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedQuote && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">
                  {selectedQuote.quoteNumber}
                </DialogTitle>
                <DialogDescription>
                  Detalle completo de la cotización
                </DialogDescription>
              </DialogHeader>

              <Tabs defaultValue="general" className="mt-4">
                <TabsList className="grid w-full grid-cols-5">
                  <TabsTrigger value="general">General</TabsTrigger>
                  <TabsTrigger value="validations">Validaciones</TabsTrigger>
                  <TabsTrigger value="market">Mercado</TabsTrigger>
                  <TabsTrigger value="pricing">Precios</TabsTrigger>
                  <TabsTrigger value="history">Historial</TabsTrigger>
                </TabsList>

                <TabsContent value="general" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Información del Vehículo</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-4 md:grid-cols-2">
                      <div>
                        <Label>Marca y Modelo</Label>
                        <p className="font-semibold">{selectedQuote.vehicle.brand} {selectedQuote.vehicle.model}</p>
                      </div>
                      <div>
                        <Label>Año</Label>
                        <p className="font-semibold">{selectedQuote.vehicle.year}</p>
                      </div>
                      <div>
                        <Label>Placa</Label>
                        <p className="font-semibold">{selectedQuote.vehicle.plate}</p>
                      </div>
                      <div>
                        <Label>Kilometraje</Label>
                        <p className="font-semibold">{selectedQuote.vehicle.mileage.toLocaleString()} km</p>
                      </div>
                      <div>
                        <Label>Color</Label>
                        <p className="font-semibold">{selectedQuote.vehicle.color}</p>
                      </div>
                      <div>
                        <Label>Estado</Label>
                        <Badge variant={statusConfig[selectedQuote.status].variant}>
                          {statusConfig[selectedQuote.status].label}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Información del Propietario</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-4 md:grid-cols-2">
                      <div>
                        <Label>Nombre</Label>
                        <p className="font-semibold">{selectedQuote.owner.name}</p>
                      </div>
                      <div>
                        <Label>DNI</Label>
                        <p className="font-semibold">{selectedQuote.owner.dni}</p>
                      </div>
                      <div>
                        <Label>Teléfono</Label>
                        <p className="font-semibold">{selectedQuote.owner.phone}</p>
                      </div>
                      <div>
                        <Label>Email</Label>
                        <p className="font-semibold">{selectedQuote.owner.email}</p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="validations" className="space-y-4">
                  {Object.entries(selectedQuote.validations).map(([key, validation]) => {
                    const StatusIcon = validationStatusConfig[validation.status].icon
                    return (
                      <Card key={key}>
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <StatusIcon className={`h-5 w-5 ${validationStatusConfig[validation.status].color} ${validation.status === 'pending' ? 'animate-spin' : ''}`} />
                              <CardTitle>{validation.name}</CardTitle>
                            </div>
                            <Badge variant={
                              validation.status === "success" ? "default" :
                              validation.status === "warning" ? "secondary" :
                              validation.status === "error" ? "destructive" : "outline"
                            }>
                              {validationStatusConfig[validation.status].label}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm mb-2">{validation.message}</p>
                          {validation.details && (
                            <div className="bg-muted p-3 rounded-md">
                              <pre className="text-xs">{JSON.stringify(validation.details, null, 2)}</pre>
                            </div>
                          )}
                          {validation.status === "error" && key === "sunarp" && (
                            <Button
                              variant="outline"
                              size="sm"
                              className="mt-2"
                              onClick={() => handleRetryValidation(selectedQuote.id)}
                            >
                              <Icons.spinner className="h-4 w-4 mr-2" />
                              Reintentar Validación
                            </Button>
                          )}
                        </CardContent>
                      </Card>
                    )
                  })}
                </TabsContent>

                <TabsContent value="market" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Análisis de Demanda del Mercado</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2 mb-4">
                        <Label>Nivel de Demanda:</Label>
                        <Badge
                          variant={
                            selectedQuote.marketAnalysis.demand === "Alta" ? "default" :
                            selectedQuote.marketAnalysis.demand === "Media" ? "secondary" : "outline"
                          }
                          className="text-lg py-1 px-3"
                        >
                          {selectedQuote.marketAnalysis.demand}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {selectedQuote.marketAnalysis.demand === "Alta" && "Este vehículo tiene alta demanda en el mercado. Se espera una venta rápida."}
                        {selectedQuote.marketAnalysis.demand === "Media" && "Este vehículo tiene demanda moderada en el mercado. Tiempo de venta estimado: normal."}
                        {selectedQuote.marketAnalysis.demand === "Baja" && "Este vehículo tiene baja demanda en el mercado. Puede requerir más tiempo para la venta."}
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Comparación de Precios (3 canales)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {selectedQuote.marketAnalysis.comparisons.length > 0 ? (
                        <div className="space-y-3">
                          {selectedQuote.marketAnalysis.comparisons.map((comparison, index) => (
                            <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center gap-3">
                                <Icons.barChart className="h-5 w-5 text-muted-foreground" />
                                <div>
                                  <p className="font-semibold">{comparison.source}</p>
                                  {comparison.url && (
                                    <p className="text-xs text-muted-foreground">{comparison.url}</p>
                                  )}
                                </div>
                              </div>
                              <p className="text-lg font-bold">${comparison.price.toLocaleString()}</p>
                            </div>
                          ))}
                          <div className="mt-4 p-3 bg-muted rounded-lg">
                            <p className="text-sm font-medium">Precio Promedio del Mercado</p>
                            <p className="text-2xl font-bold">
                              ${Math.round(selectedQuote.marketAnalysis.comparisons.reduce((sum, c) => sum + c.price, 0) / selectedQuote.marketAnalysis.comparisons.length).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-yellow-600">
                          <Icons.warning className="h-5 w-5" />
                          <p className="text-sm">Los comparadores no devolvieron datos suficientes</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="pricing" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Estructura de Precios</CardTitle>
                      <CardDescription>3 precios + 1 oferta de compra inmediata</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid gap-4">
                        <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-950">
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-sm font-medium text-muted-foreground">Precio de Publicación</p>
                              <p className="text-sm text-muted-foreground">Precio inicial de venta</p>
                            </div>
                            <p className="text-2xl font-bold">
                              {selectedQuote.pricing.publicationPrice > 0 ? `$${selectedQuote.pricing.publicationPrice.toLocaleString()}` : "-"}
                            </p>
                          </div>
                        </div>

                        <div className="p-4 border rounded-lg bg-green-50 dark:bg-green-950">
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-sm font-medium text-muted-foreground">Precio de Cierre Ideal</p>
                              <p className="text-sm text-muted-foreground">Con comisión del {selectedQuote.pricing.commission}%</p>
                            </div>
                            <p className="text-2xl font-bold">
                              {selectedQuote.pricing.idealClosingPrice > 0 ? `$${selectedQuote.pricing.idealClosingPrice.toLocaleString()}` : "-"}
                            </p>
                          </div>
                        </div>

                        <div className="p-4 border rounded-lg bg-orange-50 dark:bg-orange-950">
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-sm font-medium text-muted-foreground">Precio de Cierre Mínimo</p>
                              <p className="text-sm text-muted-foreground">Con comisión del {selectedQuote.pricing.commission}%</p>
                            </div>
                            <p className="text-2xl font-bold">
                              {selectedQuote.pricing.minClosingPrice > 0 ? `$${selectedQuote.pricing.minClosingPrice.toLocaleString()}` : "-"}
                            </p>
                          </div>
                        </div>

                        <div className="p-4 border-2 border-primary rounded-lg bg-primary/5">
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-sm font-medium">Oferta de Compra Inmediata</p>
                              <p className="text-sm text-muted-foreground">Koopa compra el vehículo ahora</p>
                            </div>
                            <p className="text-2xl font-bold text-primary">
                              {selectedQuote.pricing.immediateOffer > 0 ? `$${selectedQuote.pricing.immediateOffer.toLocaleString()}` : "-"}
                            </p>
                          </div>
                        </div>
                      </div>

                      {selectedQuote.pricing.publicationPrice > 0 && (
                        <div className="mt-4 p-3 bg-muted rounded-lg">
                          <p className="text-xs text-muted-foreground mb-2">Desglose de comisión ({selectedQuote.pricing.commission}%)</p>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span>Precio Ideal:</span>
                              <span>${selectedQuote.pricing.publicationPrice.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-muted-foreground">
                              <span>Comisión Koopa:</span>
                              <span>-${(selectedQuote.pricing.publicationPrice * selectedQuote.pricing.commission / 100).toLocaleString()}</span>
                            </div>
                            <Separator className="my-1" />
                            <div className="flex justify-between font-semibold">
                              <span>Propietario recibe:</span>
                              <span>${selectedQuote.pricing.idealClosingPrice.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="history" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Ciclo de Vida de la Cotización</CardTitle>
                      <CardDescription>Historial completo de acciones y eventos</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {selectedQuote.history.map((event, index) => (
                          <div key={index} className="flex gap-4">
                            <div className="flex flex-col items-center">
                              <div className="h-2 w-2 rounded-full bg-primary" />
                              {index < selectedQuote.history.length - 1 && (
                                <div className="w-px h-full bg-border mt-1" />
                              )}
                            </div>
                            <div className="flex-1 pb-4">
                              <div className="flex items-center gap-2 mb-1">
                                <p className="font-semibold">{event.action}</p>
                                <Badge variant="outline" className="text-xs">{event.user}</Badge>
                              </div>
                              <p className="text-xs text-muted-foreground mb-1">{event.date}</p>
                              {event.details && (
                                <p className="text-sm text-muted-foreground">{event.details}</p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>

              <DialogFooter className="flex gap-2 mt-6">
                {selectedQuote.status === "por_revisar" && (
                  <>
                    <Button
                      variant="outline"
                      onClick={() => handleRetryValidation(selectedQuote.id)}
                    >
                      <Icons.spinner className="h-4 w-4 mr-2" />
                      Reintentar Validación
                    </Button>
                    <Button
                      variant="default"
                      onClick={() => {
                        handleMarkAsReviewed(selectedQuote.id)
                        setIsDialogOpen(false)
                      }}
                    >
                      <Icons.check className="h-4 w-4 mr-2" />
                      Cotización Revisada - OK
                    </Button>
                  </>
                )}

                {(selectedQuote.status === "revisada" || selectedQuote.status === "pendiente_aceptacion") && (
                  <>
                    <Button
                      variant="destructive"
                      onClick={() => {
                        handleRejectQuote(selectedQuote.id)
                        setIsDialogOpen(false)
                      }}
                    >
                      <Icons.close className="h-4 w-4 mr-2" />
                      Rechazar Cotización
                    </Button>
                    <Button
                      variant="default"
                      onClick={() => {
                        handleAcceptQuote(selectedQuote.id)
                        setIsDialogOpen(false)
                      }}
                    >
                      <Icons.check className="h-4 w-4 mr-2" />
                      Aceptar Cotización
                    </Button>
                  </>
                )}

                {(selectedQuote.status === "aceptada" || selectedQuote.status === "rechazada") && (
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cerrar
                  </Button>
                )}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </PageContainer>
  )
}
