"use client"

import { useState, useEffect } from "react"
import PageContainer from "@/modules/core/layout/page-container"
import { Heading } from "@/modules/core/ui/heading"
import { Separator } from "@/modules/core/ui/separator"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/modules/core/ui/card"
import { Badge } from "@/modules/core/ui/badge"
import { Button } from "@/modules/core/ui/button"
import { Input } from "@/modules/core/ui/input"
import { Label } from "@/modules/core/ui/label"
import { Icons } from "@/modules/core/components/icons"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/core/ui/select"

const breadcrumbItems = [
  { title: "Dashboard", link: "/koopa/dashboard" },
  { title: "Precios Competencia", link: "/koopa/dashboard/competitive-prices" },
]

interface PriceChannel {
  id: string
  name: string
  minPrice: number
  maxPrice: number
  avgPrice: number
  lastUpdate: string
  autoUpdate: boolean
  updateInterval: string
  icon: "barChart" | "trendingUp" | "dollar"
  status: "active" | "manual" | "updating"
}

const mockChannels: PriceChannel[] = [
  {
    id: "1",
    name: "Neoauto",
    minPrice: 32000,
    maxPrice: 38000,
    avgPrice: 35000,
    lastUpdate: "Hace 2 minutos",
    autoUpdate: true,
    updateInterval: "4 minutos",
    icon: "barChart",
    status: "active"
  },
  {
    id: "2",
    name: "Trovit",
    minPrice: 31500,
    maxPrice: 37500,
    avgPrice: 34500,
    lastUpdate: "Hace 3 minutos",
    autoUpdate: true,
    updateInterval: "4 minutos",
    icon: "trendingUp",
    status: "active"
  },
  {
    id: "3",
    name: "Autocosmos",
    minPrice: 33000,
    maxPrice: 39000,
    avgPrice: 36000,
    lastUpdate: "Hace 1 minuto",
    autoUpdate: true,
    updateInterval: "4 minutos",
    icon: "barChart",
    status: "active"
  },
  {
    id: "4",
    name: "Autoland Seminuevos",
    minPrice: 32500,
    maxPrice: 38500,
    avgPrice: 35500,
    lastUpdate: "Hace 4 minutos",
    autoUpdate: true,
    updateInterval: "4 minutos",
    icon: "trendingUp",
    status: "updating"
  },
  {
    id: "5",
    name: "Facebook Marketplace",
    minPrice: 30000,
    maxPrice: 36000,
    avgPrice: 33000,
    lastUpdate: "Hace 2 horas",
    autoUpdate: false,
    updateInterval: "Manual",
    icon: "dollar",
    status: "manual"
  },
  {
    id: "6",
    name: "OLX",
    minPrice: 29500,
    maxPrice: 35500,
    avgPrice: 32500,
    lastUpdate: "Hace 3 minutos",
    autoUpdate: true,
    updateInterval: "4 minutos",
    icon: "barChart",
    status: "active"
  }
]

