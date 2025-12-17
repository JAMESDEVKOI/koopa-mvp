"use client";

import { Icons } from "@/modules/core/components/icons";
import PageContainer from "@/modules/core/layout/page-container";
import { Badge } from "@/modules/core/ui/badge";
import { Button } from "@/modules/core/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/modules/core/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/modules/core/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/modules/core/ui/dropdown-menu";
import { Heading } from "@/modules/core/ui/heading";
import { Input } from "@/modules/core/ui/input";
import { Label } from "@/modules/core/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/core/ui/select";
import { Separator } from "@/modules/core/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/modules/core/ui/table";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/modules/core/ui/tabs";
import {
  exportCompleteReport,
  exportDepreciationReportToExcel,
  exportMarginsReportToExcel,
  exportQuotationParamsToExcel,
} from "@/modules/quotations/lib/export-utils";
import { useMemo, useState } from "react";

const breadcrumbItems = [
  { title: "Dashboard", link: "/koopa/dashboard" },
  {
    title: "Parámetros de Cotización",
    link: "/koopa/dashboard/quotation-params",
  },
];

interface QuotationParam {
  id: string;
  brand: string;
  model: string;
  depreciationPerYear: number;
  depreciationPer100kKm: number;
  excellentConditionAdjustment: number;
  goodConditionAdjustment: number;
  fairConditionAdjustment: number;
  poorConditionAdjustment: number;
  directPurchaseMargin: number;
  commissionSaleRate: number;
  reconditioningCost: number;
  basePrice: number | null;
  createdAt: string;
  updatedAt: string;
}

const mockParams: QuotationParam[] = [
  {
    id: "1",
    brand: "Toyota",
    model: "Yaris",
    depreciationPerYear: 12,
    depreciationPer100kKm: 8,
    excellentConditionAdjustment: 5,
    goodConditionAdjustment: 0,
    fairConditionAdjustment: -8,
    poorConditionAdjustment: -15,
    directPurchaseMargin: 15,
    commissionSaleRate: 8,
    reconditioningCost: 1500,
    basePrice: 68000,
    createdAt: "2025-01-10",
    updatedAt: "2025-01-15",
  },
  {
    id: "2",
    brand: "Hyundai",
    model: "Accent",
    depreciationPerYear: 14,
    depreciationPer100kKm: 10,
    excellentConditionAdjustment: 5,
    goodConditionAdjustment: 0,
    fairConditionAdjustment: -10,
    poorConditionAdjustment: -18,
    directPurchaseMargin: 18,
    commissionSaleRate: 8,
    reconditioningCost: 1200,
    basePrice: 75000,
    createdAt: "2025-01-10",
    updatedAt: "2025-01-14",
  },
  {
    id: "3",
    brand: "Nissan",
    model: "Versa",
    depreciationPerYear: 13,
    depreciationPer100kKm: 9,
    excellentConditionAdjustment: 5,
    goodConditionAdjustment: 0,
    fairConditionAdjustment: -9,
    poorConditionAdjustment: -16,
    directPurchaseMargin: 16,
    commissionSaleRate: 8,
    reconditioningCost: 1300,
    basePrice: 72000,
    createdAt: "2025-01-10",
    updatedAt: "2025-01-12",
  },
  {
    id: "4",
    brand: "Kia",
    model: "Rio",
    depreciationPerYear: 15,
    depreciationPer100kKm: 11,
    excellentConditionAdjustment: 5,
    goodConditionAdjustment: 0,
    fairConditionAdjustment: -11,
    poorConditionAdjustment: -20,
    directPurchaseMargin: 20,
    commissionSaleRate: 8,
    reconditioningCost: 1100,
    basePrice: 65000,
    createdAt: "2025-01-10",
    updatedAt: "2025-01-11",
  },
];

