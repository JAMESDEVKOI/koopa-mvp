# Sistema de Parámetros de Cotización - Koopa

## 📋 Descripción General

El módulo de **Parámetros de Cotización** es el corazón del sistema de pricing de Koopa. Permite configurar reglas de negocio específicas por marca y modelo de vehículo para calcular automáticamente precios de compra y venta.

## 🎯 Propósito

Este módulo permite:
- Configurar parámetros de depreciación por marca/modelo
- Definir ajustes según condición del vehículo
- Establecer márgenes de ganancia y comisiones
- Calcular automáticamente precios para cotizaciones
- Generar reportes y análisis de rentabilidad

## 🗄️ Base de Datos

### Modelo: `QuotationParams`

```prisma
model QuotationParams {
  id                           String   @id @default(uuid())
  brand                        String   // Marca del vehículo
  model                        String   // Modelo del vehículo

  // Parámetros de depreciación
  depreciationPerYear          Float    @default(0) // Depreciación anual (%)
  depreciationPer100kKm        Float    @default(0) // Depreciación por cada 100k km (%)

  // Ajustes por condición del vehículo
  excellentConditionAdjustment Float    @default(0) // Ajuste si está excelente (%)
  goodConditionAdjustment      Float    @default(0) // Ajuste si está bueno (%)
  fairConditionAdjustment      Float    @default(0) // Ajuste si está regular (%)
  poorConditionAdjustment      Float    @default(0) // Ajuste si está malo (%)

  // Parámetros de ganancia y comisión
  directPurchaseMargin         Float    @default(0) // Ganancia en compra directa (%)
  commissionSaleRate           Float    @default(0) // Comisión en venta por consignación (%)

  // Costos adicionales
  reconditioningCost           Float    @default(0) // Costo de reacondicionamiento ($)

  // Precio base de referencia (nuevo del concesionario)
  basePrice                    Float?   // Precio base del vehículo nuevo ($)

  // Metadatos
  createdAt                    DateTime @default(now())
  updatedAt                    DateTime @updatedAt
  createdBy                    String?  // ID del usuario que creó

  @@unique([brand, model])
  @@map("quotation_params")
}
```

## 💰 Motor de Cálculo de Precios

### Ubicación
`src/modules/quotations/lib/pricing-calculator.ts`

### Función Principal: `calculateVehiclePricing()`

Calcula automáticamente todos los precios para un vehículo:

#### Inputs
```typescript
{
  vehicle: {
    brand: string
    model: string
    year: number
    mileage: number
    condition: "excellent" | "good" | "fair" | "poor"
  },
  params: QuotationParams
}
```

#### Outputs
```typescript
{
  // Factores aplicados
  vehicleAge: number
  kmFactor: number
  totalDepreciation: number
  conditionAdjustment: number

  // Precios calculados
  marketPrice: number              // Precio de mercado estimado
  directPurchasePrice: number      // Lo que Koopa paga al propietario
  immediateOffer: number           // Oferta conservadora (95% del precio de compra)
  publicationPrice: number         // Precio si Koopa compra y revende
  idealClosingPrice: number        // Precio venta por comisión
  minClosingPrice: number          // Precio mínimo (90% del ideal)

  // Detalles
  commission: number
  reconditioningCost: number
}
```

### Fórmulas de Cálculo

#### 1. Depreciación Total
```
Depreciación por Edad = depreciationPerYear × años_antigüedad
Depreciación por Km = depreciationPer100kKm × (kilometraje / 100,000)
Depreciación Total = Depreciación por Edad + Depreciación por Km
```

#### 2. Precio de Mercado
```
Precio Mercado = Precio Base × (1 - Depreciación Total %) × (1 + Ajuste Condición %)
```

#### 3. Precio de Compra Directa
```
Precio Compra = (Precio Mercado / (1 + Margen Compra %)) - Costo Reacondicionamiento
```

#### 4. Oferta Inmediata
```
Oferta Inmediata = Precio Compra × 0.95
```

#### 5. Precio de Publicación
```
Precio Publicación = (Precio Compra + Reacondicionamiento) × (1 + Margen Compra %)
```

#### 6. Precio de Cierre Ideal (Comisión)
```
Precio Cierre Ideal = Precio Mercado × (1 - Comisión %)
```

#### 7. Precio de Cierre Mínimo
```
Precio Cierre Mínimo = Precio Cierre Ideal × 0.90
```

