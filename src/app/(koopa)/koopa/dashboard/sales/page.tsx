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
import { Checkbox } from "@/modules/core/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/modules/core/ui/dialog";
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
import { Textarea } from "@/modules/core/ui/textarea";
import { useMemo, useState } from "react";
import * as XLSX from "xlsx";

const breadcrumbItems = [
  { title: "Dashboard", link: "/koopa/dashboard" },
  { title: "Registro de Ventas", link: "/koopa/dashboard/sales" },
];

type SaleType = "DIRECT_PURCHASE" | "COMMISSION";
type SaleStatus = "DRAFT" | "PENDING" | "COMPLETED" | "CANCELLED";
type PaymentMethod = "CASH" | "BANK_TRANSFER" | "FINANCING" | "MIXED";

interface Sale {
  id: string;
  saleNumber: string;
  saleType: SaleType;
  status: SaleStatus;

  // Vehículo
  vehicleBrand: string;
  vehicleModel: string;
  vehicleYear: number;
  vehiclePlate: string;
  vehicleMileage: number;
  vehicleVin?: string;
  vehicleColor?: string;

  // Personas
  sellerName: string;
  sellerDni: string;
  sellerPhone: string;
  sellerEmail?: string;

  buyerName: string;
  buyerDni: string;
  buyerPhone: string;
  buyerEmail?: string;
  buyerAddress?: string;

  // Precios
  purchasePrice?: number;
  salePrice: number;
  commissionAmount: number;
  commissionRate: number;
  reconditioningCost: number;
  otherCosts: number;
  profitMargin?: number;
  profitPercentage?: number;

  // Pago
  paymentMethod: PaymentMethod;
  downPayment?: number;
  financingAmount?: number;
  financingEntity?: string;

  // Fechas
  purchaseDate?: string;
  saleDate?: string;
  deliveryDate?: string;

  // Documentación
  hasInvoice: boolean;
  hasPurchaseContract: boolean;
  hasSaleContract: boolean;
  hasTransferDocs: boolean;

  // Notas
  notes?: string;
  internalNotes?: string;

  // Metadata
  createdBy?: string;
  soldBy?: string;
  createdAt: string;
  updatedAt: string;
}

const mockSales: Sale[] = [
  {
    id: "1",
    saleNumber: "VTA-2025-001",
    saleType: "DIRECT_PURCHASE",
    status: "COMPLETED",
    vehicleBrand: "Toyota",
    vehicleModel: "Yaris",
    vehicleYear: 2020,
    vehiclePlate: "ABC-123",
    vehicleMileage: 45000,
    vehicleVin: "1HGCM82633A123456",
    vehicleColor: "Blanco",
    sellerName: "Juan Pérez",
    sellerDni: "12345678",
    sellerPhone: "+51 987654321",
    sellerEmail: "juan@email.com",
    buyerName: "María García",
    buyerDni: "87654321",
    buyerPhone: "+51 912345678",
    buyerEmail: "maria@email.com",
    buyerAddress: "Av. Principal 123, Lima",
    purchasePrice: 19500,
    salePrice: 24500,
    commissionAmount: 0,
    commissionRate: 0,
    reconditioningCost: 1500,
    otherCosts: 300,
    profitMargin: 3200,
    profitPercentage: 13.1,
    paymentMethod: "BANK_TRANSFER",
    purchaseDate: "2025-01-10",
    saleDate: "2025-01-15",
    deliveryDate: "2025-01-16",
    hasInvoice: true,
    hasPurchaseContract: true,
    hasSaleContract: true,
    hasTransferDocs: true,
    notes: "Cliente satisfecho, entrega sin problemas",
    soldBy: "Admin Carlos",
    createdAt: "2025-01-10",
    updatedAt: "2025-01-16",
  },
  {
    id: "2",
    saleNumber: "VTA-2025-002",
    saleType: "COMMISSION",
    status: "COMPLETED",
    vehicleBrand: "Hyundai",
    vehicleModel: "Accent",
    vehicleYear: 2019,
    vehiclePlate: "XYZ-789",
    vehicleMileage: 62000,
    vehicleColor: "Gris",
    sellerName: "Carlos Rodríguez",
    sellerDni: "45678912",
    sellerPhone: "+51 998877665",
    buyerName: "Luis Fernández",
    buyerDni: "11223344",
    buyerPhone: "+51 955443322",
    buyerEmail: "luis@email.com",
    salePrice: 38000,
    commissionAmount: 3040,
    commissionRate: 8,
    reconditioningCost: 0,
    otherCosts: 200,
    profitMargin: 2840,
    profitPercentage: 7.5,
    paymentMethod: "CASH",
    saleDate: "2025-01-14",
    deliveryDate: "2025-01-14",
    hasInvoice: true,
    hasPurchaseContract: false,
    hasSaleContract: true,
    hasTransferDocs: true,
    notes: "Venta por comisión - Propietario recibió $34,960",
    soldBy: "Admin María",
    createdAt: "2025-01-12",
    updatedAt: "2025-01-14",
  },
  {
    id: "3",
    saleNumber: "VTA-2025-003",
    saleType: "DIRECT_PURCHASE",
    status: "PENDING",
    vehicleBrand: "Nissan",
    vehicleModel: "Versa",
    vehicleYear: 2021,
    vehiclePlate: "DEF-456",
    vehicleMileage: 28000,
    vehicleColor: "Negro",
    sellerName: "Ana Martínez",
    sellerDni: "78945612",
    sellerPhone: "+51 965432178",
    buyerName: "Pedro Sánchez",
    buyerDni: "55667788",
    buyerPhone: "+51 944556677",
    purchasePrice: 36000,
    salePrice: 44000,
    commissionAmount: 0,
    commissionRate: 0,
    reconditioningCost: 1800,
    otherCosts: 0,
    profitMargin: 6200,
    profitPercentage: 14.1,
    paymentMethod: "FINANCING",
    downPayment: 15000,
    financingAmount: 29000,
    financingEntity: "BCP",
    purchaseDate: "2025-01-13",
    saleDate: "2025-01-17",
    hasInvoice: false,
    hasPurchaseContract: true,
    hasSaleContract: true,
    hasTransferDocs: false,
    notes: "Pendiente de transferencia vehicular",
    soldBy: "Admin Carlos",
    createdAt: "2025-01-13",
    updatedAt: "2025-01-17",
  },
];