export default function QuotationParamsPage() {
  const [params, setParams] = useState<QuotationParam[]>(mockParams);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [editingParam, setEditingParam] = useState<QuotationParam | null>(null);

  // Formulario
  const [formData, setFormData] = useState<Partial<QuotationParam>>({
    brand: "",
    model: "",
    depreciationPerYear: 12,
    depreciationPer100kKm: 8,
    excellentConditionAdjustment: 5,
    goodConditionAdjustment: 0,
    fairConditionAdjustment: -8,
    poorConditionAdjustment: -15,
    directPurchaseMargin: 15,
    commissionSaleRate: 8,
    reconditioningCost: 1500,
    basePrice: null,
  });

  // Calculadora de precios
  const [calcData, setCalcData] = useState({
    selectedParamId: "",
    vehicleYear: new Date().getFullYear() - 3,
    mileage: 50000,
    condition: "good" as "excellent" | "good" | "fair" | "poor",
  });

  const filteredParams = useMemo(() => {
    return params.filter(
      (param) =>
        param.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        param.model.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [params, searchTerm]);

  const handleCreate = () => {
    setEditingParam(null);
    setFormData({
      brand: "",
      model: "",
      depreciationPerYear: 12,
      depreciationPer100kKm: 8,
      excellentConditionAdjustment: 5,
      goodConditionAdjustment: 0,
      fairConditionAdjustment: -8,
      poorConditionAdjustment: -15,
      directPurchaseMargin: 15,
      commissionSaleRate: 8,
      reconditioningCost: 1500,
      basePrice: null,
    });
    setIsDialogOpen(true);
  };

  const handleEdit = (param: QuotationParam) => {
    setEditingParam(param);
    setFormData(param);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("¿Estás seguro de eliminar este parámetro?")) {
      setParams(params.filter((p) => p.id !== id));
    }
  };

  const handleSave = () => {
    if (!formData.brand || !formData.model) {
      alert("Marca y modelo son obligatorios");
      return;
    }

    if (editingParam) {
      setParams(
        params.map((p) =>
          p.id === editingParam.id ? { ...p, ...formData } : p
        )
      );
    } else {
      const newParam: QuotationParam = {
        ...(formData as QuotationParam),
        id: String(params.length + 1),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setParams([...params, newParam]);
    }
    setIsDialogOpen(false);
  };

  // Función de cálculo de precio
  const calculatePrice = () => {
    const param = params.find((p) => p.id === calcData.selectedParamId);
    if (!param || !param.basePrice) return null;

    const currentYear = new Date().getFullYear();
    const vehicleAge = currentYear - calcData.vehicleYear;
    const kmDepreciation = Math.floor(calcData.mileage / 100000);

    // Depreciación total
    let depreciation =
      param.depreciationPerYear * vehicleAge +
      param.depreciationPer100kKm * kmDepreciation;

    // Ajuste por condición
    let conditionAdjustment = 0;
    switch (calcData.condition) {
      case "excellent":
        conditionAdjustment = param.excellentConditionAdjustment;
        break;
      case "good":
        conditionAdjustment = param.goodConditionAdjustment;
        break;
      case "fair":
        conditionAdjustment = param.fairConditionAdjustment;
        break;
      case "poor":
        conditionAdjustment = param.poorConditionAdjustment;
        break;
    }

    // Precio de mercado estimado
    const marketPrice =
      param.basePrice *
      (1 - depreciation / 100) *
      (1 + conditionAdjustment / 100);

    // Precio de compra directa (con margen)
    const directPurchasePrice =
      marketPrice / (1 + param.directPurchaseMargin / 100) -
      param.reconditioningCost;

    // Precio de publicación (compra directa)
    const publicationPrice =
      directPurchasePrice * (1 + param.directPurchaseMargin / 100) +
      param.reconditioningCost;

    // Precio de cierre ideal (venta por comisión)
    const idealClosingPrice =
      marketPrice * (1 - param.commissionSaleRate / 100);

    // Precio de cierre mínimo (90% del ideal)
    const minClosingPrice = idealClosingPrice * 0.9;

    return {
      marketPrice: Math.round(marketPrice),
      directPurchasePrice: Math.round(directPurchasePrice),
      publicationPrice: Math.round(publicationPrice),
      idealClosingPrice: Math.round(idealClosingPrice),
      minClosingPrice: Math.round(minClosingPrice),
      commission: Math.round((marketPrice * param.commissionSaleRate) / 100),
      depreciation: depreciation.toFixed(1),
      conditionAdjustment: conditionAdjustment.toFixed(1),
    };
  };

  const calculatedPrices = calculatePrice();

  return (
    <PageContainer scrollable={true} breadcrumbItems={breadcrumbItems}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Heading
            title="Parámetros de Cotización"
            description="Configura reglas de cálculo por marca y modelo"
          />
          <Badge variant="outline" className="text-sm">
            Solo ADMIN
          </Badge>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Modelos Configurados
              </CardTitle>
              <Icons.car className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{params.length}</div>
              <p className="text-xs text-muted-foreground">
                Parámetros activos
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Marcas Únicas
              </CardTitle>
              <Icons.barChart className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {new Set(params.map((p) => p.brand)).size}
              </div>
              <p className="text-xs text-muted-foreground">Marcas diferentes</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Margen Promedio
              </CardTitle>
              <Icons.trendingUp className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {(
                  params.reduce((sum, p) => sum + p.directPurchaseMargin, 0) /
                  params.length
                ).toFixed(1)}
                %
              </div>
              <p className="text-xs text-muted-foreground">
                Ganancia compra directa
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Última Actualización
              </CardTitle>
              <Icons.calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold">Hoy</div>
              <p className="text-xs text-muted-foreground">
                {params.length} registros
              </p>
            </CardContent>
          </Card>
        </div>

        <Separator />

        <Tabs defaultValue="params" className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <TabsList>
              <TabsTrigger value="params">Parámetros</TabsTrigger>
              <TabsTrigger value="reports">Reportes y Análisis</TabsTrigger>
            </TabsList>
            <div className="flex gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    <Icons.page className="mr-2 h-4 w-4" />
                    Exportar
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onClick={() => exportCompleteReport(params)}
                  >
                    <Icons.page className="mr-2 h-4 w-4" />
                    Reporte Completo
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => exportQuotationParamsToExcel(params)}
                  >
                    <Icons.clipboardList className="mr-2 h-4 w-4" />
                    Solo Parámetros
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => exportDepreciationReportToExcel(params)}
                  >
                    <Icons.trendingUp className="mr-2 h-4 w-4" />
                    Análisis Depreciación
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => exportMarginsReportToExcel(params)}
                  >
                    <Icons.dollar className="mr-2 h-4 w-4" />
                    Análisis Márgenes
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Button
                variant="outline"
                onClick={() => setIsCalculatorOpen(true)}
              >
                <Icons.calculator className="mr-2 h-4 w-4" />
                Calculadora de Precios
              </Button>
              <Button onClick={handleCreate}>
                <Icons.add className="mr-2 h-4 w-4" />
                Añadir Parámetros
              </Button>
            </div>
          </div>

          <TabsContent value="params" className="space-y-4">
            <Input
              placeholder="Buscar por marca o modelo..."
              className="max-w-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <Card>
              <CardHeader>
                <CardTitle>Parámetros Configurados</CardTitle>
                <CardDescription>
                  Gestiona los parámetros de cotización para cada modelo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Marca</TableHead>
                      <TableHead>Modelo</TableHead>
                      <TableHead>Deprec./Año</TableHead>
                      <TableHead>Ganancia Compra</TableHead>
                      <TableHead>Comisión Venta</TableHead>
                      <TableHead>Costo Reacond.</TableHead>
                      <TableHead>Precio Base</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredParams.map((param) => (
                      <TableRow key={param.id}>
                        <TableCell className="font-medium">
                          {param.brand}
                        </TableCell>
                        <TableCell>{param.model}</TableCell>
                        <TableCell>{param.depreciationPerYear}%</TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {param.directPurchaseMargin}%
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">
                            {param.commissionSaleRate}%
                          </Badge>
                        </TableCell>
                        <TableCell>
                          ${param.reconditioningCost.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          {param.basePrice ? (
                            <span className="font-semibold">
                              ${param.basePrice.toLocaleString()}
                            </span>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEdit(param)}
                            >
                              <Icons.settings className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(param.id)}
                            >
                              <Icons.trash className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {filteredParams.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Icons.search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No se encontraron parámetros</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            {/* Reporte de márgenes por marca */}
            <Card>
              <CardHeader>
                <CardTitle>Análisis de Márgenes por Marca</CardTitle>
                <CardDescription>
                  Comparativa de márgenes de ganancia configurados
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Array.from(new Set(params.map((p) => p.brand))).map(
                    (brand) => {
                      const brandParams = params.filter(
                        (p) => p.brand === brand
                      );
                      const avgMargin =
                        brandParams.reduce(
                          (sum, p) => sum + p.directPurchaseMargin,
                          0
                        ) / brandParams.length;
                      const avgCommission =
                        brandParams.reduce(
                          (sum, p) => sum + p.commissionSaleRate,
                          0
                        ) / brandParams.length;
                      const minMargin = Math.min(
                        ...brandParams.map((p) => p.directPurchaseMargin)
                      );
                      const maxMargin = Math.max(
                        ...brandParams.map((p) => p.directPurchaseMargin)
                      );

                      return (
                        <div key={brand} className="p-4 border rounded-lg">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <Icons.car className="h-5 w-5 text-primary" />
                              <h3 className="font-semibold text-lg">{brand}</h3>
                              <Badge variant="outline">
                                {brandParams.length} modelos
                              </Badge>
                            </div>
                          </div>
                          <div className="grid grid-cols-4 gap-4">
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Margen Promedio
                              </p>
                              <p className="text-2xl font-bold text-green-600">
                                {avgMargin.toFixed(1)}%
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Comisión Promedio
                              </p>
                              <p className="text-xl font-semibold">
                                {avgCommission.toFixed(1)}%
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Rango Margen
                              </p>
                              <p className="text-lg font-semibold">
                                {minMargin}% - {maxMargin}%
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Modelos
                              </p>
                              <p className="text-sm">
                                {brandParams.map((p) => p.model).join(", ")}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Reporte de depreciación */}
            <Card>
              <CardHeader>
                <CardTitle>Análisis de Depreciación</CardTitle>
                <CardDescription>
                  Comparativa de tasas de depreciación por modelo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Marca/Modelo</TableHead>
                      <TableHead>Deprec./Año</TableHead>
                      <TableHead>Deprec./100k Km</TableHead>
                      <TableHead>Impacto 3 años</TableHead>
                      <TableHead>Impacto 150k km</TableHead>
                      <TableHead>Total Estimado</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {params
                      .sort(
                        (a, b) => b.depreciationPerYear - a.depreciationPerYear
                      )
                      .map((param) => {
                        const impact3Years = param.depreciationPerYear * 3;
                        const impact150kKm = param.depreciationPer100kKm * 1.5;
                        const totalDepreciation = impact3Years + impact150kKm;

                        return (
                          <TableRow key={param.id}>
                            <TableCell className="font-medium">
                              {param.brand} {param.model}
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  param.depreciationPerYear > 13
                                    ? "destructive"
                                    : "outline"
                                }
                              >
                                {param.depreciationPerYear}%
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  param.depreciationPer100kKm > 9
                                    ? "destructive"
                                    : "outline"
                                }
                              >
                                {param.depreciationPer100kKm}%
                              </Badge>
                            </TableCell>
                            <TableCell>{impact3Years.toFixed(1)}%</TableCell>
                            <TableCell>{impact150kKm.toFixed(1)}%</TableCell>
                            <TableCell>
                              <span
                                className={`font-bold ${
                                  totalDepreciation > 50
                                    ? "text-red-600"
                                    : "text-yellow-600"
                                }`}
                              >
                                {totalDepreciation.toFixed(1)}%
                              </span>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Reporte de costos de reacondicionamiento */}
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Costos de Reacondicionamiento</CardTitle>
                  <CardDescription>
                    Análisis de costos por marca
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {Array.from(new Set(params.map((p) => p.brand))).map(
                      (brand) => {
                        const brandParams = params.filter(
                          (p) => p.brand === brand
                        );
                        const avgCost =
                          brandParams.reduce(
                            (sum, p) => sum + p.reconditioningCost,
                            0
                          ) / brandParams.length;
                        const minCost = Math.min(
                          ...brandParams.map((p) => p.reconditioningCost)
                        );
                        const maxCost = Math.max(
                          ...brandParams.map((p) => p.reconditioningCost)
                        );

                        return (
                          <div
                            key={brand}
                            className="flex items-center justify-between p-3 border rounded-lg"
                          >
                            <div>
                              <p className="font-semibold">{brand}</p>
                              <p className="text-sm text-muted-foreground">
                                Rango: ${minCost.toLocaleString()} - $
                                {maxCost.toLocaleString()}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-muted-foreground">
                                Promedio
                              </p>
                              <p className="text-xl font-bold">
                                ${avgCost.toLocaleString()}
                              </p>
                            </div>
                          </div>
                        );
                      }
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Resumen Ejecutivo</CardTitle>
                  <CardDescription>
                    Métricas clave del sistema de cotización
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      Margen Promedio General
                    </p>
                    <p className="text-2xl font-bold">
                      {(
                        params.reduce(
                          (sum, p) => sum + p.directPurchaseMargin,
                          0
                        ) / params.length
                      ).toFixed(1)}
                      %
                    </p>
                  </div>
                  <div className="p-3 bg-green-50 dark:bg-green-950 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      Depreciación Promedio/Año
                    </p>
                    <p className="text-2xl font-bold">
                      {(
                        params.reduce(
                          (sum, p) => sum + p.depreciationPerYear,
                          0
                        ) / params.length
                      ).toFixed(1)}
                      %
                    </p>
                  </div>
                  <div className="p-3 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      Costo Reacond. Promedio
                    </p>
                    <p className="text-2xl font-bold">
                      $
                      {Math.round(
                        params.reduce(
                          (sum, p) => sum + p.reconditioningCost,
                          0
                        ) / params.length
                      ).toLocaleString()}
                    </p>
                  </div>
                  <div className="p-3 bg-purple-50 dark:bg-purple-950 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      Modelos con Precio Base
                    </p>
                    <p className="text-2xl font-bold">
                      {params.filter((p) => p.basePrice !== null).length} /{" "}
                      {params.length}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recomendaciones */}
            <Card className="border-yellow-500/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Icons.warning className="h-5 w-5 text-yellow-600" />
                  Recomendaciones y Alertas
                </CardTitle>
                <CardDescription>
                  Análisis automático de configuración
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {params.filter((p) => p.basePrice === null).length > 0 && (
                    <div className="p-3 border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-950">
                      <p className="font-semibold text-sm">
                        Falta precio base en{" "}
                        {params.filter((p) => p.basePrice === null).length}{" "}
                        modelos
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Los modelos sin precio base no pueden usar la
                        calculadora de precios
                      </p>
                    </div>
                  )}
                  {params.filter((p) => p.depreciationPerYear > 15).length >
                    0 && (
                    <div className="p-3 border-l-4 border-red-500 bg-red-50 dark:bg-red-950">
                      <p className="font-semibold text-sm">
                        Depreciación alta en{" "}
                        {
                          params.filter((p) => p.depreciationPerYear > 15)
                            .length
                        }{" "}
                        modelos
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Modelos:{" "}
                        {params
                          .filter((p) => p.depreciationPerYear > 15)
                          .map((p) => `${p.brand} ${p.model}`)
                          .join(", ")}
                      </p>
                    </div>
                  )}
                  {params.filter((p) => p.directPurchaseMargin < 10).length >
                    0 && (
                    <div className="p-3 border-l-4 border-orange-500 bg-orange-50 dark:bg-orange-950">
                      <p className="font-semibold text-sm">
                        Margen bajo en{" "}
                        {
                          params.filter((p) => p.directPurchaseMargin < 10)
                            .length
                        }{" "}
                        modelos
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Considera revisar los márgenes de ganancia para asegurar
                        rentabilidad
                      </p>
                    </div>
                  )}
                  {params.every(
                    (p) =>
                      p.basePrice !== null &&
                      p.depreciationPerYear >= 10 &&
                      p.directPurchaseMargin >= 10
                  ) && (
                    <div className="p-3 border-l-4 border-green-500 bg-green-50 dark:bg-green-950">
                      <p className="font-semibold text-sm flex items-center gap-2">
                        <Icons.check className="h-4 w-4" />
                        Todos los parámetros están correctamente configurados
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        El sistema de cotización está listo para operar
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Dialog de creación/edición */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingParam ? "Editar Parámetros" : "Añadir Parámetros"}
            </DialogTitle>
            <DialogDescription>
              {editingParam
                ? `Modifica los parámetros de cotización para ${editingParam.brand} ${editingParam.model}`
                : "Configura los parámetros de cotización para un nuevo modelo"}
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="basic" className="mt-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="basic">Básico</TabsTrigger>
              <TabsTrigger value="depreciation">Depreciación</TabsTrigger>
              <TabsTrigger value="conditions">Condiciones</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="brand">Marca *</Label>
                  <Input
                    id="brand"
                    value={formData.brand}
                    onChange={(e) =>
                      setFormData({ ...formData, brand: e.target.value })
                    }
                    placeholder="Ej: Toyota"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="model">Modelo *</Label>
                  <Input
                    id="model"
                    value={formData.model}
                    onChange={(e) =>
                      setFormData({ ...formData, model: e.target.value })
                    }
                    placeholder="Ej: Yaris"
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label htmlFor="basePrice">
                  Precio Base del Vehículo Nuevo ($)
                </Label>
                <Input
                  id="basePrice"
                  type="number"
                  value={formData.basePrice || ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      basePrice: parseFloat(e.target.value) || null,
                    })
                  }
                  placeholder="Precio del concesionario oficial"
                />
                <p className="text-xs text-muted-foreground">
                  Precio de referencia del vehículo nuevo en concesionario
                  oficial
                </p>
              </div>

              <Separator />

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="directPurchaseMargin">
                    Ganancia Compra Directa (%)
                  </Label>
                  <Input
                    id="directPurchaseMargin"
                    type="number"
                    step="0.1"
                    value={formData.directPurchaseMargin}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        directPurchaseMargin: parseFloat(e.target.value),
                      })
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Margen cuando Koopa compra el vehículo
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="commissionSaleRate">
                    Tasa de Comisión - Venta por Consignación (%)
                  </Label>
                  <Input
                    id="commissionSaleRate"
                    type="number"
                    step="0.1"
                    value={formData.commissionSaleRate}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        commissionSaleRate: parseFloat(e.target.value),
                      })
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Comisión cuando se vende por consignación
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reconditioningCost">
                  Costo de Reacondicionamiento ($)
                </Label>
                <Input
                  id="reconditioningCost"
                  type="number"
                  value={formData.reconditioningCost}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      reconditioningCost: parseFloat(e.target.value),
                    })
                  }
                />
                <p className="text-xs text-muted-foreground">
                  Costo estimado de preparación del vehículo para venta
                </p>
              </div>
            </TabsContent>

            <TabsContent value="depreciation" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="depreciationPerYear">
                    Depreciación por Año (%)
                  </Label>
                  <Input
                    id="depreciationPerYear"
                    type="number"
                    step="0.1"
                    value={formData.depreciationPerYear}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        depreciationPerYear: parseFloat(e.target.value),
                      })
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Porcentaje de pérdida de valor por cada año de antigüedad
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="depreciationPer100kKm">
                    Depreciación por 100k Km (%)
                  </Label>
                  <Input
                    id="depreciationPer100kKm"
                    type="number"
                    step="0.1"
                    value={formData.depreciationPer100kKm}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        depreciationPer100kKm: parseFloat(e.target.value),
                      })
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Pérdida de valor adicional por cada 100,000 km recorridos
                  </p>
                </div>
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-2">
                  Ejemplo de Depreciación
                </p>
                <p className="text-xs text-muted-foreground">
                  Un vehículo de {formData.depreciationPerYear}% anual con 3
                  años y 150,000 km tendría:
                </p>
                <ul className="text-xs text-muted-foreground mt-2 space-y-1 ml-4">
                  <li>
                    • Depreciación por edad:{" "}
                    {(formData.depreciationPerYear || 0) * 3}%
                  </li>
                  <li>
                    • Depreciación por km:{" "}
                    {(formData.depreciationPer100kKm || 0) * 1.5}%
                  </li>
                  <li>
                    • Depreciación total:{" "}
                    {(formData.depreciationPerYear || 0) * 3 +
                      (formData.depreciationPer100kKm || 0) * 1.5}
                    %
                  </li>
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="conditions" className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Ajustes de precio según el estado del vehículo (valores
                positivos aumentan el precio, negativos lo reducen)
              </p>

              <div className="space-y-4">
                <div className="p-4 border rounded-lg bg-green-50 dark:bg-green-950">
                  <Label htmlFor="excellentConditionAdjustment">
                    Ajuste Excelente (%)
                  </Label>
                  <Input
                    id="excellentConditionAdjustment"
                    type="number"
                    step="0.1"
                    value={formData.excellentConditionAdjustment}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        excellentConditionAdjustment: parseFloat(
                          e.target.value
                        ),
                      })
                    }
                    className="mt-2"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Estado impecable, sin detalles visibles
                  </p>
                </div>

                <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-950">
                  <Label htmlFor="goodConditionAdjustment">
                    Ajuste Bueno (%)
                  </Label>
                  <Input
                    id="goodConditionAdjustment"
                    type="number"
                    step="0.1"
                    value={formData.goodConditionAdjustment}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        goodConditionAdjustment: parseFloat(e.target.value),
                      })
                    }
                    className="mt-2"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Buen estado general, detalles mínimos
                  </p>
                </div>

                <div className="p-4 border rounded-lg bg-yellow-50 dark:bg-yellow-950">
                  <Label htmlFor="fairConditionAdjustment">
                    Ajuste Regular (%)
                  </Label>
                  <Input
                    id="fairConditionAdjustment"
                    type="number"
                    step="0.1"
                    value={formData.fairConditionAdjustment}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        fairConditionAdjustment: parseFloat(e.target.value),
                      })
                    }
                    className="mt-2"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Estado aceptable, rayones y detalles visibles
                  </p>
                </div>

                <div className="p-4 border rounded-lg bg-red-50 dark:bg-red-950">
                  <Label htmlFor="poorConditionAdjustment">
                    Ajuste Malo (%)
                  </Label>
                  <Input
                    id="poorConditionAdjustment"
                    type="number"
                    step="0.1"
                    value={formData.poorConditionAdjustment}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        poorConditionAdjustment: parseFloat(e.target.value),
                      })
                    }
                    className="mt-2"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Requiere reparaciones importantes
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSave}>
              {editingParam ? "Actualizar" : "Crear"} Parámetros
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Calculadora de precios */}
      <Dialog open={isCalculatorOpen} onOpenChange={setIsCalculatorOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Calculadora de Precios</DialogTitle>
            <DialogDescription>
              Simula el cálculo de precios basado en los parámetros configurados
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Selecciona Marca/Modelo</Label>
              <Select
                value={calcData.selectedParamId}
                onValueChange={(value) =>
                  setCalcData({ ...calcData, selectedParamId: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar vehículo" />
                </SelectTrigger>
                <SelectContent>
                  {params.map((param) => (
                    <SelectItem key={param.id} value={param.id}>
                      {param.brand} {param.model}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Año del Vehículo</Label>
                <Input
                  type="number"
                  value={calcData.vehicleYear}
                  onChange={(e) =>
                    setCalcData({
                      ...calcData,
                      vehicleYear: parseInt(e.target.value),
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Kilometraje</Label>
                <Input
                  type="number"
                  value={calcData.mileage}
                  onChange={(e) =>
                    setCalcData({
                      ...calcData,
                      mileage: parseInt(e.target.value),
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Condición</Label>
                <Select
                  value={calcData.condition}
                  onValueChange={(value: any) =>
                    setCalcData({ ...calcData, condition: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excellent">Excelente</SelectItem>
                    <SelectItem value="good">Bueno</SelectItem>
                    <SelectItem value="fair">Regular</SelectItem>
                    <SelectItem value="poor">Malo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {calculatedPrices && (
              <>
                <Separator />
                <div className="space-y-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm font-medium mb-2">
                      Factores Aplicados
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">
                          Depreciación total:
                        </span>
                        <span className="font-semibold ml-2">
                          {calculatedPrices.depreciation}%
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">
                          Ajuste por condición:
                        </span>
                        <span className="font-semibold ml-2">
                          {calculatedPrices.conditionAdjustment}%
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-950">
                      <p className="text-sm text-muted-foreground">
                        Precio de Mercado Estimado
                      </p>
                      <p className="text-2xl font-bold">
                        ${calculatedPrices.marketPrice.toLocaleString()}
                      </p>
                    </div>

                    <div className="p-4 border-2 border-primary rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        Oferta de Compra Directa (Koopa compra)
                      </p>
                      <p className="text-3xl font-bold text-primary">
                        ${calculatedPrices.directPurchasePrice.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Al propietario (ya descontado reacondicionamiento)
                      </p>
                    </div>

                    <div className="p-4 border rounded-lg bg-green-50 dark:bg-green-950">
                      <p className="text-sm text-muted-foreground">
                        Precio de Publicación
                      </p>
                      <p className="text-2xl font-bold">
                        ${calculatedPrices.publicationPrice.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Si Koopa compra y revende
                      </p>
                    </div>

                    <div className="p-4 border rounded-lg bg-yellow-50 dark:bg-yellow-950">
                      <p className="text-sm text-muted-foreground">
                        Precio de Cierre Ideal (Venta por Comisión)
                      </p>
                      <p className="text-2xl font-bold">
                        ${calculatedPrices.idealClosingPrice.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Propietario recibe (comisión: $
                        {calculatedPrices.commission.toLocaleString()})
                      </p>
                    </div>

                    <div className="p-4 border rounded-lg bg-orange-50 dark:bg-orange-950">
                      <p className="text-sm text-muted-foreground">
                        Precio de Cierre Mínimo
                      </p>
                      <p className="text-2xl font-bold">
                        ${calculatedPrices.minClosingPrice.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        90% del precio ideal
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {!calculatedPrices && calcData.selectedParamId && (
              <div className="text-center py-8 text-yellow-600">
                <Icons.warning className="h-12 w-12 mx-auto mb-4" />
                <p>Este modelo no tiene precio base configurado</p>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsCalculatorOpen(false)}
            >
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  );
}
