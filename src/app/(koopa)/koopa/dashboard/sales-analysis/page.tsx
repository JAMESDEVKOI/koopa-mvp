"use client";

import { Icons } from "@/modules/core/components/icons";
import PageContainer from "@/modules/core/layout/page-container";
import { Badge } from "@/modules/core/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/modules/core/ui/card";
import { Heading } from "@/modules/core/ui/heading";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/core/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/modules/core/ui/tabs";
import { useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const breadcrumbItems = [
  { title: "Dashboard", link: "/koopa/dashboard" },
  { title: "Análisis de Ventas", link: "/koopa/dashboard/sales-analysis" },
];

// Ventas mensuales
const salesByMonth = [
  { month: "Ene", ventas: 12, monto: 450000, comisiones: 36000 },
  { month: "Feb", ventas: 15, monto: 520000, comisiones: 41600 },
  { month: "Mar", ventas: 13, monto: 480000, comisiones: 38400 },
  { month: "Abr", ventas: 18, monto: 610000, comisiones: 48800 },
  { month: "May", ventas: 16, monto: 550000, comisiones: 44000 },
  { month: "Jun", ventas: 20, monto: 670000, comisiones: 53600 },
  { month: "Jul", ventas: 22, monto: 720000, comisiones: 57600 },
  { month: "Ago", ventas: 19, monto: 680000, comisiones: 54400 },
  { month: "Sep", ventas: 24, monto: 780000, comisiones: 62400 },
  { month: "Oct", ventas: 26, monto: 850000, comisiones: 68000 },
  { month: "Nov", ventas: 28, monto: 920000, comisiones: 73600 },
  { month: "Dic", ventas: 31, monto: 1050000, comisiones: 84000 },
];

// Ventas por vendedor
const salesBySeller = [
  {
    name: "Carlos Ruiz",
    ventas: 45,
    monto: 1580000,
    comisiones: 126400,
    avgDays: 18,
  },
  {
    name: "María López",
    ventas: 38,
    monto: 1340000,
    comisiones: 107200,
    avgDays: 22,
  },
  {
    name: "José Martínez",
    ventas: 35,
    monto: 1220000,
    comisiones: 97600,
    avgDays: 20,
  },
  {
    name: "Ana García",
    ventas: 32,
    monto: 1120000,
    comisiones: 89600,
    avgDays: 25,
  },
  {
    name: "Pedro Sánchez",
    ventas: 28,
    monto: 980000,
    comisiones: 78400,
    avgDays: 19,
  },
];

// Top marcas
const topBrands = [
  { brand: "Toyota", ventas: 52, percentage: 29, monto: 1820000 },
  { brand: "Hyundai", ventas: 38, percentage: 21, monto: 1330000 },
  { brand: "Nissan", ventas: 31, percentage: 17, monto: 1085000 },
  { brand: "Kia", ventas: 28, percentage: 16, monto: 980000 },
  { brand: "Mazda", ventas: 22, percentage: 12, monto: 770000 },
  { brand: "Otros", ventas: 9, percentage: 5, monto: 315000 },
];

// Top modelos
const topModels = [
  { model: "Toyota Yaris", ventas: 28, monto: 980000, avgPrice: 35000 },
  { model: "Hyundai Accent", ventas: 22, monto: 770000, avgPrice: 35000 },
  { model: "Nissan Versa", ventas: 18, monto: 630000, avgPrice: 35000 },
  { model: "Kia Rio", ventas: 16, monto: 560000, avgPrice: 35000 },
  { model: "Mazda 2", ventas: 14, monto: 490000, avgPrice: 35000 },
];

// Origen del lead
const leadOrigin = [
  { source: "Web", value: 68, percentage: 38 },
  { source: "Facebook", value: 52, percentage: 29 },
  { source: "Instagram", value: 34, percentage: 19 },
  { source: "Referidos", value: 16, percentage: 9 },
  { source: "Walk-in", value: 10, percentage: 5 },
];

// Tipo de vehículo
const vehicleType = [
  { type: "Sedán", value: 85, percentage: 47 },
  { type: "Hatchback", value: 52, percentage: 29 },
  { type: "SUV", value: 28, percentage: 16 },
  { type: "Pick-up", value: 10, percentage: 6 },
  { type: "Otros", value: 5, percentage: 2 },
];

// Ventas por producto específicas de Lima
const salesByProductLima = [
  {
    name: "Toyota Yaris",
    value: 125000,
    percentage: 32,
    ventas: 15,
    demanda: "Alta",
  },
  {
    name: "Hyundai Accent",
    value: 98000,
    percentage: 25,
    ventas: 12,
    demanda: "Alta",
  },
  {
    name: "Nissan Versa",
    value: 87000,
    percentage: 22,
    ventas: 11,
    demanda: "Media",
  },
  {
    name: "Kia Rio",
    value: 54000,
    percentage: 14,
    ventas: 8,
    demanda: "Media",
  },
  {
    name: "Otros",
    value: 28000,
    percentage: 7,
    ventas: 5,
    demanda: "Baja",
  },
];

// Ventas mensuales por producto en Lima
const salesByProductMonthLima = [
  {
    month: "Ene",
    toyotaYaris: 8000,
    hyundaiAccent: 6500,
    nissanVersa: 5800,
    kiaRio: 3500,
  },
  {
    month: "Feb",
    toyotaYaris: 9200,
    hyundaiAccent: 7100,
    nissanVersa: 6200,
    kiaRio: 4100,
  },
  {
    month: "Mar",
    toyotaYaris: 8800,
    hyundaiAccent: 6900,
    nissanVersa: 6000,
    kiaRio: 3800,
  },
  {
    month: "Abr",
    toyotaYaris: 10500,
    hyundaiAccent: 8200,
    nissanVersa: 7500,
    kiaRio: 4600,
  },
  {
    month: "May",
    toyotaYaris: 9800,
    hyundaiAccent: 7800,
    nissanVersa: 7000,
    kiaRio: 4300,
  },
  {
    month: "Jun",
    toyotaYaris: 11200,
    hyundaiAccent: 9100,
    nissanVersa: 8200,
    kiaRio: 5100,
  },
  {
    month: "Jul",
    toyotaYaris: 12100,
    hyundaiAccent: 9800,
    nissanVersa: 8800,
    kiaRio: 5500,
  },
  {
    month: "Ago",
    toyotaYaris: 11500,
    hyundaiAccent: 9300,
    nissanVersa: 8400,
    kiaRio: 5200,
  },
  {
    month: "Sep",
    toyotaYaris: 13000,
    hyundaiAccent: 10500,
    nissanVersa: 9500,
    kiaRio: 5900,
  },
  {
    month: "Oct",
    toyotaYaris: 14200,
    hyundaiAccent: 11200,
    nissanVersa: 10100,
    kiaRio: 6300,
  },
  {
    month: "Nov",
    toyotaYaris: 15300,
    hyundaiAccent: 12100,
    nissanVersa: 10900,
    kiaRio: 6800,
  },
  {
    month: "Dic",
    toyotaYaris: 17500,
    hyundaiAccent: 13800,
    nissanVersa: 12400,
    kiaRio: 7700,
  },
];

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#8884d8",
  "#82ca9d",
];