export default function CompetitivePricesPage() {
  const [brand, setBrand] = useState("toyota")
  const [model, setModel] = useState("yaris")
  const [year, setYear] = useState("2020")
  const [transmission, setTransmission] = useState("automatica")
  const [newVehiclePrice, setNewVehiclePrice] = useState("68000")
  const [lastDealerQuote, setLastDealerQuote] = useState("Hace 8 días")
  const [nextDealerQuote, setNextDealerQuote] = useState("En 7 días")

  // Simular actualización automática cada 4 minutos
  useEffect(() => {
    const interval = setInterval(() => {
      // Aquí se actualizarían los precios reales
      console.log("Actualizando precios automáticamente...")
    }, 240000) // 4 minutos

    return () => clearInterval(interval)
  }, [])

  const avgMarketPrice = Math.round(
    mockChannels.reduce((sum, channel) => sum + channel.avgPrice, 0) / mockChannels.length
  )

  const minMarketPrice = Math.min(...mockChannels.map(c => c.minPrice))
  const maxMarketPrice = Math.max(...mockChannels.map(c => c.maxPrice))

  const handleRequestDealerQuote = () => {
    console.log("Solicitando cotización a concesionarios...")
    // Aquí iría la lógica para solicitar cotizaciones
  }

  const handleManualRefresh = (channelId: string) => {
    console.log(`Actualizando manualmente el canal ${channelId}`)
  }

  return (
    <PageContainer scrollable={true} breadcrumbItems={breadcrumbItems}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Heading
            title="Precios de la Competencia"
            description="Monitorea precios del mercado en tiempo real"
          />
          <div className="flex gap-2">
            <Badge variant="outline" className="gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              Actualización automática cada 4 min
            </Badge>
          </div>
        </div>

        {/* Filtros principales */}
        <Card>
          <CardHeader>
            <CardTitle>Filtros de Búsqueda</CardTitle>
            <CardDescription>Selecciona las características del vehículo para comparar precios</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div className="space-y-2">
                <Label htmlFor="brand">Marca</Label>
                <Select value={brand} onValueChange={setBrand}>
                  <SelectTrigger id="brand">
                    <SelectValue placeholder="Seleccionar marca" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="toyota">Toyota</SelectItem>
                    <SelectItem value="hyundai">Hyundai</SelectItem>
                    <SelectItem value="nissan">Nissan</SelectItem>
                    <SelectItem value="kia">Kia</SelectItem>
                    <SelectItem value="mazda">Mazda</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="model">Modelo</Label>
                <Select value={model} onValueChange={setModel}>
                  <SelectTrigger id="model">
                    <SelectValue placeholder="Seleccionar modelo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yaris">Yaris</SelectItem>
                    <SelectItem value="corolla">Corolla</SelectItem>
                    <SelectItem value="rav4">RAV4</SelectItem>
                    <SelectItem value="hilux">Hilux</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="year">Año</Label>
                <Select value={year} onValueChange={setYear}>
                  <SelectTrigger id="year">
                    <SelectValue placeholder="Seleccionar año" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2024">2024</SelectItem>
                    <SelectItem value="2023">2023</SelectItem>
                    <SelectItem value="2022">2022</SelectItem>
                    <SelectItem value="2021">2021</SelectItem>
                    <SelectItem value="2020">2020</SelectItem>
                    <SelectItem value="2019">2019</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="transmission">Transmisión</Label>
                <Select value={transmission} onValueChange={setTransmission}>
                  <SelectTrigger id="transmission">
                    <SelectValue placeholder="Seleccionar transmisión" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="automatica">Automática</SelectItem>
                    <SelectItem value="mecanica">Mecánica</SelectItem>
                    <SelectItem value="cvt">CVT</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-4 p-4 bg-muted rounded-lg">
              <p className="text-sm font-medium mb-2">Vehículo seleccionado:</p>
              <p className="text-lg font-bold">
                {brand.charAt(0).toUpperCase() + brand.slice(1)} {model.charAt(0).toUpperCase() + model.slice(1)} {year} - Transmisión {transmission.charAt(0).toUpperCase() + transmission.slice(1)}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Métricas principales */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Precio Promedio Mercado</CardTitle>
              <Icons.barChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${avgMarketPrice.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Basado en {mockChannels.length} canales
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rango de Precios</CardTitle>
              <Icons.trendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold">
                ${minMarketPrice.toLocaleString()} - ${maxMarketPrice.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Mín - Máx del mercado
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Precio Vehículo Nuevo</CardTitle>
              <Icons.dollar className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <Input
                type="number"
                value={newVehiclePrice}
                onChange={(e) => setNewVehiclePrice(e.target.value)}
                className="text-xl font-bold h-10 mb-1"
                placeholder="0"
              />
              <p className="text-xs text-muted-foreground">
                Precio de concesionario oficial
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Depreciación</CardTitle>
              <Icons.trendingUp className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {newVehiclePrice ? Math.round(((parseInt(newVehiclePrice) - avgMarketPrice) / parseInt(newVehiclePrice)) * 100) : 0}%
              </div>
              <p className="text-xs text-muted-foreground">
                Vs vehículo nuevo
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Sistema de cotizaciones a concesionarios */}
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Cotizaciones a Concesionarios</CardTitle>
                <CardDescription>Sistema automático de solicitud de precios oficiales cada 15 días</CardDescription>
              </div>
              <Button onClick={handleRequestDealerQuote}>
                <Icons.add className="mr-2 h-4 w-4" />
                Solicitar Ahora
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="p-4 border rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Última Cotización</p>
                <p className="text-lg font-bold">{lastDealerQuote}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Cotización recibida de 3 concesionarios
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Próxima Cotización Automática</p>
                <p className="text-lg font-bold">{nextDealerQuote}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Se enviará automáticamente
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Concesionarios Activos</p>
                <p className="text-lg font-bold">5 concesionarios</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Toyota, Hyundai, Nissan, Kia, Mazda
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Separator />

        {/* Canales de comparación */}
        <div>
          <div className="mb-4">
            <h3 className="text-lg font-semibold">Canales de Comparación</h3>
            <p className="text-sm text-muted-foreground">
              Precios actualizados de diferentes plataformas
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mockChannels.map((channel) => {
              const IconComponent = Icons[channel.icon]

              return (
                <Card key={channel.id} className={channel.status === "manual" ? "border-yellow-500/50" : ""}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <IconComponent className="h-5 w-5 text-primary" />
                        <CardTitle className="text-base">{channel.name}</CardTitle>
                      </div>
                      {channel.status === "active" && (
                        <Badge variant="outline" className="gap-1">
                          <div className="h-2 w-2 rounded-full bg-green-500" />
                          Auto
                        </Badge>
                      )}
                      {channel.status === "manual" && (
                        <Badge variant="secondary">Manual</Badge>
                      )}
                      {channel.status === "updating" && (
                        <Badge variant="outline" className="gap-1">
                          <Icons.spinner className="h-3 w-3 animate-spin" />
                          Actualizando
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-muted-foreground mb-2">Rango de Precios</p>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-muted-foreground">Mínimo</p>
                            <p className="font-bold">${channel.minPrice.toLocaleString()}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-muted-foreground">Máximo</p>
                            <p className="font-bold">${channel.maxPrice.toLocaleString()}</p>
                          </div>
                        </div>
                      </div>

                      <Separator />

                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Precio Promedio</p>
                        <p className="text-2xl font-bold text-primary">${channel.avgPrice.toLocaleString()}</p>
                      </div>

                      <Separator />

                      <div className="flex items-center justify-between text-xs">
                        <div>
                          <p className="text-muted-foreground">Última actualización</p>
                          <p className="font-medium">{channel.lastUpdate}</p>
                        </div>
                        {channel.autoUpdate && (
                          <div className="text-right">
                            <p className="text-muted-foreground">Intervalo</p>
                            <p className="font-medium">{channel.updateInterval}</p>
                          </div>
                        )}
                      </div>

                      {channel.status === "manual" && (
                        <Button
                          variant="outline"
                          className="w-full"
                          size="sm"
                          onClick={() => handleManualRefresh(channel.id)}
                        >
                          <Icons.spinner className="mr-2 h-4 w-4" />
                          Actualizar Manualmente
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Resumen comparativo */}
        <Card>
          <CardHeader>
            <CardTitle>Resumen Comparativo</CardTitle>
            <CardDescription>Análisis de posicionamiento de precios</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockChannels.map((channel, index) => {
                const percentage = ((channel.avgPrice - avgMarketPrice) / avgMarketPrice) * 100
                const isAbove = percentage > 0

                return (
                  <div key={channel.id} className="flex items-center gap-4">
                    <div className="w-32 font-medium text-sm">{channel.name}</div>
                    <div className="flex-1">
                      <div className="relative h-8 bg-muted rounded-lg overflow-hidden">
                        <div
                          className={`absolute h-full ${isAbove ? 'bg-red-500' : 'bg-green-500'} transition-all`}
                          style={{
                            width: `${Math.min(Math.abs(percentage) * 10, 100)}%`,
                            left: isAbove ? '50%' : `${50 - Math.abs(percentage) * 10}%`
                          }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-xs font-semibold">
                            ${channel.avgPrice.toLocaleString()}
                          </span>
                        </div>
                        <div className="absolute left-1/2 top-0 h-full w-px bg-border" />
                      </div>
                    </div>
                    <div className={`w-20 text-right text-sm font-semibold ${isAbove ? 'text-red-600' : 'text-green-600'}`}>
                      {percentage > 0 ? '+' : ''}{percentage.toFixed(1)}%
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 p-4 bg-muted rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Precio Promedio del Mercado</p>
                  <p className="text-xs text-muted-foreground">Base de comparación (0%)</p>
                </div>
                <p className="text-2xl font-bold">${avgMarketPrice.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  )
}