## 📊 Ejemplo de Cálculo

### Datos de Entrada
- **Vehículo**: Toyota Yaris 2020, 50,000 km, condición buena
- **Precio Base**: $68,000 (nuevo en concesionario)
- **Parámetros**:
  - Depreciación/Año: 12%
  - Depreciación/100k Km: 8%
  - Ajuste Bueno: 0%
  - Margen Compra: 15%
  - Comisión: 8%
  - Reacondicionamiento: $1,500

### Cálculos
```
Año actual: 2025
Antigüedad: 2025 - 2020 = 5 años
Factor Km: 50,000 / 100,000 = 0.5

Depreciación Edad: 12% × 5 = 60%
Depreciación Km: 8% × 0.5 = 4%
Depreciación Total: 60% + 4% = 64%

Precio Mercado: $68,000 × (1 - 0.64) × (1 + 0) = $24,480

Precio Compra Directa: ($24,480 / 1.15) - $1,500 = $19,783

Oferta Inmediata: $19,783 × 0.95 = $18,794

Precio Publicación: ($19,783 + $1,500) × 1.15 = $24,475

Precio Cierre Ideal: $24,480 × 0.92 = $22,522

Precio Cierre Mínimo: $22,522 × 0.90 = $20,270
```

### Resultado
- **Al propietario (compra inmediata)**: $18,794 - $19,783
- **Precio de venta (si Koopa compra)**: $24,475
- **Precio con comisión (propietario recibe)**: $20,270 - $22,522
- **Comisión Koopa**: ~$1,958

## 🖥️ Interfaz de Usuario

### Ubicación
`/koopa/dashboard/quotation-params`

### Permisos
Solo **ADMIN**

### Características

#### Pestaña: Parámetros
- Tabla con todos los modelos configurados
- Búsqueda por marca/modelo
- CRUD completo (crear, editar, eliminar)
- Modal de edición con 3 sub-pestañas:
  - **Básico**: Precio base, márgenes, costos
  - **Depreciación**: Tasas anuales y por kilometraje
  - **Condiciones**: Ajustes por estado del vehículo

#### Pestaña: Reportes y Análisis
1. **Análisis de Márgenes por Marca**
   - Margen promedio
   - Rango de márgenes
   - Comisión promedio

2. **Análisis de Depreciación**
   - Tabla comparativa
   - Impacto a 3 años y 150k km
   - Alertas para valores altos

3. **Costos de Reacondicionamiento**
   - Costos por marca
   - Promedios y rangos

4. **Resumen Ejecutivo**
   - KPIs generales del sistema
   - Métricas globales

5. **Recomendaciones Automáticas**
   - Alertas de configuración
   - Sugerencias de mejora

### Calculadora de Precios
Herramienta interactiva que permite:
- Seleccionar marca/modelo
- Ingresar año, kilometraje y condición
- Ver precios calculados en tiempo real
- Visualizar factores aplicados

## 📥 Exportación de Reportes

### Formatos Disponibles
Todos los reportes se exportan en formato **Excel (.xlsx)**

### Tipos de Exportación

#### 1. Reporte Completo
- Todos los parámetros
- Resumen por marca
- Métricas ejecutivas
- **Archivo**: `reporte_completo_koopa_YYYY-MM-DD.xlsx`

#### 2. Solo Parámetros
- Tabla completa de parámetros
- Resumen por marca
- **Archivo**: `parametros_cotizacion_YYYY-MM-DD.xlsx`

#### 3. Análisis de Depreciación
- Tasas de depreciación
- Impactos calculados
- Valores estimados
- **Archivo**: `reporte_depreciacion_YYYY-MM-DD.xlsx`

#### 4. Análisis de Márgenes
- Márgenes por modelo
- Ganancias estimadas
- Resumen por marca
- **Archivo**: `analisis_margenes_YYYY-MM-DD.xlsx`

## 🔧 Uso en Desarrollo

### Importar el Motor de Cálculo
```typescript
import { calculateVehiclePricing } from "@/modules/quotations/lib/pricing-calculator"

const calculation = calculateVehiclePricing(vehicleData, params)

if (calculation) {
  console.log("Precio de compra:", calculation.directPurchasePrice)
  console.log("Precio de mercado:", calculation.marketPrice)
}
```

