"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/modules/core/ui/card"
import { Badge } from "@/modules/core/ui/badge"
import { Separator } from "@/modules/core/ui/separator"
import { Icons } from "@/modules/core/components/icons"
import { PriceCalculation } from "../lib/pricing-calculator"

interface PricingBreakdownProps {
  calculation: PriceCalculation
  brand: string
  model: string
  year: number
  mileage: number
}

export function PricingBreakdown({
  calculation,
  brand,
  model,
  year,
  mileage
}: PricingBreakdownProps) {
  return (
    <div className="space-y-4">
      {/* Factores aplicados */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Factores de Cálculo</CardTitle>
          <CardDescription>
            {brand} {model} {year} - {mileage.toLocaleString()} km
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Antigüedad</p>
              <p className="text-lg font-bold">{calculation.vehicleAge} años</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Depreciación Total</p>
              <Badge variant={calculation.totalDepreciation > 60 ? "destructive" : "secondary"}>
                {calculation.totalDepreciation}%
              </Badge>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Ajuste Condición</p>
              <Badge variant={calculation.conditionAdjustment >= 0 ? "default" : "outline"}>
                {calculation.conditionAdjustment > 0 ? "+" : ""}{calculation.conditionAdjustment}%
              </Badge>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Margen Aplicado</p>
              <p className="text-lg font-bold">{calculation.directMargin}%</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Precios calculados */}
      <div className="grid gap-4">
        <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-950">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Icons.barChart className="h-4 w-4" />
                Precio de Mercado Estimado
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Valor de referencia del vehículo
              </p>
            </div>
            <p className="text-3xl font-bold">${calculation.marketPrice.toLocaleString()}</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="p-4 border-2 border-primary rounded-lg bg-primary/5">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Icons.shoppingCart className="h-5 w-5 text-primary" />
                <p className="font-semibold">Oferta de Compra Inmediata</p>
              </div>
              <p className="text-3xl font-bold text-primary">
                ${calculation.immediateOffer.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">
                Koopa compra el vehículo ahora (conservador)
              </p>
            </div>
          </div>

          <div className="p-4 border rounded-lg bg-green-50 dark:bg-green-950">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Icons.trendingUp className="h-5 w-5 text-green-600" />
                <p className="font-semibold">Precio de Compra Directa</p>
              </div>
              <p className="text-3xl font-bold">${calculation.directPurchasePrice.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">
                Oferta estándar (ya descontado reacondicionamiento)
              </p>
            </div>
          </div>
        </div>

        <Separator />

        <div className="grid gap-4 md:grid-cols-3">
          <div className="p-4 border rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">Precio de Publicación</p>
            <p className="text-2xl font-bold">${calculation.publicationPrice.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground mt-1">
              Si Koopa compra y revende
            </p>
          </div>

          <div className="p-4 border rounded-lg bg-yellow-50 dark:bg-yellow-950">
            <p className="text-sm text-muted-foreground mb-2">Precio de Cierre Ideal</p>
            <p className="text-2xl font-bold">${calculation.idealClosingPrice.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground mt-1">
              Venta por comisión ({calculation.commission.toLocaleString()} comisión)
            </p>
          </div>

          <div className="p-4 border rounded-lg bg-orange-50 dark:bg-orange-950">
            <p className="text-sm text-muted-foreground mb-2">Precio de Cierre Mínimo</p>
            <p className="text-2xl font-bold">${calculation.minClosingPrice.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground mt-1">
              90% del precio ideal
            </p>
          </div>
        </div>
      </div>

      {/* Desglose de costos */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Desglose de Costos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Precio de Mercado:</span>
              <span className="font-semibold">${calculation.marketPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Margen Koopa ({calculation.directMargin}%):</span>
              <span className="font-semibold text-red-600">
                -${Math.round(calculation.marketPrice * calculation.directMargin / 100).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Costo Reacondicionamiento:</span>
              <span className="font-semibold text-red-600">
                -${calculation.reconditioningCost.toLocaleString()}
              </span>
            </div>
            <Separator />
            <div className="flex justify-between text-base">
              <span className="font-semibold">Oferta al Propietario:</span>
              <span className="font-bold text-primary">
                ${calculation.directPurchasePrice.toLocaleString()}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alertas */}
      {calculation.totalDepreciation > 70 && (
        <div className="p-3 border-l-4 border-red-500 bg-red-50 dark:bg-red-950">
          <p className="text-sm font-semibold flex items-center gap-2">
            <Icons.warning className="h-4 w-4" />
            Depreciación alta detectada ({calculation.totalDepreciation}%)
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Este vehículo ha perdido mucho valor. Revisar viabilidad de la compra.
          </p>
        </div>
      )}

      {calculation.directPurchasePrice < 5000 && (
        <div className="p-3 border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-950">
          <p className="text-sm font-semibold flex items-center gap-2">
            <Icons.warning className="h-4 w-4" />
            Precio de compra muy bajo
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Verificar que el cálculo sea correcto y que el vehículo sea viable.
          </p>
        </div>
      )}
    </div>
  )
}
