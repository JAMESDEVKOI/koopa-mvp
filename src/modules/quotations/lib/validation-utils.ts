/**
 * Utilidades de validación para parámetros de cotización
 */

export interface ValidationResult {
  isValid: boolean
  warnings: string[]
  errors: string[]
}

export interface QuotationParamsValidation {
  brand: string
  model: string
  depreciationPerYear: number
  depreciationPer100kKm: number
  directPurchaseMargin: number
  commissionSaleRate: number
  reconditioningCost: number
  basePrice: number | null
}

/**
 * Valida un conjunto de parámetros de cotización
 */
export function validateQuotationParams(
  params: QuotationParamsValidation
): ValidationResult {
  const warnings: string[] = []
  const errors: string[] = []

  // Validaciones de errores críticos
  if (!params.brand || params.brand.trim() === '') {
    errors.push('La marca es obligatoria')
  }

  if (!params.model || params.model.trim() === '') {
    errors.push('El modelo es obligatorio')
  }

  if (params.depreciationPerYear < 0) {
    errors.push('La depreciación por año no puede ser negativa')
  }

  if (params.depreciationPer100kKm < 0) {
    errors.push('La depreciación por kilometraje no puede ser negativa')
  }

  if (params.directPurchaseMargin < 0) {
    errors.push('El margen de compra no puede ser negativo')
  }

  if (params.commissionSaleRate < 0) {
    errors.push('La comisión no puede ser negativa')
  }

  if (params.reconditioningCost < 0) {
    errors.push('El costo de reacondicionamiento no puede ser negativo')
  }

  // Validaciones de advertencias
  if (!params.basePrice) {
    warnings.push('No hay precio base configurado - la calculadora no funcionará')
  } else if (params.basePrice < 10000) {
    warnings.push('Precio base muy bajo - verificar que sea correcto')
  }

  if (params.depreciationPerYear > 20) {
    warnings.push('Depreciación anual muy alta (>20%) - valores típicos: 8-15%')
  }

  if (params.depreciationPerYear < 5) {
    warnings.push('Depreciación anual muy baja (<5%) - verificar parámetro')
  }

  if (params.depreciationPer100kKm > 15) {
    warnings.push('Depreciación por km muy alta (>15%) - valores típicos: 5-10%')
  }

  if (params.directPurchaseMargin < 8) {
    warnings.push('Margen de compra muy bajo (<8%) - puede no ser rentable')
  }

  if (params.directPurchaseMargin > 30) {
    warnings.push('Margen de compra muy alto (>30%) - puede no ser competitivo')
  }

  if (params.commissionSaleRate < 5) {
    warnings.push('Comisión muy baja (<5%) - revisar modelo de negocio')
  }

  if (params.commissionSaleRate > 15) {
    warnings.push('Comisión muy alta (>15%) - puede no ser atractiva para clientes')
  }

  if (params.reconditioningCost > 5000) {
    warnings.push('Costo de reacondicionamiento alto (>$5,000) - verificar')
  }

  return {
    isValid: errors.length === 0,
    warnings,
    errors
  }
}

/**
 * Valida que el precio calculado sea viable
 */
export function validateCalculatedPrice(
  directPurchasePrice: number,
  marketPrice: number,
  reconditioningCost: number
): ValidationResult {
  const warnings: string[] = []
  const errors: string[] = []

  if (directPurchasePrice <= 0) {
    errors.push('El precio de compra no puede ser cero o negativo')
  }

  if (directPurchasePrice < reconditioningCost) {
    errors.push('El precio de compra es menor que el costo de reacondicionamiento')
  }

  if (directPurchasePrice < 1000) {
    warnings.push('Precio de compra muy bajo (<$1,000) - revisar viabilidad')
  }

  if (marketPrice < directPurchasePrice * 1.1) {
    warnings.push('Margen muy ajustado entre compra y mercado')
  }

  return {
    isValid: errors.length === 0,
    warnings,
    errors
  }
}

/**
 * Genera sugerencias de optimización de parámetros
 */
export function generateOptimizationSuggestions(
  params: QuotationParamsValidation[],
  marketData?: { brand: string; model: string; averageMarketPrice: number }[]
): string[] {
  const suggestions: string[] = []

  // Análisis de consistencia por marca
  const brandGroups = new Map<string, QuotationParamsValidation[]>()
  params.forEach(p => {
    if (!brandGroups.has(p.brand)) {
      brandGroups.set(p.brand, [])
    }
    brandGroups.get(p.brand)!.push(p)
  })

  brandGroups.forEach((brandParams, brand) => {
    const margins = brandParams.map(p => p.directPurchaseMargin)
    const avgMargin = margins.reduce((a, b) => a + b, 0) / margins.length
    const minMargin = Math.min(...margins)
    const maxMargin = Math.max(...margins)

    if (maxMargin - minMargin > 10) {
      suggestions.push(
        `${brand}: Gran variación en márgenes (${minMargin}%-${maxMargin}%). ` +
        `Considerar estandarizar alrededor de ${avgMargin.toFixed(1)}%`
      )
    }
  })

  // Modelos sin precio base
  const withoutBasePrice = params.filter(p => !p.basePrice)
  if (withoutBasePrice.length > 0) {
    suggestions.push(
      `${withoutBasePrice.length} modelos sin precio base: ` +
      withoutBasePrice.map(p => `${p.brand} ${p.model}`).join(', ')
    )
  }

  // Costos de reacondicionamiento inconsistentes
  const avgReconditioning = params.reduce((sum, p) => sum + p.reconditioningCost, 0) / params.length
  const outliers = params.filter(p =>
    Math.abs(p.reconditioningCost - avgReconditioning) > avgReconditioning * 0.5
  )
  if (outliers.length > 0) {
    suggestions.push(
      `Costos de reacondicionamiento inconsistentes en: ` +
      outliers.map(p => `${p.brand} ${p.model} ($${p.reconditioningCost})`).join(', ')
    )
  }

  return suggestions
}

/**
 * Calcula el health score de los parámetros (0-100)
 */
export function calculateHealthScore(params: QuotationParamsValidation[]): {
  score: number
  breakdown: {
    completeness: number
    consistency: number
    viability: number
  }
} {
  let completenessScore = 0
  let consistencyScore = 0
  let viabilityScore = 0

  // Completeness (40 puntos)
  const withBasePrice = params.filter(p => p.basePrice !== null).length
  completenessScore = (withBasePrice / params.length) * 40

  // Consistency (30 puntos)
  const validParams = params.filter(p => {
    const result = validateQuotationParams(p)
    return result.isValid && result.warnings.length < 2
  })
  consistencyScore = (validParams.length / params.length) * 30

  // Viability (30 puntos)
  const viableParams = params.filter(p => {
    return (
      p.directPurchaseMargin >= 10 &&
      p.directPurchaseMargin <= 25 &&
      p.depreciationPerYear >= 8 &&
      p.depreciationPerYear <= 16
    )
  })
  viabilityScore = (viableParams.length / params.length) * 30

  const totalScore = Math.round(completenessScore + consistencyScore + viabilityScore)

  return {
    score: totalScore,
    breakdown: {
      completeness: Math.round(completenessScore),
      consistency: Math.round(consistencyScore),
      viability: Math.round(viabilityScore)
    }
  }
}