### Usar el Componente de Desglose
```tsx
import { PricingBreakdown } from "@/modules/quotations/components/pricing-breakdown"

<PricingBreakdown
  calculation={calculation}
  brand="Toyota"
  model="Yaris"
  year={2020}
  mileage={50000}
/>
```

### Exportar Reportes
```typescript
import { exportCompleteReport } from "@/modules/quotations/lib/export-utils"

const handleExport = () => {
  exportCompleteReport(quotationParams)
}
```

## 📝 Datos de Ejemplo (Seed)

El sistema incluye 22 modelos pre-configurados:

### Marcas Incluidas
- **Toyota**: Yaris, Corolla, RAV4, Hilux
- **Hyundai**: Accent, Tucson, Elantra
- **Nissan**: Versa, Sentra, X-Trail
- **Kia**: Rio, Sportage, Picanto
- **Mazda**: 3, CX-5
- **Honda**: Civic, CR-V, City
- **Chevrolet**: Sail, Tracker
- **Volkswagen**: Polo, Tiguan

### Cargar Datos
```bash
npx prisma db seed
```

## 🎨 Mejores Prácticas

### Configuración de Parámetros

1. **Precio Base**
   - Siempre usar precio de concesionario oficial
   - Actualizar periódicamente
   - Considerar versión base del modelo

2. **Depreciación**
   - Basarse en datos históricos del mercado
   - Considerar marca y segmento
   - Revisar anualmente

3. **Márgenes**
   - Mantener coherencia por segmento
   - Considerar competencia
   - Asegurar rentabilidad mínima

4. **Costos de Reacondicionamiento**
   - Incluir: limpieza, detailing, reparaciones menores
   - No incluir: reparaciones mayores (evaluar caso por caso)
   - Actualizar según proveedores

### Alertas Importantes

- ⚠️ **Depreciación >70%**: Revisar viabilidad
- ⚠️ **Margen <10%**: Riesgo de baja rentabilidad
- ⚠️ **Sin precio base**: No se puede usar calculadora

## 🔄 Integración con Otros Módulos

### Módulo de Cotizaciones
El motor de cálculo puede integrarse directamente:
```typescript
import { calculateVehiclePricing } from "@/modules/quotations/lib/pricing-calculator"

// En el proceso de cotización
const params = await getQuotationParams(vehicle.brand, vehicle.model)
const pricing = calculateVehiclePricing(vehicle, params)

// Usar los precios calculados
quote.pricing = {
  publicationPrice: pricing.publicationPrice,
  idealClosingPrice: pricing.idealClosingPrice,
  minClosingPrice: pricing.minClosingPrice,
  immediateOffer: pricing.immediateOffer,
  commission: pricing.commission
}
```

### Módulo de Precios Competencia
Comparar precios calculados vs mercado:
```typescript
const marketAverage = getMarketAverage(comparisons)
const ourPrice = calculation.marketPrice

const difference = ((ourPrice - marketAverage) / marketAverage) * 100
// Si difference > 10% → revisar parámetros
```

## 📈 Métricas y KPIs

### Métricas Globales
- Total de modelos configurados
- Marcas únicas
- Margen promedio general
- Depreciación promedio
- Costo de reacondicionamiento promedio

### Por Marca
- Cantidad de modelos
- Margen promedio
- Rango de márgenes
- Depreciación promedio

### Alertas de Calidad
- Modelos sin precio base
- Depreciación excesiva
- Márgenes muy bajos
- Configuración completa

## 🚀 Futuras Mejoras

### En Desarrollo
- [ ] API REST para acceso programático
- [ ] Integración con APIs de concesionarios
- [ ] Machine Learning para optimizar parámetros
- [ ] Histórico de cambios de parámetros
- [ ] Simulador de escenarios

### Propuestas
- [ ] Importación masiva desde Excel
- [ ] Validación automática de precios base
- [ ] Alertas de mercado (cambios significativos)
- [ ] Dashboard de rentabilidad en tiempo real
- [ ] Comparativa con competencia automática

## 📞 Soporte

Para preguntas o problemas con este módulo:
- Revisar esta documentación
- Consultar el código en `src/modules/quotations/`
- Verificar ejemplos en `src/app/(koopa)/koopa/dashboard/quotation-params/`

---

**Versión**: 1.0
**Última actualización**: Noviembre 2025
**Autor**: Sistema Koopa Admin