export default function SalesAnalysisPage() {
  const [period, setPeriod] = useState("year");

  const totalSales = salesByMonth.reduce((sum, item) => sum + item.ventas, 0);
  const totalAmount = salesByMonth.reduce((sum, item) => sum + item.monto, 0);
  const totalCommissions = salesByMonth.reduce(
    (sum, item) => sum + item.comisiones,
    0
  );
  const avgDaysInStock = 21; // Promedio simulado
  const avgTicket = Math.round(totalAmount / totalSales);

  return (
    <PageContainer scrollable={true} breadcrumbItems={breadcrumbItems}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Heading
            title="Análisis de Ventas"
            description="Visualiza y analiza el rendimiento de tus ventas"
          />
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Seleccionar período" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Última Semana</SelectItem>
              <SelectItem value="month">Último Mes</SelectItem>
              <SelectItem value="quarter">Último Trimestre</SelectItem>
              <SelectItem value="year">Último Año</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total de Ventas
              </CardTitle>
              <Icons.shoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalSales}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+12.5%</span> vs período
                anterior
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Monto Total de Ventas
              </CardTitle>
              <Icons.dollar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${(totalAmount / 1000000).toFixed(1)}M
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+15.2%</span> vs período
                anterior
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Días Promedio en Stock
              </CardTitle>
              <Icons.trendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{avgDaysInStock} días</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">-2 días</span> vs período
                anterior
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total de Comisiones
              </CardTitle>
              <Icons.dollar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${(totalCommissions / 1000).toFixed(0)}K
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+14.8%</span> vs período
                anterior
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">General</TabsTrigger>
            <TabsTrigger value="sellers">Por Vendedor</TabsTrigger>
            <TabsTrigger value="products">Por Producto (Lima)</TabsTrigger>
            <TabsTrigger value="analysis">Análisis Detallado</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Ventas Mensuales</CardTitle>
                <CardDescription>
                  Evolución de ventas en los últimos 12 meses
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  {/* @ts-expect-error Recharts types incompatible with React 19 */}
                  <AreaChart data={salesByMonth}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="monto"
                      stroke="#8884d8"
                      fill="#8884d8"
                      fillOpacity={0.6}
                      name="Monto ($)"
                    />
                    <Area
                      type="monotone"
                      dataKey="ventas"
                      stroke="#82ca9d"
                      fill="#82ca9d"
                      fillOpacity={0.6}
                      name="Cantidad"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Top 5 Marcas</CardTitle>
                  <CardDescription>Marcas más vendidas</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    {/* @ts-expect-error Recharts types incompatible with React 19 */}
                    <BarChart data={topBrands}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="brand" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="ventas" fill="#8884d8" name="Ventas" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top 5 Modelos</CardTitle>
                  <CardDescription>Modelos más vendidos</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topModels.map((model, index) => (
                      <div
                        key={model.model}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm">
                            #{index + 1}
                          </div>
                          <div>
                            <p className="font-semibold">{model.model}</p>
                            <p className="text-sm text-muted-foreground">
                              {model.ventas} ventas
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">
                            ${(model.monto / 1000).toFixed(0)}K
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Prom: ${(model.avgPrice / 1000).toFixed(0)}K
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">
                    Ticket Promedio
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    ${avgTicket.toLocaleString()}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Por vehículo vendido
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">
                    Tasa de Conversión
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">72%</div>
                  <p className="text-xs text-muted-foreground">
                    Cotizaciones → Ventas
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">
                    Margen Promedio
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">8.5%</div>
                  <p className="text-xs text-muted-foreground">
                    Comisión promedio
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="sellers" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Ventas por Vendedor</CardTitle>
                <CardDescription>
                  Rendimiento del equipo de ventas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {salesBySeller.map((seller, index) => (
                    <div
                      key={seller.name}
                      className="flex items-center gap-4 p-4 border rounded-lg"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                        #{index + 1}
                      </div>
                      <div className="flex-1 grid grid-cols-4 gap-4">
                        <div>
                          <p className="font-semibold text-lg">{seller.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {seller.ventas} ventas
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Monto Total
                          </p>
                          <p className="font-bold">
                            ${(seller.monto / 1000).toFixed(0)}K
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Comisiones
                          </p>
                          <p className="font-bold">
                            ${(seller.comisiones / 1000).toFixed(0)}K
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Días Prom. Stock
                          </p>
                          <p className="font-bold">{seller.avgDays} días</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Comparativa de Vendedores</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  {/* @ts-expect-error Recharts types incompatible with React 19 */}
                  <BarChart data={salesBySeller}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="ventas" fill="#8884d8" name="Ventas" />
                    <Bar
                      dataKey="avgDays"
                      fill="#82ca9d"
                      name="Días Prom. Stock"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-4">
            <div className="mb-4 p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2">
                <Icons.mapPin className="h-5 w-5" />
                <div>
                  <p className="font-semibold">Región: Lima</p>
                  <p className="text-sm text-muted-foreground">
                    Análisis de ventas por producto exclusivo de Lima
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Distribución por Producto - Lima</CardTitle>
                  <CardDescription>
                    Participación de cada producto en ventas de Lima
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    {/* @ts-expect-error Recharts types incompatible with React 19 */}
                    <PieChart>
                      <Pie
                        data={salesByProductLima}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percentage }) =>
                          `${name} ${percentage}%`
                        }
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {salesByProductLima.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Ventas por Producto - Lima</CardTitle>
                  <CardDescription>
                    Ranking de productos más vendidos en Lima
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {salesByProductLima.map((product, index) => (
                      <div
                        key={product.name}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="h-4 w-4 rounded"
                            style={{
                              backgroundColor: COLORS[index % COLORS.length],
                            }}
                          />
                          <div>
                            <p className="font-medium">{product.name}</p>
                            <div className="flex items-center gap-2">
                              <p className="text-sm text-muted-foreground">
                                {product.percentage}% del total
                              </p>
                              <Badge
                                variant={
                                  product.demanda === "Alta"
                                    ? "default"
                                    : product.demanda === "Media"
                                    ? "secondary"
                                    : "outline"
                                }
                              >
                                {product.demanda}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">
                            ${product.value.toLocaleString()}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {product.ventas} ventas
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Evolución Mensual por Producto - Lima</CardTitle>
                <CardDescription>
                  Comparativa de ventas mensuales por producto en Lima
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  {/* @ts-expect-error - Recharts types incompatible with React 19 */}
                  <LineChart data={salesByProductMonthLima}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="toyotaYaris"
                      stroke="#0088FE"
                      strokeWidth={2}
                      name="Toyota Yaris"
                    />
                    <Line
                      type="monotone"
                      dataKey="hyundaiAccent"
                      stroke="#00C49F"
                      strokeWidth={2}
                      name="Hyundai Accent"
                    />
                    <Line
                      type="monotone"
                      dataKey="nissanVersa"
                      stroke="#FFBB28"
                      strokeWidth={2}
                      name="Nissan Versa"
                    />
                    <Line
                      type="monotone"
                      dataKey="kiaRio"
                      stroke="#FF8042"
                      strokeWidth={2}
                      name="Kia Rio"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Origen del Lead de Venta</CardTitle>
                  <CardDescription>
                    De dónde provienen los clientes
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    {/* @ts-expect-error Recharts types incompatible with React 19 */}
                    <PieChart>
                      <Pie
                        data={leadOrigin}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ source, percentage }) =>
                          `${source} ${percentage}%`
                        }
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {leadOrigin.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Tipo de Vehículo</CardTitle>
                  <CardDescription>Distribución por categoría</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    {/* @ts-expect-error Recharts types incompatible with React 19 */}
                    <BarChart data={vehicleType}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="type" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#8884d8" name="Ventas" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Detalle de Origen de Leads</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {leadOrigin.map((lead, index) => (
                      <div
                        key={lead.source}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="h-4 w-4 rounded"
                            style={{
                              backgroundColor: COLORS[index % COLORS.length],
                            }}
                          />
                          <p className="font-semibold">{lead.source}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">{lead.value} ventas</p>
                          <p className="text-sm text-muted-foreground">
                            {lead.percentage}%
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Detalle de Tipo de Vehículo</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {vehicleType.map((vehicle, index) => (
                      <div
                        key={vehicle.type}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="h-4 w-4 rounded"
                            style={{
                              backgroundColor: COLORS[index % COLORS.length],
                            }}
                          />
                          <p className="font-semibold">{vehicle.type}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">{vehicle.value} ventas</p>
                          <p className="text-sm text-muted-foreground">
                            {vehicle.percentage}%
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </PageContainer>
  );
}