const saleTypeLabels = {
  DIRECT_PURCHASE: "Compra Directa",
  COMMISSION: "Por Comisión",
};

const saleStatusConfig = {
  DRAFT: {
    label: "Borrador",
    variant: "outline" as const,
    color: "bg-gray-500",
  },
  PENDING: {
    label: "Pendiente",
    variant: "secondary" as const,
    color: "bg-yellow-500",
  },
  COMPLETED: {
    label: "Completada",
    variant: "default" as const,
    color: "bg-green-500",
  },
  CANCELLED: {
    label: "Cancelada",
    variant: "destructive" as const,
    color: "bg-red-500",
  },
};

const paymentMethodLabels = {
  CASH: "Efectivo",
  BANK_TRANSFER: "Transferencia",
  FINANCING: "Financiamiento",
  MIXED: "Mixto",
};

export default function SalesPage() {
  const [sales, setSales] = useState<Sale[]>(mockSales);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<SaleStatus | "ALL">("ALL");
  const [filterType, setFilterType] = useState<SaleType | "ALL">("ALL");
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isNewSaleDialogOpen, setIsNewSaleDialogOpen] = useState(false);

  // Formulario de nueva venta
  const [newSale, setNewSale] = useState<Partial<Sale>>({
    saleType: "DIRECT_PURCHASE",
    status: "DRAFT",
    paymentMethod: "CASH",
    reconditioningCost: 0,
    otherCosts: 0,
    commissionRate: 8,
    hasInvoice: false,
    hasPurchaseContract: false,
    hasSaleContract: false,
    hasTransferDocs: false,
  });

  const filteredSales = useMemo(() => {
    return sales.filter((sale) => {
      const matchesSearch =
        sale.saleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sale.vehicleBrand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sale.vehicleModel.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sale.vehiclePlate.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sale.buyerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sale.sellerName.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        filterStatus === "ALL" || sale.status === filterStatus;
      const matchesType = filterType === "ALL" || sale.saleType === filterType;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [sales, searchTerm, filterStatus, filterType]);

  const handleViewSale = (sale: Sale) => {
    setSelectedSale(sale);
    setIsDialogOpen(true);
  };

  const handleNewSale = () => {
    setNewSale({
      saleType: "DIRECT_PURCHASE",
      status: "DRAFT",
      paymentMethod: "CASH",
      reconditioningCost: 0,
      otherCosts: 0,
      commissionRate: 8,
      hasInvoice: false,
      hasPurchaseContract: false,
      hasSaleContract: false,
      hasTransferDocs: false,
    });
    setIsNewSaleDialogOpen(true);
  };

  const handleSaveSale = () => {
    const saleNumber = `VTA-2025-${String(sales.length + 1).padStart(3, "0")}`;

    // Calcular margen y porcentaje
    let profitMargin = 0;
    let profitPercentage = 0;

    if (
      newSale.saleType === "DIRECT_PURCHASE" &&
      newSale.purchasePrice &&
      newSale.salePrice
    ) {
      const totalCosts =
        newSale.purchasePrice +
        (newSale.reconditioningCost || 0) +
        (newSale.otherCosts || 0);
      profitMargin = newSale.salePrice - totalCosts;
      profitPercentage = (profitMargin / totalCosts) * 100;
    } else if (newSale.saleType === "COMMISSION" && newSale.salePrice) {
      profitMargin = newSale.commissionAmount || 0;
      profitPercentage = newSale.commissionRate || 0;
    }

    const sale: Sale = {
      ...(newSale as Sale),
      id: String(sales.length + 1),
      profitMargin,
      profitPercentage,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setSales([sale, ...sales]);
    setIsNewSaleDialogOpen(false);
  };

  const handleExportToExcel = () => {
    // Preparar datos para exportación
    const exportData = filteredSales.map((sale) => ({
      "Número de Venta": sale.saleNumber,
      Tipo: saleTypeLabels[sale.saleType],
      Estado: saleStatusConfig[sale.status].label,
      Marca: sale.vehicleBrand,
      Modelo: sale.vehicleModel,
      Año: sale.vehicleYear,
      Placa: sale.vehiclePlate,
      Kilometraje: sale.vehicleMileage,
      VIN: sale.vehicleVin || "",
      Color: sale.vehicleColor || "",
      Vendedor: sale.sellerName,
      "DNI Vendedor": sale.sellerDni,
      "Teléfono Vendedor": sale.sellerPhone,
      "Email Vendedor": sale.sellerEmail || "",
      Comprador: sale.buyerName,
      "DNI Comprador": sale.buyerDni,
      "Teléfono Comprador": sale.buyerPhone,
      "Email Comprador": sale.buyerEmail || "",
      "Dirección Comprador": sale.buyerAddress || "",
      "Precio de Compra": sale.purchasePrice || 0,
      "Precio de Venta": sale.salePrice,
      Comisión: sale.commissionAmount,
      "Tasa Comisión (%)": sale.commissionRate,
      "Costo Reacondicionamiento": sale.reconditioningCost,
      "Otros Costos": sale.otherCosts,
      "Margen de Ganancia": sale.profitMargin || 0,
      "Porcentaje Ganancia (%)": sale.profitPercentage
        ? sale.profitPercentage.toFixed(2)
        : 0,
      "Método de Pago": paymentMethodLabels[sale.paymentMethod],
      "Cuota Inicial": sale.downPayment || 0,
      "Monto Financiado": sale.financingAmount || 0,
      "Entidad Financiera": sale.financingEntity || "",
      "Fecha de Compra": sale.purchaseDate
        ? new Date(sale.purchaseDate).toLocaleDateString()
        : "",
      "Fecha de Venta": sale.saleDate
        ? new Date(sale.saleDate).toLocaleDateString()
        : "",
      "Fecha de Entrega": sale.deliveryDate
        ? new Date(sale.deliveryDate).toLocaleDateString()
        : "",
      "Tiene Factura": sale.hasInvoice ? "Sí" : "No",
      "Contrato de Compra": sale.hasPurchaseContract ? "Sí" : "No",
      "Contrato de Venta": sale.hasSaleContract ? "Sí" : "No",
      "Documentos Transferencia": sale.hasTransferDocs ? "Sí" : "No",
      Notas: sale.notes || "",
      "Notas Internas": sale.internalNotes || "",
      "Vendido Por": sale.soldBy || "",
    }));

    // Crear libro de Excel
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(exportData);

    // Ajustar anchos de columna
    const columnWidths = [
      { wch: 15 }, // Número de Venta
      { wch: 15 }, // Tipo
      { wch: 12 }, // Estado
      { wch: 12 }, // Marca
      { wch: 15 }, // Modelo
      { wch: 8 }, // Año
      { wch: 10 }, // Placa
      { wch: 12 }, // Kilometraje
      { wch: 20 }, // VIN
      { wch: 10 }, // Color
      { wch: 25 }, // Vendedor
      { wch: 12 }, // DNI Vendedor
      { wch: 15 }, // Teléfono Vendedor
      { wch: 25 }, // Email Vendedor
      { wch: 25 }, // Comprador
      { wch: 12 }, // DNI Comprador
      { wch: 15 }, // Teléfono Comprador
      { wch: 25 }, // Email Comprador
      { wch: 30 }, // Dirección Comprador
      { wch: 15 }, // Precio de Compra
      { wch: 15 }, // Precio de Venta
      { wch: 12 }, // Comisión
      { wch: 18 }, // Tasa Comisión
      { wch: 20 }, // Costo Reacondicionamiento
      { wch: 15 }, // Otros Costos
      { wch: 18 }, // Margen de Ganancia
      { wch: 20 }, // Porcentaje Ganancia
      { wch: 18 }, // Método de Pago
      { wch: 15 }, // Cuota Inicial
      { wch: 15 }, // Monto Financiado
      { wch: 20 }, // Entidad Financiera
      { wch: 15 }, // Fecha de Compra
      { wch: 15 }, // Fecha de Venta
      { wch: 15 }, // Fecha de Entrega
      { wch: 12 }, // Tiene Factura
      { wch: 18 }, // Contrato de Compra
      { wch: 18 }, // Contrato de Venta
      { wch: 22 }, // Documentos Transferencia
      { wch: 40 }, // Notas
      { wch: 40 }, // Notas Internas
      { wch: 20 }, // Vendido Por
    ];
    ws["!cols"] = columnWidths;

    XLSX.utils.book_append_sheet(wb, ws, "Ventas");

    // Generar nombre de archivo con fecha
    const now = new Date();
    const fileName = `Ventas_${now.getFullYear()}-${String(
      now.getMonth() + 1
    ).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}.xlsx`;

    // Descargar archivo
    XLSX.writeFile(wb, fileName);
  };

  const stats = {
    total: sales.length,
    completed: sales.filter((s) => s.status === "COMPLETED").length,
    pending: sales.filter((s) => s.status === "PENDING").length,
    totalRevenue: sales
      .filter((s) => s.status === "COMPLETED")
      .reduce((sum, s) => sum + s.salePrice, 0),
    totalProfit: sales
      .filter((s) => s.status === "COMPLETED")
      .reduce((sum, s) => sum + (s.profitMargin || 0), 0),
    avgSalePrice:
      sales.filter((s) => s.status === "COMPLETED").length > 0
        ? sales
            .filter((s) => s.status === "COMPLETED")
            .reduce((sum, s) => sum + s.salePrice, 0) /
          sales.filter((s) => s.status === "COMPLETED").length
        : 0,
  };

  return (
    <PageContainer scrollable={true} breadcrumbItems={breadcrumbItems}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Heading
            title="Registro de Ventas"
            description="Gestiona todas las ventas de vehículos"
          />
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleExportToExcel}>
              <Icons.download className="mr-2 h-4 w-4" />
              Exportar a Excel
            </Button>
            <Button onClick={handleNewSale}>
              <Icons.add className="mr-2 h-4 w-4" />
              Nueva Venta
            </Button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid gap-4 md:grid-cols-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Ventas
              </CardTitle>
              <Icons.shoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground">Todas las ventas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completadas</CardTitle>
              <Icons.check className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.completed}</div>
              <p className="text-xs text-muted-foreground">Ventas cerradas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
              <Icons.warning className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pending}</div>
              <p className="text-xs text-muted-foreground">En proceso</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Ingresos Totales
              </CardTitle>
              <Icons.dollar className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${stats.totalRevenue.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Ventas completadas
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Ganancia Total
              </CardTitle>
              <Icons.trendingUp className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                ${stats.totalProfit.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">Margen neto</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Precio Promedio
              </CardTitle>
              <Icons.barChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${Math.round(stats.avgSalePrice).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">Por venta</p>
            </CardContent>
          </Card>
        </div>

        <Separator />

        {/* Tabs: Ventas y Reportes */}
        <Tabs defaultValue="sales" className="space-y-4">
          <TabsList>
            <TabsTrigger value="sales">Ventas</TabsTrigger>
            <TabsTrigger value="reports">Reportes y Análisis</TabsTrigger>
          </TabsList>

          <TabsContent value="sales" className="space-y-4">
            {/* Filtros */}
            <div className="flex items-center gap-4">
              <Input
                placeholder="Buscar por número, vehículo, comprador o vendedor..."
                className="max-w-md"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Select
                value={filterStatus}
                onValueChange={(value: any) => setFilterStatus(value)}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">Todos los estados</SelectItem>
                  <SelectItem value="DRAFT">Borrador</SelectItem>
                  <SelectItem value="PENDING">Pendiente</SelectItem>
                  <SelectItem value="COMPLETED">Completada</SelectItem>
                  <SelectItem value="CANCELLED">Cancelada</SelectItem>
                </SelectContent>
              </Select>
              <Select
                value={filterType}
                onValueChange={(value: any) => setFilterType(value)}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">Todos los tipos</SelectItem>
                  <SelectItem value="DIRECT_PURCHASE">
                    Compra Directa
                  </SelectItem>
                  <SelectItem value="COMMISSION">Por Comisión</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Tabla de ventas */}
            <Card>
              <CardHeader>
                <CardTitle>Ventas Registradas</CardTitle>
                <CardDescription>
                  {filteredSales.length}{" "}
                  {filteredSales.length === 1 ? "venta" : "ventas"}{" "}
                  {filterStatus !== "ALL" || filterType !== "ALL"
                    ? "filtradas"
                    : "en total"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Número</TableHead>
                      <TableHead>Vehículo</TableHead>
                      <TableHead>Comprador</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Precio Venta</TableHead>
                      <TableHead>Ganancia</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead>Fecha</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSales.map((sale) => (
                      <TableRow key={sale.id}>
                        <TableCell className="font-medium">
                          {sale.saleNumber}
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-semibold">
                              {sale.vehicleBrand} {sale.vehicleModel}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {sale.vehiclePlate} • {sale.vehicleYear}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>{sale.buyerName}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              sale.saleType === "DIRECT_PURCHASE"
                                ? "default"
                                : "secondary"
                            }
                          >
                            {saleTypeLabels[sale.saleType]}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-semibold">
                          ${sale.salePrice.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-semibold text-green-600">
                              ${(sale.profitMargin || 0).toLocaleString()}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {(sale.profitPercentage || 0).toFixed(1)}%
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={saleStatusConfig[sale.status].variant}
                          >
                            {saleStatusConfig[sale.status].label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {sale.saleDate
                            ? new Date(sale.saleDate).toLocaleDateString()
                            : "-"}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewSale(sale)}
                          >
                            <Icons.page className="h-4 w-4 mr-2" />
                            Ver
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {filteredSales.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Icons.search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No se encontraron ventas</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            {/* Análisis por Tipo de Venta */}
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Ventas por Tipo</CardTitle>
                  <CardDescription>
                    Distribución de ventas por tipo de transacción
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(
                    sales.reduce((acc, sale) => {
                      acc[sale.saleType] = (acc[sale.saleType] || 0) + 1;
                      return acc;
                    }, {} as Record<SaleType, number>)
                  ).map(([type, count]) => (
                    <div key={type} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">
                          {saleTypeLabels[type as SaleType]}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {count} ventas
                        </span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary"
                          style={{ width: `${(count / sales.length) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Ventas por Estado</CardTitle>
                  <CardDescription>
                    Distribución de ventas por estado actual
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(
                    sales.reduce((acc, sale) => {
                      acc[sale.status] = (acc[sale.status] || 0) + 1;
                      return acc;
                    }, {} as Record<SaleStatus, number>)
                  ).map(([status, count]) => (
                    <div key={status} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">
                          {saleStatusConfig[status as SaleStatus].label}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {count} ventas
                        </span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            saleStatusConfig[status as SaleStatus].color
                          }`}
                          style={{ width: `${(count / sales.length) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Análisis por Método de Pago */}
            <Card>
              <CardHeader>
                <CardTitle>Ventas por Método de Pago</CardTitle>
                <CardDescription>
                  Distribución de ventas completadas según método de pago
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-4">
                  {Object.entries(
                    sales
                      .filter((s) => s.status === "COMPLETED")
                      .reduce((acc, sale) => {
                        acc[sale.paymentMethod] = {
                          count: (acc[sale.paymentMethod]?.count || 0) + 1,
                          total:
                            (acc[sale.paymentMethod]?.total || 0) +
                            sale.salePrice,
                        };
                        return acc;
                      }, {} as Record<PaymentMethod, { count: number; total: number }>)
                  ).map(([method, data]) => (
                    <Card key={method}>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">
                          {paymentMethodLabels[method as PaymentMethod]}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{data.count}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                          ${data.total.toLocaleString()}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top 5 Ventas más Rentables */}
            <Card>
              <CardHeader>
                <CardTitle>Top 5 Ventas Más Rentables</CardTitle>
                <CardDescription>
                  Ventas completadas con mayor margen de ganancia
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Venta</TableHead>
                      <TableHead>Vehículo</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead className="text-right">Precio Venta</TableHead>
                      <TableHead className="text-right">Ganancia</TableHead>
                      <TableHead className="text-right">Margen %</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sales
                      .filter((s) => s.status === "COMPLETED")
                      .sort(
                        (a, b) => (b.profitMargin || 0) - (a.profitMargin || 0)
                      )
                      .slice(0, 5)
                      .map((sale) => (
                        <TableRow key={sale.id}>
                          <TableCell className="font-medium">
                            {sale.saleNumber}
                          </TableCell>
                          <TableCell>
                            {sale.vehicleBrand} {sale.vehicleModel}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                sale.saleType === "DIRECT_PURCHASE"
                                  ? "default"
                                  : "secondary"
                              }
                              className="text-xs"
                            >
                              {saleTypeLabels[sale.saleType]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right font-semibold">
                            ${sale.salePrice.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right font-semibold text-green-600">
                            ${(sale.profitMargin || 0).toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right">
                            <Badge variant="outline">
                              {(sale.profitPercentage || 0).toFixed(1)}%
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Marcas más Vendidas */}
            <Card>
              <CardHeader>
                <CardTitle>Marcas Más Vendidas</CardTitle>
                <CardDescription>
                  Top 10 marcas de vehículos vendidos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(
                    sales.reduce((acc, sale) => {
                      acc[sale.vehicleBrand] =
                        (acc[sale.vehicleBrand] || 0) + 1;
                      return acc;
                    }, {} as Record<string, number>)
                  )
                    .sort(([, a], [, b]) => b - a)
                    .slice(0, 10)
                    .map(([brand, count]) => (
                      <div key={brand} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{brand}</span>
                          <span className="text-sm text-muted-foreground">
                            {count} ventas
                          </span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary"
                            style={{
                              width: `${(count / sales.length) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Dialog de detalle de venta */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedSale && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl flex items-center gap-3">
                  {selectedSale.saleNumber}
                  <Badge
                    variant={saleStatusConfig[selectedSale.status].variant}
                  >
                    {saleStatusConfig[selectedSale.status].label}
                  </Badge>
                </DialogTitle>
                <DialogDescription>
                  {saleTypeLabels[selectedSale.saleType]} •{" "}
                  {selectedSale.vehicleBrand} {selectedSale.vehicleModel}{" "}
                  {selectedSale.vehicleYear}
                </DialogDescription>
              </DialogHeader>

              <Tabs defaultValue="general" className="mt-4">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="general">General</TabsTrigger>
                  <TabsTrigger value="financial">Financiero</TabsTrigger>
                  <TabsTrigger value="docs">Documentación</TabsTrigger>
                  <TabsTrigger value="notes">Notas</TabsTrigger>
                </TabsList>

                <TabsContent value="general" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Información del Vehículo</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-4 md:grid-cols-2">
                      <div>
                        <Label>Vehículo</Label>
                        <p className="font-semibold">
                          {selectedSale.vehicleBrand}{" "}
                          {selectedSale.vehicleModel}
                        </p>
                      </div>
                      <div>
                        <Label>Año</Label>
                        <p className="font-semibold">
                          {selectedSale.vehicleYear}
                        </p>
                      </div>
                      <div>
                        <Label>Placa</Label>
                        <p className="font-semibold">
                          {selectedSale.vehiclePlate}
                        </p>
                      </div>
                      <div>
                        <Label>Kilometraje</Label>
                        <p className="font-semibold">
                          {selectedSale.vehicleMileage.toLocaleString()} km
                        </p>
                      </div>
                      {selectedSale.vehicleColor && (
                        <div>
                          <Label>Color</Label>
                          <p className="font-semibold">
                            {selectedSale.vehicleColor}
                          </p>
                        </div>
                      )}
                      {selectedSale.vehicleVin && (
                        <div>
                          <Label>VIN</Label>
                          <p className="font-semibold text-sm">
                            {selectedSale.vehicleVin}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <CardTitle>Vendedor (Dueño Anterior)</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <Label>Nombre</Label>
                          <p className="font-semibold">
                            {selectedSale.sellerName}
                          </p>
                        </div>
                        <div>
                          <Label>DNI</Label>
                          <p className="font-semibold">
                            {selectedSale.sellerDni}
                          </p>
                        </div>
                        <div>
                          <Label>Teléfono</Label>
                          <p className="font-semibold">
                            {selectedSale.sellerPhone}
                          </p>
                        </div>
                        {selectedSale.sellerEmail && (
                          <div>
                            <Label>Email</Label>
                            <p className="font-semibold text-sm">
                              {selectedSale.sellerEmail}
                            </p>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Comprador</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <Label>Nombre</Label>
                          <p className="font-semibold">
                            {selectedSale.buyerName}
                          </p>
                        </div>
                        <div>
                          <Label>DNI</Label>
                          <p className="font-semibold">
                            {selectedSale.buyerDni}
                          </p>
                        </div>
                        <div>
                          <Label>Teléfono</Label>
                          <p className="font-semibold">
                            {selectedSale.buyerPhone}
                          </p>
                        </div>
                        {selectedSale.buyerEmail && (
                          <div>
                            <Label>Email</Label>
                            <p className="font-semibold text-sm">
                              {selectedSale.buyerEmail}
                            </p>
                          </div>
                        )}
                        {selectedSale.buyerAddress && (
                          <div>
                            <Label>Dirección</Label>
                            <p className="font-semibold text-sm">
                              {selectedSale.buyerAddress}
                            </p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="financial" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Desglose Financiero</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {selectedSale.saleType === "DIRECT_PURCHASE" &&
                        selectedSale.purchasePrice && (
                          <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                            <Label className="text-sm text-muted-foreground">
                              Precio de Compra (Koopa pagó)
                            </Label>
                            <p className="text-2xl font-bold">
                              ${selectedSale.purchasePrice.toLocaleString()}
                            </p>
                          </div>
                        )}

                      <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                        <Label className="text-sm text-muted-foreground">
                          Precio de Venta
                        </Label>
                        <p className="text-2xl font-bold">
                          ${selectedSale.salePrice.toLocaleString()}
                        </p>
                      </div>

                      <Separator />

                      <div className="space-y-2">
                        {selectedSale.reconditioningCost > 0 && (
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">
                              Reacondicionamiento:
                            </span>
                            <span className="font-semibold">
                              -$
                              {selectedSale.reconditioningCost.toLocaleString()}
                            </span>
                          </div>
                        )}
                        {selectedSale.otherCosts > 0 && (
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">
                              Otros costos:
                            </span>
                            <span className="font-semibold">
                              -${selectedSale.otherCosts.toLocaleString()}
                            </span>
                          </div>
                        )}
                        {selectedSale.commissionAmount > 0 && (
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">
                              Comisión ({selectedSale.commissionRate}%):
                            </span>
                            <span className="font-semibold text-green-600">
                              +${selectedSale.commissionAmount.toLocaleString()}
                            </span>
                          </div>
                        )}
                      </div>

                      <Separator />

                      <div className="p-4 bg-primary/10 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold">Ganancia Neta:</span>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-green-600">
                              $
                              {(
                                selectedSale.profitMargin || 0
                              ).toLocaleString()}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {(selectedSale.profitPercentage || 0).toFixed(2)}%
                              de margen
                            </p>
                          </div>
                        </div>
                      </div>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base">
                            Método de Pago
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div>
                            <Label>Forma de pago</Label>
                            <Badge variant="outline" className="ml-2">
                              {paymentMethodLabels[selectedSale.paymentMethod]}
                            </Badge>
                          </div>
                          {selectedSale.downPayment && (
                            <div className="flex justify-between">
                              <Label>Inicial:</Label>
                              <span className="font-semibold">
                                ${selectedSale.downPayment.toLocaleString()}
                              </span>
                            </div>
                          )}
                          {selectedSale.financingAmount && (
                            <div className="flex justify-between">
                              <Label>Financiado:</Label>
                              <span className="font-semibold">
                                ${selectedSale.financingAmount.toLocaleString()}
                              </span>
                            </div>
                          )}
                          {selectedSale.financingEntity && (
                            <div>
                              <Label>Entidad Financiera:</Label>
                              <p className="font-semibold">
                                {selectedSale.financingEntity}
                              </p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="docs" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Estado de Documentación</CardTitle>
                      <CardDescription>
                        Documentos requeridos para la venta
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          {selectedSale.hasInvoice ? (
                            <Icons.check className="h-5 w-5 text-green-500" />
                          ) : (
                            <Icons.close className="h-5 w-5 text-red-500" />
                          )}
                          <span className="font-medium">Factura</span>
                        </div>
                        <Badge
                          variant={
                            selectedSale.hasInvoice ? "default" : "destructive"
                          }
                        >
                          {selectedSale.hasInvoice ? "Completo" : "Pendiente"}
                        </Badge>
                      </div>

                      {selectedSale.saleType === "DIRECT_PURCHASE" && (
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            {selectedSale.hasPurchaseContract ? (
                              <Icons.check className="h-5 w-5 text-green-500" />
                            ) : (
                              <Icons.close className="h-5 w-5 text-red-500" />
                            )}
                            <span className="font-medium">
                              Contrato de Compra
                            </span>
                          </div>
                          <Badge
                            variant={
                              selectedSale.hasPurchaseContract
                                ? "default"
                                : "destructive"
                            }
                          >
                            {selectedSale.hasPurchaseContract
                              ? "Completo"
                              : "Pendiente"}
                          </Badge>
                        </div>
                      )}

                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          {selectedSale.hasSaleContract ? (
                            <Icons.check className="h-5 w-5 text-green-500" />
                          ) : (
                            <Icons.close className="h-5 w-5 text-red-500" />
                          )}
                          <span className="font-medium">Contrato de Venta</span>
                        </div>
                        <Badge
                          variant={
                            selectedSale.hasSaleContract
                              ? "default"
                              : "destructive"
                          }
                        >
                          {selectedSale.hasSaleContract
                            ? "Completo"
                            : "Pendiente"}
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          {selectedSale.hasTransferDocs ? (
                            <Icons.check className="h-5 w-5 text-green-500" />
                          ) : (
                            <Icons.close className="h-5 w-5 text-red-500" />
                          )}
                          <span className="font-medium">
                            Documentos de Transferencia
                          </span>
                        </div>
                        <Badge
                          variant={
                            selectedSale.hasTransferDocs
                              ? "default"
                              : "destructive"
                          }
                        >
                          {selectedSale.hasTransferDocs
                            ? "Completo"
                            : "Pendiente"}
                        </Badge>
                      </div>

                      <Separator />

                      <div className="space-y-2">
                        <Label>Fechas Importantes</Label>
                        <div className="grid grid-cols-3 gap-4">
                          {selectedSale.purchaseDate && (
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Fecha de Compra
                              </p>
                              <p className="font-semibold">
                                {new Date(
                                  selectedSale.purchaseDate
                                ).toLocaleDateString()}
                              </p>
                            </div>
                          )}
                          {selectedSale.saleDate && (
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Fecha de Venta
                              </p>
                              <p className="font-semibold">
                                {new Date(
                                  selectedSale.saleDate
                                ).toLocaleDateString()}
                              </p>
                            </div>
                          )}
                          {selectedSale.deliveryDate && (
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Fecha de Entrega
                              </p>
                              <p className="font-semibold">
                                {new Date(
                                  selectedSale.deliveryDate
                                ).toLocaleDateString()}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="notes" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Notas de la Venta</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {selectedSale.notes && (
                        <div>
                          <Label>Notas Generales</Label>
                          <div className="mt-2 p-3 bg-muted rounded-lg">
                            <p className="text-sm">{selectedSale.notes}</p>
                          </div>
                        </div>
                      )}
                      {selectedSale.internalNotes && (
                        <div>
                          <Label>Notas Internas</Label>
                          <div className="mt-2 p-3 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
                            <p className="text-sm">
                              {selectedSale.internalNotes}
                            </p>
                          </div>
                        </div>
                      )}
                      {!selectedSale.notes && !selectedSale.internalNotes && (
                        <div className="text-center py-8 text-muted-foreground">
                          <p className="text-sm">No hay notas registradas</p>
                        </div>
                      )}

                      <Separator />

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <Label>Creado por</Label>
                          <p className="font-semibold">
                            {selectedSale.createdBy || "Sistema"}
                          </p>
                        </div>
                        {selectedSale.soldBy && (
                          <div>
                            <Label>Vendido por</Label>
                            <p className="font-semibold">
                              {selectedSale.soldBy}
                            </p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>

              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cerrar
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Dialog de nueva venta */}
      <Dialog open={isNewSaleDialogOpen} onOpenChange={setIsNewSaleDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Registrar Nueva Venta</DialogTitle>
            <DialogDescription>
              Completa la información de la venta del vehículo
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="vehicle" className="mt-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="vehicle">Vehículo</TabsTrigger>
              <TabsTrigger value="people">Personas</TabsTrigger>
              <TabsTrigger value="financial">Financiero</TabsTrigger>
              <TabsTrigger value="docs">Documentación</TabsTrigger>
            </TabsList>

            <TabsContent value="vehicle" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="vehicleBrand">Marca *</Label>
                  <Input
                    id="vehicleBrand"
                    value={newSale.vehicleBrand || ""}
                    onChange={(e) =>
                      setNewSale({ ...newSale, vehicleBrand: e.target.value })
                    }
                    placeholder="Toyota"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vehicleModel">Modelo *</Label>
                  <Input
                    id="vehicleModel"
                    value={newSale.vehicleModel || ""}
                    onChange={(e) =>
                      setNewSale({ ...newSale, vehicleModel: e.target.value })
                    }
                    placeholder="Yaris"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vehicleYear">Año *</Label>
                  <Input
                    id="vehicleYear"
                    type="number"
                    value={newSale.vehicleYear || ""}
                    onChange={(e) =>
                      setNewSale({
                        ...newSale,
                        vehicleYear: parseInt(e.target.value),
                      })
                    }
                    placeholder="2020"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vehiclePlate">Placa *</Label>
                  <Input
                    id="vehiclePlate"
                    value={newSale.vehiclePlate || ""}
                    onChange={(e) =>
                      setNewSale({
                        ...newSale,
                        vehiclePlate: e.target.value.toUpperCase(),
                      })
                    }
                    placeholder="ABC-123"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vehicleMileage">Kilometraje *</Label>
                  <Input
                    id="vehicleMileage"
                    type="number"
                    value={newSale.vehicleMileage || ""}
                    onChange={(e) =>
                      setNewSale({
                        ...newSale,
                        vehicleMileage: parseInt(e.target.value),
                      })
                    }
                    placeholder="50000"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vehicleColor">Color</Label>
                  <Input
                    id="vehicleColor"
                    value={newSale.vehicleColor || ""}
                    onChange={(e) =>
                      setNewSale({ ...newSale, vehicleColor: e.target.value })
                    }
                    placeholder="Blanco"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="vehicleVin">VIN / Número de Serie</Label>
                  <Input
                    id="vehicleVin"
                    value={newSale.vehicleVin || ""}
                    onChange={(e) =>
                      setNewSale({ ...newSale, vehicleVin: e.target.value })
                    }
                    placeholder="1HGCM82633A123456"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="people" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    Vendedor (Dueño Anterior)
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="sellerName">Nombre *</Label>
                    <Input
                      id="sellerName"
                      value={newSale.sellerName || ""}
                      onChange={(e) =>
                        setNewSale({ ...newSale, sellerName: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sellerDni">DNI *</Label>
                    <Input
                      id="sellerDni"
                      value={newSale.sellerDni || ""}
                      onChange={(e) =>
                        setNewSale({ ...newSale, sellerDni: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sellerPhone">Teléfono *</Label>
                    <Input
                      id="sellerPhone"
                      value={newSale.sellerPhone || ""}
                      onChange={(e) =>
                        setNewSale({ ...newSale, sellerPhone: e.target.value })
                      }
                      placeholder="+51 987654321"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sellerEmail">Email</Label>
                    <Input
                      id="sellerEmail"
                      type="email"
                      value={newSale.sellerEmail || ""}
                      onChange={(e) =>
                        setNewSale({ ...newSale, sellerEmail: e.target.value })
                      }
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Comprador</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="buyerName">Nombre *</Label>
                    <Input
                      id="buyerName"
                      value={newSale.buyerName || ""}
                      onChange={(e) =>
                        setNewSale({ ...newSale, buyerName: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="buyerDni">DNI *</Label>
                    <Input
                      id="buyerDni"
                      value={newSale.buyerDni || ""}
                      onChange={(e) =>
                        setNewSale({ ...newSale, buyerDni: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="buyerPhone">Teléfono *</Label>
                    <Input
                      id="buyerPhone"
                      value={newSale.buyerPhone || ""}
                      onChange={(e) =>
                        setNewSale({ ...newSale, buyerPhone: e.target.value })
                      }
                      placeholder="+51 987654321"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="buyerEmail">Email</Label>
                    <Input
                      id="buyerEmail"
                      type="email"
                      value={newSale.buyerEmail || ""}
                      onChange={(e) =>
                        setNewSale({ ...newSale, buyerEmail: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="buyerAddress">Dirección</Label>
                    <Input
                      id="buyerAddress"
                      value={newSale.buyerAddress || ""}
                      onChange={(e) =>
                        setNewSale({ ...newSale, buyerAddress: e.target.value })
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="financial" className="space-y-4">
              <div className="space-y-2">
                <Label>Tipo de Venta *</Label>
                <Select
                  value={newSale.saleType}
                  onValueChange={(value: SaleType) => {
                    setNewSale({ ...newSale, saleType: value });
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="DIRECT_PURCHASE">
                      Compra Directa (Koopa compró el vehículo)
                    </SelectItem>
                    <SelectItem value="COMMISSION">
                      Por Comisión (Venta por consignación)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {newSale.saleType === "DIRECT_PURCHASE" && (
                <div className="space-y-2">
                  <Label htmlFor="purchasePrice">
                    Precio de Compra (Koopa pagó) *
                  </Label>
                  <Input
                    id="purchasePrice"
                    type="number"
                    value={newSale.purchasePrice || ""}
                    onChange={(e) =>
                      setNewSale({
                        ...newSale,
                        purchasePrice: parseFloat(e.target.value),
                      })
                    }
                    placeholder="20000"
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="salePrice">Precio de Venta *</Label>
                <Input
                  id="salePrice"
                  type="number"
                  value={newSale.salePrice || ""}
                  onChange={(e) => {
                    const salePrice = parseFloat(e.target.value);
                    const updates: any = { salePrice };

                    if (
                      newSale.saleType === "COMMISSION" &&
                      newSale.commissionRate
                    ) {
                      updates.commissionAmount =
                        salePrice * (newSale.commissionRate / 100);
                    }

                    setNewSale({ ...newSale, ...updates });
                  }}
                  placeholder="25000"
                />
              </div>

              {newSale.saleType === "COMMISSION" && (
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="commissionRate">Tasa de Comisión (%)</Label>
                    <Input
                      id="commissionRate"
                      type="number"
                      value={newSale.commissionRate || ""}
                      onChange={(e) => {
                        const commissionRate = parseFloat(e.target.value);
                        const commissionAmount =
                          (newSale.salePrice || 0) * (commissionRate / 100);
                        setNewSale({
                          ...newSale,
                          commissionRate,
                          commissionAmount,
                        });
                      }}
                      placeholder="8"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="commissionAmount">
                      Monto de Comisión ($)
                    </Label>
                    <Input
                      id="commissionAmount"
                      type="number"
                      value={newSale.commissionAmount || ""}
                      readOnly
                      className="bg-muted"
                    />
                  </div>
                </div>
              )}

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="reconditioningCost">
                    Costo de Reacondicionamiento
                  </Label>
                  <Input
                    id="reconditioningCost"
                    type="number"
                    value={newSale.reconditioningCost || ""}
                    onChange={(e) =>
                      setNewSale({
                        ...newSale,
                        reconditioningCost: parseFloat(e.target.value) || 0,
                      })
                    }
                    placeholder="1500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="otherCosts">Otros Costos</Label>
                  <Input
                    id="otherCosts"
                    type="number"
                    value={newSale.otherCosts || ""}
                    onChange={(e) =>
                      setNewSale({
                        ...newSale,
                        otherCosts: parseFloat(e.target.value) || 0,
                      })
                    }
                    placeholder="300"
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Método de Pago *</Label>
                <Select
                  value={newSale.paymentMethod}
                  onValueChange={(value: PaymentMethod) =>
                    setNewSale({ ...newSale, paymentMethod: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CASH">Efectivo</SelectItem>
                    <SelectItem value="BANK_TRANSFER">
                      Transferencia Bancaria
                    </SelectItem>
                    <SelectItem value="FINANCING">Financiamiento</SelectItem>
                    <SelectItem value="MIXED">Mixto</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {(newSale.paymentMethod === "FINANCING" ||
                newSale.paymentMethod === "MIXED") && (
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="downPayment">Inicial</Label>
                    <Input
                      id="downPayment"
                      type="number"
                      value={newSale.downPayment || ""}
                      onChange={(e) =>
                        setNewSale({
                          ...newSale,
                          downPayment: parseFloat(e.target.value),
                        })
                      }
                      placeholder="10000"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="financingAmount">Monto Financiado</Label>
                    <Input
                      id="financingAmount"
                      type="number"
                      value={newSale.financingAmount || ""}
                      onChange={(e) =>
                        setNewSale({
                          ...newSale,
                          financingAmount: parseFloat(e.target.value),
                        })
                      }
                      placeholder="15000"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="financingEntity">Entidad Financiera</Label>
                    <Input
                      id="financingEntity"
                      value={newSale.financingEntity || ""}
                      onChange={(e) =>
                        setNewSale({
                          ...newSale,
                          financingEntity: e.target.value,
                        })
                      }
                      placeholder="BCP, BBVA, etc."
                    />
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="docs" className="space-y-4">
              <div className="space-y-2">
                <Label>Estado de la Venta</Label>
                <Select
                  value={newSale.status}
                  onValueChange={(value: SaleStatus) =>
                    setNewSale({ ...newSale, status: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="DRAFT">Borrador</SelectItem>
                    <SelectItem value="PENDING">Pendiente</SelectItem>
                    <SelectItem value="COMPLETED">Completada</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="space-y-4">
                <Label>Documentación</Label>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="hasInvoice"
                    checked={newSale.hasInvoice}
                    onCheckedChange={(checked) =>
                      setNewSale({ ...newSale, hasInvoice: checked as boolean })
                    }
                  />
                  <label
                    htmlFor="hasInvoice"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Factura
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="hasPurchaseContract"
                    checked={newSale.hasPurchaseContract}
                    onCheckedChange={(checked) =>
                      setNewSale({
                        ...newSale,
                        hasPurchaseContract: checked as boolean,
                      })
                    }
                  />
                  <label
                    htmlFor="hasPurchaseContract"
                    className="text-sm font-medium leading-none"
                  >
                    Contrato de Compra
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="hasSaleContract"
                    checked={newSale.hasSaleContract}
                    onCheckedChange={(checked) =>
                      setNewSale({
                        ...newSale,
                        hasSaleContract: checked as boolean,
                      })
                    }
                  />
                  <label
                    htmlFor="hasSaleContract"
                    className="text-sm font-medium leading-none"
                  >
                    Contrato de Venta
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="hasTransferDocs"
                    checked={newSale.hasTransferDocs}
                    onCheckedChange={(checked) =>
                      setNewSale({
                        ...newSale,
                        hasTransferDocs: checked as boolean,
                      })
                    }
                  />
                  <label
                    htmlFor="hasTransferDocs"
                    className="text-sm font-medium leading-none"
                  >
                    Documentos de Transferencia
                  </label>
                </div>
              </div>

              <Separator />

              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="purchaseDate">Fecha de Compra</Label>
                  <Input
                    id="purchaseDate"
                    type="date"
                    value={newSale.purchaseDate || ""}
                    onChange={(e) =>
                      setNewSale({ ...newSale, purchaseDate: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="saleDate">Fecha de Venta</Label>
                  <Input
                    id="saleDate"
                    type="date"
                    value={newSale.saleDate || ""}
                    onChange={(e) =>
                      setNewSale({ ...newSale, saleDate: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deliveryDate">Fecha de Entrega</Label>
                  <Input
                    id="deliveryDate"
                    type="date"
                    value={newSale.deliveryDate || ""}
                    onChange={(e) =>
                      setNewSale({ ...newSale, deliveryDate: e.target.value })
                    }
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label htmlFor="notes">Notas</Label>
                <Textarea
                  id="notes"
                  value={newSale.notes || ""}
                  onChange={(e) =>
                    setNewSale({ ...newSale, notes: e.target.value })
                  }
                  placeholder="Observaciones sobre la venta..."
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="internalNotes">Notas Internas</Label>
                <Textarea
                  id="internalNotes"
                  value={newSale.internalNotes || ""}
                  onChange={(e) =>
                    setNewSale({ ...newSale, internalNotes: e.target.value })
                  }
                  placeholder="Notas internas (no visibles para el cliente)..."
                  rows={3}
                />
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsNewSaleDialogOpen(false)}
            >
              Cancelar
            </Button>
            <Button onClick={handleSaveSale}>
              <Icons.check className="mr-2 h-4 w-4" />
              Guardar Venta
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  );
}
