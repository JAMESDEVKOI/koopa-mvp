import * as XLSX from 'xlsx'

interface QuotationParam {
  id: string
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

/**
 * Exporta los parámetros de cotización a Excel
 */
export function exportQuotationParamsToExcel(params: QuotationParam[]) {
  // Preparar datos para Excel
  const data = params.map(param => ({
    'Marca': param.brand,
    'Modelo': param.model,
    'Precio Base': param.basePrice || 'N/A',
    'Deprec./Año (%)': param.depreciationPerYear,
    'Deprec./100k Km (%)': param.depreciationPer100kKm,
    'Ajuste Excelente (%)': param.excellentConditionAdjustment,
    'Ajuste Bueno (%)': param.goodConditionAdjustment,
    'Ajuste Regular (%)': param.fairConditionAdjustment,
    'Ajuste Malo (%)': param.poorConditionAdjustment,
    'Margen Compra (%)': param.directPurchaseMargin,
    'Comisión Venta (%)': param.commissionSaleRate,
    'Costo Reacond.': param.reconditioningCost,
  }))

  // Crear workbook
  const wb = XLSX.utils.book_new()
  const ws = XLSX.utils.json_to_sheet(data)

  // Ajustar ancho de columnas
  const colWidths = [
    { wch: 12 }, // Marca
    { wch: 15 }, // Modelo
    { wch: 12 }, // Precio Base
    { wch: 15 }, // Deprec./Año
    { wch: 18 }, // Deprec./100k Km
    { wch: 18 }, // Ajuste Excelente
    { wch: 15 }, // Ajuste Bueno
    { wch: 16 }, // Ajuste Regular
    { wch: 14 }, // Ajuste Malo
    { wch: 16 }, // Margen Compra
    { wch: 17 }, // Comisión Venta
    { wch: 15 }, // Costo Reacond.
  ]
  ws['!cols'] = colWidths

  XLSX.utils.book_append_sheet(wb, ws, 'Parámetros')

  // Crear hoja de resumen por marca
  const brands = Array.from(new Set(params.map(p => p.brand)))
  const summaryData = brands.map(brand => {
    const brandParams = params.filter(p => p.brand === brand)
    return {
      'Marca': brand,
      'Cantidad Modelos': brandParams.length,
      'Margen Promedio': (brandParams.reduce((sum, p) => sum + p.directPurchaseMargin, 0) / brandParams.length).toFixed(1) + '%',
      'Deprec. Promedio': (brandParams.reduce((sum, p) => sum + p.depreciationPerYear, 0) / brandParams.length).toFixed(1) + '%',
      'Costo Reacond. Promedio': '$' + Math.round(brandParams.reduce((sum, p) => sum + p.reconditioningCost, 0) / brandParams.length).toLocaleString(),
    }
  })

  const wsSummary = XLSX.utils.json_to_sheet(summaryData)
  wsSummary['!cols'] = [
    { wch: 15 },
    { wch: 18 },
    { wch: 18 },
    { wch: 18 },
    { wch: 22 },
  ]
  XLSX.utils.book_append_sheet(wb, wsSummary, 'Resumen por Marca')

  // Descargar archivo
  XLSX.writeFile(wb, `parametros_cotizacion_${new Date().toISOString().split('T')[0]}.xlsx`)
}

/**
 * Exporta el reporte de depreciación a Excel
 */
export function exportDepreciationReportToExcel(params: QuotationParam[]) {
  const data = params.map(param => {
    const impact3Years = param.depreciationPerYear * 3
    const impact150kKm = param.depreciationPer100kKm * 1.5
    const totalDepreciation = impact3Years + impact150kKm

    return {
      'Marca/Modelo': `${param.brand} ${param.model}`,
      'Deprec./Año (%)': param.depreciationPerYear,
      'Deprec./100k Km (%)': param.depreciationPer100kKm,
      'Impacto 3 años (%)': impact3Years.toFixed(1),
      'Impacto 150k km (%)': impact150kKm.toFixed(1),
      'Total Estimado (%)': totalDepreciation.toFixed(1),
      'Precio Base': param.basePrice ? '$' + param.basePrice.toLocaleString() : 'N/A',
      'Valor después 3 años': param.basePrice
        ? '$' + Math.round(param.basePrice * (1 - totalDepreciation / 100)).toLocaleString()
        : 'N/A'
    }
  }).sort((a, b) => parseFloat(b['Total Estimado (%)']) - parseFloat(a['Total Estimado (%)']))

  const wb = XLSX.utils.book_new()
  const ws = XLSX.utils.json_to_sheet(data)

  ws['!cols'] = [
    { wch: 20 },
    { wch: 16 },
    { wch: 20 },
    { wch: 18 },
    { wch: 20 },
    { wch: 20 },
    { wch: 15 },
    { wch: 22 },
  ]

  XLSX.utils.book_append_sheet(wb, ws, 'Análisis Depreciación')
  XLSX.writeFile(wb, `reporte_depreciacion_${new Date().toISOString().split('T')[0]}.xlsx`)
}

/**
 * Exporta el análisis de márgenes a Excel
 */
export function exportMarginsReportToExcel(params: QuotationParam[]) {
  const brands = Array.from(new Set(params.map(p => p.brand)))

  const data = brands.flatMap(brand => {
    const brandParams = params.filter(p => p.brand === brand)
    return brandParams.map(param => ({
      'Marca': param.brand,
      'Modelo': param.model,
      'Precio Base': param.basePrice ? '$' + param.basePrice.toLocaleString() : 'N/A',
      'Margen Compra Directa (%)': param.directPurchaseMargin,
      'Comisión Venta (%)': param.commissionSaleRate,
      'Costo Reacondicionamiento': '$' + param.reconditioningCost.toLocaleString(),
      'Ganancia Estimada Compra': param.basePrice
        ? '$' + Math.round(param.basePrice * param.directPurchaseMargin / 100).toLocaleString()
        : 'N/A',
      'Ganancia Estimada Comisión': param.basePrice
        ? '$' + Math.round(param.basePrice * param.commissionSaleRate / 100).toLocaleString()
        : 'N/A'
    }))
  })

  const wb = XLSX.utils.book_new()
  const ws = XLSX.utils.json_to_sheet(data)

  ws['!cols'] = [
    { wch: 12 },
    { wch: 15 },
    { wch: 15 },
    { wch: 22 },
    { wch: 20 },
    { wch: 25 },
    { wch: 25 },
    { wch: 28 },
  ]

  XLSX.utils.book_append_sheet(wb, ws, 'Análisis de Márgenes')

  // Agregar resumen ejecutivo
  const summaryData = brands.map(brand => {
    const brandParams = params.filter(p => p.brand === brand)
    return {
      'Marca': brand,
      'Modelos': brandParams.length,
      'Margen Compra Promedio': (brandParams.reduce((sum, p) => sum + p.directPurchaseMargin, 0) / brandParams.length).toFixed(1) + '%',
      'Margen Min': Math.min(...brandParams.map(p => p.directPurchaseMargin)) + '%',
      'Margen Max': Math.max(...brandParams.map(p => p.directPurchaseMargin)) + '%',
      'Comisión Promedio': (brandParams.reduce((sum, p) => sum + p.commissionSaleRate, 0) / brandParams.length).toFixed(1) + '%',
    }
  })

  const wsSummary = XLSX.utils.json_to_sheet(summaryData)
  wsSummary['!cols'] = [
    { wch: 15 },
    { wch: 10 },
    { wch: 22 },
    { wch: 12 },
    { wch: 12 },
    { wch: 20 },
  ]

  XLSX.utils.book_append_sheet(wb, wsSummary, 'Resumen por Marca')
  XLSX.writeFile(wb, `analisis_margenes_${new Date().toISOString().split('T')[0]}.xlsx`)
}

/**
 * Exporta un reporte completo con todas las métricas
 */
export function exportCompleteReport(params: QuotationParam[]) {
  const wb = XLSX.utils.book_new()

  // Hoja 1: Parámetros completos
  const paramsData = params.map(param => ({
    'Marca': param.brand,
    'Modelo': param.model,
    'Precio Base': param.basePrice || 'N/A',
    'Deprec./Año': param.depreciationPerYear + '%',
    'Deprec./100k Km': param.depreciationPer100kKm + '%',
    'Margen Compra': param.directPurchaseMargin + '%',
    'Comisión': param.commissionSaleRate + '%',
    'Reacondicionamiento': '$' + param.reconditioningCost.toLocaleString(),
  }))
  const wsParams = XLSX.utils.json_to_sheet(paramsData)
  XLSX.utils.book_append_sheet(wb, wsParams, 'Parámetros')

  // Hoja 2: Análisis por marca
  const brands = Array.from(new Set(params.map(p => p.brand)))
  const brandsData = brands.map(brand => {
    const brandParams = params.filter(p => p.brand === brand)
    return {
      'Marca': brand,
      'Modelos': brandParams.length,
      'Margen Promedio': (brandParams.reduce((sum, p) => sum + p.directPurchaseMargin, 0) / brandParams.length).toFixed(1) + '%',
      'Deprec. Promedio': (brandParams.reduce((sum, p) => sum + p.depreciationPerYear, 0) / brandParams.length).toFixed(1) + '%',
      'Reacond. Promedio': '$' + Math.round(brandParams.reduce((sum, p) => sum + p.reconditioningCost, 0) / brandParams.length).toLocaleString(),
      'Con Precio Base': brandParams.filter(p => p.basePrice !== null).length,
    }
  })
  const wsBrands = XLSX.utils.json_to_sheet(brandsData)
  XLSX.utils.book_append_sheet(wb, wsBrands, 'Por Marca')

  // Hoja 3: Resumen ejecutivo
  const totalParams = params.length
  const avgMargin = (params.reduce((sum, p) => sum + p.directPurchaseMargin, 0) / totalParams).toFixed(1)
  const avgDepreciation = (params.reduce((sum, p) => sum + p.depreciationPerYear, 0) / totalParams).toFixed(1)
  const avgReconditioning = Math.round(params.reduce((sum, p) => sum + p.reconditioningCost, 0) / totalParams)
  const withBasePrice = params.filter(p => p.basePrice !== null).length

  const summaryData = [
    { 'Métrica': 'Total de Modelos Configurados', 'Valor': totalParams },
    { 'Métrica': 'Marcas Diferentes', 'Valor': brands.length },
    { 'Métrica': 'Margen Promedio Compra Directa', 'Valor': avgMargin + '%' },
    { 'Métrica': 'Depreciación Promedio Anual', 'Valor': avgDepreciation + '%' },
    { 'Métrica': 'Costo Reacondicionamiento Promedio', 'Valor': '$' + avgReconditioning.toLocaleString() },
    { 'Métrica': 'Modelos con Precio Base', 'Valor': `${withBasePrice}/${totalParams}` },
  ]
  const wsSummary = XLSX.utils.json_to_sheet(summaryData)
  wsSummary['!cols'] = [{ wch: 40 }, { wch: 20 }]
  XLSX.utils.book_append_sheet(wb, wsSummary, 'Resumen Ejecutivo')

  XLSX.writeFile(wb, `reporte_completo_koopa_${new Date().toISOString().split('T')[0]}.xlsx`)
}
