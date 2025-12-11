/**
 * Motor de cálculo de precios de Koopa
 *
 * Este módulo contiene la lógica central para calcular precios de vehículos
 * basándose en los parámetros configurados por marca/modelo.
 */

export interface QuotationParams {
  brand: string
  model: string
  depreciationPerYear: number
  depreciationPer100kKm: number
  excellentConditionAdjustment: number
  goodConditionAdjustment: number
  fairConditionAdjustment: number
  poorConditionAdjustment: number
  directPurchaseMargin: number
  commissionSaleRate: number
  reconditioningCost: number
  basePrice: number | null
}

export interface VehicleData {
  brand: string
  model: string
  year: number
  mileage: number
  condition: "excellent" | "good" | "fair" | "poor"
}

export interface PriceCalculation {
  // Factores aplicados
  vehicleAge: number
  kmFactor: number
  totalDepreciation: number
  conditionAdjustment: number

  // Precios calculados
  marketPrice: number
  directPurchasePrice: number
  publicationPrice: number
  idealClosingPrice: number
  minClosingPrice: number
  immediateOffer: number

  // Detalles
  commission: number
  reconditioningCost: number
  directMargin: number
}

/**
 * Calcula todos los precios para un vehículo basándose en sus parámetros
 */
export function calculateVehiclePricing(
  vehicle: VehicleData,
  params: QuotationParams
): PriceCalculation | null {
  // Validar que existe precio base
  if (!params.basePrice) {
    return null
  }

  const currentYear = new Date().getFullYear()
  const vehicleAge = currentYear - vehicle.year
  const kmFactor = Math.floor(vehicle.mileage / 100000)

  // Calcular depreciación total
  const ageDepreciation = params.depreciationPerYear * vehicleAge
  const kmDepreciation = params.depreciationPer100kKm * kmFactor
  const totalDepreciation = ageDepreciation + kmDepreciation

  // Obtener ajuste por condición
  let conditionAdjustment = 0
  switch (vehicle.condition) {
    case "excellent":
      conditionAdjustment = params.excellentConditionAdjustment
      break
    case "good":
      conditionAdjustment = params.goodConditionAdjustment
      break
    case "fair":
      conditionAdjustment = params.fairConditionAdjustment
      break
    case "poor":
      conditionAdjustment = params.poorConditionAdjustment
      break
  }

  // PRECIO DE MERCADO ESTIMADO
  // Fórmula: Precio Base × (1 - Depreciación%) × (1 + Ajuste Condición%)
  const marketPrice = params.basePrice *
    (1 - totalDepreciation / 100) *
    (1 + conditionAdjustment / 100)

  // PRECIO DE COMPRA DIRECTA (Lo que Koopa paga al propietario)
  // Fórmula: (Precio Mercado / (1 + Margen%)) - Costo Reacondicionamiento
  const directPurchasePrice =
    (marketPrice / (1 + params.directPurchaseMargin / 100)) -
    params.reconditioningCost

  // OFERTA INMEDIATA (Versión conservadora de compra directa)
  // 95% del precio de compra directa
  const immediateOffer = directPurchasePrice * 0.95

  // PRECIO DE PUBLICACIÓN (Si Koopa compra y revende)
  // Fórmula: (Precio Compra + Reacondicionamiento) × (1 + Margen%)
  const publicationPrice =
    (directPurchasePrice + params.reconditioningCost) *
    (1 + params.directPurchaseMargin / 100)

  // PRECIO DE CIERRE IDEAL (Venta por comisión - El propietario recibe)
  // Fórmula: Precio Mercado × (1 - Comisión%)
  const idealClosingPrice = marketPrice * (1 - params.commissionSaleRate / 100)

  // PRECIO DE CIERRE MÍNIMO
  // 90% del precio ideal
  const minClosingPrice = idealClosingPrice * 0.90

  // Comisión que Koopa recibe
  const commission = marketPrice * params.commissionSaleRate / 100

  return {
    vehicleAge,
    kmFactor,
    totalDepreciation: parseFloat(totalDepreciation.toFixed(2)),
    conditionAdjustment: parseFloat(conditionAdjustment.toFixed(2)),
    marketPrice: Math.round(marketPrice),
    directPurchasePrice: Math.round(directPurchasePrice),
    immediateOffer: Math.round(immediateOffer),
    publicationPrice: Math.round(publicationPrice),
    idealClosingPrice: Math.round(idealClosingPrice),
    minClosingPrice: Math.round(minClosingPrice),
    commission: Math.round(commission),
    reconditioningCost: params.reconditioningCost,
    directMargin: params.directPurchaseMargin
  }
}

/**
 * Determina si una cotización es viable según los parámetros
 */
export function isQuotationViable(calculation: PriceCalculation): {
  viable: boolean
  reasons: string[]
} {
  const reasons: string[] = []

  // El precio de compra debe ser positivo
  if (calculation.directPurchasePrice <= 0) {
    reasons.push("El precio de compra directa es demasiado bajo")
  }

  // La depreciación no debe ser mayor al 80%
  if (calculation.totalDepreciation > 80) {
    reasons.push("El vehículo tiene una depreciación muy alta (>80%)")
  }

  // El precio de mercado debe cubrir costos mínimos
  if (calculation.marketPrice < calculation.reconditioningCost * 2) {
    reasons.push("El precio de mercado no cubre los costos operativos")
  }

  return {
    viable: reasons.length === 0,
    reasons
  }
}

/**
 * Formatea un precio para mostrar
 */
export function formatPrice(price: number): string {
  return `$${price.toLocaleString('es-PE')}`
}

/**
 * Calcula el margen de ganancia real
 */
export function calculateRealMargin(
  purchasePrice: number,
  sellingPrice: number
): number {
  if (purchasePrice === 0) return 0
  return ((sellingPrice - purchasePrice) / purchasePrice) * 100
}
